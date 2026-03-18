// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuItem,
//   SidebarMenuButton,
// } from "@/components/ui/sidebar";

// import { Home, User, Settings } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";

// export function AppSidebar() {
//   const location = useLocation();

//   const menuItems = [
//     { title: "Dashboard", icon: Home, url: "/dashboard" },
//     { title: "Profile", icon: User, url: "/profile" },
//     { title: "Settings", icon: Settings, url: "/settings" },
//   ];

//   return (
//     <Sidebar collapsible="icon">
//       {/* HEADER */}
//       <div className="p-4 text-lg font-bold">My App</div>

//       {/* CONTENT */}
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupLabel>Application</SidebarGroupLabel>

//           <SidebarGroupContent>
//             <SidebarMenu>
//               {menuItems.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     asChild
//                     isActive={location.pathname === item.url}
//                   >
//                     <Link to={item.url}>
//                       <item.icon />
//                       <span>{item.title}</span>
//                     </Link>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>

//       {/* FOOTER */}
//       <SidebarFooter>
//         <div className="p-4 text-sm text-gray-500">
//           © 2026 Your App
//         </div>
//       </SidebarFooter>
//     </Sidebar>
//   );
// }