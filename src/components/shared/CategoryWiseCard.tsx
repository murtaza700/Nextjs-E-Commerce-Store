import Image from "next/image";
import Link from "next/link";

export interface ICategoryWiseCard {
  id: number;
  name: string;
  price: string;
  image: string;
  hoverImage: string;
  description: string;
}

interface ICategoryWiseCardProps {
  product: ICategoryWiseCard;
}

const CategoryWiseCard = ({ product }: ICategoryWiseCardProps) => {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative block w-50 sm:w-80 md:w-70 lg:w-80"
    >
      <div className="relative aspect-3/4 overflow-hidden rounded-lg bg-neutral-100 border border-black/10">
        <Image
          className="object-cover transition-opacity duration-500 group-hover:opacity-0"
          sizes="(max-width: 640px) 50vw, 25vw"
          src={product.image}
          alt={product.name}
          fill
        />

        {product.hoverImage && (
          <Image
            className="object-cover transition-all duration-500 opacity-0 group-hover:scale-110 group-hover:opacity-100"
            sizes="(max-width: 640px) 50vw, 25vw"
            src={product.hoverImage}
            alt={product.name}
            fill
          />
        )}
        <div className="absolute flex items-center justify-center left-1/2 -bottom-15 group-hover:bottom-0 transition-all duration-500 z-10 -translate-x-1/2 bg-white/95 px-2 py-2 w-full opacity-0 group-hover:opacity-100">
          <p className="rounded-full border-black/20 flex items-center justify-center border text-[11px] text-center font-medium py-1 px-5">
            {product.description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center flex-col mt-2 font-sans">
        <h3 className="uppercase font-medium block text-[15px]">
          {product.name}
        </h3>
        <span className="text-black/90">
          Rs. {product.price.toLocaleString()}
        </span>
      </div>
    </Link>
  );
};

export default CategoryWiseCard;
