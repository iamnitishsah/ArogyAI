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
import { Activity, FileText, LayoutDashboard, Lightbulb, Sparkles, ShieldCheck } from "lucide-react"

const sections = [
	{ key: "dashboard", title: "Dashboard", icon: LayoutDashboard },
	{ key: "biomarkers", title: "Biomarkers", icon: Activity },
	{ key: "recommendations", title: "Recommendations", icon: Lightbulb },
	{ key: "reports", title: "Reports", icon: FileText },
]

export function AppSidebar({ activeSection, onSelectSection }) {
	return (
		<Sidebar collapsible="icon" variant="inset">
			<SidebarHeader>
				<div className="w-full rounded-xl border border-blue-500/20 bg-linear-to-r from-blue-500/15 to-indigo-500/10 p-3 shadow-sm">
					<div className="flex items-center gap-2">
						<div className="grid size-8 place-items-center rounded-lg bg-blue-600/15 text-blue-700">
							<Sparkles size={16} />
						</div>
						<div className="min-w-0">
							<p className="truncate text-sm font-semibold text-sidebar-foreground">ArogyAI</p>
							<p className="truncate text-xs text-sidebar-foreground/70">Health Intelligence</p>
						</div>
					</div>
				</div>
			</SidebarHeader>

			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel className="px-2 text-[11px] font-semibold uppercase tracking-wide text-sidebar-foreground/55">
						Healthcare
					</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu className="gap-1.5">
							{sections.map((section) => (
								<SidebarMenuItem key={section.key} data-active={activeSection === section.key}>
									<SidebarMenuButton
										isActive={activeSection === section.key}
										onClick={() => onSelectSection(section.key)}
										className="h-10 rounded-xl px-3 text-sm font-medium transition-all data-[active=true]:bg-linear-to-r data-[active=true]:from-blue-600/15 data-[active=true]:to-indigo-600/15 data-[active=true]:text-blue-700 data-[active=true]:shadow-sm hover:bg-blue-500/10"
										tooltip={section.title}
									>
										<div className="grid size-6 place-items-center rounded-md bg-sidebar-background/60 text-sidebar-foreground/80 group-data-[active=true]/menu-button:bg-blue-600/15 group-data-[active=true]/menu-button:text-blue-700">
											<section.icon size={16} />
										</div>
										<span>{section.title}</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							))}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter>
				<div className="rounded-xl border border-emerald-500/20 bg-linear-to-r from-emerald-500/10 to-teal-500/10 p-3">
					<div className="flex items-center gap-2">
						<ShieldCheck size={16} className="text-emerald-700" />
						<p className="text-xs font-medium text-sidebar-foreground">AI Monitoring Active</p>
					</div>
					<p className="mt-1 text-[11px] text-sidebar-foreground/65">Your dashboard is secure and up to date.</p>
				</div>
			</SidebarFooter>
		</Sidebar>
	)
}