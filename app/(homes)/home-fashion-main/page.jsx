import Features from "@/components/common/Features";
import Footer1 from "@/components/footers/Footer1";
import Header2 from "@/components/headers/Header2";
import BannerTab from "@/components/common/BannerTab";
import Collections from "@/components/homes/fashion-main/Collections";
import Collections2 from "@/components/homes/fashion-main/Collections2";
import Hero from "@/components/homes/fashion-main/Hero";
import Products from "@/components/common/Products";
import ShopGram from "@/components/common/ShopGram2";
import Testimonials from "@/components/homes/fashion-main/Testimonials";
import React from "react";
import Features2 from "@/components/common/Features2";

export const metadata = {
  title:
    "Home Fashion Main || SigalDistribution | Handmade Jwellery Portal",
  description: "Discover SigalDistribution, your premier jwellary portal for exquisite handmade jwellary. Connect with artisans, source unique designs, and elevate your retail offerings.",
};

export default function HomeFashionMainPage() {
  return (
    <>
      <Header2 />
      <Hero />
      <Collections />
      <BannerTab />
      <Products />
      <Collections2 />
      <Features2 />
      <Testimonials />
      <ShopGram />
      <Footer1 />
    </>
  );
}
