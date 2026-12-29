"use client"

import { ExternalLink } from "@/components/external-link"
import { SiteLink } from "@/components/site-link"
import { useSound } from "@/components/site-sound"
import { ViewSwitch } from "@/components/view-switch"
import { PicturesToggle } from "@/components/views/vivid/plate"
import styles from "@/components/views/vivid/sheet-nav.module.css"
import { homeIntro } from "@/constants/home/intro"
import { homeSections } from "@/constants/home/sections"
import { portfolioSocialLinks } from "@/constants/portfolio/social"
import { cn } from "@/lib/utils"

// Contact has the large cell in the corner.
const sections = homeSections.filter((section) => section.id !== "contact")

// Beside the sections, the corner has room for two of them.
const SHORT_LABELS: Record<string, string> = {
  "Twitter/X": "X",
  GitHub: "GitHub",
}
const socialLinks = portfolioSocialLinks.filter(
  (link) => link.label in SHORT_LABELS
)

const FOCUS =
  "outline-offset-[-3px] focus-visible:outline-3 focus-visible:outline-(--mark)"

const CELL = cn(
  "flex min-w-0 items-center justify-center font-mono text-[11px] leading-none whitespace-nowrap uppercase no-underline transition-colors duration-150 hover:bg-foreground hover:text-background min-[1400px]:text-xs",
  FOCUS
)

const LINE =
  "flex items-center justify-center border-s border-t font-serif text-xl leading-none whitespace-nowrap max-lg:hidden xl:text-[22px]"

const EMPTY = "border-s border-t max-lg:hidden"

const SoundToggle = () => {
  const { isEnabled, toggle } = useSound()

  return (
    <button
      type="button"
      aria-label="Sound effects"
      aria-pressed={isEnabled}
      onClick={toggle}
      className={cn(CELL, "cursor-pointer border-s")}
    >
      Sound {isEnabled ? "on" : "off"}
    </button>
  )
}

// The first block on the paper, ruled into cells. It scrolls away with it. On the
// home page the machine leads to the sections, and the links to elsewhere take
// their place.
export const SheetNav = ({ isHome = false }: { isHome?: boolean }) => (
  <div className={cn(styles.nav, isHome && styles.home)}>
    <div
      className={cn(
        styles.social,
        "grid max-lg:hidden",
        isHome ? "grid-cols-3 border-s" : "grid-cols-[0.6fr_1fr]"
      )}
    >
      {(isHome ? portfolioSocialLinks : socialLinks).map((link) => (
        <ExternalLink
          key={link.label}
          href={link.href}
          className={cn(CELL, "not-first:border-s")}
        >
          {SHORT_LABELS[link.label] ?? link.label}
        </ExternalLink>
      ))}
    </div>
    <div
      aria-hidden="true"
      className={cn(
        styles.mark,
        "flex items-center justify-center max-lg:hidden",
        !isHome && "border-t"
      )}
    >
      <i className={styles.logo} />
    </div>

    {!isHome && (
      <nav
        aria-label="Sections"
        className={cn(
          styles.sections,
          "grid grid-cols-4 max-lg:border-t lg:border-s"
        )}
      >
        {sections.map((section) => (
          <SiteLink
            key={section.id}
            href={`/#${section.id}`}
            className={cn(CELL, "not-first:border-s")}
          >
            {section.label}
          </SiteLink>
        ))}
      </nav>
    )}
    <p className={cn(styles.lineStart, LINE)}>Product + Front-end + Motion</p>
    <div aria-hidden="true" className={cn(styles.emptyStart, EMPTY)} />

    <SiteLink
      href="/"
      className={cn(
        styles.name,
        "flex items-center px-5 text-2xl leading-none font-medium tracking-[-0.05em] no-underline lg:justify-center lg:border-s lg:px-0 lg:text-[40px] xl:text-[52px]",
        FOCUS
      )}
    >
      {homeIntro.name}
    </SiteLink>

    <div
      className={cn(
        styles.toggles,
        "grid grid-cols-[1.2fr_1fr] max-lg:border-t lg:grid-cols-2 lg:border-s"
      )}
    >
      <PicturesToggle className={CELL} />
      <SoundToggle />
    </div>
    <p className={cn(styles.lineEnd, LINE)}>{homeIntro.role} in India</p>
    <div aria-hidden="true" className={cn(styles.emptyEnd, EMPTY)} />

    <ViewSwitch
      className={cn(
        styles.view,
        "grid grid-cols-2 gap-0 border-s max-lg:border-t"
      )}
      linkClassName={cn(
        CELL,
        "py-0 not-first:border-s aria-[current]:bg-foreground/8 aria-[current]:hover:bg-foreground"
      )}
    />
    <div className={cn(styles.hello, "border-s p-1 lg:border-t lg:p-2")}>
      <SiteLink
        href="/#contact"
        className="flex size-full items-center justify-center bg-(--mark) font-serif text-lg leading-none whitespace-nowrap text-white no-underline outline-offset-2 transition-colors duration-150 hover:bg-foreground focus-visible:outline-3 focus-visible:outline-(--mark) lg:text-2xl"
      >
        Say hello
      </SiteLink>
    </div>
  </div>
)
