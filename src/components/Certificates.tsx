import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import Section from "./Section";

export default function Certificates() {
  return (
    <Section
      id="certificates"
      title="Certificates & learning"
      intro="A selection of credentials and milestones from my ongoing learning journey."
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {portfolio.certificates.map((certificate) => (
          <li key={`${certificate.issuer}-${certificate.name}`}>
            <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-card transition-colors hover:border-accent/60">
              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${certificate.name}`}
                className="relative block aspect-[16/9] overflow-hidden border-b border-line bg-bg"
              >
                <Image
                  src={certificate.image}
                  alt={`Preview of ${certificate.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </a>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 rounded-md bg-accent/10 p-2 text-accent" aria-hidden="true">
                    <Award size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium">{certificate.name}</h3>
                    <p className="mt-1 text-sm text-muted">{certificate.issuer}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="text-xs text-muted">{certificate.issued}</span>
                  {certificate.isSample && (
                    <span className="rounded-full border border-accent/30 px-2.5 py-1 font-mono text-[11px] text-accent">
                      Sample - replace me
                    </span>
                  )}
                  {certificate.credentialUrl && (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
                    >
                      Verify credential <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
