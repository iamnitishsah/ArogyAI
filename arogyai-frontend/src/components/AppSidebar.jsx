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
} from "@/components/ui/sidebar"
import { Activity, FileText, LayoutDashboard, Lightbulb } from "lucide-react"

const sections = [
	{ key: "dashboard", title: "Dashboard", icon: LayoutDashboard },
	{ key: "biomarkers", title: "Biomarkers", icon: Activity },
	{ key: "recommendations", title: "Recommendations", icon: Lightbulb },
	{ key: "reports", title: "Reports", icon: FileText },
]

export function AppSidebar({ activeSection, onSelectSection }) {
	return (
		<Sidebar collapsible="icon">
			<SidebarHeader>
				<div className="px-2 py-2 text-lg font-semibold text-sidebar-foreground">ArogyAI</div>

			</SidebarHeader>

			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel>Healthcare</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							{sections.map((section) => (
								<SidebarMenuItem key={section.key}>
									<SidebarMenuButton
										isActive={activeSection === section.key}
										onClick={() => onSelectSection(section.key)}
									>
										<section.icon />
										<span>{section.title}</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							))}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter>
				<p className="px-2 py-2 text-xs text-sidebar-foreground/70">ArogyAI Dashboard</p>
			</SidebarFooter>
		</Sidebar>
	)
}