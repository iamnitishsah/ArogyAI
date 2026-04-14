export default function Biomarkers({ reports, analysis }) {
  const noReports = !reports?.length

  return (
    <section className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
          🧪
        </div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Biomarker Analysis
        </h1>
      </div>

      {/* NO REPORTS */}
      {noReports ? (
        <div className="flex flex-col items-center justify-center text-center rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-sm">
          <div className="text-4xl mb-3">📂</div>
          <p className="text-sm text-gray-600">
            No reports uploaded yet. Upload reports to view biomarker insights.
          </p>
        </div>

      ) : (analysis?.biomarkers?.length ?? 0) === 0 ? (

        /* WAITING STATE */
        <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700 shadow-sm">
          ⏳ Biomarker analysis in progress...
        </div>

      ) : (

        /* BIOMARKER GRID */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {(analysis?.biomarkers ?? []).map((item, index) => {

            // 🔥 Dynamic status color (important UX upgrade)
            const statusColor =
              item.status?.toLowerCase().includes("high") ||
              item.status?.toLowerCase().includes("low")
                ? "text-red-600 bg-red-50"
                : "text-green-600 bg-green-50"

            return (
              <article
                key={`${item.name}-${index}`}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition"
              >

                {/* HEADER */}
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-800">
                    {item.name}
                  </p>

                  {/* STATUS BADGE */}
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor}`}>
                    {item.status}
                  </span>
                </div>

                {/* VALUE */}
                <p className="mt-3 text-2xl font-bold text-gray-800">
                  {item.value}{" "}
                  <span className="text-sm font-medium text-gray-500">
                    {item.unit}
                  </span>
                </p>

                {/* NORMAL RANGE */}
                <p className="text-xs text-gray-500 mt-1">
                  Normal: {item.normalRange}
                </p>

                {/* NOTE */}
                {item.note && (
                  <div className="mt-3 rounded-lg bg-gray-50 p-3">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}