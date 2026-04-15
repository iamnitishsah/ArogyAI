import { useEffect, useMemo, useState } from "react"
import { AppSidebar } from "@/components/AppSidebar"
import DashboardSummary from "@/components/DashboardSummary"
import Biomarkers from "@/components/Biomarkers"
import Recommendations from "@/components/Recommendations"
import Reports from "@/components/Reports"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { extractPdfText } from "@/lib/pdf"
import {
  clearStoredAnalysis,
  getStoredAnalysis,
  getStoredReports,
  getStoredUser,
  setStoredAnalysis,
  setStoredReports,
} from "@/lib/storage"
import { analyzeReportsWithGemini } from "@/lib/gemini"
import Footer from "@/components/Footer"

const sectionComponents = {
  dashboard: DashboardSummary,
  biomarkers: Biomarkers,
  recommendations: Recommendations,
  reports: Reports,
}

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [user, setUser] = useState(null)
  const [reports, setReports] = useState([])
  const [analysis, setAnalysis] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisError, setAnalysisError] = useState("")

  useEffect(() => {
    setUser(getStoredUser())
    setReports(getStoredReports())
    setAnalysis(getStoredAnalysis())
  }, [])

  const handleUploadReports = async (files) => {
    if (!files?.length) {
      return
    }

    const validFiles = files.filter((file) => file.type === "application/pdf")
    if (!validFiles.length) {
      setAnalysisError("Please upload PDF reports only.")
      return
    }

    setAnalysisError("")
    setIsUploading(true)

    try {
      const parsedReports = await Promise.all(
        validFiles.map(async (file) => ({
          id: `${Date.now()}-${crypto.randomUUID()}`,
          name: file.name,
          size: file.size,
          uploadedAt: new Date().toISOString(),
          textContent: await extractPdfText(file),
        }))
      )

      const updatedReports = [...reports, ...parsedReports]
      setReports(updatedReports)
      setStoredReports(updatedReports)

      setIsAnalyzing(true)
      const aiResponse = await analyzeReportsWithGemini(updatedReports)
      const nextAnalysis = {
        ...aiResponse,
        generatedAt: new Date().toISOString(),
      }

      setAnalysis(nextAnalysis)
      setStoredAnalysis(nextAnalysis)
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to process reports."
      setAnalysisError(message)
    } finally {
      setIsUploading(false)
      setIsAnalyzing(false)
    }
  }

  const handleDeleteReport = async (reportId) => {
    const updatedReports = reports.filter((report) => report.id !== reportId)
    setReports(updatedReports)
    setStoredReports(updatedReports)
    setAnalysisError("")

    if (!updatedReports.length) {
      setAnalysis(null)
      clearStoredAnalysis()
      return
    }

    try {
      setIsAnalyzing(true)
      const aiResponse = await analyzeReportsWithGemini(updatedReports)
      const nextAnalysis = {
        ...aiResponse,
        generatedAt: new Date().toISOString(),
      }
      setAnalysis(nextAnalysis)
      setStoredAnalysis(nextAnalysis)
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to re-analyze reports after deletion."
      setAnalysisError(message)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const ActiveComponent = useMemo(
    () => sectionComponents[activeSection] ?? DashboardSummary,
    [activeSection]
  )

  const sectionProps = useMemo(
    () => ({
      user,
      reports,
      analysis,
      onUploadReports: handleUploadReports,
      onDeleteReport: handleDeleteReport,
      isUploading,
      isAnalyzing,
      analysisError,
    }),
    [user, reports, analysis, isUploading, isAnalyzing, analysisError]
  )

  return (
    <>
    <SidebarProvider>
    
      <AppSidebar activeSection={activeSection} onSelectSection={setActiveSection}/>
      

      <SidebarInset>
        <header className="flex h-14 items-center border-b border-border px-4">
          <SidebarTrigger />
        </header>

        <main className="flex-1 p-4 md:p-6">
          <ActiveComponent {...sectionProps} />
        </main>
      </SidebarInset>
    </SidebarProvider>
    <Footer />
    </>
  )
}
