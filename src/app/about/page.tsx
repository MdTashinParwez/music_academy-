// 'use client'
// import { motion } from "framer-motion";
// import Image from "next/image";

// const teamMembers = [
//   {
//     id: 1,
//     name: "Elena Briggs",
//     role: "Founder & CEO",
//     image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=60",
//   },
//   {
//     id: 2,
//     name: "Marcus Reid",
//     role: "Head of Development",
//     image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     id: 3,
//     name: "Julia Zhang",
//     role: "Creative Director",
//     image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=60",
//   },
// ];

// function AboutUs() {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-black via-[#0b1120] to-[#0f172a] text-white px-6 md:px-16 lg:px-32 py-24">

//       {/* Hero Section */}
//       <motion.div
//         initial={{ opacity: 0, y: -30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="text-center mb-16"
//       >
//         <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-purple-500">
//           About Us
//         </h1>
//         <p className="mt-4 text-neutral-400 max-w-2xl mx-auto text-lg md:text-xl">
//           We are passionate about music and education, creating an immersive learning experience for everyone.
//         </p>
//       </motion.div>

//       {/* Mission Section */}
//       <motion.div
//         initial={{ opacity: 0, x: -50 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.6 }}
//         className="flex flex-col md:flex-row items-center gap-12 mb-20"
//       >
//         <div className="md:w-1/2">
//           <h2 className="text-3xl md:text-4xl font-bold mb-4 text-teal-400">
//             Our Mission
//           </h2>
//           <p className="text-neutral-300 text-lg">
//             Our mission is to empower aspiring musicians by providing top-notch courses, expert guidance, and a supportive community. We believe in learning by doing and fostering creativity at every step.
//           </p>
//         </div>
//         <div className="md:w-1/2 relative h-80 w-full">
//           <Image
//             src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80"
//             alt="Mission Image"
//             fill
//             className="rounded-2xl object-cover shadow-2xl"
//           />
//         </div>
//       </motion.div>

//       {/* Team Section */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="text-center"
//       >
//         <h2 className="text-3xl md:text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-teal-400">
//           Meet the Team
//         </h2>

//         <div className="flex flex-wrap justify-center gap-10">
//           {teamMembers.map((member) => (
//             <motion.div
//               key={member.id}
//               whileHover={{ scale: 1.05 }}
//               className="w-60 flex flex-col items-center text-center transition-transform duration-300"
//             >
//               <div className="relative h-60 w-60 mb-4">
//                 <Image
//                   src={member.image}
//                   alt={member.name}
//                   fill
//                   className="rounded-full object-cover shadow-lg"
//                 />
//               </div>
//               <h3 className="text-xl font-semibold">{member.name}</h3>
//               <p className="text-neutral-400">{member.role}</p>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>

//       {/* Footer / Call to action */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.3 }}
//         className="mt-24 text-center text-neutral-400 text-sm"
//       >
//         © 2025 Made with ❤️ by <a href="https://tashin.me" className="text-teal-400 hover:underline">Tashin</a>.
//       </motion.div>

//     </div>
//   );
// }

// export default AboutUs;


'use client'

import Image from "next/image";
import { motion } from "framer-motion";

function AboutUs() {
  return (
    <div className="relative bg-gradient-to-b from-black via-[#0b1120] to-[#0f172a] text-white min-h-screen">

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto py-32 px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="md:w-1/2"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-purple-500">
            About Us
          </h1>
          <p className="text-base md:text-lg text-neutral-300">
            We are passionate musicians and educators committed to providing top-notch music education. Our team of professionals guides you through an inspiring learning journey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="md:w-1/2 relative h-80 w-full mt-10 md:mt-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80"
            alt="Mission Image"
            fill
            className="object-cover rounded-xl shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col md:flex-row gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2"
        >
          <h2 className="text-3xl font-bold mb-4 text-teal-400">Our Mission</h2>
          <p className="text-neutral-300 text-base md:text-lg">
            To make high-quality music education accessible to everyone, nurturing creativity and passion through innovative teaching methods and real-world projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:w-1/2"
        >
          <h2 className="text-3xl font-bold mb-4 text-purple-400">Our Vision</h2>
          <p className="text-neutral-300 text-base md:text-lg">
            To become a leading platform for aspiring musicians, connecting learners with professional instructors and providing a collaborative, inspiring environment for growth.
          </p>
        </motion.div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-purple-500">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 justify-center">
          
          {/* Example team members */}
          {[
            { name: "Elena Briggs", role: "Vocal Coach", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=60" },
            { name: "Marcus Reid", role: "Guitar Instructor", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80" },
            { name: "Julia Zhang", role: "Piano Teacher", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=60" },
            { name: "Andre Gomez", role: "Drumming Expert", img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=60" }
          ].map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative w-40 h-40 rounded-full overflow-hidden mb-4 shadow-lg">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-neutral-400">{member.role}</p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-neutral-400">
        <p className="text-xs">
          © Made with ❤️ by <a href="" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-purple-400">Tashin</a>.
        </p>
      </footer>

    </div>
  )
}

export default AboutUs
