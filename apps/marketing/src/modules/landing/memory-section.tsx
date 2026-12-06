import Image from "next/image"

export default function MemorySection() {
  return (
    <section className="border-t bg-muted/20 px-6 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Agents that remember your guidelines
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Agents store context across threads so you do not have to repeat
              instructions. Search and inspect saved memories anytime.
            </p>

            <div className="mt-8 divide-y border-t border-b">
              <div className="py-4">
                <h4 className="text-sm font-medium">
                  Automatic memory retention
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Agents store project constraints, credential preferences, and
                  user preferences.
                </p>
              </div>

              <div className="py-4">
                <h4 className="text-sm font-medium">In-chat memory sheet</h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Open the Memory Sheet from the conversation header to audit,
                  search, and delete individual memories.
                </p>
              </div>

              <div className="py-4">
                <h4 className="text-sm font-medium">
                  Semantic search and recall
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Uses search_memory and get_chat_history to resume tasks across
                  days.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border bg-card">
              <div className="border-b bg-muted/40 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                agent-memory-sheet
              </div>
              <div className="overflow-hidden">
                <Image
                  src="/preview-memory.png"
                  alt="Agent memory management sheet"
                  width={1400}
                  height={880}
                  className="h-auto w-full scale-[1.025] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
