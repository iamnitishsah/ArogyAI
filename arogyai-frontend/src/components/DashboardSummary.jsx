const noReportsMessage = "No reports yet, please submit to get dashboard insights."

export default function DashboardSummary({
  user,
  reports,
  analysis,
  onUploadReports,
  isUploading,
  isAnalyzing,
  analysisError,
}) {
  const isFallback = analysis?.source === "local-fallback"

  const summaryCards = [
    {
      label: "Total Biomarkers Tracked",
      value: analysis?.biomarkers?.length ?? 0,
    },
    {
      label: "Critical Alerts",
      value: analysis?.summary?.criticalAlerts ?? 0,
    },
    {
      label: "Recommendations",
      value: analysis?.recommendations?.length ?? 0,
    },
    {
      label: "Reports Uploaded",
      value: reports.length,
    },
  ]

  const handleFiles = (event) => {
    const files = Array.from(event.target.files ?? [])
    onUploadReports(files)
    event.target.value = ""
  }

  const greetingName = user?.name || user?.email || "there"

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Hello, {greetingName}</h1>
          <p className="text-sm text-muted-foreground">Dashboard summary of your healthcare data.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground hover:bg-accent hover:text-accent-foreground">
          Upload Report (PDF)
          <input
            type="file"
            accept="application/pdf"
            multiple
            className="hidden"
            onChange={handleFiles}
            disabled={isUploading || isAnalyzing}
          />
        </label>
      </div>

      {(isUploading || isAnalyzing) && (
        <p className="rounded-xl border border-border bg-card p-3 text-sm text-muted-foreground">
          {isUploading ? "Uploading reports..." : "Analyzing all reports with Gemini..."}
        </p>
      )}

      {isFallback && (
        <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-700">
          Gemini is unavailable right now, so the dashboard is using local analysis. Uploads, deletions, and report lists still work.
        </p>
      )}

      {analysisError && (
        <p className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {analysisError}
        </p>
      )}

      <div>
        <h2 className="text-lg font-semibold text-foreground">Dashboard</h2>
        <p className="text-sm text-muted-foreground">
          {reports.length ? analysis?.summary?.overview ?? "Reports uploaded. Analysis is ready." : noReportsMessage}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item) => (
          <article
            key={item.label}
            className="rounded-xl border border-border bg-card p-4"
          >
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-card-foreground">{String(item.value)}</p>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-border bg-card p-4">
          <h3 className="text-base font-semibold text-card-foreground">Top Biomarkers</h3>
          {reports.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              No reports yet, please submit to get biomarker insights.
            </p>
          ) : (analysis?.biomarkers?.length ?? 0) === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              Reports uploaded. Biomarkers will appear after analysis finishes.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {(analysis?.biomarkers ?? []).slice(0, 4).map((item, idx) => (
                <div key={`${item.name}-${idx}`} className="rounded-md border border-border p-2 text-sm">
                  <p className="font-medium text-card-foreground">
                    {item.name}: {item.value} {item.unit}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.status} • {item.normalRange}</p>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="rounded-xl border border-border bg-card p-4">
          <h3 className="text-base font-semibold text-card-foreground">Recommendations</h3>
          {reports.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              No reports yet, please submit to get personalized recommendations.
            </p>
          ) : (analysis?.recommendations?.length ?? 0) === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              Reports uploaded. Recommendations will appear after analysis finishes.
            </p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm text-card-foreground">
              {(analysis?.recommendations ?? []).slice(0, 4).map((item, idx) => (
                <li key={`${item}-${idx}`} className="rounded-md border border-border p-2">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>

      <article className="rounded-xl border border-border bg-card p-4">
        <h3 className="text-base font-semibold text-card-foreground">Uploaded Reports</h3>
        {reports.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">
            No reports yet, please submit to get complete dashboard updates.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            {reports.map((report) => (
              <div key={report.id} className="rounded-md border border-border p-2 text-sm">
                <p className="font-medium text-card-foreground">{report.name}</p>
                <p className="text-xs text-muted-foreground">
                  Uploaded on {new Date(report.uploadedAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </article>
    </section>
  )
}