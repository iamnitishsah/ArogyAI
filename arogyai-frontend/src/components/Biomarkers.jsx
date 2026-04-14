export default function Biomarkers({ reports, analysis }) {
  const noReports = !reports?.length

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-foreground">Biomarkers</h1>

      {noReports ? (
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          No reports yet, please submit to get biomarker insights.
        </p>
      ) : (analysis?.biomarkers?.length ?? 0) === 0 ? (
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          Reports uploaded, but no biomarkers are available yet. Please wait for analysis.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {(analysis?.biomarkers ?? []).map((item, index) => (
            <article key={`${item.name}-${index}`} className="rounded-xl border border-border bg-card p-4">
              <p className="text-sm font-medium text-card-foreground">{item.name}</p>
              <p className="mt-1 text-xl font-semibold text-card-foreground">
                {item.value} {item.unit}
              </p>
              <p className="text-xs text-muted-foreground">Normal range: {item.normalRange}</p>
              <p className="mt-2 text-xs text-muted-foreground">Status: {item.status}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}