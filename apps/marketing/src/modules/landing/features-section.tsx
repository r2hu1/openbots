import Image from "next/image"

const FEATURE_CARDS = [
  {
    title: "Cloud desktop and browser",
    description:
      "Every agent runs in a dedicated Daytona cloud sandbox with noVNC streaming, computer use, and human-in-the-loop browser takeover.",
    image: "/preview-vm.png",
    alt: "Cloud VM desktop preview",
  },
  {
    title: "Artifacts and document viewer",
    description:
      "OpenBots renders HTML/CSS prototypes, PDF/DOCX viewers, spreadsheets, and Mermaid diagrams.",
    image: "/preview-artifacts.png",
    alt: "Interactive artifacts preview",
  },
  {
    title: "Persistent agent memory",
    description:
      "Agents retain context, user habits, and project guidelines across threads with scoped search.",
    image: "/preview-memory.png",
    alt: "Persistent memory sheet",
  },
  {
    title: "Background schedules and alerts",
    description:
      "Cron schedules run in the background, survive server restarts, and send Web Push alerts.",
    image: "/preview-schedules.png",
    alt: "Durable schedules preview",
  },
  {
    title: "Streaming chat workspace",
    description:
      "Work in a chat interface with activity streams, multi-image uploads, and reactions.",
    image: "/preview-chat.png",
    alt: "Conversational chat workspace",
  },
  {
    title: "SaaS integrations and models",
    description:
      "Connect Composio, GitHub, Slack, Notion, and custom MCP tools. Switch between Gemini, Claude, OpenAI, and OpenRouter per agent.",
    image: "/preview-connections.png",
    alt: "SaaS integrations preview",
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
            Built for real work
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            OpenBots gives AI models cloud computers, persistent memory, and
            background schedules.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 border-t border-l md:grid-cols-2">
          {FEATURE_CARDS.map((card) => (
            <div
              key={card.title}
              className="group flex flex-col justify-between border-r border-b bg-background p-8 transition-colors hover:bg-muted/20"
            >
              <div>
                <h3 className="text-lg font-medium tracking-tight">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
              </div>

              <div className="mt-8 overflow-hidden rounded-md border bg-muted/20">
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={1200}
                  height={800}
                  className="h-auto w-full scale-[1.025] object-contain transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
