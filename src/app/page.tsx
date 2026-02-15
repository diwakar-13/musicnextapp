import FeaturedCourses from "@/components/FeaturedCourses";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Instructor from "@/components/Instructor";
import MusicSchoolTestimonial from "@/components/MusicSchoolTestimonial";
import UpcomingWebinar from "@/components/UpcomingWebinar";

const page = () => {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <HeroSection />
      <FeaturedCourses />
      <MusicSchoolTestimonial />
      <UpcomingWebinar />
      <Instructor />
      <Footer />
    </main>
  );
};

export default page;
