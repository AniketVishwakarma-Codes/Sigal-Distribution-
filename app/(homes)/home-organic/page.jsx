import Features from "@/components/common/Features";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import BannerCountdown from "@/components/homes/organic/BannerCountdown";
import Collections from "@/components/homes/organic/Collections";
import Hero from "@/components/homes/organic/Hero";
import Products1 from "@/components/homes/organic/Products1";
import Products2 from "@/components/homes/organic/Products2";
import ShopGram from "@/components/homes/organic/ShopGram";
import Testimonials from "@/components/homes/organic/Testimonials";
import React from "react";

export const metadata = {
  title:
    "Home Organic || SigalDistribution | Handmade Jwellery Portal",
  description: "Discover SigalDistribution, your premier jwellary portal for exquisite handmade jwellary. Connect with artisans, source unique designs, and elevate your retail offerings.",
};

export default function HomeOrganicPage() {
  return (
    <>
      <Header1 fullWidth />

      <Hero />
      <Products1 />
      <Collections />
      <BannerCountdown />
      <Products2 />
      <Testimonials />
      <Features parentClass="flat-spacing pt-0" />
      <ShopGram />
      <Footer1 border={false} />
    </>
  );
}
