// Carousel.js
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';


const images = [
  '/images/crls7.jpg',
  // '/images/crls2.jpg',
  // '/images/crls3.jpg',
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 0) % images.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Slide ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
        
      ))}
        <div className="relative flex flex-col items-center justify-center h-screen text-center text-white">
        <h1 className="text-6xl font-extrabold mb-4">
         Top Event<span className="text-amber-500">.</span>
         </h1>
          <p className="text-lg mb-8 max-w-xl">
    Our unique venues for your unforgettable events in the center of NY.
         </p>
         <div className="flex gap-4 justify-center">
           <button  className="   px-6 py-3 rounded-full font-semibold bg-purple-700  hover:text-white hover:bg-transparent transition">
            <Link href="/login">
             Get Started
             </Link>
           </button>
           <button className="  px-6 py-3 rounded-full font-semibold bg-purple-700  hover:text-white  hover:bg-transparent transition">
            <Link href="/about">
             About us
              </Link>
           </button>
         </div>
       </div>
      
{/* //       Optional: Add dots
//       <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-2">
//         {images.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentIndex(index)}
//             className={`w-3 h-3 rounded-full ${
//               index === currentIndex ? 'bg-white' : 'bg-gray-400'
//             }`}
//           ></button>
//         ))}
//       </div> */}
//     </div>
    
  );
}
