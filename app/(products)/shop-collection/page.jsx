import React, { Suspense } from 'react';
import Topbar from '@/components/headers/Topbar';
import Header1 from '@/components/headers/Header1';
import Footer1 from '@/components/footers/Footer1';
import ShopCollectionContent from './ShopCollectionContent';

// Fallback component for Suspense
const ShopCollectionFallback = () => (
  <section className="flat-spacing">
    <div className="container">
      <h4>Loading collections...</h4>
    </div>
  </section>
);

export default function ShopCollectionPage() {
  return (
    <>
      <Topbar bgColor="bg-main" />
      <Header1 />
      <div
        className="page-title"
        style={{ backgroundImage: "url(/images/section/page-title.jpg)" }}
      >
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">Collections</h3>
              <ul className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <a className="link" href={`/`}>
                    Homepage
                  </a>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>Collections</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Suspense fallback={<ShopCollectionFallback />}>
        <ShopCollectionContent />
      </Suspense>
      <Footer1 />
    </>
  );
}