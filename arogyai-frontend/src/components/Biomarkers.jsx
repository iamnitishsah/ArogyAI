import { motion } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { Activity, Zap, AlertTriangle } from "lucide-react"

export default function Biomarkers({ reports, analysis }) {
  const noReports = !reports?.length

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    hover: { y: -5, transition: { duration: 0.2 } },
  }

  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase() || ""
    if (statusLower.includes("critical")) return "#ef4444"
    if (statusLower.includes("warning")) return "#f97316"
    if (statusLower.includes("high")) return "#f97316"
    return "#10b981"
  }

  const getStatusIcon = (status) => {
    const statusLower = status?.toLowerCase() || ""
    if (statusLower.includes("critical")) return AlertTriangle
    if (statusLower.includes("warning")) return Zap
    return Activity
  }

  const chartData = (analysis?.biomarkers ?? []).map((item) => ({
    name: item.name,
    value: parseFloat(item.value) || 0,
    status: item.status,
  }))

  return (
    <section className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
          <Activity size={32} className="text-blue-600" />
          Biomarkers
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Track and monitor your health biomarkers over time
        </p>
      </motion.div>

      {noReports ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border-2 border-amber-500/30 bg-linear-to-r from-amber-500/10 to-orange-500/10 p-6 text-sm text-amber-700 flex items-center gap-3"
        >
          <AlertTriangle size={20} />
          No reports yet, please submit to get biomarker insights.
        </motion.p>
      ) : (analysis?.biomarkers?.length ?? 0) === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border-2 border-blue-500/30 bg-linear-to-r from-blue-500/10 to-cyan-500/10 p-6 text-sm text-blue-700 flex items-center gap-3"
        >
          <Zap size={20} />
          Reports uploaded, but no biomarkers are available yet. Please wait for analysis.
        </motion.p>
      ) : (
        <>
          {/* Chart View */}
          {chartData.length > 0 && (
            <motion.div
              className="rounded-xl border-2 border-blue-500/30 bg-linear-to-br from-blue-500/10 to-cyan-500/10 p-6 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-lg font-semibold text-foreground mb-4">Biomarker Values Overview</h2>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#888" fontSize={12} angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#888" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #4f46e5",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                  />
                  <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} shape={<CustomBar />}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getStatusColor(entry.status)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          )}

          {/* Grid of Biomarkers */}
          <motion.div
            className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {(analysis?.biomarkers ?? []).map((item, index) => {
              const IconComponent = getStatusIcon(item.status)
              const statusColor = getStatusColor(item.status)
              const isAbnormal = !item.status?.toLowerCase().includes("normal")

              return (
                <motion.article
                  key={`${item.name}-${index}`}
                  variants={cardVariants}
                  whileHover="hover"
                  className={`rounded-xl border-2 p-6 backdrop-blur-sm hover:shadow-lg transition-all ${
                    isAbnormal
                      ? "border-red-500/30 bg-linear-to-br from-red-500/10 to-pink-500/10"
                      : "border-green-500/30 bg-linear-to-br from-green-500/10 to-emerald-500/10"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                        {item.name}
                      </p>
                      <p className="mt-2 text-3xl font-bold text-foreground">
                        {item.value}
                        <span className="text-lg text-muted-foreground ml-1">{item.unit}</span>
                      </p>
                    </div>
                    <motion.div
                      animate={{ rotate: isAbnormal ? [0, 10, -10, 0] : 0 }}
                      transition={{
                        duration: isAbnormal ? 1 : 0,
                        repeat: isAbnormal ? Infinity : 0,
                        repeatDelay: 3,
                      }}
                      style={{ color: statusColor }}
                    >
                      <IconComponent size={28} />
                    </motion.div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: `${statusColor}20`,
                          color: statusColor,
                          border: `1px solid ${statusColor}80`,
                        }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Normal Range:</span>
                      <span className="font-medium text-foreground">{item.normalRange}</span>
                    </div>
                  </div>

                  {item.note && (
                    <motion.p
                      className="mt-4 text-xs text-muted-foreground bg-white/10 p-3 rounded-lg"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      💡 {item.note}
                    </motion.p>
                  )}
                </motion.article>
              )
            })}
          </motion.div>
        </>
      )}
    </section>
  )
}

function CustomBar(props) {
  return <rect {...props} />
}