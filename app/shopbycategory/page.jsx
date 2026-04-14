import React, { Suspense } from 'react';
import Topbar from '@/components/headers/Topbar';
import Footer1 from '@/components/footers/Footer1';
import ShopByCategoryContent from './ShopByCategoryContent';

// Fallback component for Suspense
const ShopFallback = () => (
  <div className="container flat-spacing">
    <h4>Loading shop by category...</h4>
  </div>
);

export default function ShopByCategoryPage() {
  return (
    <>
      <Topbar bgColor="bg-main" />
      <Suspense fallback={<ShopFallback />}>
        <ShopByCategoryContent />
      </Suspense>
      <Footer1 />
    </>
  );
}