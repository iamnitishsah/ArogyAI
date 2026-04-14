import { motion, AnimatePresence } from "framer-motion"
import { FileText, Trash2, Upload, AlertCircle, CheckCircle2 } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
  hover: {
    y: -5,
    transition: { duration: 0.2 },
  },
}

export default function Reports({
  reports,
  analysis,
  onUploadReports,
  onDeleteReport,
  isUploading,
  isAnalyzing,
}) {


  const handleFiles = (event) => {
    const files = Array.from(event.target.files ?? [])
    onUploadReports(files)
    event.target.value = ""
  }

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
          <h1 className="text-3xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
            <FileText size={32} className="text-blue-600" />
            Medical Reports
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Manage and analyze your PDF health reports
          </p>
        </div>
        <motion.label
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-blue-500/50 bg-linear-to-r from-blue-500/10 to-indigo-500/10 px-6 py-3 text-sm font-semibold text-blue-600 hover:border-blue-500 hover:bg-linear-to-r hover:from-blue-500/20 hover:to-indigo-500/20 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Upload size={18} />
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
          className="rounded-xl border-2 border-blue-500/50 bg-linear-to-r from-blue-500/10 to-cyan-500/10 p-4 text-sm text-blue-700 flex items-center gap-3"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Upload size={18} />
          </motion.div>
          <span>
            {isUploading ? "Uploading reports..." : "Analyzing reports with Gemini..."}
          </span>
        </motion.div>
      )}

      {reports.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border-2 border-dashed border-blue-500/30 bg-linear-to-br from-blue-500/5 to-cyan-500/5 p-12 text-center"
        >
          <motion.div
            className="flex justify-center mb-4"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="rounded-full bg-blue-500/20 p-4">
              <FileText size={40} className="text-blue-600" />
            </div>
          </motion.div>
          <p className="text-sm text-muted-foreground">
            No reports yet. Upload PDF reports to start your analysis.
          </p>
        </motion.div>
      ) : (
        <>
          {/* Reports Grid */}
          <motion.div
            className="space-y-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="popLayout">
              {reports.map((report, idx) => (
                <motion.article
                  key={report.id}
                  variants={itemVariants}
                  whileHover="hover"
                  exit="exit"
                  className="rounded-xl border-2 border-blue-500/30 bg-linear-to-r from-blue-500/10 to-cyan-500/10 p-5 backdrop-blur-sm hover:shadow-lg transition-shadow group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <motion.div
                        className="shrink-0 mt-1"
                        whileHover={{ scale: 1.1 }}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/20 group-hover:bg-blue-500/30 transition-colors">
                          <FileText size={24} className="text-blue-600" />
                        </div>
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {report.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Uploaded on{" "}
                          <span className="font-medium">
                            {new Date(report.uploadedAt).toLocaleString()}
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Size: <span className="font-medium">{(report.size / 1024).toFixed(1)} KB</span>
                        </p>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      onClick={() => onDeleteReport(report.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="shrink-0 rounded-lg border-2 border-red-500/30 bg-red-500/10 p-2 text-red-600 hover:border-red-500 hover:bg-red-500/20 transition-all"
                      disabled={isUploading || isAnalyzing}
                    >
                      <Trash2 size={18} />
                    </motion.button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Report Stats */}
          <motion.div
            className="grid grid-cols-3 gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="rounded-xl border-2 border-green-500/30 bg-linear-to-br from-green-500/10 to-emerald-500/10 p-4 text-center">
              <p className="text-2xl font-bold text-foreground">{reports.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Total Reports</p>
            </div>
            <div className="rounded-xl border-2 border-blue-500/30 bg-linear-to-br from-blue-500/10 to-cyan-500/10 p-4 text-center">
              <p className="text-2xl font-bold text-foreground">
                {(reports.reduce((sum, r) => sum + r.size, 0) / 1024).toFixed(1)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Total Size (KB)</p>
            </div>
            <div className="rounded-xl border-2 border-purple-500/30 bg-linear-to-br from-purple-500/10 to-indigo-500/10 p-4 text-center">
              <p className="text-2xl font-bold text-foreground">
                {analysis?.reportInsights?.length ?? 0}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Insights Generated</p>
            </div>
          </motion.div>

          {/* AI Insights */}
          {(analysis?.reportInsights?.length ?? 0) > 0 && (
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <CheckCircle2 size={20} className="text-purple-600" />
                Analysis Insights
              </h2>

              <AnimatePresence>
                {analysis.reportInsights.map((item, idx) => (
                  <motion.article
                    key={`${item.reportName}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: idx * 0.1 }}
                    className="rounded-xl border-2 border-purple-500/30 bg-linear-to-r from-purple-500/10 to-indigo-500/10 p-5 backdrop-blur-sm hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 mt-1">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20">
                          <CheckCircle2 size={16} className="text-purple-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">
                          {item.reportName}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                        <p className="text-sm text-foreground mt-2">{item.summary}</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </>
      )}
    </section>
  )
}