
// // "use client";
// // import React from "react";
// // import { StickyScroll } from "./ui/sticky-scroll-reveal";

// // const musicSchoolContent = [
// //     {
// //       title: 'Discover Your Sound with Us: A Personal Journey in Music Mastery',
// //       description:
// //         'Embark on a musical journey that’s uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity. At our music school, your aspirations meet our dedicated support, creating a harmonious path to mastery.',
// //     },
// //     {
// //       title: 'Discover Your Sound with Us: A Personal Journey in Music Mastery',
// //       description:
// //         'Embark on a musical journey that’s uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity. At our music school, your aspirations meet our dedicated support, creating a harmonious path to mastery.',
// //     },
// //     {
// //       title: 'Discover Your Sound with Us: A Personal Journey in Music Mastery',
// //       description:
// //         'Embark on a musical journey that’s uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity. At our music school, your aspirations meet our dedicated support, creating a harmonious path to mastery.',
// //     },
// //     {
// //       title: 'Live Feedback & Engagement',
// //       description:
// //         'Immerse yourself in an interactive learning experience where feedback is immediate, just like real-time changes in a collaborative project. This approach enhances your understanding and mastery of music concepts and performance techniques.',
// //     },
// //     {
// //       title: 'Cutting-Edge Curriculum',
// //       description:
// //         'Our curriculum is continuously updated to include the latest music education trends and technologies, ensuring you’re always learning with the most current and effective methods. Say goodbye to outdated materials and welcome an education that evolves with the industry.',
// //     },
// //     {
// //       title: 'Limitless Learning Opportunities',
// //       description:
// //         'With our expansive resource library and dynamic course offerings, you’ll never find yourself without something new to explore. Our platform provides continuous opportunities for growth, ensuring your musical skills are always advancing.',
// //     },
// //   ];

// // function WhyChooseUs() {
// //   return (
// //     <div>
// //         <StickyScroll content={musicSchoolContent} />
// //     </div>
// //   )
// // }

// // export default WhyChooseUs

// "use client";
// import React from "react";
// import { StickyScroll } from "./ui/sticky-scroll-reveal";

// // Updated content with unique titles
// const musicSchoolContent = [
//   {
//     title: "Personalized Music Mastery",
//     description:
//       "Embark on a musical journey that’s uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity.",
//   },
//   {
//     title: "Live Feedback & Engagement",
//     description:
//       "Immerse yourself in an interactive learning experience where feedback is immediate, enhancing your understanding and mastery of music concepts and performance techniques.",
//   },
//   {
//     title: "Cutting-Edge Curriculum",
//     description:
//       "Our curriculum is continuously updated to include the latest music education trends and technologies, ensuring you learn with the most current and effective methods.",
//   },
//   {
//     title: "Limitless Learning Opportunities",
//     description:
//       "With our expansive resource library and dynamic course offerings, you’ll always have something new to explore. Continuous opportunities for growth ensure your musical skills advance consistently.",
//   },
// ];

// function WhyChooseUs() {
//   return (
//     <section className="py-16 px-4 md:px-8 lg:px-16 bg-black">
//       <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
//         Why Choose Our Music School?
//       </h2>
//       <div className="max-w-5xl mx-auto">
//         <StickyScroll content={musicSchoolContent} />
//       </div>
//     </section>
//   );
// }

// export default WhyChooseUs;


// "use client";
// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const musicSchoolContent = [
//   {
//     title: "Personalized Music Mastery",
//     description:
//       "Embark on a musical journey that’s uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity.",
//   },
//   {
//     title: "Live Feedback & Engagement",
//     description:
//       "Immerse yourself in an interactive learning experience where feedback is immediate, enhancing your understanding and mastery of music concepts and performance techniques.",
//   },
//   {
//     title: "Cutting-Edge Curriculum",
//     description:
//       "Our curriculum is continuously updated to include the latest music education trends and technologies, ensuring you learn with the most current and effective methods.",
//   },
//   {
//     title: "Limitless Learning Opportunities",
//     description:
//       "With our expansive resource library and dynamic course offerings, you’ll always have something new to explore. Continuous opportunities for growth ensure your musical skills advance consistently.",
//   },
// ];

// function WhyChooseUs() {
//   const [activeIndex, setActiveIndex] = useState(0);

//   // Auto-change every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % musicSchoolContent.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="py-20 px-4 md:px-8 lg:px-16 bg-gray-900">
//       {/* Top subtle color gradient */}
//       <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-purple-800 via-black to-black opacity-50 pointer-events-none"></div>

//       <h2 className="relative text-4xl md:text-5xl font-extrabold text-center mb-16 text-white drop-shadow-lg z-10">
//         Why Choose Our Music School?
//       </h2>

//       <div className="flex flex-col md:flex-row max-w-6xl mx-auto gap-10 relative z-10">
//         {/* Left Titles */}
//         <div className="md:w-1/3 space-y-6 sticky top-32">
//           {musicSchoolContent.map((item, idx) => (
//             <h3
//               key={idx}
//               onClick={() => setActiveIndex(idx)}
//               className={`text-2xl md:text-3xl font-bold cursor-pointer transition-all duration-300 ${
//                 activeIndex === idx
//                   ? "text-purple-400 scale-105 underline decoration-pink-500"
//                   : "text-gray-400 scale-100 hover:text-purple-300"
//               }`}
//             >
//               {item.title}
//             </h3>
//           ))}
//         </div>

//         {/* Right Description */}
//         <div className="md:w-2/3 min-h-[250px] flex items-center">
//           <AnimatePresence mode="wait">
//             <motion.div
//   key={activeIndex}
//   initial={{ opacity: 0, y: 40 }}
//   animate={{ opacity: 1, y: 0 }}
//   exit={{ opacity: 0, y: -40 }}
//   transition={{ duration: 0.8, ease: "easeInOut" }}
//   className="p-8 bg-gray-800/90 backdrop-blur-sm rounded-2xl border border-gray-700 shadow-lg"
// >
//   <p className="text-lg md:text-xl leading-relaxed font-semibold bg-clip-text text-transparent 
//     bg-gradient-to-r from-purple-300 via-pink-300 to-yellow-300 drop-shadow-md">
//     {musicSchoolContent[activeIndex].description}
//   </p>
// </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default WhyChooseUs;
"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const musicSchoolContent = [
  {
    title: "Personalized Music Mastery",
    description:
      "Embark on a musical journey that’s uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity.",
  },
  {
    title: "Live Feedback & Engagement",
    description:
      "Immerse yourself in an interactive learning experience where feedback is immediate, enhancing your understanding and mastery of music concepts and performance techniques.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Our curriculum is continuously updated to include the latest music education trends and technologies, ensuring you learn with the most current and effective methods.",
  },
  {
    title: "Limitless Learning Opportunities",
    description:
      "With our expansive resource library and dynamic course offerings, you’ll always have something new to explore. Continuous opportunities for growth ensure your musical skills advance consistently.",
  },
];

function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % musicSchoolContent.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-20 px-4 md:px-8 lg:px-16 bg-gray-900 overflow-hidden">
      {/* Top subtle gradient overlay */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-purple-800 via-black to-black opacity-50 pointer-events-none"></div>

      <h2 className="relative text-4xl md:text-5xl font-extrabold text-center mb-16 text-white drop-shadow-lg z-10">
        Why Choose Our Music School?
      </h2>

      <div className="flex flex-col md:flex-row max-w-6xl mx-auto gap-10 relative z-10">
        {/* Left Titles */}
        <div className="md:w-1/3 space-y-6 sticky top-32">
          {musicSchoolContent.map((item, idx) => (
           <h3
  key={idx}
  onClick={() => setActiveIndex(idx)}
  className={`relative text-2xl md:text-3xl cursor-pointer transition-all duration-500 ease-in-out ${
    activeIndex === idx
      ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300 scale-105 font-extrabold drop-shadow-lg"
      : "text-gray-400 scale-100 font-bold hover:text-purple-300 hover:scale-105"
  }`}
>
  {item.title}
  {/* Animated underline */}
  <span
    className={`absolute left-0 bottom-0 h-1 rounded-full transition-all duration-500 ease-in-out ${
      activeIndex === idx ? "w-full bg-pink-500" : "w-0 bg-pink-500"
    }`}
  ></span>
</h3>

          ))}
        </div>

        {/* Right Description */}
        <div className="md:w-2/3 min-h-[250px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.95 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="p-8 bg-gray-800/90 backdrop-blur-sm rounded-2xl border border-gray-700 shadow-2xl"
            >
              <p className="text-lg md:text-xl leading-relaxed font-semibold bg-clip-text text-transparent
                bg-gradient-to-r from-purple-300 via-pink-300 to-yellow-300 drop-shadow-md">
                {musicSchoolContent[activeIndex].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
