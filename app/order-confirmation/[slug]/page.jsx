import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar from "@/components/headers/Topbar";

import dynamic from "next/dynamic";

// Dynamically import the client component
const OrderConfirmationClient = dynamic(
  () => import("./OrderConfirmationClient"),
  {
    ssr: true,
  }
);

export default function OrderConfirmationPage({ params }) {
  return (
    <>
      <Topbar bgColor="bg-main" />
      <Header1 />
      <div
        className="page-title"
        style={{ backgroundImage: "url(/images/section/page-title.jpg)" }}
      >
        <div className="container">
          <h3 className="heading text-center">Order Confirmation</h3>
          <ul className="breadcrumbs d-flex align-items-center justify-content-center">
            <li>
              <a href="/" className="item-link">
                Homepage
              </a>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>
              <a href="/shop" className="item-link">
                Shop
              </a>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <li>
              <a href="/checkout" className="item-link">
                Checkout
              </a>
            </li>
            <li>
              <i className="icon-arrRight" />
            </li>
            <a href="/order-confirmation" className="item-link">
              Order Confirmation
            </a>
          </ul>
        </div>
      </div>

      <OrderConfirmationClient orderno={params.slug} />
      <Footer1 />
    </>
  );
}
