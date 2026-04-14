import { motion } from "framer-motion"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Activity, AlertCircle, CheckCircle2, FileText, TrendingUp } from "lucide-react"

const noReportsMessage = "No reports yet, please submit to get dashboard insights."

const statIconMap = {
  biomarkers: Activity,
  alerts: AlertCircle,
  recommendations: CheckCircle2,
  reports: FileText,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  hover: { y: -5, transition: { duration: 0.2 } },
}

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
      label: "Total Biomarkers",
      value: analysis?.biomarkers?.length ?? 0,
      icon: "biomarkers",
      gradient: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
    },
    {
      label: "Critical Alerts",
      value: analysis?.summary?.criticalAlerts ?? 0,
      icon: "alerts",
      gradient: "from-red-500/20 to-pink-500/20",
      borderColor: "border-red-500/30",
    },
    {
      label: "Recommendations",
      value: analysis?.recommendations?.length ?? 0,
      icon: "recommendations",
      gradient: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30",
    },
    {
      label: "Reports Uploaded",
      value: reports.length,
      icon: "reports",
      gradient: "from-purple-500/20 to-indigo-500/20",
      borderColor: "border-purple-500/30",
    },
  ]

  const handleFiles = (event) => {
    const files = Array.from(event.target.files ?? [])
    onUploadReports(files)
    event.target.value = ""
  }

  const greetingName = user?.name || user?.email || "there"

  // Generate mock data for charts
  const biomarkerTrendData = (analysis?.biomarkers ?? []).slice(0, 5).map((item, idx) => ({
    name: item.name?.substring(0, 8) || `BM${idx + 1}`,
    value: parseFloat(item.value) || 0,
    range: item.normalRange || "N/A",
  }))

  const criticalityData = [
    { name: "Critical", value: analysis?.summary?.criticalAlerts ?? 0 },
    { name: "Warning", value: analysis?.summary?.warningAlerts ?? Math.max(1, (analysis?.biomarkers?.length ?? 0) - (analysis?.summary?.criticalAlerts ?? 0)) },
    { name: "Normal", value: Math.max(0, (analysis?.biomarkers?.length ?? 0) - (analysis?.summary?.criticalAlerts ?? 0) - 1) },
  ]

  const reportTimelineData = reports.map((report, idx) => ({
    name: `Report ${idx + 1}`,
    date: new Date(report.uploadedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    size: (report.size / 1024).toFixed(1),
  }))

  const colors = ["#ef4444", "#f97316", "#22c55e"]
  const chartColors = { critical: "#ef4444", warning: "#f97316", normal: "#10b981" }

  return (
    <section className="space-y-6">
      {/* Header */}
      <motion.div
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1 className="text-3xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Hello, {greetingName}! 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome to your personalized health dashboard
          </p>
        </div>
        <motion.label
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-blue-500/50 bg-linear-to-r from-blue-500/10 to-purple-500/10 px-6 py-3 text-sm font-semibold text-blue-600 hover:border-blue-500 hover:bg-linear-to-r hover:from-blue-500/20 hover:to-purple-500/20 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FileText size={18} />
          Upload Report (PDF)
          <input
            type="file"
            accept="application/pdf"
            multiple
            className="hidden"
            onChange={handleFiles}
            disabled={isUploading || isAnalyzing}
          />
        </motion.label>
      </motion.div>

      {/* Status Messages */}
      {(isUploading || isAnalyzing) && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-xl border border-blue-500/30 bg-linear-to-r from-blue-500/10 to-cyan-500/10 p-4 text-sm text-blue-700 flex items-center gap-3"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <FileText size={18} />
          </motion.div>
          {isUploading ? "Uploading reports..." : "Analyzing all reports with Gemini..."}
        </motion.div>
      )}

      {isFallback && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border border-amber-500/50 bg-linear-to-r from-amber-500/10 to-orange-500/10 p-4 text-sm text-amber-700 flex items-center gap-3"
        >
          <AlertCircle size={18} />
          Gemini is unavailable right now. Dashboard is using local analysis.
        </motion.div>
      )}

      {analysisError && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border border-red-500/30 bg-linear-to-r from-red-500/10 to-pink-500/10 p-4 text-sm text-red-600 flex items-center gap-3"
        >
          <AlertCircle size={18} />
          {analysisError}
        </motion.div>
      )}

      {/* Summary Overview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <TrendingUp size={20} className="text-blue-600" />
          Dashboard Overview
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {reports.length ? analysis?.summary?.overview ?? "Reports uploaded. Analysis is ready." : noReportsMessage}
        </p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {summaryCards.map((item, idx) => {
          const IconComponent = statIconMap[item.icon]
          return (
            <motion.article
              key={item.label}
              variants={cardVariants}
              whileHover="hover"
              className={`rounded-xl border-2 ${item.borderColor} bg-linear-to-br ${item.gradient} p-6 backdrop-blur-sm hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground font-medium">{item.label}</p>
                  <p className="mt-3 text-4xl font-bold text-foreground">{String(item.value)}</p>
                </div>
                <div className="text-blue-600/40">
                  <IconComponent size={32} />
                </div>
              </div>
            </motion.article>
          )
        })}
      </motion.div>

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
            <div className="mt-4">
              {biomarkerTrendData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={biomarkerTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#888" fontSize={12} />
                    <YAxis stroke="#888" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #4f46e5",
                        borderRadius: "8px",
                      }}
                      labelStyle={{ color: "#fff" }}
                    />
                    <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-sm text-muted-foreground">No biomarker data available</p>
              )}
            </div>
          )}
        </article>

        <article className="rounded-xl border border-border bg-card p-4 backdrop-blur-sm hover:shadow-lg transition-shadow">
          <h3 className="text-base font-semibold text-card-foreground flex items-center gap-2">
            <AlertCircle size={18} className="text-red-500" />
            Alert Status
          </h3>
          {reports.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              No reports yet, please submit to get alert insights.
            </p>
          ) : criticalityData.some(d => d.value > 0) ? (
            <div className="mt-4">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={criticalityData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {colors.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="mt-2 text-sm text-green-600">All biomarkers are within normal ranges! ✓</p>
          )}
        </article>
      </div>

      {/* Charts Section */}
      {reports.length > 0 && (
        <motion.div
          className="grid grid-cols-1 gap-4 lg:grid-cols-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {/* Top Biomarkers List */}
          <article className="rounded-xl border-2 border-green-500/30 bg-linear-to-br from-green-500/10 to-emerald-500/10 p-6 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
              <Activity size={20} className="text-green-600" />
              Top Biomarkers
            </h3>
            {(analysis?.biomarkers?.length ?? 0) === 0 ? (
              <p className="text-sm text-muted-foreground">
                Biomarkers will appear after analysis finishes.
              </p>
            ) : (
              <div className="space-y-3">
                {(analysis?.biomarkers ?? []).slice(0, 4).map((item, idx) => (
                  <motion.div
                    key={`${item.name}-${idx}`}
                    className="rounded-lg border border-green-500/20 bg-white/10 p-3 text-sm hover:bg-white/20 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-foreground">{item.name}</p>
                      <span className="text-xs px-2 py-1 bg-green-500/30 text-green-700 rounded-full">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.value} {item.unit} • Range: {item.normalRange}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </article>

          {/* Recommendations Preview */}
          <article className="rounded-xl border-2 border-purple-500/30 bg-linear-to-br from-purple-500/10 to-indigo-500/10 p-6 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
              <CheckCircle2 size={20} className="text-purple-600" />
              Recommendations
            </h3>
            {(analysis?.recommendations?.length ?? 0) === 0 ? (
              <p className="text-sm text-muted-foreground">
                Recommendations will appear after analysis finishes.
              </p>
            ) : (
              <ul className="space-y-2 text-sm">
                {(analysis?.recommendations ?? []).slice(0, 4).map((item, idx) => (
                  <motion.li
                    key={`${item}-${idx}`}
                    className="rounded-lg border border-purple-500/20 bg-white/10 p-3 text-foreground hover:bg-white/20 transition-colors flex items-start gap-2"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-purple-600 mt-1">→</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            )}
          </article>
        </motion.div>
      )}

      {/* Uploaded Reports */}
      {reports.length > 0 && (
        <motion.article
          className="rounded-xl border-2 border-blue-500/30 bg-linear-to-br from-blue-500/10 to-cyan-500/10 p-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
            <FileText size={20} className="text-blue-600" />
            Recent Uploads
          </h3>
          <div className="space-y-2">
            {reports.slice(-5).reverse().map((report, idx) => (
              <motion.div
                key={report.id}
                className="rounded-lg border border-blue-500/20 bg-white/10 p-3 text-sm hover:bg-white/20 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium text-foreground truncate">{report.name}</p>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {(report.size / 1024).toFixed(1)} KB
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(report.uploadedAt).toLocaleString()}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.article>
      )}
    </section>
  )
}