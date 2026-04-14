import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar from "@/components/headers/Topbar";
import StoreLocations1 from "@/components/otherPages/StoreLocations1";
import React from "react";
import Link from "next/link";
export const metadata = {
  title: "Store List || SigalDistribution | Handmade Jwellery Portal",
  description: "Discover SigalDistribution, your premier jwellary portal for exquisite handmade jwellary. Connect with artisans, source unique designs, and elevate your retail offerings.",
};

export default function StorelistPage() {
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
              <h3 className="heading text-center">Store Location</h3>
              <ul className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <Link className="link" href={`/`}>
                    Homepage
                  </Link>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>
                  <a className="link" href="#">
                    Pages
                  </a>
                </li>
                <li>
                  <i className="icon-arrRight" />
                </li>
                <li>Store Location</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <StoreLocations1 />
      <Footer1 />
    </>
  );
}
