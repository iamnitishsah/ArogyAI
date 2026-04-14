import { motion } from "framer-motion"
import { CheckCircle2, Lightbulb, AlertCircle, Heart, Apple, Zap } from "lucide-react"

const getRecommendationIcon = (text) => {
  const textLower = text?.toLowerCase() || ""
  if (textLower.includes("exercise") || textLower.includes("activity") || textLower.includes("workout"))
    return Zap
  if (textLower.includes("diet") || textLower.includes("food") || textLower.includes("eating"))
    return Apple
  if (textLower.includes("drink") || textLower.includes("water") || textLower.includes("hydrate"))
    return Heart
  if (textLower.includes("sleep") || textLower.includes("rest") || textLower.includes("medical"))
    return AlertCircle
  return Lightbulb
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

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  hover: {
    x: 10,
    transition: { duration: 0.2 },
  },
}

export default function Recommendations({ reports, analysis }) {
  const noReports = !reports?.length

  return (
    <section className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent flex items-center gap-2">
          <CheckCircle2 size={32} className="text-emerald-600" />
          Personalized Recommendations
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Expert-suggested actions tailored to your health profile
        </p>
      </motion.div>

      {noReports ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border-2 border-amber-500/30 bg-linear-to-r from-amber-500/10 to-orange-500/10 p-8 text-center"
        >
          <p className="text-sm text-amber-700 flex items-center justify-center gap-2">
            <AlertCircle size={20} />
            No reports yet, please submit to get recommendations.
          </p>
        </motion.div>
      ) : (analysis?.recommendations?.length ?? 0) === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border-2 border-blue-500/30 bg-linear-to-r from-blue-500/10 to-cyan-500/10 p-8 text-center"
        >
          <p className="text-sm text-blue-700 flex items-center justify-center gap-2">
            <Zap size={20} />
            Reports uploaded, but recommendations are not available yet. Please wait for analysis.
          </p>
        </motion.div>
      ) : (
        <motion.div
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {(analysis?.recommendations ?? []).map((recommendation, index) => {
            const IconComponent = getRecommendationIcon(recommendation, index)
            const colors = [
              "from-blue-500/20 to-cyan-500/20",
              "from-emerald-500/20 to-teal-500/20",
              "from-purple-500/20 to-indigo-500/20",
              "from-pink-500/20 to-rose-500/20",
              "from-yellow-500/20 to-orange-500/20",
              "from-red-500/20 to-pink-500/20",
            ]
            const borderColors = [
              "border-blue-500/30",
              "border-emerald-500/30",
              "border-purple-500/30",
              "border-pink-500/30",
              "border-yellow-500/30",
              "border-red-500/30",
            ]
            const colorIndex = index % colors.length

            return (
              <motion.div
                key={`${recommendation}-${index}`}
                variants={itemVariants}
                whileHover="hover"
                className={`rounded-xl border-2 ${borderColors[colorIndex]} bg-linear-to-r ${colors[colorIndex]} p-5 backdrop-blur-sm hover:shadow-lg transition-shadow group`}
              >
                <div className="flex gap-4 items-start">
                  <motion.div
                    className="shrink-0 mt-1"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 group-hover:bg-white/30 transition-colors">
                      <IconComponent size={20} className="text-foreground" />
                    </div>
                  </motion.div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground leading-relaxed">
                      {recommendation}
                    </p>
                    <motion.div
                      className="mt-2 inline-block"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <span className="text-xs px-2 py-1 bg-white/20 rounded-full text-muted-foreground">
                        💡 Tip
                      </span>
                    </motion.div>
                  </div>

                  <motion.div
                    className="shrink-0"
                    initial={{ opacity: 0, x: 10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                  >
                    <CheckCircle2 size={20} className="text-green-500" />
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      )}

      {/* Summary Card */}
      {!noReports && (analysis?.recommendations?.length ?? 0) > 0 && (
        <motion.div
          className="rounded-xl border-2 border-indigo-500/30 bg-linear-to-br from-indigo-500/10 to-purple-500/10 p-6 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
            <Heart size={20} className="text-red-500" />
            Health Action Plan
          </h3>
          <p className="text-sm text-muted-foreground">
            You have <span className="font-bold text-foreground">{analysis?.recommendations?.length ?? 0}</span> personalized recommendations. 
            Start with the top recommendations and track your progress to see improvements in your health metrics.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
            <div className="rounded-lg bg-white/10 p-3">
              <p className="font-bold text-foreground">{Math.ceil((analysis?.recommendations?.length ?? 0) / 3)}</p>
              <p className="text-muted-foreground">Immediate</p>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <p className="font-bold text-foreground">{Math.ceil((analysis?.recommendations?.length ?? 0) / 2)}</p>
              <p className="text-muted-foreground">This Week</p>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <p className="font-bold text-foreground">{analysis?.recommendations?.length}</p>
              <p className="text-muted-foreground">Total</p>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  )
}