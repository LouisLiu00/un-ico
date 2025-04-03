import Link from 'next/link';
import Image from 'next/image';
import Theme from '@/components/layout/theme';

export default function Header() {

    // 导航菜单数据
    const menus = [
        { name: "$UN Token", href: "#un-token" },
        { name: "How it works",href: "#how-it-works" },
        { name: "Team", href: "#team" },
        { name: "Whitepaper", href: "#whitepaper" },
        { name: "Advisors", href: "#advisors" },
        { name: "Roadmap", href: "#roadmap" }
    ];

    return (
        <header className="sticky top-0 z-50 backdrop-blur-md shadow-md">
            <div className="container mx-auto px-4 py-3">
                <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center">
                            <Image src="/logo-424242.svg" alt="UN" width={80} height={40} className="mr-20" />
                        </Link>
                    </div>
                    {/* 导航链接 - 居中显示 */}
                    <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:gap-6 mx-4">
                        { menus.map((menu) => (
                            <Link key={menu.name} href={menu.href} className="px-3 py-1.5 rounded-lg hover:bg-gray-100 hover:text-black hover:rounded-md transition-all">{menu.name}</Link>
                        ))}
                    </nav>
                    {/* 主题 */}
                    <Theme />
                </div>
            </div>
        </header>
    );
}