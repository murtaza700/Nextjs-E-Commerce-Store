"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

import CategoryWiseCard, { ICategoryWiseCard } from "./CategoryWiseCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ICategoryWiseCardSliderProps {
  data: ICategoryWiseCard[];
  title: string;
  link: string;
}

const CategoryWiseCardSlider = ({
  data,
  link,
  title,
}: ICategoryWiseCardSliderProps) => {
  return (
    <section className="my-5 mx-9">
      <h3 className="text-center font-medium font-sans my-6">{title}</h3>
      {data.length > 0 ? (
        <div className="relative h-full">
          {/* <Swiper
            modules={[Navigation, Autoplay, EffectCoverflow]}
            effect="coverflow"
            centeredSlides={true}
            slidesPerView={1.6}
            grabCursor={true}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false,
            }}
            autoplay={{
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
              delay: 2000,
            }}
            spaceBetween={-15}
            loop={data.length >= 3}
            // breakpoints={{
            //   320: { slidesPerView: 1, spaceBetween: 16 },
            //   640: { slidesPerView: 2, spaceBetween: 20 },
            //   1024: { slidesPerView: 4, spaceBetween: 25 },
            // }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 25,
                effect: "slide",
              },
            }}
            navigation={{ nextEl: `.${title}-next`, prevEl: `.${title}-prev` }}
            className="category-coverflow"
          >
            {data.map((d) => (
              <SwiperSlide key={d.id}>
                <CategoryWiseCard product={d} />
              </SwiperSlide>
            ))}
          </Swiper> */}
          <Swiper
            modules={[Navigation, Autoplay, EffectCoverflow]}
            effect="coverflow"
            centeredSlides={true}
            slidesPerView={1.6}
            grabCursor={true}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false,
            }}
            autoplay={{
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
              delay: 2000,
            }}
            spaceBetween={-15}
            loop={data.length >= 3}
            breakpoints={{
              // Tablet
              640: {
                effect: "slide",
                centeredSlides: false,
                slidesPerView: 2,
                spaceBetween: 20,
              },

              // Desktop
              1024: {
                effect: "slide",
                centeredSlides: false,
                slidesPerView: 4,
                spaceBetween: 25,
              },
            }}
            navigation={{
              nextEl: `.${title}-next`,
              prevEl: `.${title}-prev`,
            }}
            className="category-coverflow h-82.5 sm:h-auto"
          >
            {data.map((d) => (
              <SwiperSlide key={d.id} className="h-full">
                <CategoryWiseCard product={d} />
              </SwiperSlide>
            ))}
          </Swiper>
          <button
            type="button"
            className={`${title}-prev absolute left-5 top-1/2 -translate-y-1/2 z-10 size-10 rounded-full shadow-md text-black hover:text-white bg-white hover:bg-black hidden sm:flex items-center justify-center transition-all duration-500`}
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            className={`${title}-next absolute right-5 top-1/2 -translate-y-1/2 z-10 size-10 rounded-full shadow-md text-black hover:text-white bg-white hover:bg-black hidden sm:flex items-center justify-center transition-all duration-500`}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      ) : (
        "No Products!"
      )}

      <div className="w-full flex items-center justify-center mt-10">
        <Link
          className="bg-black text-white rounded-full px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[2px] hover:bg-black/80"
          href={link}
        >
          View All
        </Link>
      </div>
    </section>
  );
};

export default CategoryWiseCardSlider;
