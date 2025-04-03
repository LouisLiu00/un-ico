import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import ThemeProvider from "@/components/layout/theme-provider"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { SidebarLayout } from "@/components/layout/sidebar"


const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "UN Token ICO",
	description: "UN Token ICO",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode;}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
					<SidebarProvider>
						<SidebarLayout />
						<div className="w-full">
							<Header />
							{children}
						</div>
					</SidebarProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
