export default function Reports({ reports, analysis, onUploadReports, onDeleteReport, isUploading, isAnalyzing }) {
  const handleFiles = (event) => {
    const files = Array.from(event.target.files ?? [])
    onUploadReports(files)
    event.target.value = ""
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-foreground">Reports</h1>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl 
bg-blue-500 
px-5 py-2.5 text-sm font-semibold text-white 
shadow-md hover:shadow-lg 
hover:from-blue-600 hover:to-indigo-700 
active:scale-95 transition-all duration-200">
          📤 Upload Report (PDF)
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
          {isUploading ? "Uploading reports..." : "Analyzing reports with Gemini..."}
        </p>
      )}

      {reports.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          No reports yet, please submit to get report insights.
        </p>
      ) : (
        <>
          <div className="space-y-3">
            {reports.map((report) => (
              <article key={report.id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">{report.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Uploaded on {new Date(report.uploadedAt).toLocaleString()} • {(report.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteReport(report.id)}
                    className="rounded-md border border-border px-3 py-1 text-xs font-medium text-card-foreground hover:bg-accent hover:text-accent-foreground"
                    disabled={isUploading || isAnalyzing}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>

          {(analysis?.reportInsights?.length ?? 0) > 0 && (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-foreground">AI Insights</h2>
              {analysis.reportInsights.map((item, index) => (
                <article key={`${item.reportName}-${index}`} className="rounded-xl border border-border bg-card p-4">
                  <p className="text-sm font-medium text-card-foreground">{item.reportName}</p>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                  <p className="mt-2 text-sm text-card-foreground">{item.summary}</p>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}