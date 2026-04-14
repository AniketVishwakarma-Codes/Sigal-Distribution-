import Header1 from "@/components/headers/Header1";
import Topbar from "@/components/headers/Topbar";
import React from "react";
import { ViewCartClient } from "./ViewCartClient";

export default function ViewCartPage(){

    return(
        <>
        <Topbar/>
        <Header1/>
         <div
        className="page-title"
        style={{ backgroundImage: "url(/images/section/page-title.jpg)" }}
      >
        <div className="container">
          <h3 className="heading text-center">View Cart</h3>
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
            <a href="/view-cart" className="item-link">
              View Cart
            </a>
          </ul>
        </div>
       
      </div>
       <ViewCartClient/>
        </>
        
    );
};