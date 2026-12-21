import { FileText, ArrowUpRight } from "lucide-react"

interface ResearchItem {
  period: string
  kind: string
  title: string
  institution: string
  institutionUrl?: string
  description: string
  supervisors?: string
  tags: string[]
  documentUrl: string
}

const RESEARCH: ResearchItem[] = [
  {
    period: "2026",
    kind: "Master's Thesis",
    title: "Structured Extraction of Retrospective MIMIC-IV Studies",
    institution: "Biomedical Network Science Lab, FAU Erlangen-Nürnberg",
    institutionUrl: "https://www.bionets.tf.fau.de/",
    description:
      "A fully local retrieval-augmented LLM pipeline that extracts structured information — cohort selection, outcome definitions, model building and validation — from the full text of retrospective MIMIC-IV studies, making it possible to compare methodological trends and recurring gaps across a rapidly growing literature.",
    supervisors:
      "Supervised by Dr. Christel Sirocchi, Prof. Dr. David B. Blumenthal and Prof. Dr. Andreas Kist",
    tags: ["LLM", "RAG", "Information Extraction", "MIMIC-IV", "Clinical NLP"],
    documentUrl:
      "https://drive.google.com/file/d/17164yczT5Tp7AzJIb2v5SaG2zbZNa7yi/view",
  },
  {
    period: "2026",
    kind: "Master's Project",
    title: "Investigating Informative Missingness in Time Series Laboratory Data",
    institution: "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)",
    institutionUrl: "https://www.fau.eu/",
    description:
      "A machine-learning pipeline testing whether missingness in irregularly sampled EHR laboratory data carries clinical signal rather than noise. Evaluated the predictive value of observed values (X), masking vectors (M) and temporal gaps (Δ) across five models, for both clinical targets and demographic attributes.",
    tags: ["EHR", "Time Series", "Missing Data", "Machine Learning"],
    documentUrl:
      "https://drive.google.com/file/d/1ZwjsVThtM2K01F8O4dCd6QiPDqEA7Xn-/view",
  },
  {
    period: "2021",
    kind: "Bachelor's Final Year Project",
    title: "Nepali Number Plate Recognition using Support Vector Machine (SVM)",
    institution: "Tribhuvan University — College of Applied Business",
    institutionUrl: "https://www.cab.edu.np/",
    description:
      "Detection and recognition of Nepali vehicle number plates: plate localisation, character segmentation, and classification of Devanagari characters with a support vector machine. Built as a four-person team project.",
    tags: ["Computer Vision", "SVM", "OCR", "Image Processing"],
    documentUrl:
      "https://drive.google.com/file/d/1NshexEDYyWxjsUoZM2TLwJqW5JclJ96f/view",
  },
]

export function ResearchSection() {
  return (
    <section id="research" className="scroll-mt-24" aria-label="Research and academic work">
      <h2 className="lg:hidden text-sm font-semibold tracking-normal text-foreground uppercase mb-8 sticky top-0 z-20 bg-background/80 backdrop-blur-sm py-4 -mx-6 px-6">
        Research & Theses
      </h2>
      <div className="flex flex-col gap-10">
        {RESEARCH.map((item) => (
          <ResearchCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  )
}

function ResearchCard({
  period,
  kind,
  title,
  institution,
  institutionUrl,
  description,
  supervisors,
  tags,
  documentUrl,
}: ResearchItem) {
  return (
    <div className="group relative flex flex-col lg:flex-row gap-4 lg:gap-6 rounded-md p-4 -mx-4 transition-all duration-300 hover:bg-secondary/45 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]">
      <header className="shrink-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase lg:w-32 lg:pt-1">
        {period}
      </header>
      <div className="flex flex-col gap-2 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">{kind}</p>
        <h3 className="text-foreground font-medium leading-snug">
          <a
            href={documentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-1 hover:text-primary transition-colors duration-200"
          >
            {title}
            <ArrowUpRight className="size-3.5 mt-1 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </h3>
        {institutionUrl ? (
          <a
            href={institutionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 w-fit"
          >
            {institution}
          </a>
        ) : (
          <p className="text-sm text-muted-foreground">{institution}</p>
        )}
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        {supervisors && (
          <p className="text-xs text-muted-foreground/70 leading-relaxed">{supervisors}</p>
        )}
        <ul className="flex flex-wrap gap-2 mt-2" aria-label="Topics">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
            >
              {tag}
            </li>
          ))}
        </ul>
        <a
          href={documentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-fit items-center gap-2 rounded-md border border-border/80 bg-background/40 px-3 py-1.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/35 hover:text-primary"
        >
          <FileText className="size-3.5" />
          Read the PDF
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  )
}
