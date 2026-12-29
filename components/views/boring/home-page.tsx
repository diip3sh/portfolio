import { ExternalLink } from "@/components/external-link"
import { SiteLink } from "@/components/site-link"
import { contactLinks } from "@/components/views/boring/contact-links"
import { PlaygroundList } from "@/components/views/boring/playground-list"
import { PrintButton } from "@/components/views/boring/print-button"
import { Row } from "@/components/views/boring/row"
import { homeAbout } from "@/constants/home/about"
import { homeCertifications } from "@/constants/home/certification"
import { homeExperience } from "@/constants/home/experience"
import {
  FooterBuildStack,
  footerInspirations,
  sourceCodeHref,
} from "@/constants/home/footer"
import { homeHobbiesIntro } from "@/constants/home/hobbies"
import { homeIntro } from "@/constants/home/intro"
import {
  featuredProjects,
  moreProjects,
  playgroundItems,
} from "@/constants/home/selection"
import { homeStack } from "@/constants/home/stack"
import { homeVault } from "@/constants/home/vault"
import { portfolioContact } from "@/constants/portfolio/contact"
import { getProjectHref } from "@/lib/views"

const [certification] = homeCertifications

// Wireframe of the boring view: one plain document that also prints as a CV.
export const BoringHomePage = () => (
  <main className="mx-auto max-w-5xl px-4 pb-16 md:px-8 print:max-w-none print:p-0 print:text-[10pt]">
    <section
      id="intro"
      data-view-anchor
      aria-labelledby="intro-title"
      className="grid gap-3 py-10 md:grid-cols-[10rem_1fr] md:gap-8 md:py-16 print:grid-cols-[7rem_1fr] print:gap-4 print:py-3"
    >
      <h1 id="intro-title" className="font-medium">
        {homeIntro.name}
      </h1>
      <div className="flex flex-col gap-4">
        <p className="max-w-[60ch] text-pretty">{homeIntro.tagline}</p>
        <p className="flex flex-wrap gap-x-5 gap-y-2 print:hidden">
          <ExternalLink href={`mailto:${portfolioContact.email}`}>
            Email
          </ExternalLink>
          <ExternalLink href={portfolioContact.bookingHref}>
            Book a call
          </ExternalLink>
          <PrintButton />
        </p>
      </div>
    </section>

    <Row id="work" label="Work">
      <ul className="flex flex-col gap-4 print:gap-1.5">
        {[...featuredProjects, ...moreProjects].map((project) => (
          <li
            key={project.slug}
            id={project.slug}
            data-view-anchor
            className="grid gap-x-8 sm:grid-cols-[14rem_1fr] print:grid-cols-[11rem_1fr] print:gap-x-4"
          >
            <h3>
              <SiteLink href={getProjectHref("boring", project.slug)}>
                {project.title}
              </SiteLink>
            </h3>
            <p className="max-w-[60ch] text-pretty">
              {project.summary}{" "}
              {project.proof && (
                <span className="text-muted-foreground">{project.proof}.</span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </Row>

    <Row id="playground" label="Playground" className="print:hidden">
      <PlaygroundList items={playgroundItems} />
    </Row>

    <Row id="experience" label="Experience">
      <ul className="flex flex-col gap-4 print:gap-1.5">
        {homeExperience.map((item) => (
          <li
            key={`${item.company}-${item.dates}`}
            className="grid break-inside-avoid gap-x-8 sm:grid-cols-[14rem_1fr] print:grid-cols-[11rem_1fr] print:gap-x-4"
          >
            <p className="text-muted-foreground">{item.dates}</p>
            <div>
              <h3>
                {item.position}, {item.company}
              </h3>
              <p className="max-w-[60ch] text-pretty">{item.result}</p>
            </div>
          </li>
        ))}
      </ul>
    </Row>

    <Row id="about" label="About">
      <div className="flex max-w-[65ch] flex-col gap-3 text-pretty print:max-w-none print:gap-1.5">
        <p>{homeAbout.body}</p>
        <p>Works with {homeStack.map((tool) => tool.name).join(", ")}.</p>
        <p>
          Certificate:{" "}
          <ExternalLink href={certification.link}>
            {certification.name}
          </ExternalLink>
          , {certification.year}
        </p>
      </div>
    </Row>

    <Row id="personal" label="Personal" className="print:hidden">
      <p className="max-w-[65ch] text-pretty">{homeHobbiesIntro.body}</p>
      <h3 className="mt-6">Vault</h3>
      <ul className="mt-2 flex flex-col gap-1.5">
        {homeVault.map((item) => (
          <li key={item.link}>
            <ExternalLink href={item.link}>{item.title}</ExternalLink>{" "}
            <span className="text-muted-foreground">by {item.by}</span>
          </li>
        ))}
      </ul>
    </Row>

    <Row id="contact" label="Contact">
      <ul className="flex flex-col gap-1.5 print:gap-0.5">
        {contactLinks.map((link) => (
          <li
            key={link.label}
            className="grid grid-cols-[6rem_1fr] gap-x-4 break-all"
          >
            <span className="text-muted-foreground">{link.label}</span>
            <span>
              <ExternalLink href={link.href}>{link.text}</ExternalLink>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-[65ch] text-sm text-pretty text-muted-foreground print:hidden">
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
    </Row>
  </main>
)
