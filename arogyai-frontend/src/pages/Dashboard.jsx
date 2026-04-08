import { useMemo, useState } from "react"
import { AppSidebar } from "@/components/AppSidebar"
import DashboardSummary from "@/components/DashboardSummary"
import Biomarkers from "@/components/Biomarkers"
import Recommendations from "@/components/Recommendations"
import Reports from "@/components/Reports"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

const sectionComponents = {
  dashboard: DashboardSummary,
  biomarkers: Biomarkers,
  recommendations: Recommendations,
  reports: Reports,
}

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")

  const ActiveComponent = useMemo(
    () => sectionComponents[activeSection] ?? DashboardSummary,
    [activeSection]
  )

  return (
    <SidebarProvider>
      <AppSidebar activeSection={activeSection} onSelectSection={setActiveSection} />

      <SidebarInset>
        <header className="flex h-14 items-center border-b border-border px-4">
          <SidebarTrigger />
        </header>

        <main className="flex-1 p-4 md:p-6">
          <ActiveComponent />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
