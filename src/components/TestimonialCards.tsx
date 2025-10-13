// 'use client'
// import { cn } from "@/lib/utils";
// import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

// const musicSchoolTestimonials = [
//     {
//       quote:
//         'Joining the music school transformed my understanding of music and helped me to truly discover my own sound. The instructors are world-class!',
//       name: 'Alex Johnson',
//       title: 'Guitar Student',
//     },
//     {
//       quote:
//         "The community and support at this school are unmatched. I've grown not just as a pianist, but also as a performer, thanks to their comprehensive approach.",
//       name: 'Samantha Lee',
//       title: 'Piano Student',
//     },
//     {
//       quote:
//         "This school offered me the tools and confidence to take my singing to the next level. I'm endlessly grateful for the personalized coaching.",
//       name: 'Michael Chen',
//       title: 'Vocal Student',
//     },
//     {
//       quote:
//         'As a violinist, finding the right mentor can be challenging, but this school matched me with a teacher who truly understands my goals and challenges.',
//       name: 'Emily Taylor',
//       title: 'Violin Student',
//     },
//     {
//       quote:
//         'The production courses here opened my eyes to the intricacies of music production. Highly recommend for any aspiring producers!',
//       name: 'Chris Morales',
//       title: 'Music Production Student',
//     },
//   ];

// function MusicSchoolTestimonials() {
//   return (
//     <div className="h-[40rem] w-full dark:bg-black dark:bg-grid-white/[0.2] relative flex flex-col items-center justify-center overflow-hidden">
//         <div
//         className={cn(
//           "absolute inset-0",
//           "[background-size:40px_40px]",
//           "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
//           "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
//         )}
//       />
//         <h2 className="text-3xl font-bold text-center mb-8 z-10">Hear our Harmony: Voices of success</h2>
//         <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
//             <div className="w-full max-w-6xl">
                
                
//             <InfiniteMovingCards
//                 items={musicSchoolTestimonials}
//                 direction="right"
//                 speed="slow"
//       />
//             </div>
//         </div>
//     </div>
//   )
// }

// export default MusicSchoolTestimonials
'use client'
import { cn } from "@/lib/utils";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const musicSchoolTestimonials = [
  {
    quote:
      'Joining the music school transformed my understanding of music and helped me to truly discover my own sound. The instructors are world-class!',
    name: 'Alex Johnson',
    title: 'Guitar Student',
  },
  {
    quote:
      "The community and support at this school are unmatched. I've grown not just as a pianist, but also as a performer, thanks to their comprehensive approach.",
    name: 'Samantha Lee',
    title: 'Piano Student',
  },
  {
    quote:
      "This school offered me the tools and confidence to take my singing to the next level. I'm endlessly grateful for the personalized coaching.",
    name: 'Michael Chen',
    title: 'Vocal Student',
  },
  {
    quote:
      'As a violinist, finding the right mentor can be challenging, but this school matched me with a teacher who truly understands my goals and challenges.',
    name: 'Emily Taylor',
    title: 'Violin Student',
  },
  {
    quote:
      'The production courses here opened my eyes to the intricacies of music production. Highly recommend for any aspiring producers!',
    name: 'Chris Morales',
    title: 'Music Production Student',
  },
];

function MusicSchoolTestimonials() {
  return (
    <div id="testimonials" className="h-[40rem] w-full dark:bg-black relative flex flex-col items-center justify-center overflow-hidden py-20">

      {/* Subtle grid background */}
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#2626261a_1px,transparent_1px),linear-gradient(to_bottom,#2626261a_1px,transparent_1px)]",
        )}
      />

      {/* Floating music notes in background */}
      {Array.from({ length: 12 }).map((_, idx) => (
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

      {/* Section heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300 drop-shadow-lg text-center mb-12 z-10 animate-fadeIn">
        Hear our Harmony: Voices of Success
      </h2>

      {/* Testimonials slider */}
      <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8 z-10">
        <div className="w-full max-w-6xl">
          <InfiniteMovingCards
            items={musicSchoolTestimonials}
            direction="right"
            speed="slow"
            className="hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Tailwind custom animations */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 1s ease-out forwards; }

        @keyframes floatingNote {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          25% { opacity: 0.4; }
          50% { transform: translateY(-50px) rotate(10deg); opacity: 0.6; }
          75% { opacity: 0.4; }
          100% { transform: translateY(0) rotate(0deg); opacity: 0; }
        }
        .animate-floatingNote { animation: floatingNote 10s infinite ease-in-out; }
      `}</style>
    </div>
  )
}

export default MusicSchoolTestimonials;
