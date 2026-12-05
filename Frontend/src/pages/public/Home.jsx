import CategorySection from "../../components/home/CategorySection";
import CompaniesSection from "../../components/home/CompaniesSection";
import CTASection from "../../components/home/CTASection";
import FeaturedJobs from "../../components/home/FeaturedJobs";
import HeroSection from "../../components/home/HeroSection";
import HowItWorks from "../../components/home/HowItWorks";
import SearchBar from "../../components/home/SearchBar";

function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedJobs />
      <CategorySection />
      <CompaniesSection />
      <HowItWorks />
      <CTASection />
    </>
  );
}

export default Home;
