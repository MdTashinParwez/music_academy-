// // // import Link from "next/link"
// // // import { Spotlight } from "./ui/Spotlight"
// // // import { Button } from "./ui/moving-border"

// // // function HeroSection() {
// // //   return (
// // //     <div
// // //     className="h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0"
// // //     >
// // //         <Spotlight
// // //         className="-top-40 left-0 md:left-60 md:-top-20"
// // //         fill="white"
// // //       />
// // //         <div className="p-4 relative z-10 w-full text-center" >

// // //             <h1
// // //             className="mt-20 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400"
// // //             >Master the art of music</h1>


// // //             <p
// // //             className="mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto"
// // //             >Dive into our comprehensive music courses and transform your musical journey today. Whether you're a beginner or looking to refine your skills, join us to unlock your true potential.</p>


// // //             {/** <Button> */}

// // //             <div className="mt-4">

// // //                 <Link href={"/courses"}>
// // //                     <Button
// // //                     borderRadius="1.75rem"
// // //                     className="bg-white dark:bg-black text-black dark:text-white border-neutral-200 dark:border-slate-800"
// // //                     >
// // //                     Explore courses
// // //                     </Button>
// // //                 </Link>
// // //             </div>
// // //         </div>
        
// // //         </div>
// // //   )
// // // }

// // // export default HeroSection

// // // import Link from "next/link";
// // // import { Spotlight } from "./ui/Spotlight";
// // // import { Button } from "./ui/moving-border";
// // // import { FaMusic } from "react-icons/fa";

// // // function HeroSection() {
// // //   return (
// // //     <div className="relative h-auto md:h-[40rem] w-full overflow-hidden flex flex-col items-center justify-center py-10 md:py-0">
      
// // //       {/* Spotlight effect */}
// // //       <Spotlight
// // //         className="-top-40 left-0 md:left-60 md:-top-20"
// // //         fill="white"
// // //       />

// // //       {/* Floating music icon for visual interest */}
// // //       <div className="absolute top-10 right-10 md:top-20 md:right-20 animate-bounce text-white/30 text-6xl md:text-8xl pointer-events-none">
// // //         <FaMusic />
// // //       </div>

// // //       {/* Main content */}
// // //       <div className="relative z-10 w-full text-center px-4">
// // //         <h1 className="mt-20 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 animate-fadeIn">
// // //           Master the art of music
// // //         </h1>

// // //         <p className="mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto animate-fadeIn delay-150">
// // //           Dive into our comprehensive music courses and transform your musical journey today.
// // //         </p>

// // //         <div className="mt-6 animate-fadeIn delay-300">
// // //           <Link href="/courses">
// // //             <Button
// // //               borderRadius="1.75rem"
// // //               className="bg-white dark:bg-black text-black dark:text-white border-neutral-200 dark:border-slate-800 hover:scale-105 transition-transform duration-300"
// // //             >
// // //               Explore courses
// // //             </Button>
// // //           </Link>
// // //         </div>
// // //       </div>

// // //       {/* Optional subtle gradient overlay for depth */}
// // //       <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30 pointer-events-none"></div>
// // //     </div>
// // //   );
// // // }

// // // export default HeroSection;





// "use client";

// import Link from "next/link";
// import { Spotlight } from "./ui/Spotlight";
// import { Button } from "./ui/moving-border";

// function HeroSection() {
//   return (
//     <div className="relative h-auto md:h-[40rem] w-full flex flex-col items-center justify-center py-10 md:py-0 overflow-hidden">

//       {/* Spotlight effect */}
//       <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

//       {/* Animated floating music notes */}
//       <div className="absolute top-10 left-10 text-white/70 text-4xl animate-moveNote" style={{ animationDelay: "0s", transform: "scale(1)" }}>♪</div>
//       <div className="absolute top-1/3 right-20 text-white/60 text-5xl animate-moveNote" style={{ animationDelay: "0.2s", transform: "scale(1.1)" }}>♩</div>
//       <div className="absolute bottom-20 left-1/3 text-white/65 text-4xl animate-moveNote" style={{ animationDelay: "0.4s", transform: "scale(1.05)" }}>♫</div>
//       <div className="absolute bottom-10 right-10 text-white/50 text-6xl animate-moveNote" style={{ animationDelay: "0.6s", transform: "scale(1.1)" }}>♬</div>

//       {/* Main content */}
//       <div className="relative z-10 w-full text-center px-4 md:px-20 lg:px-40">
//         <h1 className="mt-20 md:mt-0 text-4xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 via-neutral-200 to-neutral-400 drop-shadow-lg animate-fadeIn">
//           Master the art of music
//         </h1>

//         <p className="mt-4 text-base md:text-lg text-neutral-300 max-w-lg mx-auto animate-fadeIn delay-150">
//           Dive into our comprehensive music courses and transform your musical journey today.
//         </p>

//         <div className="mt-6 animate-fadeIn delay-300">
//           <Link href="/courses">
//             <Button
//               borderRadius="1.75rem"
//               className="bg-white dark:bg-black text-black dark:text-white border-neutral-200 dark:border-slate-800 
//                          hover:bg-gradient-to-r hover:from-purple-400 hover:via-pink-400 hover:to-yellow-300
//                          hover:text-white hover:scale-105 hover:shadow-xl transition-all duration-300"
//             >
//               Explore courses
//             </Button>
//           </Link>
//         </div>
//       </div>

//       {/* Moving gradient overlay */}
//       <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20 pointer-events-none bg-gradient-animated"></div>

//       {/* Tailwind custom animations */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           0% { opacity: 0; transform: translateY(20px); }
//           100% { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn { animation: fadeIn 1s ease-out forwards; }

//         @keyframes moveNote {
//           0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0.7; }
//           25% { transform: translateY(-25px) translateX(15px) rotate(10deg); }
//           50% { transform: translateY(-50px) translateX(0) rotate(-10deg); }
//           75% { transform: translateY(-25px) translateX(-15px) rotate(5deg); }
//           100% { transform: translateY(0) translateX(0) rotate(0deg); }
//         }
//         .animate-moveNote { animation: moveNote 6s infinite ease-in-out; }

//         @keyframes overlayPulse {
//           0% { background-position: 0% 0%; }
//           50% { background-position: 50% 50%; }
//           100% { background-position: 0% 0%; }
//         }
//         .bg-gradient-animated { animation: overlayPulse 20s ease-in-out infinite; }
//       `}</style>
//     </div>
//   );
// }

// export default HeroSection;

"use client";

import Link from "next/link";
import { Spotlight } from "./ui/Spotlight";
import { Button } from "./ui/moving-border";

function HeroSection() {
  return (
    <div className="relative h-auto md:h-[40rem] w-full flex flex-col items-center justify-center py-10 md:py-0 overflow-hidden">

      {/* Spotlight effect */}
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

      {/* Foreground animated music notes */}
      <div className="absolute top-10 left-10 text-white/70 text-4xl animate-moveNote" style={{ animationDelay: "0s", transform: "scale(1)" }}>♪</div>
      <div className="absolute top-1/3 right-20 text-white/60 text-5xl animate-moveNote" style={{ animationDelay: "0.2s", transform: "scale(1.1)" }}>♩</div>
      <div className="absolute bottom-20 left-1/3 text-white/65 text-4xl animate-moveNote" style={{ animationDelay: "0.4s", transform: "scale(1.05)" }}>♫</div>
      <div className="absolute bottom-10 right-10 text-white/50 text-6xl animate-moveNote" style={{ animationDelay: "0.6s", transform: "scale(1.1)" }}>♬</div>

      {/* Background floating particles */}
      {Array.from({ length: 15 }).map((_, idx) => (
        <div
          key={idx}
          className="absolute text-white/20 text-xl md:text-2xl animate-floatingNote pointer-events-none"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            transform: `scale(${0.5 + Math.random() * 0.7})`,
          }}
        >
          {["♪", "♩", "♫", "♬"][Math.floor(Math.random() * 4)]}
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 w-full text-center px-4 md:px-20 lg:px-40">
        {/* <h1 className="mt-20 md:mt-0 text-4xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 via-neutral-200 to-neutral-400 drop-shadow-lg animate-fadeIn">
          Master the art of music
        </h1>

        <p className="mt-4 text-base md:text-lg text-neutral-300 max-w-lg mx-auto animate-fadeIn delay-150">
          Dive into our comprehensive music courses and transform your musical journey today.
        </p>

        <div className="mt-6 animate-fadeIn delay-300">
          <Link href="/courses">
            <Button
              borderRadius="1.75rem"
              className="bg-white dark:bg-black text-black dark:text-white border-neutral-200 dark:border-slate-800 
                         hover:bg-gradient-to-r hover:from-purple-400 hover:via-pink-400 hover:to-yellow-300
                         hover:text-white hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Explore courses
            </Button>
          </Link>
        </div> */}
                      <h1 className="mt-20 md:mt-0 text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 via-neutral-200 to-neutral-400 drop-shadow-lg animate-fadeIn">
                Master Music. Own Your Stage.
              </h1>

              <p className="mt-2 text-lg md:text-xl text-teal-400 font-semibold animate-fadeIn delay-100">
                Learn. Play. Perform.
              </p>

              <p className="mt-4 text-base md:text-lg text-neutral-300 max-w-md mx-auto animate-fadeIn delay-200">
                Unlock your potential with live sessions and expert guidance. Turn your passion into music that moves hearts.
              </p>

              <div className="mt-6 animate-fadeIn delay-300">
                <Link href="/courses">
                  <Button
                    borderRadius="1.75rem"
                    className="bg-white dark:bg-black text-black dark:text-white border-neutral-200 dark:border-slate-800 
                              hover:bg-gradient-to-r hover:from-purple-400 hover:via-pink-400 hover:to-yellow-300
                              hover:text-white hover:scale-105 hover:shadow-xl transition-all duration-300"
                  >
                    Start Your Journey
                  </Button>
                </Link>
              </div>

      </div>

      {/* Moving gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20 pointer-events-none bg-gradient-animated"></div>

      {/* Tailwind custom animations */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 1s ease-out forwards; }

        @keyframes moveNote {
          0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0.7; }
          25% { transform: translateY(-25px) translateX(15px) rotate(10deg); }
          50% { transform: translateY(-50px) translateX(0) rotate(-10deg); }
          75% { transform: translateY(-25px) translateX(-15px) rotate(5deg); }
          100% { transform: translateY(0) translateX(0) rotate(0deg); }
        }
        .animate-moveNote { animation: moveNote 6s infinite ease-in-out; }

        @keyframes floatingNote {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          25% { opacity: 0.4; }
          50% { transform: translateY(-50px) rotate(10deg); opacity: 0.6; }
          75% { opacity: 0.4; }
          100% { transform: translateY(0) rotate(0deg); opacity: 0; }
        }
        .animate-floatingNote { animation: floatingNote 8s infinite ease-in-out; }

        @keyframes overlayPulse {
          0% { background-position: 0% 0%; }
          50% { background-position: 50% 50%; }
          100% { background-position: 0% 0%; }
        }
        .bg-gradient-animated { animation: overlayPulse 20s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export default HeroSection;
