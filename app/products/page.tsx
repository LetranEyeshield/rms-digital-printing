'use client';
import Mugs from "../components/products-gallery/Mugs";
import Sintra from "../components/products-gallery/Sintra";
import Envelopes from "../components/products-gallery/Envelopes";
import Magnets from "../components/products-gallery/Magnets";
import Bags from "../components/products-gallery/Bags";
// import Banner from "../components/Banner";
// import { useEffect } from "react";

export default function ProductsPage() {
  // useEffect(() => {
  //     const section = document.getElementById("products-h2");
  //     if (section) {
  //       section.scrollIntoView({
  //         behavior: "smooth",
  //       });
  //     }
  //   }, []);
  return (
    <>
      {/* <Banner /> */}
      <div className="products-page w-full">
        <div className="row">
          <h2 id="products-h2" className="text-5xl poppins-bold text-center">Our Products</h2>
          <p className="text-center leadeing-relaxed">
            Explore our wide range of high-quality digital printing products,
            including custom mugs, Sintra boards, money envelopes, ref magnets,
            and loot bags. Perfect for gifts, events, and business needs.
          </p>
          <Mugs />
          <hr />
          <Sintra />
          <hr />
          <Envelopes />
          <hr />
          <Magnets />
          <hr />
          <Bags />
          <hr />
        </div>
      </div>
    </>
  );
}
