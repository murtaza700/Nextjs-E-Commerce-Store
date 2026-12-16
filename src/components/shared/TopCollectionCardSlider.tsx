"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
// import { ChevronLeft, ChevronRight } from "lucide-react";

import TopCollectionsSliderCard, {
  ITopCollectionSlider,
} from "./TopCollectionsSliderCard";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const TopCollectionCardSlider = () => {
  const slidersData: ITopCollectionSlider[] = [
    {
      id: 1,
      categoryName: "VOLARA",
      alt: "VOLARA Collection",
      image: "/top_collection_slider_images/1.webp",
      link: "/",
    },
    {
      id: 2,
      categoryName: "NUVELLE",
      alt: "NUVELLE Collection",
      image: "/top_collection_slider_images/2.webp",
      link: "/",
    },
    {
      id: 3,
      categoryName: "Hooded",
      alt: "Hooded Collection",
      image: "/top_collection_slider_images/3.webp",
      link: "/",
    },
    {
      id: 4,
      categoryName: "Aurelle",
      alt: "Aurelle Collection",
      image: "/top_collection_slider_images/4.webp",
      link: "/",
    },
    {
      id: 5,
      categoryName: "SAKINAH",
      alt: "SAKINAH Collection",
      image: "/top_collection_slider_images/5.webp",
      link: "/",
    },
    {
      id: 6,
      categoryName: "SAFA",
      alt: "SAFA Collection",
      image: "/top_collection_slider_images/6.webp",
      link: "/",
    },
    {
      id: 7,
      categoryName: "雅 (Yă)",
      alt: "雅 (Yă) Collection",
      image: "/top_collection_slider_images/7.webp",
      link: "/",
    },
    {
      id: 8,
      categoryName: "VOLARA",
      alt: "VOLARA Collection",
      image: "/top_collection_slider_images/1.webp",
      link: "/",
    },
    {
      id: 9,
      categoryName: "NUVELLE",
      alt: "NUVELLE Collection",
      image: "/top_collection_slider_images/2.webp",
      link: "/",
    },
    {
      id: 10,
      categoryName: "Hooded",
      alt: "Hooded Collection",
      image: "/top_collection_slider_images/3.webp",
      link: "/",
    },
    {
      id: 11,
      categoryName: "Aurelle",
      alt: "Aurelle Collection",
      image: "/top_collection_slider_images/4.webp",
      link: "/",
    },
    {
      id: 12,
      categoryName: "SAKINAH",
      alt: "SAKINAH Collection",
      image: "/top_collection_slider_images/5.webp",
      link: "/",
    },
    {
      id: 13,
      categoryName: "SAFA",
      alt: "SAFA Collection",
      image: "/top_collection_slider_images/6.webp",
      link: "/",
    },
    {
      id: 14,
      categoryName: "雅 (Yă)",
      alt: "雅 (Yă) Collection",
      image: "/top_collection_slider_images/7.webp",
      link: "/",
    },
  ];

  return (
    <div className="relative m-5">
      {slidersData.length > 0 ? (
        <>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            loop={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            spaceBetween={20}
            breakpoints={{
              320: { slidesPerView: 5, spaceBetween: 40 },
              640: { slidesPerView: 7, spaceBetween: 20 },
              1024: { slidesPerView: 7, spaceBetween: 50 },
            }}
          >
            {slidersData.map((slide) => (
              <SwiperSlide key={slide.id}>
                <TopCollectionsSliderCard data={slide} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* <button
            type="button"
            className="custom-prev absolute left-3 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-black hover:text-white"
            aria-label="Previous slide"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            className="custom-next absolute right-3 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-black hover:text-white"
            aria-label="Next slide"
          >
            <ChevronRight size={22} />
          </button> */}
        </>
      ) : (
        "No Slider To Show..."
      )}
    </div>
  );
};

export default TopCollectionCardSlider;
