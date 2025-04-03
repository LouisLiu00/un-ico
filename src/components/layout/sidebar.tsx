import Link from 'next/link';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger } from "@/components/ui/sidebar"

// 菜单数据
const menus = [
    { title: "$UN Token", url: "#un-token" },
    { title: "How it works",url: "#how-it-works" },
    { title: "Team", url: "#team" },
    { title: "Whitepaper", url: "#whitepaper" },
    { title: "Advisors", url: "#advisors" },
    { title: "Roadmap", url: "#roadmap" }
];
export function SidebarLayout() {

    return (
        <Sidebar>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel></SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            { menus.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild className="px-3 py-5 hover:bg-gray-100 hover:text-black hover:rounded-md">
                                        <Link href={item.url}>
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}