import Image from "next/image";

export default function Home() {

	return (
		<div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
			<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
				<Image src="/logo-424242.svg" alt="logo" width={180} height={38} priority />
				<div className="h-100">Win Together. Build States.</div>
				{/* 页面内容部分 */}
				<section id="un-token" className="h-100 scroll-mt-18">$UN Token</section>
				<section id="how-it-works" className="h-100 scroll-mt-18">How it works</section>
				<section id="team" className="h-100 scroll-mt-18">Team</section>
				<section id="whitepaper" className="h-100 scroll-mt-18">Whitepaper</section>
				<section id="advisors" className="h-100 scroll-mt-18">Advisors</section>
				<section id="roadmap" className="h-100 scroll-mt-18">Roadmap</section>
			</main>
		</div>
	);
}
