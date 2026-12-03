import Hero from "../components/Hero";
import TrustBadges from "../components/TrustedBadge";
import ShopCategories from "../components/ShopCategories";
import RepairBanner from "../components/RepairBanner";
import AboutIntro from "../components/AboutIntro";
import FeaturedProducts from "../components/FeaturedProducts";

// Navbar, Footer aur AnnouncementBar Layout.jsx mein hain
const Home = () => {
  return (
    <>
      <Hero />
      <TrustBadges />
      <ShopCategories />
      <FeaturedProducts />
      <RepairBanner />
      <AboutIntro />
    </>
  );
};

export default Home;