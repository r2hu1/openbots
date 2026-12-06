import Image from "next/image"

export default function DesktopSection() {
  return (
    <section className="border-t bg-muted/20 px-6 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              A computer for every agent
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              OpenBots provisions each agent with a sandboxed Linux desktop on
              Daytona. Watch tools run over noVNC.
            </p>

            <div className="mt-8 divide-y border-t border-b">
              <div className="py-4">
                <h4 className="text-sm font-medium">
                  Full virtual display and browser
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Agents click, type, scroll, take screenshots, and download
                  files inside a live graphical desktop.
                </p>
              </div>

              <div className="py-4">
                <h4 className="text-sm font-medium">
                  Human-in-the-loop takeover
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Agent hit a 2FA or Captcha challenge? Take direct mouse
                  control in noVNC, complete it, and click done.
                </p>
              </div>

              <div className="py-4">
                <h4 className="text-sm font-medium">
                  Isolated per-agent sandboxes
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Sandboxes are isolated per agent and pruned when the agent is
                  deleted.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border bg-card">
              <div className="border-b bg-muted/40 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                daytona-sandbox (novnc:6080)
              </div>
              <div className="overflow-hidden">
                <Image
                  src="/preview-vm.png"
                  alt="Cloud desktop live preview with noVNC"
                  width={1400}
                  height={880}
                  className="h-auto w-full scale-[1.025] object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
