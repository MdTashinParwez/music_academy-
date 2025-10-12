// // 'use client'
// // import Link from "next/link"
// // import courseData from "../data/music_courses.json"
// // import { BackgroundGradient } from "./ui/background-gradient"

// // interface Course{
// //     id: number,
// //     title: string,
// //     slug: string,
// //     description: string,
// //     price: number,
// //     instructor: string,
// //     isFeatured: boolean,
        
// // }

// // function FeaturedCourses() {
// //     const featuredCourses = courseData.courses.filter((course:Course) => course.isFeatured)


// //   return (
// //     <div className="py-12 bg-gray-900">
// //         <div>

// //             <div className="text-center">
// //                 <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">FEATURED COURSES</h2>
// //                 <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">Learn With the Best</p>
// //             </div>


// //         </div>
// //         <div className="mt-10 mx-8">
// //             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
// //                 {featuredCourses.map((course:Course)=> (
// //                     <div key={course.id} className="flex justify-center">
// //                         <BackgroundGradient
// //                         className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm">
// //                             <div className="p-4 sm:p-6 flex flex-col items-center text-center flex-grow">
// //                                 <p className="text-lg sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">{course.title}</p>
// //                                 <p className="text-sm text-neutral-600 dark:text-neutral-400 flex-grow">{course.description}</p>
// //                                 <Link href={`/courses/${course.slug}`}>
// //                                 Learn More
// //                                 </Link>
// //                             </div>
// //                         </BackgroundGradient>
// //                     </div>
// //                 ))}
// //             </div>
// //         </div>


// //         <div className="mt-20 text-center">
// //             <Link href={"/courses"}
// //             className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
// //             >
// //             View All courses
// //             </Link>
// //         </div>

        
// //     </div>
// //   )
// // }

// // export default FeaturedCourses






// 'use client'

// import Link from "next/link"
// import Image from "next/image"
// import { motion } from "framer-motion"
// import courseData from "../data/music_courses.json"
// import { BackgroundGradient } from "./ui/background-gradient"

// interface Course {
//     id: number,
//     title: string,
//     slug: string,
//     description: string,
//     price: number,
//     instructor: string,
//     isFeatured: boolean,
// }

// function FeaturedCourses() {
//     const featuredCourses = courseData.courses.filter((course: Course) => course.isFeatured)

//     return (
//         <div className="relative py-16 bg-gradient-to-b from-black via-[#0b1120] to-[#0f172a] overflow-hidden">
//             {/* Subtle top glow */}
//             <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.15),transparent_70%)]"></div>

//             <div className="relative z-10 text-center">
//                 <h2 className="text-base text-teal-500 font-semibold tracking-widest uppercase">
//                     FEATURED COURSES
//                 </h2>
//                 <p className="mt-2 text-3xl sm:text-4xl leading-8 font-extrabold text-white">
//                     Learn With the Best
//                 </p>
//                 <p className="mt-3 text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto">
//                     Handpicked courses by top instructors — enhance your skills with engaging lessons and real-world projects.
//                 </p>
//             </div>

//             <div className="relative mt-14 mx-8">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-center">
//                     {featuredCourses.map((course: Course) => (
//                         <motion.div
//                             key={course.id}
//                             className="flex justify-center"
//                             initial={{ opacity: 0, y: 50 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             transition={{ duration: 0.6, delay: course.id * 0.1 }}
//                             viewport={{ once: true }}
//                         >
//                             <BackgroundGradient className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm shadow-2xl hover:scale-[1.03] transition-transform duration-300">
                                
//                                 {/* 3D image section */}
//                                 <div className="relative w-full h-52 bg-black overflow-hidden group">
//                                     <Image
//                                         src={`/images/courses/${course.slug}.jpg`}
//                                         alt={course.title}
//                                         fill
//                                         className="object-cover group-hover:scale-110 transition-transform duration-500"
//                                         onError={(e) => {
//                                             const target = e.target as HTMLImageElement
//                                             // target.src = "/images/default-course.jpg"
//                                         }}
//                                     />
//                                     <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
//                                 </div>

//                                 {/* Content */}
//                                 <div className="p-6 flex flex-col items-center text-center flex-grow">
//                                     <p className="text-lg sm:text-xl font-semibold text-black mt-3 mb-2 dark:text-neutral-100">
//                                         {course.title}
//                                     </p>
//                                     <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 flex-grow line-clamp-3">
//                                         {course.description}
//                                     </p>
//                                     <Link
//                                         href={`/courses/${course.slug}`}
//                                         className="mt-auto inline-block px-5 py-2 text-sm font-medium text-white bg-teal-600 rounded-full hover:bg-teal-700 transition duration-200"
//                                     >
//                                         Learn More
//                                     </Link>
//                                 </div>
//                             </BackgroundGradient>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>

//             <div className="mt-20 text-center relative z-10">
//                 <Link
//                     href={"/courses"}
//                     className="px-6 py-2.5 rounded-full border border-neutral-600 text-neutral-200 hover:text-white hover:border-teal-500 hover:bg-teal-600 transition duration-300 font-medium"
//                 >
//                     View All Courses
//                 </Link>
//             </div>
//         </div>
//     )
// }

// export default FeaturedCourses
'use client'

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import courseData from "../data/music_courses.json"
import { BackgroundGradient } from "./ui/background-gradient"

interface Course {
    id: number,
    title: string,
    slug: string,
    description: string,
    price: number,
    instructor: string,
    isFeatured: boolean,
    image: string
}

function FeaturedCourses() {
    const featuredCourses = courseData.courses.filter((course: Course) => course.isFeatured)

    return (
        <div className="relative py-16 bg-gradient-to-b from-black via-[#0b1120] to-[#0f172a] overflow-hidden">
            {/* Subtle top glow */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.15),transparent_70%)]"></div>

            <div className="relative z-10 text-center">
                <h2 className="text-base text-teal-500 font-semibold tracking-widest uppercase">
                    FEATURED COURSES
                </h2>
                <p className="mt-2 text-3xl sm:text-4xl leading-8 font-extrabold text-white">
                    Learn With the Best
                </p>
                <p className="mt-3 text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto">
                    Handpicked courses by top instructors — enhance your skills with engaging lessons and real-world projects.
                </p>
            </div>

            <div className="relative mt-14 mx-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-center">
                    {featuredCourses.map((course: Course) => (
                        <motion.div
                            key={course.id}
                            className="flex justify-center"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: course.id * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <BackgroundGradient className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm shadow-2xl hover:scale-[1.03] transition-transform duration-300">
                                
                                {/* Image section */}
                                <div className="relative w-full h-52 bg-black overflow-hidden group">
                                    <Image
                                        src={course.image} // local image path from public folder
                                        alt={course.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col items-center text-center flex-grow">
                                    <p className="text-lg sm:text-xl font-semibold text-black mt-3 mb-2 dark:text-neutral-100">
                                        {course.title}
                                    </p>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 flex-grow line-clamp-3">
                                        {course.description}
                                    </p>
                                    <Link
                                        href={`/courses/${course.slug}`}
                                        className="mt-auto inline-block px-5 py-2 text-sm font-medium text-white bg-teal-600 rounded-full hover:bg-teal-700 transition duration-200"
                                    >
                                        Learn More
                                    </Link>
                                </div>
                            </BackgroundGradient>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="mt-20 text-center relative z-10">
                <Link
                    href={"/courses"}
                    className="px-6 py-2.5 rounded-full border border-neutral-600 text-neutral-200 hover:text-white hover:border-teal-500 hover:bg-teal-600 transition duration-300 font-medium"
                >
                    View All Courses
                </Link>
            </div>
        </div>
    )
}

export default FeaturedCourses
