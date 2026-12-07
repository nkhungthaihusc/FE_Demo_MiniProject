import Link from "next/link";
import { HeroCardDeck } from "@/components/home/HeroCardDeck";
import { homeService } from "@/services/homeService";

export default async function HomePage() {
  const data = await homeService.getHomeData();
  const { hero, slideImages } = data;

  return (
    <div className="bg-bg px-p-body">
      <div className="mx-auto flex max-w-container flex-col items-center space-y-10 py-12 lg:flex-row lg:space-y-0 lg:space-x-14 lg:pt-8 lg:pb-20">
        <div className="w-full space-y-6 lg:w-1/2">
          <div>
            <h1 className="text-4xl font-bold leading-tight text-text-dark sm:text-5xl">
              <span className="gradient-text">{hero.highlightTitle}</span>
              <br />
              {hero.title}
            </h1>
          </div>

          <p className="text-base leading-relaxed text-text sm:text-lg">
            {hero.description}
          </p>

          <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3">
            <Link
              href={hero.primaryCta.href}
              className="btn btn-contain btn-primary btn-lg w-full sm:w-auto"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="btn btn-outline btn-primary btn-lg w-full sm:w-auto"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <HeroCardDeck slides={slideImages} />
      </div>
    </div>
  );
}
