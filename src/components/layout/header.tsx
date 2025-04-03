"use client" 

import React from "react"
import Link from 'next/link';
import Image from 'next/image';
import Theme from '@/components/layout/theme';
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from '@/components/ui/button';

export interface Menu {
    title: string;
    url: string;
}

// 导航菜单数据
const menus: Array<Menu> = [
    { title: "$UN Token", url: "#un-token" },
    { title: "How it works",url: "#how-it-works" },
    { title: "Team", url: "#team" },
    { title: "Whitepaper", url: "#whitepaper" },
    { title: "Advisors", url: "#advisors" },
    { title: "Roadmap", url: "#roadmap" }
];

export default function Header() {
    
    return (
        <header className="sticky top-0 z-50 h-15 backdrop-blur-md shadow-md flex items-center justify-center">
            <div className="w-50 absolute left-4 flex items-center">
                {/* 侧边栏触发器 */}
                <SidebarTrigger className="lg:hidden" />
                {/* Logo */}
                <Link href="/" className="ml-4">
                    <Image src="/logo-424242.svg" alt="UN" width={80} height={40} />
                </Link>
            </div>
            <div className="w-auto flex flex-col md:flex-row items-center justify-center hidden lg:block">
                {/* 导航链接 - 居中显示 */}
                <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:gap-6 mx-4">
                    { menus.map((menu) => (
                        <Link key={menu.title} href={menu.url} className="px-3 py-1.5 rounded-lg hover:bg-gray-100 hover:text-black hover:rounded-md transition-all">{menu.title}</Link>
                    ))}
                </nav>
            </div>
            {/* 主题 */}
            <div className="w-9 absolute right-4 flex justify-end">
                <Theme />
            </div>
        </header>
    );
}