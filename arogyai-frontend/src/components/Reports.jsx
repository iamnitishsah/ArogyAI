export default function Reports({ reports, analysis, onUploadReports, onDeleteReport, isUploading, isAnalyzing }) {
  const handleFiles = (event) => {
    const files = Array.from(event.target.files ?? [])
    onUploadReports(files)
    event.target.value = ""
  }

  return (
    <section className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
            📄
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Medical Reports
          </h1>
        </div>

        {/* Upload Button */}
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl 
        bg-blue-500
        px-5 py-2.5 text-sm font-semibold text-white 
        shadow-md hover:shadow-lg 
        hover:from-blue-600 hover:to-indigo-700 
        active:scale-95 transition-all duration-200">
          
          📤 Upload Report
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

      {/* STATUS */}
      {(isUploading || isAnalyzing) && (
        <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700 shadow-sm">
          ⏳ {isUploading ? "Uploading reports..." : "Analyzing reports..."}
        </div>
      )}

      {/* EMPTY STATE */}
      {reports.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-sm">
          <div className="text-4xl mb-3">📂</div>
          <p className="text-sm text-gray-600">
            No reports uploaded yet. Upload your medical reports to get insights.
          </p>
        </div>
      ) : (
        <>
          {/* REPORT LIST */}
          <div className="space-y-4">
            {reports.map((report) => (
              <article
                key={report.id}
                className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition"
              >
                {/* LEFT */}
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                    📄
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {report.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(report.uploadedAt).toLocaleString()} • {(report.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>

                {/* DELETE BUTTON */}
                <button
                  type="button"
                  onClick={() => onDeleteReport(report.id)}
                  className="text-xs font-medium text-red-600 bg-red-50 px-3 py-1 rounded-md hover:bg-red-100 transition"
                  disabled={isUploading || isAnalyzing}
                >
                  Delete
                </button>
              </article>
            ))}
          </div>

          {/* AI INSIGHTS */}
          {(analysis?.reportInsights?.length ?? 0) > 0 && (
            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-100 text-green-600">
                  🧠
                </div>
                <h2 className="text-lg font-semibold text-gray-800">
                  AI Insights
                </h2>
              </div>

              {analysis.reportInsights.map((item, index) => (
                <article
                  key={`${item.reportName}-${index}`}
                  className="rounded-2xl border border-green-200 bg-green-50 p-5 shadow-sm"
                >
                  <p className="text-sm font-semibold text-gray-800">
                    {item.reportName}
                  </p>

                  <p className="text-xs text-gray-500">
                    {item.date}
                  </p>

                  <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}