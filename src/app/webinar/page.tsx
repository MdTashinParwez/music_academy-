// 'use client'

// import { motion } from "framer-motion";
// import Image from "next/image";

// const webinars = [
//   {
//     title: "The Language of Music",
//     description: "Uncover how melodies speak without words. Learn to interpret and compose music that moves emotions and tells stories.",
//     image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80"
//   },
//   {
//     title: "Live Songwriting Workshop",
//     description: "Join our expert composers in a live interactive session where you'll craft your own song from concept to chorus.",
//     image: "https://images.unsplash.com/photo-1522780206295-7d2fcf89a3b2?auto=format&fit=crop&w=1200&q=80"
//   },
//   {
//     title: "Stage Confidence & Performance",
//     description: "Discover how to own the stage. Build your stage presence, confidence, and connection with your audience.",
//     image: "https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=1200&q=80"
//   },
//   {
//     title: "Music Production Masterclass",
//     description: "From DAWs to mixing magic — learn to produce professional-level tracks from scratch with real-time demonstrations.",
//     image: "https://images.unsplash.com/photo-1533142266415-ac591a4b1732?auto=format&fit=crop&w=1200&q=80"
//   },
//   {
//     title: "The Future of Digital Music",
//     description: "Explore how AI and new-age tools are reshaping how music is created, shared, and experienced worldwide.",
//     image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=1200&q=80"
//   },
//   {
//     title: "Monetize Your Music Online",
//     description: "Turn your passion into income. Learn strategies for streaming, brand collaborations, and building your personal brand.",
//     image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80"
//   },
// ]

// export default function WebinarPage() {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-black via-[#0b1120] to-[#0f172a] pt-32 px-6 md:px-16 text-white">
      
//       {/* Hero Section */}
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }} 
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="max-w-4xl mx-auto text-center mb-20 relative z-10"
//       >
//         <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-500 drop-shadow-lg">
//           Tune In. Learn Live. Grow Fast.
//         </h1>
//         <p className="text-sm md:text-lg text-neutral-300">
//           Experience live, interactive sessions with mentors who breathe music. Each webinar is designed to sharpen your skills, inspire creativity, and connect you with artists around the world.
//         </p>
//       </motion.div>

//       {/* Webinar Sections */}
//       <div className="grid gap-24 max-w-6xl mx-auto">
//         {webinars.map((webinar, idx) => (
//           <motion.div
//             key={idx}
//             initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.7, delay: idx * 0.2 }}
//             className={`flex flex-col md:flex-row items-center md:gap-12 ${idx % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
//           >
//             <div className="md:w-1/2 relative h-80 md:h-96 w-full rounded-xl overflow-hidden shadow-2xl">
//               <Image
//                 src={webinar.image}
//                 alt={webinar.title}
//                 fill
//                 className="object-cover hover:scale-105 transition-transform duration-500"
//                 sizes="(max-width: 768px) 100vw, 50vw"
//               />
//             </div>
//             <div className="md:w-1/2 mt-6 md:mt-0">
//               <h2 className="text-2xl md:text-4xl font-bold mb-4 text-teal-400">{webinar.title}</h2>
//               <p className="text-neutral-300 text-sm md:text-base">{webinar.description}</p>
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* CTA Button */}
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }} 
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: webinars.length * 0.2 }}
//         className="text-center mt-20"
//       >
//         <a
//           href="/signup"
//           className="inline-block px-8 py-4 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-full transition-all duration-300 shadow-lg"
//         >
//           Join the Webinar
//         </a>
//       </motion.div>

//       {/* Subtle Glow Background */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.05),transparent_70%)] pointer-events-none"></div>
//     </div>
//   )
// }

'use client'

import { motion } from "framer-motion";
import Image from "next/image";

const webinars = [
  {
    title: "The Language of Music",
    description: "Uncover how melodies speak without words. Learn to interpret and compose music that moves emotions and tells stories.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Live Songwriting Workshop",
    description: "Join our expert composers in a live interactive session where you'll craft your own song from concept to chorus.",
    image: "https://images.unsplash.com/photo-1741745977996-d9d9047f98db?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    title: "Stage Confidence & Performance",
    description: "Discover how to own the stage. Build your stage presence, confidence, and connection with your audience.",
    image: "https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Music Production Masterclass",
    description: "From DAWs to mixing magic — learn to produce professional-level tracks from scratch with real-time demonstrations.",
    image: "https://images.unsplash.com/photo-1704250952662-409434c37144?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    title: "The Future of Digital Music",
    description: "Explore how AI and new-age tools are reshaping how music is created, shared, and experienced worldwide.",
    image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Monetize Your Music Online",
    description: "Turn your passion into income. Learn strategies for streaming, brand collaborations, and building your personal brand.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80"
  },
];

export default function WebinarPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-black via-[#0b1120] to-[#0f172a] pt-36 px-6 md:px-16 text-white">

      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center mb-20 z-10 relative"
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-500 drop-shadow-lg">
          Tune In. Learn Live. Grow Fast.
        </h1>
        <p className="text-sm md:text-lg text-neutral-300">
          Experience live, interactive sessions with mentors who breathe music. Each webinar is designed to sharpen your skills, inspire creativity, and connect you with artists around the world.
        </p>
      </motion.div>

      {/* Webinar Sections */}
      <div className="grid gap-24 max-w-6xl mx-auto z-10 relative">
        {webinars.map((webinar, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: idx * 0.2 }}
            className={`flex flex-col md:flex-row items-center md:gap-12 ${idx % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
          >
            <div className="md:w-1/2 relative h-80 md:h-96 w-full rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={webinar.image}
                alt={webinar.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="md:w-1/2 mt-6 md:mt-0">
              <h2 className="text-2xl md:text-4xl font-bold mb-4 text-teal-400">{webinar.title}</h2>
              <p className="text-neutral-300 text-sm md:text-base">{webinar.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Button */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: webinars.length * 0.2 }}
        className="text-center mt-20 z-10 relative"
      >
        <a
          href="/signup"
          className="inline-block px-8 py-4 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-full transition-all duration-300 shadow-lg"
        >
          Join the Webinar
        </a>
      </motion.div>

      {/* Subtle Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.05),transparent_70%)] pointer-events-none z-0"></div>
    </div>
  );
}
