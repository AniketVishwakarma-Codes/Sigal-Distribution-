'use client';

import React from 'react';
import Header1 from '@/components/headers/Header1';
import ShopCategories from '@/components/products/ShopCategories';
import Products1 from '@/components/products/Products1';

export default function ShopContent() {
  return (
    <>
      <Header1 />
      <ShopCategories />
      <Products1 parentClass="flat-spacing pt-0" />
    </>
  );
}