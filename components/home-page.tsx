import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

import { Media } from "@/components/media"
import { ShowcasePreview } from "@/components/showcase/showcase-preview"
import { homeAbout, homeStats } from "@/constants/home/about"
import { homeCertifications } from "@/constants/home/certification"
import { homeClients } from "@/constants/home/clients"
import { homeExperience } from "@/constants/home/experience"
import {
  FooterBuildStack,
  footerContact,
  footerInspirations,
  sourceCodeHref,
} from "@/constants/home/footer"
import { homeHobbies, homeHobbiesIntro } from "@/constants/home/hobbies"
import { homeIntro } from "@/constants/home/intro"
import { homeStack } from "@/constants/home/stack"
import { homeVault } from "@/constants/home/vault"
import { portfolioContact } from "@/constants/portfolio/contact"
import {
  portfolioProjects,
  portfolioShowcaseComponents,
} from "@/constants/portfolio/projects"
import { portfolioSocialLinks } from "@/constants/portfolio/social"

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`}>{title}</h2>
    {children}
  </section>
)

type ExternalLinkProps = {
  href: string
  children: ReactNode
}

const ExternalLink = ({ href, children }: ExternalLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    data-ruido
    data-ruido-emphasis="subtle"
    className="underline"
  >
    {children}
  </a>
)

// Unstyled starting point: every piece of content is rendered, nothing is designed.
export const HomePage = () => (
  <>
    <main className="mx-auto flex max-w-3xl flex-col gap-8 p-6">
      <section id="intro" aria-labelledby="intro-title">
        <Image
          src={homeIntro.avatarSrc}
          alt={homeIntro.avatarAlt}
          width={56}
          height={56}
        />
        <h1 id="intro-title">{homeIntro.name}</h1>
        <p>{homeIntro.role}</p>
        <p>{homeIntro.bio}</p>
        <p>
          <ExternalLink href={homeIntro.currentCompany.href}>
            {homeIntro.currentCompany.label}
          </ExternalLink>
        </p>
        <p>
          <ExternalLink href={portfolioContact.bookingHref}>
            Book a call
          </ExternalLink>
        </p>
      </section>

      <Section id="work" title="Projects">
        <ul>
          {portfolioProjects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                data-ruido
                data-ruido-emphasis="subtle"
                className="underline"
              >
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="showcase" title="Showcase">
        <ul className="flex flex-col gap-8">
          {portfolioShowcaseComponents.map((item) => (
            <li key={`${item.col}-${item.order}-${item.title}`}>
              <h3>
                <ExternalLink href={item.xLink}>{item.title}</ExternalLink>
              </h3>
              <p>{item.stack.join(", ")}</p>
              {item.media.type === "component" ? (
                <ShowcasePreview componentKey={item.media.componentKey} />
              ) : (
                <Media media={item.media} />
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="clients" title="Clients">
        <ul>
          {homeClients.map((client) => (
            <li key={client.name}>{client.name}</li>
          ))}
        </ul>
      </Section>

      <Section id="about" title={homeAbout.heading}>
        <p>{homeAbout.body}</p>
        <ul>
          {homeStats.map((stat) => (
            <li key={stat.label}>
              {stat.value} {stat.label}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="stack" title="Stack">
        <ul>
          {homeStack.map((tool) => (
            <li key={tool.name}>
              {tool.link ? (
                <ExternalLink href={tool.link}>{tool.name}</ExternalLink>
              ) : (
                tool.name
              )}
              : {tool.description}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ul className="flex flex-col gap-4">
          {homeExperience.map((item) => (
            <li key={`${item.company}-${item.dates}`}>
              <h3>
                {item.position}, {item.company}
              </h3>
              <p>{item.dates}</p>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="certifications" title="Certifications">
        <ul>
          {homeCertifications.map((certification) => (
            <li key={certification.name}>
              <ExternalLink href={certification.link}>
                {certification.name}
              </ExternalLink>{" "}
              {certification.year}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="vault" title="Vault">
        <ul>
          {homeVault.map((item) => (
            <li key={item.link}>
              <ExternalLink href={item.link}>{item.title}</ExternalLink> by{" "}
              {item.by}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="hobbies" title={homeHobbiesIntro.heading}>
        <p>{homeHobbiesIntro.body}</p>
        <ul>
          {homeHobbies.map((hobby) => (
            <li key={hobby.title}>
              {hobby.title}: {hobby.media.map((media) => media.alt).join(", ")}
            </li>
          ))}
        </ul>
      </Section>
    </main>

    <footer className="mx-auto flex max-w-3xl flex-col gap-4 p-6">
      <h2>{footerContact.heading}</h2>
      <p>{footerContact.body}</p>
      <address className="flex flex-col not-italic">
        <a
          href={`mailto:${portfolioContact.email}`}
          data-ruido
          data-ruido-emphasis="subtle"
          className="underline"
        >
          {portfolioContact.email}
        </a>
        <a
          href={portfolioContact.phoneHref}
          data-ruido
          data-ruido-emphasis="subtle"
          className="underline"
        >
          {portfolioContact.phone}
        </a>
      </address>
      <ul>
        {portfolioSocialLinks.map((socialLink) => (
          <li key={socialLink.label}>
            <ExternalLink href={socialLink.href}>
              {socialLink.label}
            </ExternalLink>
          </li>
        ))}
      </ul>
      <p>Thanks to</p>
      <ul>
        {FooterBuildStack.map((item) => (
          <li key={item.name}>
            <ExternalLink href={item.href}>{item.name}</ExternalLink>
          </li>
        ))}
      </ul>
      <p>Inspired from</p>
      <ul>
        {footerInspirations.map((item) => (
          <li key={item.name}>
            <ExternalLink href={item.href}>{item.name}</ExternalLink>
          </li>
        ))}
      </ul>
      <p>
        {portfolioContact.copyright}{" "}
        <ExternalLink href={sourceCodeHref}>Code</ExternalLink>
      </p>
    </footer>
  </>
)
