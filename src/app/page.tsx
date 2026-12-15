import HeroSlider from "@/components/shared/HeroSlider";
import TopCollections from "@/components/shared/TopCollections";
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
    </main>
  );
};

export default page;
