import { ExternalLink } from "@/components/external-link"
import styles from "@/components/views/vivid/contact.module.css"
import { Column } from "@/components/views/vivid/paper"
import { Sheet } from "@/components/views/vivid/sheet"
import sheet from "@/components/views/vivid/sheet.module.css"
import {
  FooterBuildStack,
  footerContact,
  footerInspirations,
  sourceCodeHref,
} from "@/constants/home/footer"
import { portfolioContact } from "@/constants/portfolio/contact"
import { portfolioSocialLinks } from "@/constants/portfolio/social"
import type { SocialLink } from "@/constants/types"
import { cn } from "@/lib/utils"

const contactLinks: SocialLink[] = [
  { label: "Email", href: `mailto:${portfolioContact.email}` },
  { label: "Book a call", href: portfolioContact.bookingHref },
  ...portfolioSocialLinks,
]

const Thanks = ({ className }: { className?: string }) => (
  <p
    className={cn(
      sheet.halo,
      "text-[13px] leading-relaxed text-pretty text-muted-foreground",
      className
    )}
  >
    Thanks to{" "}
    {[...FooterBuildStack, ...footerInspirations].map((item, index) => (
      <span key={item.name}>
        {index > 0 && ", "}
        <ExternalLink href={item.href}>{item.name}</ExternalLink>
      </span>
    ))}
    . {portfolioContact.copyright}.{" "}
    <ExternalLink href={sourceCodeHref}>Source code</ExternalLink>
  </p>
)

// Golden rectangles that share a corner, each 0.618 of the one it lies in. They
// step down the diagonal: title, text, links.
export const Contact = () => (
  <Sheet
    as="footer"
    id="contact"
    tone="blueprint"
    label="Contact"
    hasGuides={false}
    aria-labelledby="contact-title"
    className={sheet.contained}
  >
    <Column className="@container">
      <div className="relative pt-16 pb-14 lg:h-[max(61.8cqw,600px)] lg:py-0">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={cn(styles.lines, "max-lg:hidden")}
        >
          {/* The diagonals stop where a step with text begins. */}
          <path d="M38.2 38.2L-200 -200M100 100L300 300" />
          <path d="M38.2 61.8L-200 300M61.8 38.2L300 -200" />
          <path d="M-1.4 -50V150M100 -50V150M-200 38.2H38.2M38.2 38.2V-50" />
          <path d="M-200 61.8H38.2M61.8 38.2V-50M-200 76.4H38.2M76.4 38.2V-50" />
        </svg>
        <h2
          id="contact-title"
          data-view-anchor
          data-measure
          className="-ms-[0.05em] w-fit text-[25cqw] leading-[0.95] font-medium tracking-[-0.06em] whitespace-nowrap lg:absolute lg:top-[38.2%] lg:left-0 lg:-translate-y-full lg:pb-[1.2cqw] lg:text-[19cqw]"
        >
          Say hello
        </h2>
        <div
          className={cn(
            styles.step,
            "ms-[9%] -me-10 mt-8 pe-10 lg:absolute lg:top-[38.2%] lg:left-[38.2%] lg:m-0 lg:h-[61.8%] lg:w-[61.8%] lg:pe-0"
          )}
        >
          <p className="max-w-[46ch] p-5 text-lg text-pretty lg:p-6">
            {footerContact.body}
          </p>
          <div
            className={cn(
              styles.step,
              "ms-[14.6%] -me-10 pe-10 lg:absolute lg:top-[38.2%] lg:left-[38.2%] lg:m-0 lg:h-[61.8%] lg:w-[61.8%] lg:pe-0"
            )}
          >
            <ul className="flex flex-wrap gap-x-5 gap-y-1 p-5 text-lg">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <ExternalLink href={link.href}>{link.label}</ExternalLink>
                </li>
              ))}
            </ul>
            <div
              aria-hidden="true"
              className={cn(
                styles.step,
                "ms-[23.6%] -me-10 h-20 lg:absolute lg:top-[38.2%] lg:left-[38.2%] lg:m-0 lg:h-[61.8%] lg:w-[61.8%]"
              )}
            >
              <div
                className={cn(
                  styles.step,
                  "absolute top-[38.2%] left-[38.2%] h-[61.8%] w-[61.8%] max-lg:hidden"
                )}
              >
                <div
                  className={cn(
                    styles.step,
                    "absolute top-[38.2%] left-[38.2%] h-[61.8%] w-[61.8%]"
                  )}
                />
              </div>
            </div>
          </div>
        </div>
        <Thanks className="mt-10 lg:absolute lg:bottom-10 lg:left-0 lg:mt-0 lg:w-[34%]" />
      </div>
    </Column>
  </Sheet>
)
