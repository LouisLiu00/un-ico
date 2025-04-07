import Image from "next/image";
import Hero from "@/components/home/hero";
import RoadMap from "@/components/home/roadMap";
export default function Home() {

	return (
		<div className="items-center justify-items-center">
			<main className="flex flex-col gap-[32px] row-start-2">
				<section id="hero" className="scroll-mt-18">
					<Hero />
				</section>
				{/* 页面内容部分 */}
				<section id="un-token" className="h-100 scroll-mt-18">$UN Token</section>
				<section id="how-it-works" className="h-100 scroll-mt-18">How it works</section>
				<section id="team" className="h-100 scroll-mt-18">Team</section>
				<section id="whitepaper" className="h-100 scroll-mt-18">Whitepaper</section>
				<section id="advisors" className="h-100 scroll-mt-18">Advisors</section>
				<section id="roadmap" className="h-100 scroll-mt-18">
				<RoadMap />
				</section>
			</main>
		</div>
	);
}
