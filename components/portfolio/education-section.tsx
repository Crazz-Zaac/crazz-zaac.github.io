import { ArrowRight } from "lucide-react"

interface EducationItem {
  period: string
  degree: string
  institution: string
  institutionUrl?: string
  detail?: string
  link?: { label: string; href: string }
}

const EDUCATION: EducationItem[] = [
  {
    period: "2023 — 2026",
    degree: "MSc. Data Science",
    institution: "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)",
    institutionUrl: "https://www.fau.eu/",
    detail: "Thesis: Structured Extraction of Retrospective MIMIC-IV Studies",
    link: { label: "Read the thesis", href: "#research" },
  },
  {
    period: "2016 — 2020",
    degree: "BSc. Computer Science and Information Technology",
    institution: "Tribhuvan University",
    institutionUrl: "https://www.cab.edu.np/",
    detail: "First Division — 73.98% · Final year project: Nepali Number Plate Recognition using SVM",
    link: { label: "Read the project report", href: "#research" },
  },
]

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24" aria-label="Education">
      <h2 className="lg:hidden text-sm font-semibold tracking-normal text-foreground uppercase mb-8 sticky top-0 z-20 bg-background/80 backdrop-blur-sm py-4 -mx-6 px-6">
        Education
      </h2>
      <div className="flex flex-col gap-10">
        {EDUCATION.map((edu) => (
          <EducationCard key={edu.institution} {...edu} />
        ))}
      </div>
    </section>
  )
}

function EducationCard({
  period,
  degree,
  institution,
  institutionUrl,
  detail,
  link,
}: EducationItem) {
  return (
    <div className="group relative flex flex-col lg:flex-row gap-4 lg:gap-6 rounded-md p-4 -mx-4 transition-all duration-300 hover:bg-secondary/45 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]">
      <header className="shrink-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase lg:w-32 lg:pt-1">
        {period}
      </header>
      <div className="flex flex-col gap-1 flex-1">
        <h3 className="text-foreground font-medium leading-snug">{degree}</h3>
        {institutionUrl ? (
          <a
            href={institutionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            {institution}
          </a>
        ) : (
          <p className="text-sm text-muted-foreground">{institution}</p>
        )}
        {detail && (
          <p className="text-sm text-muted-foreground/80 leading-relaxed">{detail}</p>
        )}
        {link && (
          <a
            href={link.href}
            className="mt-1 inline-flex w-fit items-center gap-1 text-xs font-semibold text-primary/90 hover:text-primary transition-colors duration-200"
          >
            {link.label}
            <ArrowRight className="size-3.5" />
          </a>
        )}
      </div>
    </div>
  )
}
