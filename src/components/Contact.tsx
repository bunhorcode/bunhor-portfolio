import { Mail, Phone } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import CopyEmail from "./CopyEmail";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TelegramIcon,
  TikTokIcon,
  TwitterIcon,
  YouTubeIcon,
} from "./Icons";
import Section from "./Section";

export default function Contact() {
  const { email, phone, githubUrl, linkedinUrl } = portfolio;
  const socialLinks = [
    { label: "TikTok", href: portfolio.tiktokUrl, Icon: TikTokIcon },
    { label: "Instagram", href: portfolio.instagramUrl, Icon: InstagramIcon },
    { label: "Telegram", href: portfolio.telegramUrl, Icon: TelegramIcon },
    { label: "Twitter", href: portfolio.twitterUrl, Icon: TwitterIcon },
    { label: "YouTube", href: portfolio.youtubeUrl, Icon: YouTubeIcon },
  ];
  return (
    <Section id="contact" title={portfolio.contactHeading} intro={portfolio.contactText}>
      <div className="flex flex-wrap items-center gap-3">
        {email ? (
          <>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              <Mail size={16} aria-hidden="true" /> {email}
            </a>
            <CopyEmail email={email} />
          </>
        ) : (
          <p className="inline-flex items-center gap-2 rounded-md border border-dashed border-line px-4 py-2.5 text-sm text-muted">
            <Mail size={16} aria-hidden="true" /> Email address coming soon
          </p>
        )}
        {phone && (
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-md border border-line bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent"
          >
            <Phone size={16} aria-hidden="true" /> {phone}
          </a>
        )}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-line bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent"
        >
          <GitHubIcon width={16} height={16} /> GitHub
        </a>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-line bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent"
        >
          <LinkedInIcon width={16} height={16} /> LinkedIn
        </a>
        {socialLinks.map(({ label, href, Icon }) =>
          href ? (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} profile`}
              title={label}
              className="rounded-md border border-line bg-card p-2.5 text-muted transition-colors hover:border-accent hover:text-fg"
            >
              <Icon width={20} height={20} />
            </a>
          ) : (
            <span
              key={label}
              title={`${label} profile URL not configured`}
              aria-label={`${label} profile URL not configured`}
              className="cursor-not-allowed rounded-md border border-line bg-card p-2.5 text-muted opacity-40"
            >
              <Icon width={20} height={20} />
            </span>
          ),
        )}
      </div>
    </Section>
  );
}
