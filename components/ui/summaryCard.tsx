import { CheckCircle, List, MessageSquare } from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export interface SummaryCardProps {
  headline: string
  context: string
  discussionPoints: string
  takeaways: string
}

function toListItems(value: string) {
  return value
    .split(/\r?\n/)
    .map((item) => item.replace(/^\s*[-*•]\s*/, "").trim())
    .filter(Boolean)
}

function SummarySection({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MessageSquare
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex gap-3">
      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon aria-hidden="true" className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        <div className="mt-2 text-sm leading-6 text-muted-foreground">{children}</div>
      </div>
    </section>
  )
}

export function SummaryCard({
  headline,
  context,
  discussionPoints,
  takeaways,
}: SummaryCardProps) {
  const discussionItems = toListItems(discussionPoints)
  const takeawayItems = toListItems(takeaways)

  return (
    <Card className="w-full max-w-2xl border-border/70 shadow-sm">
      <CardHeader className="border-b border-border/70 bg-muted/20 px-5 py-5 sm:px-6 sm:py-6">
        <CardTitle className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
          {headline}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 px-5 py-5 sm:px-6 sm:py-6">
        <SummarySection icon={MessageSquare} title="Context">
          <p>{context}</p>
        </SummarySection>

        <SummarySection icon={List} title="Discussion">
          <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-muted-foreground">
            {discussionItems.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </SummarySection>

        <SummarySection icon={CheckCircle} title="Takeaways">
          <ul className="flex flex-col gap-2">
            {takeawayItems.map((item, index) => (
              <li key={`${item}-${index}`} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/60" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SummarySection>
      </CardContent>
    </Card>
  )
}

export default SummaryCard
