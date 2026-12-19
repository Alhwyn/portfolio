import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { contactEmail, publicProfiles } from "@/lib/profile";

const navLinkClass =
  "font-normal text-[15px] leading-snug text-neutral-900 whitespace-nowrap hover:opacity-60 transition-opacity";

const nameClass =
  "font-normal text-[15px] leading-snug text-neutral-900 whitespace-nowrap hover:opacity-60 transition-opacity w-fit self-start";

const externalLinkClass = `${navLinkClass} inline-block`;

export function SiteHeader() {
  return (
    <header className="px-6 sm:px-10 lg:px-16 pt-8 pb-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-3 sm:grid sm:grid-cols-[minmax(max-content,1fr)_minmax(max-content,1fr)_minmax(max-content,1fr)_max-content] sm:gap-x-8 sm:gap-y-3 lg:grid-cols-4">
          <Link href="/" className={nameClass}>
            alhwyn.com
          </Link>

          <nav
            aria-label="Site"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:hidden"
          >
            <Link href="/events" className={navLinkClass}>
              Events
            </Link>
            <Link href="/#work" className={navLinkClass}>
              Work
            </Link>
            <CopyEmailButton
              email={contactEmail}
              align="left"
              className={navLinkClass}
            />
            {publicProfiles.map((profile) => (
              <a
                key={profile.href}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
              >
                {profile.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex sm:flex-col sm:items-start sm:gap-1">
            <Link href="/events" className={navLinkClass}>
              Events
            </Link>
          </div>

          <div className="hidden sm:flex sm:flex-col sm:items-start sm:gap-1">
            <Link href="/#work" className={navLinkClass}>
              Work
            </Link>
          </div>

          <div className="hidden sm:flex sm:flex-col sm:items-end sm:gap-1">
            <Link href="/" className={navLinkClass}>
              alhwyn.com
            </Link>
            <CopyEmailButton
              email={contactEmail}
              align="right"
              className={navLinkClass}
            />
            {publicProfiles.map((profile) => (
              <a
                key={profile.href}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
              >
                {profile.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
