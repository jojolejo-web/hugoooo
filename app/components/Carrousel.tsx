"use client";

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

export default function Carrousel() {
  return (
    <section id="projets" className="flex flex-col gap-12 px-42 py-12 bg-[linear-gradient(180deg,#0b1014,#101f2b)] border-[#BBD3EB40] border overflow-hidden" aria-label="Carrousel de projets">
      <h2 className="uppercase text-[#fff0de] tracking-[2px] text-2xl font-semibold">
        Découvrez mes réalisations, où chaque projet reflète mon savoir-faire,
        mon sens du détail et ma passion pour le travail bien fait.
      </h2>
      <div className="w-[120%] max-w-none">
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent className="-ml-36">
          <CarouselItem className="basis-full md:basis-[60%] pl-36">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded">
              <img src="/projet1.png" alt="Projet 1" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </CarouselItem>
          <CarouselItem className="basis-full md:basis-[60%] pl-36">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded bg-black/20">
              <img src="/projet2.png" alt="Projet 2" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
            </div>
          </CarouselItem>
          <CarouselItem className="basis-full md:basis-[60%] pl-36">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded">
              <img src="/projet3.png" alt="Projet 3" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </CarouselItem>
          <CarouselItem className="basis-full md:basis-[60%] pl-36">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded">
              <img src="/projet4.png" alt="Projet 4" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </CarouselItem>
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
