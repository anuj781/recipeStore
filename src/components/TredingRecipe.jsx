import React from "react";
import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { Clock } from "lucide-react";
import { Link } from "react-router-dom";

const TredingRecipe = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);
  const meals = data?.meals || [];

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading recipes</p>;

  return (
    <section className="mb-10">

      <h2 className="text-3xl font-extrabold text-gray-100 mb-6 tracking-tight border-l-4 border-yellow-400 pl-4 flex items-center">
        <Clock className="w-6 h-6 mr-3 text-blue-500" />
        {title}
      </h2>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={10}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 2,
          },
          480: {
            slidesPerView: 3,
          },
          768: {
            slidesPerView: 4,
          },
          1024: {
            slidesPerView: 6,
          },
        }}
      >
        {meals.map((meal) => (
          <SwiperSlide key={meal.idMeal}>
             <Link to={`/recipe/${meal.idMeal}`}>
            <div className="bg-gray-800 h-[150px] w-[150px] flex flex-col items-center pt-3 rounded-md">
              <img
                src={meal?.strMealThumb}
                alt=""
                className="h-[100px] w-[100px] rounded-md border-2 border-yellow-300"
              />

              <h3 className="p-2 text-center text-sm text-white">
                {meal.strMeal}
              </h3>
            </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TredingRecipe;