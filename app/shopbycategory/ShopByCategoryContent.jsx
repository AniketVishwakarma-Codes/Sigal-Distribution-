'use client';

import React from 'react';
import Header1 from '@/components/headers/Header1';
import ShopCategories from '@/components/products/ShopCategories';
import ProductsByCategory from '@/components/products/ProductsByCategory';

export default function ShopByCategoryContent() {
  return (
    <>
      <Header1 />
      <ProductsByCategory parentClass="flat-spacing pt-0" />
    </>
  );
}