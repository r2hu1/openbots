import Image from "next/image"

const ARTIFACT_TYPES = [
  {
    title: "Interactive web sandbox",
    desc: "Runs HTML, CSS, JavaScript, and Tailwind inside an isolated frame.",
  },
  {
    title: "Multi-page PDF viewer",
    desc: "Built with pdfjs-dist canvas fallback with zoom, fit-width, and printing.",
  },
  {
    title: "Word and spreadsheets",
    desc: "In-app parsing for Microsoft Word (.docx) and spreadsheets (.xlsx, .csv).",
  },
  {
    title: "Mermaid and vector SVGs",
    desc: "Renders architecture diagrams, entity charts, and scalable vector illustrations.",
  },
]

export default function ArtifactsSection() {
  return (
    <section className="border-t px-6 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="flex flex-col gap-6">
              <div className="overflow-hidden rounded-lg border bg-card">
                <div className="border-b bg-muted/40 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                  inline-preview.svg
                </div>
                <div className="overflow-hidden">
                  <Image
                    src="/preview-artifacts-inline.png"
                    alt="Inline artifact preview"
                    width={1200}
                    height={800}
                    className="h-auto w-full scale-[1.025] object-contain"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border bg-card">
                <div className="border-b bg-muted/40 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                  artifact-drawer.tsx
                </div>
                <div className="overflow-hidden">
                  <Image
                    src="/preview-artifacts.png"
                    alt="Expanded full artifact preview"
                    width={1200}
                    height={800}
                    className="h-auto w-full scale-[1.025] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Code and rich documents
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Dashboards, slide decks, and reports render in the timeline with
              side sheets and exports.
            </p>

            <div className="mt-8 divide-y border-t border-b">
              {ARTIFACT_TYPES.map((item) => (
                <div key={item.title} className="py-4">
                  <h4 className="text-sm font-medium">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
