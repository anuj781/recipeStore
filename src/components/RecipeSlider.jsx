import React from "react";
import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { Clock } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const RecipeSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);
  const meals = data?.meals || [];

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading recipes</p>;

  return (
    <section className="mb-10">

      {/* Title */}
      <h2 className="text-3xl font-extrabold text-gray-100 mb-6 tracking-tight border-l-4 border-yellow-400 pl-4 flex items-center">
        <Clock className="w-6 h-6 mr-3 text-blue-500" />
        {title}
      </h2>

      {/* Slider Container */}
      <div className="flex items-center gap-4">

        {/* Left Arrow */}
        <button className="prev-btn bg-gray-800 p-3 rounded-full text-white hover:bg-gray-700">
          <ChevronLeft />
        </button>

        <Swiper
          modules={[Autoplay, Navigation]}
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          spaceBetween={20}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="flex-1"
        >
          {meals.map((meal) => (
            <SwiperSlide key={meal.idMeal}>
              <RecipeCard meal={meal} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Right Arrow */}
        <button className="next-btn bg-gray-800 p-3 rounded-full text-white hover:bg-gray-700">
          <ChevronRight />
        </button>

      </div>

    </section>
  );
};

export default RecipeSlider;