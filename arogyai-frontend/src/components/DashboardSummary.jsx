export default function DashboardSummary({
  user,
  reports,
  analysis,
  onUploadReports,
  isUploading,
  isAnalyzing,
  analysisError,
}) {
  const isFallback = analysis?.source === "local-fallback";

  const summaryCards = [
    {
      label: "Total Biomarkers",
      value: analysis?.biomarkers?.length ?? 0,
      color: "text-blue-600",
      bg: "bg-blue-50",
      icon: "🧪",
    },
    {
      label: "Critical Alerts",
      value: analysis?.summary?.criticalAlerts ?? 0,
      color: "text-red-600",
      bg: "bg-red-50",
      icon: "⚠️",
    },
    {
      label: "Recommendations",
      value: analysis?.recommendations?.length ?? 0,
      color: "text-green-600",
      bg: "bg-green-50",
      icon: "💊",
    },
    {
      label: "Reports",
      value: reports.length,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      icon: "📄",
    },
  ];

  const handleFiles = (event) => {
    const files = Array.from(event.target.files ?? []);
    onUploadReports(files);
    event.target.value = "";
  };

  const greetingName = user?.name || user?.email || "there";

  return (
    <section className="space-y-8">

      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">
            Hello, {greetingName} 👋
          </h1>
          <p className="text-sm text-gray-500">
            Here’s your health dashboard overview
          </p>
        </div>

        {/* Upload Button */}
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

      {/* STATUS MESSAGES */}
      {(isUploading || isAnalyzing) && (
        <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700 shadow-sm">
          ⏳ {isUploading ? "Uploading reports..." : "Analyzing reports..."}
        </div>
      )}

      {isFallback && (
        <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-700 shadow-sm">
          ⚠️ Using fallback analysis (Gemini unavailable)
        </div>
      )}

      {analysisError && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700 shadow-sm">
          ❌ {analysisError}
        </div>
      )}

{/* DASHBOARD OVERVIEW */}
<div className="rounded-2xl border border-blue-100 bg-linear-to-r from-blue-50 to-white p-5 shadow-sm">

  {/* Header */}
  <div className="flex items-center gap-3 mb-3">
    <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
      📊
    </div>
    <h2 className="text-lg font-semibold text-gray-800">
      Health Overview
    </h2>
  </div>

  {/* Content */}
  <p className="text-sm text-gray-600 leading-relaxed">
    {reports.length
      ? (analysis?.summary?.overview ??
        "Your reports have been uploaded successfully. Analysis results are ready.")
      : "Upload your medical reports to get a personalized health overview and insights."}
  </p>

  {/* Optional subtle divider */}
  <div className="mt-4 h-px w-full bg-blue-100"></div>

  {/* Footer hint */}
  <p className="mt-3 text-xs text-blue-500">
    AI-generated summary based on your uploaded reports
  </p>
</div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-lg ${item.bg}`}>
                {item.icon}
              </div>
              <span className={`text-2xl font-bold ${item.color}`}>
                {item.value}
              </span>
            </div>

            <p className="mt-3 text-sm text-gray-500">{item.label}</p>
          </div>
        ))}
      </div>

      {/* BIOMARKERS + RECOMMENDATIONS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* BIOMARKERS */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            🧪 Top Biomarkers
          </h3>

          {reports.length === 0 ? (
            <p className="text-sm text-gray-500">
              Upload reports to view biomarkers.
            </p>
          ) : (analysis?.biomarkers?.length ?? 0) === 0 ? (
            <p className="text-sm text-gray-500">
              Analysis in progress...
            </p>
          ) : (
            <div className="space-y-3">
              {(analysis?.biomarkers ?? []).slice(0, 4).map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex justify-between items-center rounded-lg border border-gray-100 p-3 bg-gray-50"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.normalRange}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-800">
                      {item.value} {item.unit}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RECOMMENDATIONS */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            💊 Recommendations
          </h3>

          {reports.length === 0 ? (
            <p className="text-sm text-gray-500">
              Upload reports to receive recommendations.
            </p>
          ) : (analysis?.recommendations?.length ?? 0) === 0 ? (
            <p className="text-sm text-gray-500">
              Analysis in progress...
            </p>
          ) : (
            <ul className="space-y-3">
              {(analysis?.recommendations ?? [])
                .slice(0, 4)
                .map((item, idx) => (
                  <li
                    key={`${item}-${idx}`}
                    className="flex gap-3 rounded-lg border border-gray-100 bg-gray-50 p-3"
                  >
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>

      {/* REPORTS */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          📄 Uploaded Reports
        </h3>

        {reports.length === 0 ? (
          <p className="text-sm text-gray-500">
            No reports uploaded yet.
          </p>
        ) : (
          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="flex justify-between items-center rounded-lg border border-gray-100 p-3 bg-gray-50 hover:bg-gray-100 transition"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {report.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(report.uploadedAt).toLocaleString()}
                  </p>
                </div>

                {/* <span className="text-xs text-blue-600 font-medium">
                  View
                </span> */}
              </div>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}