export default function Recommendations({ reports, analysis }) {
  const noReports = !reports?.length

  return (
    <section className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
          🩺
        </div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Medical Recommendations
        </h1>
      </div>

      {/* Empty State - No Reports */}
      {noReports ? (
        <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-sm">
          <span className="text-xl">📄</span>
          <p className="text-sm text-gray-600">
            No reports uploaded yet. Please upload your medical reports to receive personalized recommendations.
          </p>
        </div>

      ) : (analysis?.recommendations?.length ?? 0) === 0 ? (

        /* Waiting State */
        <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
          <span className="text-xl animate-pulse">⏳</span>
          <p className="text-sm text-blue-700">
            Reports uploaded successfully. Our AI is analyzing your data. Recommendations will be available shortly.
          </p>
        </div>

      ) : (

        /* Recommendations List */
        <ul className="grid gap-4">
          {(analysis?.recommendations ?? []).map((recommendation, index) => (
            
            <li
              key={`${recommendation}-${index}`}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-200"
            >
              {/* Icon */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600 font-semibold">
                ✓
              </div>

              {/* Content */}
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-800">
                  Recommendation {index + 1}
                </span>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {recommendation}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}