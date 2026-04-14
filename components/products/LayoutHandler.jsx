"use client";
import { useEffect, useState } from "react";

export default function LayoutHandler({
  activeLayout,
  setActiveLayout,
  hasSidebar = false,
}) {
  const [screenSize, setScreenSize] = useState(1200); // default to desktop

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setScreenSize(width);

      if (width < 1200 && width > 767) {
        setActiveLayout((pre) => (pre > 3 ? 3 : pre));
      } else if (width < 768) {
        setActiveLayout((pre) => (pre > 1 ? 1 : pre));
      }
    };

    handleResize(); // Run on first load
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setActiveLayout]);

  const isMobile = screenSize < 768;
  const isTablet = screenSize >= 768 && screenSize < 1200;
  const isDesktop = screenSize >= 1200;

  return (
    <>
      {/* Layout 1 */}
      <li
        className={`tf-view-layout-switch sw-layout-list list-layout ${
          activeLayout === 1 ? "active" : ""
        }`}
        onClick={() => setActiveLayout(1)}
        data-value-layout="list"
      >
        <div className="item">
          <svg className="icon" width={20} height={20} viewBox="0 0 20 20" fill="none">
            <circle cx={3} cy={6} r="2.5" stroke="#181818" />
            <rect x="7.5" y="3.5" width={12} height={5} rx="2.5" stroke="#181818" />
            <circle cx={3} cy={14} r="2.5" stroke="#181818" />
            <rect x="7.5" y="11.5" width={12} height={5} rx="2.5" stroke="#181818" />
          </svg>
        </div>
      </li>

      {/* Layout 2 */}
      {!isMobile && (
        <li
          className={`tf-view-layout-switch sw-layout-2 ${
            activeLayout === 2 ? "active" : ""
          }`}
          onClick={() => setActiveLayout(2)}
          data-value-layout="tf-col-2"
        >
          <div className="item">
            <svg className="icon" width={20} height={20} viewBox="0 0 20 20" fill="none">
              <circle cx={6} cy={6} r="2.5" stroke="#181818" />
              <circle cx={14} cy={6} r="2.5" stroke="#181818" />
              <circle cx={6} cy={14} r="2.5" stroke="#181818" />
              <circle cx={14} cy={14} r="2.5" stroke="#181818" />
            </svg>
          </div>
        </li>
      )}

      {/* Layout 3 */}
      {isTablet || isDesktop ? (
        <li
          className={`tf-view-layout-switch sw-layout-3 ${
            activeLayout === 3 ? "active" : ""
          }`}
          onClick={() => setActiveLayout(3)}
          data-value-layout="tf-col-3"
        >
          <div className="item">
            <svg className="icon" width={22} height={20} viewBox="0 0 22 20" fill="none">
              <circle cx={3} cy={6} r="2.5" stroke="#181818" />
              <circle cx={11} cy={6} r="2.5" stroke="#181818" />
              <circle cx={19} cy={6} r="2.5" stroke="#181818" />
              <circle cx={3} cy={14} r="2.5" stroke="#181818" />
              <circle cx={11} cy={14} r="2.5" stroke="#181818" />
              <circle cx={19} cy={14} r="2.5" stroke="#181818" />
            </svg>
          </div>
        </li>
      ) : null}

      {/* Layout 4 */}
      {isDesktop && (
        <li
          className={`tf-view-layout-switch sw-layout-4 ${
            activeLayout === 4 ? "active" : ""
          }`}
          onClick={() => setActiveLayout(4)}
          data-value-layout="tf-col-4"
        >
          <div className="item">
            <svg className="icon" width={30} height={20} viewBox="0 0 30 20" fill="none">
              <circle cx={3} cy={6} r="2.5" stroke="#181818" />
              <circle cx={11} cy={6} r="2.5" stroke="#181818" />
              <circle cx={19} cy={6} r="2.5" stroke="#181818" />
              <circle cx={27} cy={6} r="2.5" stroke="#181818" />
              <circle cx={3} cy={14} r="2.5" stroke="#181818" />
              <circle cx={11} cy={14} r="2.5" stroke="#181818" />
              <circle cx={19} cy={14} r="2.5" stroke="#181818" />
              <circle cx={27} cy={14} r="2.5" stroke="#181818" />
            </svg>
          </div>
        </li>
      )}

      {/* Layout 5 */}
      {!hasSidebar && isDesktop && (
        <li
          className={`tf-view-layout-switch sw-layout-5 ${
            activeLayout === 5 ? "active" : ""
          }`}
          onClick={() => setActiveLayout(5)}
          data-value-layout="tf-col-5"
        >
          <div className="item">
            <svg className="icon" width={38} height={20} viewBox="0 0 38 20" fill="none">
              <circle cx={3} cy={6} r="2.5" stroke="#181818" />
              <circle cx={11} cy={6} r="2.5" stroke="#181818" />
              <circle cx={19} cy={6} r="2.5" stroke="#181818" />
              <circle cx={27} cy={6} r="2.5" stroke="#181818" />
              <circle cx={35} cy={6} r="2.5" stroke="#181818" />
              <circle cx={3} cy={14} r="2.5" stroke="#181818" />
              <circle cx={11} cy={14} r="2.5" stroke="#181818" />
              <circle cx={19} cy={14} r="2.5" stroke="#181818" />
              <circle cx={27} cy={14} r="2.5" stroke="#181818" />
              <circle cx={35} cy={14} r="2.5" stroke="#181818" />
            </svg>
          </div>
        </li>
      )}
    </>
  );
}
