import React from 'react'
import { Link } from 'react-router-dom'

const RecipeCard = ({meal}) => {
    // console.log("my meal =",meal)
  return (
   <>
   <Link to={`/recipe/${meal.idMeal}`}>
    <div className='bg-gray-800 h-[150px] sm:h-[250px] w-[150px] sm:w-[250px] flex flex-col items-center pt-3 rounded-md'>
      <img src={meal?.strMealThumb} alt="" className='h-[100px] sm:h-[200px]  w-[100px] sm:w-[200px] rounded-md border-2 border-yellow-300'/>
      
        <h3 className='p-2'>
          {meal.strMeal}
        </h3>
      
    </div>
   </Link>
   </>
  )
}

export default RecipeCard
