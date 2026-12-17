import { ICategoryWiseCard } from "@/components/shared/CategoryWiseCard";
import CategoryWiseCardSlider from "@/components/shared/CategoryWiseCardSlider";
import HeroSlider from "@/components/shared/HeroSlider";
import TopCollections from "@/components/shared/TopCollections";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

const page = () => {
  const volaraSlidersData: ICategoryWiseCard[] = [
    {
      id: 1,
      description: "Deep Plum | One Size | Premium Cvy Fabric",
      price: "5,500.00",
      name: "VOL-BAL-DP",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-DP_2.webp",
      image: "/VOLARA_category_slider_images/VOL-BAL-DP_1.webp",
    },
    {
      id: 2,
      image: "/VOLARA_category_slider_images/VOL-BAL-RST_1.webp",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-RST_2.webp",
      description: "Rust | One Size | Premium Cvy Fabric",
      name: "VOL-BAL-RST",
      price: "5,500.00",
    },
    {
      id: 3,
      description: "Rust | One Size | Premium Cvy Fabric",
      name: "VOL-BAL-MSG",
      price: "5,500.00",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-MSG_2.webp",
      image: "/VOLARA_category_slider_images/VOL-BAL-MSG_1.webp",
    },
    {
      id: 4,
      description: "Rust | One Size | Premium Cvy Fabric",
      price: "5,500.00",
      name: "VOL-BAL-SG",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-SG_2.webp",
      image: "/VOLARA_category_slider_images/VOL-BAL-SG_1.webp",
    },
    {
      id: 5,
      name: "VOL-BAL-OLV",
      price: "5,500.00",
      description: "Rust | One Size | Premium Cvy Fabric",
      image: "/VOLARA_category_slider_images/VOL-BAL-OLV_1.webp",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-OLV_2.webp",
    },
    {
      id: 6,
      description: "Deep Plum | One Size | Premium Cvy Fabric",
      price: "5,500.00",
      name: "VOL-BAL-DP",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-DP_2.webp",
      image: "/VOLARA_category_slider_images/VOL-BAL-DP_1.webp",
    },
    {
      id: 7,
      image: "/VOLARA_category_slider_images/VOL-BAL-RST_1.webp",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-RST_2.webp",
      description: "Rust | One Size | Premium Cvy Fabric",
      name: "VOL-BAL-RST",
      price: "5,500.00",
    },
    {
      id: 8,
      description: "Rust | One Size | Premium Cvy Fabric",
      name: "VOL-BAL-MSG",
      price: "5,500.00",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-MSG_2.webp",
      image: "/VOLARA_category_slider_images/VOL-BAL-MSG_1.webp",
    },
    {
      id: 9,
      description: "Rust | One Size | Premium Cvy Fabric",
      price: "5,500.00",
      name: "VOL-BAL-SG",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-SG_2.webp",
      image: "/VOLARA_category_slider_images/VOL-BAL-SG_1.webp",
    },
    {
      id: 10,
      name: "VOL-BAL-OLV",
      price: "5,500.00",
      description: "Rust | One Size | Premium Cvy Fabric",
      image: "/VOLARA_category_slider_images/VOL-BAL-OLV_1.webp",
      hoverImage: "/VOLARA_category_slider_images/VOL-BAL-OLV_2.webp",
    },
  ];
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

      <section>
        <Suspense
          fallback={
            <div className="h-50 sm:h-87.5 md:h-125 w-full bg-gray-200 animate-pulse"></div>
          }
        >
          <CategoryWiseCardSlider
            title="VOLARA"
            link="/collections/volara"
            data={volaraSlidersData}
          />
        </Suspense>
      </section>
    </main>
  );
};

export default page;
