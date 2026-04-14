import React from "react";
import { fetchProducts } from "@/lib/api"; // ✅ correct path to your api function
import Topbar from "@/components/headers/Topbar";
import Header1 from "@/components/headers/Header1";
import Breadcumb from "@/components/productDetails/Breadcumb";
import Details1 from "@/components/productDetails/details/Details1";
import Descriptions1 from "@/components/productDetails/descriptions/Descriptions1";
import RelatedProducts from "@/components/productDetails/RelatedProducts";
import Footer1 from "@/components/footers/Footer1";

export default async function ProductDetailPage({ params }) {
  const { id } = params;

  const result = await fetchProducts(null, null, null, null, "", id);
  const product = result?.data?.[0];

  if (!product) {
    return (
      <div style={{ padding: "4rem", textAlign: "center" }}>
        <h2>Oops! Product not found.</h2>
        <p>Check the product ID or try again later.</p>
      </div>
    );
  }

  return (
    <>
      <Topbar bgColor="bg-main" />
      <Header1 />
      <Breadcumb product={product} />
      <Details1 product={product} />
      <Descriptions1 product={product} />
      <RelatedProducts />
      <Footer1 hasPaddingBottom />
    </>
  );
}
