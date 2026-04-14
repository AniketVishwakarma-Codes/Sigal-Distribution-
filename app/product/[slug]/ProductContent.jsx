import React from 'react';
import Topbar from "@/components/headers/Topbar";
import Header1 from "@/components/headers/Header1";
import Breadcumb from "@/components/productDetails/Breadcumb";
import RelatedProducts from "@/components/productDetails/RelatedProducts";
import Footer1 from "@/components/footers/Footer1";
import Details1 from '@/components/productDetails/details/Details1';

const ProductContent = ({ product }) => {
  return (
    <div>
      <Topbar bgColor="bg-main" />
      <Header1 />
      <Breadcumb product={product} />
      <Details1 product={product} />
      <RelatedProducts
        collection={product.collection?.slug || "All"}
        category={product.category?.slug || "All"}
      />
      <Footer1 />
    </div>
  );
};

export default ProductContent;
