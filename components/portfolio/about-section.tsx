export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24" aria-label="About me">
      <h2 className="lg:hidden text-sm font-semibold tracking-normal text-foreground uppercase mb-8 sticky top-0 z-20 bg-background/80 backdrop-blur-sm py-4 -mx-6 px-6">
        About
      </h2>
      <div className="flex flex-col gap-5 text-muted-foreground leading-relaxed">
        <p>
          I am an MSc Data Science student at{" "}
          <span className="text-foreground font-medium">FAU Erlangen-Nürnberg</span>, focused on{" "}
          <span className="text-foreground font-medium">trustworthy machine learning</span> for
          clinical and scientific data. My master&apos;s thesis builds a fully local
          retrieval-augmented LLM pipeline to extract structured information from retrospective
          MIMIC-IV studies, with a strong emphasis on rigorous evaluation.
        </p>
        <p>
          Alongside my studies, I work as a Working Student in Data Science / Machine Learning at{" "}
          <span className="text-foreground font-medium">Primetals Technologies</span>, building
          time-series anomaly-detection and computer-vision workflows for industrial sensor data.
          I enjoy connecting research-oriented experimentation with production-minded engineering —
          LLMs and retrieval, time-series analysis, and reproducible ML systems. I believe in{" "}
          <span className="text-foreground font-medium italic">
            {'"Per aspera, ad astra"'}
          </span>{" "}
          - through hardships, to the stars.
        </p>
      </div>
    </section>
  )
}
