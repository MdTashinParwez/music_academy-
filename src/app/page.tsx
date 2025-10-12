import FeaturedCourses from "@/components/FeaturedCourses";
import HeroSection from "@/components/HeroSection";
import TestimonialCards from "@/components/TestimonialCards";
import WhyChooseUs from "@/components/WhyChooseUs";
import { main } from "motion/react-client";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import Image from "next/image";
import Instructors from "@/components/Instructors";
import Footer from "@/components/Footer";

export default function Home() {
  return (
   <main
      className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      
      
      <HeroSection />
      <FeaturedCourses />
      <WhyChooseUs />
      <TestimonialCards />
     <UpcomingWebinars />
     <Instructors />
     {/* <Footer />/ */}
    </main>
  );
}
