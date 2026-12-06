import Image from "next/image"

export default function SchedulesSection() {
  return (
    <section className="border-t px-6 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="overflow-hidden rounded-lg border bg-card">
              <div className="border-b bg-muted/40 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
                trigger.dev (durable-cron)
              </div>
              <div className="overflow-hidden">
                <Image
                  src="/preview-schedules.png"
                  alt="Background schedules and triggers"
                  width={1400}
                  height={880}
                  className="h-auto w-full scale-[1.025] object-contain"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Scheduled background work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Schedule background jobs with timers, cron rules, and push
              notifications.
            </p>

            <div className="mt-8 divide-y border-t border-b">
              <div className="py-4">
                <h4 className="text-sm font-medium">
                  Recurring and delayed tasks
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  "Check GitHub PRs every weekday morning" or "Summarize news at
                  6pm."
                </p>
              </div>

              <div className="py-4">
                <h4 className="text-sm font-medium">
                  Web push notifications
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Receive push alerts on desktop and mobile when a background
                  workflow finishes.
                </p>
              </div>

              <div className="py-4">
                <h4 className="text-sm font-medium">
                  Survives server restarts
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Powered by Trigger.dev v4 so scheduled runs continue when
                  instances restart.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
