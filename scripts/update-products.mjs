// Updates the "What we've built" cards.
// Preview: node scripts/update-products.mjs
// Apply:   node scripts/update-products.mjs --apply
import "dotenv/config";
import { readFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";

const APPLY = process.argv.includes("--apply");
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env");
  process.exit(1);
}
const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const ok = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};

async function uploadLogo(name) {
  const file = await readFile(new URL(`./product-logos/${name}`, import.meta.url));
  const bucket = db.storage.from("product-logos");
  ok(await bucket.upload(name, file, { contentType: "image/png", upsert: true }));
  return bucket.getPublicUrl(name).data.publicUrl;
}

const rows = ok(await db.from("products").select("*"));
const only = (label, test) => {
  const found = rows.filter(test);
  if (found.length !== 1) {
    throw new Error(`Expected one ${label} product, found ${found.length}. Nothing was changed.`);
  }
  return found[0];
};
const bookme = only("BookMe", (r) => /^book\s*me/i.test(r.title));
const nepal = only("TheNepalMade", (r) => /^the\s*nepal\s*(made|market)$/i.test(r.title));
const ace = rows.find((r) => r.slug === "ace-dynamic-healthcare");

console.log(`1. Hide "${bookme.title}" (published -> draft)`);
console.log(`2. ${ace ? "Update" : "Add"} "Ace Dynamic Healthcare" at position ${bookme.display_order} -> https://acedynamichealthcare.com`);
console.log(`3. "${nepal.title}": new logo, link ${nepal.website_url} -> https://thenepalmarket.com`);

if (!APPLY) {
  console.log("\nPreview only. Run again with --apply to make these changes.");
} else {
  const aceLogo = await uploadLogo("ace-dynamic-healthcare.png");
  const nepalLogo = await uploadLogo("the-nepal-market.png");
  const aceRow = {
    slug: "ace-dynamic-healthcare",
    title: "Ace Dynamic Healthcare",
    category: "Healthcare",
    description:
      "The website for a London home care and agency staffing company, covering care at home for families and carers and nurses for care providers.",
    icon: bookme.icon,
    logo: aceLogo,
    website_url: "https://acedynamichealthcare.com",
    status: "published",
    display_order: bookme.display_order,
  };
  // Add the new card before hiding the old one, so a failure never leaves a gap.
  ok(ace
    ? await db.from("products").update(aceRow).eq("id", ace.id).select()
    : await db.from("products").insert(aceRow).select());
  ok(await db.from("products")
    .update({ logo: nepalLogo, website_url: "https://thenepalmarket.com" })
    .eq("id", nepal.id).select());
  ok(await db.from("products").update({ status: "draft" }).eq("id", bookme.id).select());
  console.log("\nDone. Reload the site to see the changes.");
}
