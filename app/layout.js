"use client";

import { usePathname } from "next/navigation";
import "../public/scss/main.scss";
import "photoswipe/style.css";
import "react-range-slider-input/dist/style.css";
import "../public/css/image-compare-viewer.min.css";

import { useEffect } from "react";

import ScrollTop from "@/components/common/ScrollTop";
import Context from "@/context/Context";
import { AuthProvider } from "@/context/AuthContext";

import CartModal from "@/components/modals/CartModal";
import QuickView from "@/components/modals/QuickView";
import QuickAdd from "@/components/modals/QuickAdd";
import Compare from "@/components/modals/Compare";
import MobileMenu from "@/components/modals/MobileMenu";
import NewsLetterModal from "@/components/modals/NewsLetterModal";
import SearchModal from "@/components/modals/SearchModal";
import SizeGuide from "@/components/modals/SizeGuide";
import Wishlist from "@/components/modals/Wishlist";
import DemoModal from "@/components/modals/DemoModal";
import Categories from "@/components/modals/Categories";
import RtlToggler from "@/components/common/RtlToggler";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("bootstrap").then(({ Modal, Offcanvas }) => {
        // Close open modals on route change
        const modalElements = document.querySelectorAll(".modal.show");
        modalElements.forEach((modal) => {
          const modalInstance = Modal.getInstance(modal);
          if (modalInstance) modalInstance.hide();
        });

        // Close open offcanvases on route change
        const offcanvasElements = document.querySelectorAll(".offcanvas.show");
        offcanvasElements.forEach((offcanvas) => {
          const offcanvasInstance = Offcanvas.getInstance(offcanvas);
          if (offcanvasInstance) offcanvasInstance.hide();
        });
      });
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("@/utlis/wow").then((WOW) => {
        const wow = new WOW.default({
          mobile: false,
          live: false,
        });
        wow.init();
      });
    }
  }, [pathname]);

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="preload-wrapper popup-loader">
        <AuthProvider>
          <Context>
            <div id="wrapper">{children}</div>
            <CartModal />
            <QuickView />
            <QuickAdd />
            <MobileMenu />
            <SearchModal />
            <SizeGuide />
            <Wishlist />
            <Categories />
            <ScrollTop />
          </Context>
        </AuthProvider>
      </body>
    </html>
  );
}