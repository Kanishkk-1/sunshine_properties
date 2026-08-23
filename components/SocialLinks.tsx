import type { ReactNode } from "react";
import { SOCIAL } from "@/lib/contact";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}

export default function SocialLinks({ className = "" }: { className?: string }) {
  const items: { href: string; label: string; icon: ReactNode }[] = [
    SOCIAL.instagram && { href: SOCIAL.instagram, label: "Instagram", icon: <InstagramIcon /> },
    SOCIAL.facebook && { href: SOCIAL.facebook, label: "Facebook", icon: <FacebookIcon /> },
  ].filter(Boolean) as { href: string; label: string; icon: ReactNode }[];

  if (items.length === 0) return null;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {items.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/25 text-ivory/60 transition-colors hover:border-gold-400/60 hover:text-gold-200"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}
