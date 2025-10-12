// 'use client'
// import Image from "next/image";
// import React from "react";
// import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
// import courseData from "@/data/music_courses.json"

// function page() {
//   return (
//     <div className="min-h-screen bg-black py-12 pt-36">
//         <h1 className="text-lg md:text-7xl text-center font-sans font-bold mb-8 text-white">All courses ({courseData.courses.length})</h1>  
//         <div className="flex flex-wrap justify-center">
//             {courseData.courses.map((course) => (
//                 <CardContainer className="inter-var m-4">
//                 <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
//                   <CardItem
//                     translateZ="50"
//                     className="text-xl font-bold text-neutral-600 dark:text-white"
//                   >
//                     {course.title}
//                   </CardItem>
//                   <CardItem
//                     as="p"
//                     translateZ="60"
//                     className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
//                   >
//                     {course.description}
//                   </CardItem>
//                   <CardItem translateZ="100" className="w-full mt-4">
//                     <Image
//                       src={course.image}
//                       height="1000"
//                       width="1000"
//                       className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
//                       alt={course.title}
//                     />
//                   </CardItem>
//                   <div className="flex justify-between items-center mt-20">
//                     <CardItem
//                       translateZ={20}
//                       as="button"
//                       className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
//                     >
//                       Try now →
//                     </CardItem>
//                     <CardItem
//                       translateZ={20}
//                       as="button"
//                       className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
//                     >
//                       Sign up
//                     </CardItem>
//                   </div>
//                 </CardBody>
//               </CardContainer>
//             ))}
//         </div>  
//     </div>
//   )
// }

// export default page

'use client'
import Image from "next/image";
import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import courseData from "@/data/music_courses.json";

function page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-800 py-12 pt-36">
      {/* Page Heading */}
      <h1 className="text-3xl md:text-6xl lg:text-7xl text-center font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-500">
        All Courses ({courseData.courses.length})
      </h1>

      {/* Cards Container */}
      <div className="flex flex-wrap justify-center gap-8 px-4 md:px-0">
        {courseData.courses.map((course) => (
          <CardContainer key={course.slug} className="inter-var">
            <CardBody className="relative group/card bg-gray-50 dark:bg-gray-900 border border-black/[0.1] dark:border-white/[0.2] rounded-xl w-full sm:w-[28rem] h-auto p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/20">
              
              {/* Course Title */}
              <CardItem
                translateZ="50"
                className="text-2xl font-bold text-neutral-700 dark:text-white"
              >
                {course.title}
              </CardItem>

              {/* Description */}
              <CardItem
                as="p"
                translateZ="60"
                className="text-neutral-500 dark:text-neutral-300 text-sm mt-2 max-w-md"
              >
                {course.description}
              </CardItem>

              {/* Course Image */}
              <CardItem translateZ="100" className="w-full mt-4">
                <Image
                  src={course.image}
                  height={1000}
                  width={1000}
                  className="h-64 w-full object-cover rounded-xl group-hover/card:shadow-xl transition-shadow duration-300"
                  alt={course.title}
                />
              </CardItem>

              {/* Buttons */}
              <div className="flex justify-between items-center mt-8">
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl text-xs font-semibold dark:text-white text-gray-800 border border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition duration-200"
                >
                  Try now →
                </CardItem>
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-purple-500 text-white text-xs font-bold hover:from-teal-400 hover:to-purple-400 transition duration-300"
                >
                  Sign up
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>
        ))}
      </div>
    </div>
  );
}

export default page;
