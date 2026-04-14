import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar from "@/components/headers/Topbar";
import BannerCollection from "@/components/homes/home-1/BannerCollection";
import BannerCountdown from "@/components/homes/home-1/BannerCountdown";
import Blogs from "@/components/common/Blogs";
import Collections from "@/components/homes/home-1/Collections";
import Features from "@/components/common/Features";
import Hero from "@/components/homes/home-1/Hero";
import Products from "@/components/common/Products3";
import Testimonials from "@/components/common/Testimonials";
import SeasonContent from "./seasons/SeasonContent";

export const metadata = {
  title: "Home || SigalDistribution | Handmade Jwellery Portal",
  description: "Discover SigalDistribution, your premier jwellary portal for exquisite handmade jwellary. Connect with artisans, source unique designs, and elevate your retail offerings.",
};

export default function HomePage() {
  return (
    <>
      <Topbar />
      <Header1 />
      <Hero />
      
      <BannerCollection />
      {/* <Testimonials />
      <Blogs /> */}
      {/* <SeasonContent showFilters ={false}/> */}
      <Collections />
      <Features />
      <Footer1 />
    </>
  );
}
