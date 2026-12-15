import TopCollectionCardSlider from "./TopCollectionCardSlider";

const TopCollections = () => {
  return (
    <>
      <div className="flex items-center justify-center gap-5 my-5 mx-10">
        <span className="h-px flex-1 bg-black/30"></span>
        <h3 className="text-[19px] font-sans">TOP COLLECTIONS</h3>
        <span className="h-px flex-1 bg-black/30"></span>
      </div>
      <TopCollectionCardSlider />
    </>
  );
};

export default TopCollections;
