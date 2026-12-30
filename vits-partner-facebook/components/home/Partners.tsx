import Image from "next/image";
import { MapPin } from "lucide-react";
import { CloverMark } from "@/components/home/Marks";
import FacebookIcon from "@/components/home/FacebookIcon";
import { C, display, mono } from "@/components/tokens";

const PARTNERS = [
  {
    name: "Ace MultiService Ltd.",
    logo: { src: "/images/partners/ace-multiservice.png", width: 1025, height: 367 },
    services: ["Hospitality", "Cleaning", "Medical", "Security", "Education"],
    address: "103B Island Business Centre, 18-36 Wellington Street, Woolwich, London SE18 6PF, United Kingdom",
    facebookUrl: "https://www.facebook.com/acemultiserviceltd",
  },
];

export default function Partners() {
  return (
    <section id="partners" style={{ background: C.bg }}>
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="flex items-center gap-2 mb-3">
          <CloverMark size={10} fill={C.accent} />
          <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: C.accent, textTransform: "uppercase" }}>
            Partner company
          </span>
        </div>
        <h2 style={{ fontFamily: display, fontWeight: 700 }} className="text-3xl md:text-4xl max-w-xl mb-10">
          Who we work alongside.
        </h2>

        <div className="flex flex-col gap-5">
          {PARTNERS.map((p) => (
            <article
              key={p.name}
              className="rounded-2xl overflow-hidden grid md:grid-cols-2"
              style={{ background: C.panel, border: `1px solid ${C.line}` }}
            >
              {/* White panel: the logo has dark text that disappears on the site's dark background. */}
              <div className="flex items-center justify-center p-8 md:p-12" style={{ background: "#FFFFFF" }}>
                <Image
                  src={p.logo.src}
                  alt={`${p.name} logo`}
                  width={p.logo.width}
                  height={p.logo.height}
                  sizes="(min-width: 768px) 460px, 90vw"
                  className="w-full h-auto max-w-md"
                />
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center items-start">
                <h3 style={{ fontFamily: display, fontWeight: 600 }} className="text-2xl mb-2">
                  {p.name}
                </h3>
                <p style={{ color: C.inkDim, fontSize: 15, lineHeight: 1.65 }} className="mb-6">
                  {p.services.join(" · ")}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 mb-8 focus-ring hover:underline"
                  style={{ color: C.inkDim, fontSize: 15, lineHeight: 1.6 }}
                >
                  <MapPin size={16} color={C.accent} className="shrink-0 mt-1" />
                  <span>{p.address}</span>
                </a>
                <a
                  href={p.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full focus-ring"
                  style={{ border: `1px solid ${C.accentDeep}`, color: C.accent, fontFamily: mono, fontSize: 13 }}
                >
                  <FacebookIcon size={14} /> Visit Facebook page
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
