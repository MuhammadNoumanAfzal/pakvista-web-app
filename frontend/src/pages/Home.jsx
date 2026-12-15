import HeroSection from "../components/home/HeroSection";
import SearchBar from "../components/home/SearchBar";
import PackageCategories from "../components/home/PackageCategories";
import FeaturedPackages from "../components/home/FeaturedPackages";
import PopularDestinations from "../components/home/PopularDestinations";
import HowItWorks from "../components/home/HowItWorks";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import CtaSection from "../components/home/CtaSection";

function Home() {
  return (
    <div>
      <HeroSection />
      <SearchBar />
      <PackageCategories />
      <FeaturedPackages />
      <PopularDestinations />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <CtaSection />
    </div>
  );
}

export default Home;
