import MarqueeSection2 from "@/components/common/MarqueeSection2";
import Footer1 from "@/components/footers/Footer1";
import Header12 from "@/components/headers/Header12";

import Topbar from "@/components/headers/Topbar";
import Banner from "@/components/homes/pet-store/Banner";
import BannerCountdown from "@/components/homes/pet-store/BannerCountdown";
import Benefits from "@/components/homes/pet-store/Benefits";
import Blogs from "@/components/homes/pet-store/Blogs";
import Categories from "@/components/homes/pet-store/Categories";
import Hero from "@/components/homes/pet-store/Hero";
import Products from "@/components/homes/pet-store/Products";
import Products2 from "@/components/homes/pet-store/Products2";
import Products3 from "@/components/homes/pet-store/Products3";
import React from "react";

export const metadata = {
  title:
    "Home Pet Store || SigalDistribution | Handmade Jwellery Portal",
  description: "Discover SigalDistribution, your premier jwellary portal for exquisite handmade jwellary. Connect with artisans, source unique designs, and elevate your retail offerings.",
};

export default function HomePetStorePage() {
  return (
    <>
      <Topbar bgColor=" has-line-bot bg-purple" />
      <Header12 />
      <Benefits />
      <Hero />
      <Categories />
      <Products />
      <BannerCountdown />
      <Products2 />
      <Banner />
      <Products3 />
      <Blogs />
      <MarqueeSection2 parentClass="tf-marquee bg-light-pink-3 border-0" />
      <Footer1 dark />
    </>
  );
}
