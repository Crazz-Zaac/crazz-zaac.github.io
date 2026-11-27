import { ArrowUpRight } from "lucide-react"

interface ExperienceItem {
  period: string
  title: string
  company: string
  companyUrl?: string
  description: string
  skills: string[]
}

const EXPERIENCES: ExperienceItem[] = [
  {
    period: "Dec 2024 — Present",
    title: "Working Student — Data Science / Machine Learning",
    company: "Primetals Technologies",
    companyUrl: "https://www.primetals.com/",
    description:
      "Building data-science workflows for computer vision and time-series analytics on industrial sensor data. Benchmarked anomaly-detection methods across 35+ open time-series datasets and designed a two-stage motif search (SAX candidate filtering, then exact STUMPY matching) for an in-house real-time anomaly-detection system.",
    skills: ["Python", "Time Series", "Anomaly Detection", "STUMPY", "Computer Vision"],
  },
  {
    period: "May 2024 — Jan 2025",
    title: "Working Student",
    company: "Forschungszentrum Jülich (HIERN)",
    companyUrl: "https://www.fz-juelich.de/en",
    description:
      "Developed an inventory and privilege-management system for laboratory experiments, with controlled user access and automated database backups. Connected JupyterHub to the experiment database (MySQL) so researchers could submit, replicate, and track experiments.",
    skills: ["Python", "MySQL", "JupyterHub", "Database Design"],
  },
  {
    period: "Jul 2021 — Oct 2021",
    title: "Data Science Intern",
    company: "Wiseyak Inc.",
    description:
      "Wrote graph queries (GraphQL/DQL) on HL7 FHIR data for the clinical dashboard and automated discharge-summary reports of WiseMD, an AI-supported electronic medical records platform. Implemented follow-up classification logic in Clojure.",
    skills: ["GraphQL", "DQL", "HL7 FHIR", "Clojure"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24" aria-label="Work experience">
      <h2 className="lg:hidden text-sm font-semibold tracking-normal text-foreground uppercase mb-8 sticky top-0 z-20 bg-background/80 backdrop-blur-sm py-4 -mx-6 px-6">
        Experience
      </h2>
      <div className="flex flex-col gap-12">
        {EXPERIENCES.map((exp) => (
          <ExperienceCard key={`${exp.company}-${exp.period}`} {...exp} />
        ))}
      </div>
    </section>
  )
}

function ExperienceCard({
  period,
  title,
  company,
  companyUrl,
  description,
  skills,
}: ExperienceItem) {
  return (
    <div className="group relative flex flex-col lg:flex-row gap-4 lg:gap-6 rounded-md p-4 -mx-4 transition-all duration-300 hover:bg-secondary/45 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]">
      <header className="shrink-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase lg:w-32 lg:pt-1">
        {period}
      </header>
      <div className="flex flex-col gap-2 flex-1">
        <h3 className="text-foreground font-medium leading-snug">
          {title} &middot;{" "}
          {companyUrl ? (
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 hover:text-primary transition-colors duration-200"
            >
              {company}
              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ) : (
            <span>{company}</span>
          )}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        <ul className="flex flex-wrap gap-2 mt-2" aria-label="Technologies used">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
