import { Globe } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router-dom';

const Cuisine = ({filterByArea}) => {
  const featuredAreas = [
    "American",
    "British",
    "Canadian",
    "Chinese",
    "Indian",
    "Italian",
    "Mexican",
    "Russian",
    "Thai",
  ];

  return (
    <div className='bg-gray-800 flex flex-wrap items-center gap-4 min-h-[45px] px-6 p-3'>

      <div className='flex text-orange-600 gap-1'>
        <Globe/>
        <h1>Global cuisines:</h1>
      </div>

      {featuredAreas.map((area) => (
        <Link to={`search/${area}`} onClick={()=>filterByArea(area)} key={area} className='bg-gray-600 px-2 rounded-xl'>
          {area}
        </Link>
      ))}

    </div>
  )
}

export default Cuisine