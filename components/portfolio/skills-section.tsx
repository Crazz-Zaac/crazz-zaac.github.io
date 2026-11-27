import { SkillIcon, icons } from "@/components/icons/skill-icons"

const SKILL_GROUPS = [
  {
    category: "Programming",
    items: ["Python", "SQL", "Bash", "LaTeX"],
  },
  {
    category: "Machine Learning",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "Hugging Face", "OpenCV"],
  },
  {
    category: "LLMs & Retrieval",
    items: ["Ollama", "Qdrant", "BM25", "Dense Retrieval", "RAGAS", "Langdock"],
  },
  {
    category: "Data & Time Series",
    items: ["MIMIC-IV", "HL7 FHIR", "Time Series", "Anomaly Detection", "STUMPY", "SAX", "Missing-Data Analysis"],
  },
  {
    category: "ML Systems",
    items: ["Docker", "Apptainer", "Slurm (HPC)", "Git", "GitHub Actions", "GitLab CI/CD", "FastAPI", "Flask", "Streamlit", "Label Studio"],
  },
  {
    category: "Languages",
    items: ["English (C1)", "German (B1)", "Nepali (Native)"],
  },
]

export function SkillsGrid() {
  return (
    <div className="flex flex-col gap-6 mt-6 mb-2">
      {SKILL_GROUPS.map(({ category, items }) => (
        <div key={category}>
          <h4 className="text-xs font-semibold tracking-normal text-muted-foreground uppercase mb-3">
            {category}
          </h4>
          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-2.5 py-1 text-xs text-secondary-foreground transition-colors duration-200 hover:border-primary/50 hover:text-primary"
              >
                {icons[item] && <SkillIcon name={item} className="size-3.5 shrink-0" />}
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
