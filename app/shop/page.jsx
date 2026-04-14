import React, { Suspense } from 'react';
import Topbar from '@/components/headers/Topbar';
import Footer1 from '@/components/footers/Footer1';
import ShopContent from './ShopContent';

// Fallback component for Suspense
const ShopFallback = () => (
  <div className="container flat-spacing">
    <h4>Loading shop...</h4>
  </div>
);

export default function ShopPage() {
  return (
    <>
      <Topbar bgColor="bg-main" />
      <Suspense fallback={<ShopFallback />}>
        <ShopContent />
      </Suspense>
      <Footer1 />
    </>
  );
}
