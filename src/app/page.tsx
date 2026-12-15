import HeroSlider from "@/components/shared/HeroSlider";
import TopCollections from "@/components/shared/TopCollections";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

const page = () => {
  return (
    <main>
      <Suspense
        fallback={
          <div className="h-50 sm:h-87.5 md:h-125 w-full bg-gray-200 animate-pulse" />
        }
      >
        <HeroSlider />
      </Suspense>

      <TopCollections />

      <section className="mx-5">
        <Link href={"/"}>
          <Image
            className="rounded-lg"
            src={"/banner.webp"}
            width={1900}
            height={1050}
            alt="Gurlies Must-Haves — live now"
          />
        </Link>
      </section>
    </main>
  );
};

export default page;
