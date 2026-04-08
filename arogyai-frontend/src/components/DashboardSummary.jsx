const summaryCards = [
  { label: "Total Biomarkers Tracked", value: "18" },
  { label: "Critical Alerts", value: "2" },
  { label: "Recommendations Pending", value: "5" },
  { label: "Reports Generated", value: "12" },
]

export default function DashboardSummary() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Summary of your healthcare data and latest activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item) => (
          <article
            key={item.label}
            className="rounded-xl border border-border bg-card p-4"
          >
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-card-foreground">{item.value}</p>
          </article>
        ))}
      </div>
    </section>
  )
}