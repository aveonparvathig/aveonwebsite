import { siteConfig } from "@/lib/constants";
import SocialIcon from "@/components/ui/SocialIcons";
import { getEncodedEmail } from "@/lib/email-encoder";

const socialLinks = [
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: "linkedin" },
  { label: "Instagram", href: siteConfig.social.instagram, icon: "instagram" },
  { label: "X", href: siteConfig.social.twitter, icon: "twitter" },
  { label: "Facebook", href: siteConfig.social.facebook, icon: "facebook" },
];

export default function TopBar() {
  const encodedEmail = getEncodedEmail(siteConfig.email);

  return (
    // Phones: one fixed 48px row (h-12) holding only the phone link. The header's
    // negative sticky offset (-top-12 in Navigation) depends on this exact height,
    // so the bar scrolls away and only the logo row stays pinned.
    <div className="h-12 border-b border-navy-900/5 bg-primary-50 text-[12.5px] text-navy-800 sm:h-auto">
      <div className="mx-auto flex h-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 sm:py-2 lg:px-10">
        <div className="flex h-full flex-wrap items-center gap-5">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex h-full items-center gap-2 font-medium text-primary-700 transition-colors hover:text-accent-500 sm:h-auto"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            {siteConfig.phone}
          </a>
          <a
            href={encodedEmail.href}
            className="hidden items-center gap-2 font-medium text-primary-700 transition-colors hover:text-accent-500 sm:flex sm:min-h-0"
            dangerouslySetInnerHTML={{
              __html: `<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg> ${encodedEmail.encoded}`,
            }}
          />
        </div>
        {/* Social links are hidden on phones (they are in the footer) to keep the bar to one row. */}
        <div className="hidden items-center gap-2 sm:flex">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-primary-600/10 p-1.5 text-primary-600 transition-colors hover:bg-primary-600 hover:text-white"
            >
              <SocialIcon name={s.icon} className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
