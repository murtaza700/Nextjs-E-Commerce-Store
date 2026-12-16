import Image from "next/image";
import Link from "next/link";

export interface ITopCollectionSlider {
  id: number;
  image: string;
  categoryName: string;
  link: string;
  alt: string;
}

interface ITopCollectionSliderProps {
  data: ITopCollectionSlider;
}

const TopCollectionsSliderCard = ({ data }: ITopCollectionSliderProps) => {
  return (
    <Link
      href={data.link}
      // className="group relative block aspect-3/4 w-full overflow-hidden rounded-lg bg-neutral-100"
      className="group relative block w-20 sm:w-85 md:w-80 lg:w-50 aspect-3/4 overflow-hidden rounded-lg"
    >
      <Image
        src={data.image}
        alt={data.alt}
        fill
        sizes="(max-width: 640px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-center">
        <h3 className="font-sans text-[10px] sm:text-sm font-semibold uppercase tracking-[2px] text-white">
          {data.categoryName}
        </h3>
      </div>
    </Link>
  );
};

export default TopCollectionsSliderCard;
