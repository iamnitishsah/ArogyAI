export default function Recommendations({ reports, analysis }) {
  const noReports = !reports?.length

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-foreground">Recommendations</h1>

      {noReports ? (
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          No reports yet, please submit to get recommendations.
        </p>
      ) : (analysis?.recommendations?.length ?? 0) === 0 ? (
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          Reports uploaded, but recommendations are not available yet. Please wait for analysis.
        </p>
      ) : (
        <ul className="space-y-3">
          {(analysis?.recommendations ?? []).map((recommendation, index) => (
            <li key={`${recommendation}-${index}`} className="rounded-xl border border-border bg-card p-4 text-sm text-card-foreground">
              {recommendation}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}