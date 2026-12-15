import { Suspense } from "react";
import TopCollectionCardSlider from "./TopCollectionCardSlider";

const TopCollections = () => {
  return (
    <section className="my-8">
      <div className="mx-5 my-6 flex items-center justify-center gap-5 sm:mx-10">
        <span className="h-px flex-1 bg-black/30" />

        <h2 className="whitespace-nowrap font-sans text-lg font-medium tracking-wider sm:text-xl">
          TOP COLLECTIONS
        </h2>

        <span className="h-px flex-1 bg-black/30" />
      </div>

      <Suspense fallback={<div className="min-h-75" />}>
        <TopCollectionCardSlider />
      </Suspense>
    </section>
  );
};

export default TopCollections;
