import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Activity, FileText, LayoutDashboard, Lightbulb } from "lucide-react";

const sections = [
  { key: "dashboard", title: "Dashboard", icon: LayoutDashboard },
  { key: "biomarkers", title: "Biomarkers", icon: Activity },
  { key: "recommendations", title: "Recommendations", icon: Lightbulb },
  { key: "reports", title: "Reports", icon: FileText },
];

export function AppSidebar({ activeSection, onSelectSection }) {
  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <div className="px-2 py-2 text-lg font-semibold text-sidebar-foreground mt-2">
          <img
            src="/ArogyAI-logo.png"
            className="inline-block h-10 w-10 mr-2 mb-1"
          ></img>
          ArogyAI
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {sections.map((section) => {
                const isActive = activeSection === section.key;

                return (
                  <SidebarMenuItem
                    key={section.key}
                    className="px-2 relative group h-12"
                  >
                    <div
                      className={`absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full transition-all duration-300 ${isActive ? "bg-blue-600 opacity-100" : "opacity-0 group-hover:opacity-40 bg-gray-300"}`}
                    />

                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => onSelectSection(section.key)}
                      className={`flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ease-in-out ${isActive ? "bg-linear-to-r from-blue-50 to-blue-100 text-blue-700 shadow-sm" : "text-gray-600 hover:bg-gray-10 hover:text-gray-900"}`}
                    >
                      <div
                        className={`flex items-center justify-center rounded-lg p-2 transition-all duration-200 
                        ${
                          isActive
                            ? "bg-blue-200 text-blue-700 shadow-inner"
                            : "bg-gray-100 text-gray-500 group-hover:bg-gray-200 group-hover:text-gray-700"
                        }
          `}
                      >
                        <section.icon className="h-4 w-4" />
                      </div>

                      <span
                        className={`
            tracking-tight transition-all duration-200
            ${isActive ? "font-semibold" : ""}
          `}
                      >
                        {section.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <p className="px-2 py-2 text-xs text-sidebar-foreground/70">
          ArogyAI Dashboard
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
