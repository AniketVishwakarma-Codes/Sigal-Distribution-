import React, { Suspense } from 'react';
import Topbar from '@/components/headers/Topbar';
import Header1 from '@/components/headers/Header1';
import Footer1 from '@/components/footers/Footer1';
import SeasonContent from './SeasonContent';

// Fallback component for Suspense
const SeasonFallback = () => (
  <div className="container flat-spacing">
    <h4>Loading seasons...</h4>
  </div>
);

export default function SeasonPage() {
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
              <h3 className="heading text-center">Seasons</h3>
              <ul className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <a className="link" href={`/`}>
                    Homepage
                  </a>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>Seasons</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Suspense fallback={<SeasonFallback />}>
        <SeasonContent />
      </Suspense>
      <Footer1 />
    </>
  );
}