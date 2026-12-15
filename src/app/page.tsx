import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import AboutStudio from "@/components/sections/AboutStudio";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import InteriorCategories from "@/components/sections/InteriorCategories";

const SiteShowcase = dynamic(() => import("@/components/sections/SiteShowcase"));
const DesignProcess = dynamic(() => import("@/components/sections/DesignProcess"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const MaterialPartners = dynamic(() => import("@/components/sections/MaterialPartners"));
const HomeFAQ = dynamic(() => import("@/components/sections/HomeFAQ"));
const ContactCTA = dynamic(() => import("@/components/sections/ContactCTA"));

export default function Home() {
  return (
    <>
      <Hero />
      <AboutStudio />
      <FeaturedProjects />
      <SiteShowcase />
      <WhyChooseUs />
      <InteriorCategories />
      <DesignProcess />
      <Testimonials />
      <MaterialPartners />
      <HomeFAQ />
      <ContactCTA />
    </>
  );
}
