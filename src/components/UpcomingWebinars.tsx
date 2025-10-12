// 'use client'
// import Link from "next/link"
// import { HoverEffect } from "./ui/card-hover-effect";

// function UpcomingWebinars() {

//   const featuredWebinars = [
//     {
//       title: 'Understanding Music Theory',
//       description:
//         'Dive deep into the fundamentals of music theory and enhance your musical skills.',
//       slug: 'understanding-music-theory',
//       isFeatured: true,
//     },
//     {
//       title: 'The Art of Songwriting',
//       description:
//         'Learn the craft of songwriting from experienced musicians and songwriters.',
//       slug: 'the-art-of-songwriting',
//       isFeatured: true,
//     },
//     {
//       title: 'Mastering Your Instrument',
//       description:
//         'Advanced techniques to master your musical instrument of choice.',
//       slug: 'mastering-your-instrument',
//       isFeatured: true,
//     },
//     {
//       title: 'Music Production Essentials',
//       description:
//         'Get started with music production with this comprehensive overview.',
//       slug: 'music-production-essentials',
//       isFeatured: true,
//     },
//     // Added two more webinars
//     {
//       title: 'Live Performance Techniques',
//       description:
//         'Enhance your live performance skills with expert tips and strategies.',
//       slug: 'live-performance-techniques',
//       isFeatured: true,
//     },
//     {
//       title: 'Digital Music Marketing',
//       description:
//         'Learn how to promote your music effectively in the digital age.',
//       slug: 'digital-music-marketing',
//       isFeatured: true,
//     },
//   ];

//   return (
//     <div className="p-12 bg-gray-900">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6">
//         <div className="text-center">
//           <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">FEATURED WEBINARS</h2>
//           <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">Enhance Your Musical Journey</p>
//         </div>

//         <div className="mt-10">
//           <HoverEffect
//           items={featuredWebinars.map(webinar => (
//             {
//               title: webinar.title,
//               description: webinar.description,
//               link: '/'
//             }
//           ))}
//           />
//         </div>

//         <div className="mt-10 text-center">
//           <Link href={"/"}
//           className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
//           >
//             View All webinars
//           </Link>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default UpcomingWebinars

"use client";
import Link from "next/link";
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinars() {
  const featuredWebinars = [
    {
      title: "The Language of Music",
      description:
        "Uncover how melodies speak without words. Learn to interpret and compose music that moves emotions and tells stories.",
      slug: "the-language-of-music",
      isFeatured: true,
    },
    {
      title: "Live Songwriting Workshop",
      description:
        "Join our expert composers in a live interactive session where you'll craft your own song from concept to chorus.",
      slug: "live-songwriting-workshop",
      isFeatured: true,
    },
    {
      title: "Stage Confidence & Performance",
      description:
        "Discover how to own the stage. Build your stage presence, confidence, and connection with your audience.",
      slug: "stage-confidence-and-performance",
      isFeatured: true,
    },
    {
      title: "Music Production Masterclass",
      description:
        "From DAWs to mixing magic — learn how to produce professional-level tracks from scratch with real-time demonstrations.",
      slug: "music-production-masterclass",
      isFeatured: true,
    },
    {
      title: "The Future of Digital Music",
      description:
        "Explore how AI and new-age tools are reshaping how music is created, shared, and experienced worldwide.",
      slug: "the-future-of-digital-music",
      isFeatured: true,
    },
    {
      title: "Monetize Your Music Online",
      description:
        "Turn your passion into income. Learn strategies for streaming, brand collaborations, and building your personal brand.",
      slug: "monetize-your-music-online",
      isFeatured: true,
    },
  ];

  return (
    <div className="relative py-20 bg-gradient-to-b from-[#05070f] via-[#0b1120] to-black overflow-hidden">
      {/* Ambient Light Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,255,255,0.1),transparent_70%)] blur-3xl"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,0,128,0.07),transparent_60%)] blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm sm:text-base text-cyan-400 font-semibold tracking-widest uppercase">
            Upcoming Live Webinars
          </h2>
          <p className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_0_10px_rgba(0,255,255,0.3)]">
            Tune In. Learn Live. Grow Fast.
          </p>
          <p className="mt-5 text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Experience live, interactive sessions with mentors who breathe music.
            Each webinar is designed to sharpen your skills, inspire creativity,
            and connect you with artists around the world.
          </p>
        </div>

        {/* Webinars Grid */}
        <div className="mt-10">
          <HoverEffect
            items={featuredWebinars.map((webinar) => ({
              title: webinar.title,
              description: webinar.description,
              link: `/webinars/${webinar.slug}`,
            }))}
          />
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center">
          <Link
            href="/webinar"
            className="inline-block px-8 py-3 rounded-xl border border-cyan-500/40 text-white font-semibold bg-gradient-to-r from-cyan-500/20 to-pink-500/20 hover:from-cyan-500/40 hover:to-pink-500/40 backdrop-blur-md shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:scale-[1.03]"
          >
            Explore All Webinars
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UpcomingWebinars;
