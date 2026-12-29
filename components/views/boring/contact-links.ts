import { portfolioContact } from "@/constants/portfolio/contact"
import { portfolioSocialLinks } from "@/constants/portfolio/social"

const toShortUrl = (url: string) =>
  url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")

// Written out in full, so they still work on paper.
export const contactLinks = [
  {
    label: "Email",
    text: portfolioContact.email,
    href: `mailto:${portfolioContact.email}`,
  },
  {
    label: "Call",
    text: toShortUrl(portfolioContact.bookingHref),
    href: portfolioContact.bookingHref,
  },
  ...portfolioSocialLinks.map(({ label, href }) => ({
    label,
    text: toShortUrl(href),
    href,
  })),
]
