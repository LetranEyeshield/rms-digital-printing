"use client";

import "yet-another-react-lightbox/styles.css";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function MoneyEnvelopes() {
  const totalImages = 7; //Change this to the actual number of images you have in the /money-envelopes/ folder
  const IMAGES = Array.from({ length: totalImages }, (_, i) => ({
    src: `/money-envelopes/${i + 1}.jpg`,
  })).reverse();

  const ITEMS_PER_LOAD = 7;

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const loaderRef = useRef<HTMLDivElement | null>(null);

  const visibleImages = IMAGES.slice(0, visibleCount);

  // 🔥 Infinite Scroll (Intersection Observer)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + ITEMS_PER_LOAD, IMAGES.length),
          );
        }
      },
      {
        rootMargin: "200px", // trigger earlier
      },
    );

    const current = loaderRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [IMAGES.length]);

  return (
    <>
      <div className="money-envelopes-page w-full">
        <div className="row">
          <h1 className="money-envelopes-h1 text-5xl poppins-extrabold text-center">
            MONEY ENVELOPES
          </h1>

          {/* Grid */}
          <div className="grid-div grid grid-cols-2 md:grid-cols-5 gap-4 w-full">
            {visibleImages.map((img, idx) => (
              <div
                // key={idx}
                key={img.src}
                onClick={() => setOpenIndex(idx)}
                className="cursor-pointer"
              >
                <Image
                  src={img.src}
                  //   alt={`Gallery ${idx}`}
                  alt={`Gallery ${img.src}`}
                  width={400}
                  height={300}
                  loading="lazy"
                  className="rounded shadow object-cover w-full h-[200px]"
                />
              </div>
            ))}
          </div>

          {/* Loader Trigger */}
          {visibleCount < IMAGES.length && (
            <div
              ref={loaderRef}
              className="h-20 flex items-center justify-center"
            >
              <span className="text-white">Loading more...</span>
            </div>
          )}

          {/* Lightbox */}
          {openIndex !== null && (
            <Lightbox
              open
              index={openIndex}
              close={() => setOpenIndex(null)}
              slides={IMAGES}
              plugins={[Zoom]}
              zoom={{ maxZoomPixelRatio: 3 }}
            />
          )}
          <div className="see-other-products">
            <div className="row">
              <h2 className="text-4xl text-center poppins-bold">
                SEE MORE PRODUCTS
              </h2>
              <div className="other-products-wrapper">
                <div className="product-content">
                  <Link href="/mugs">
                    <img
                      src="gallery-mug.jpg"
                      alt="mug photo"
                      loading="lazy"
                    />
                    <span>Mugs</span>
                  </Link>
                </div>
                <div className="product-content">
                  <Link href="/sintra-boards">
                    <img
                      src="sintra-board.jpg"
                      alt="sintra board photo"
                      loading="lazy"
                    />
                    <span>Sintra Boards</span>
                  </Link>
                </div>
                <div className="product-content">
                  <Link href="/ref-magnets">
                    <img
                      src="ref-magnets.jpg"
                      alt="ref magnets photo"
                      loading="lazy"
                    />
                    <span>Ref Magnets</span>
                  </Link>
                </div>
                <div className="product-content">
                  <Link href="/loot-bags">
                    <img
                      src="loot-bags.jpg"
                      alt="loot bags photo"
                      loading="lazy"
                    />
                    <span>Loot Bags</span>
                  </Link>
                </div>
                <div className="product-content">
                  <Link href="/tote-bags">
                    <img
                      src="tote-bags.jpg"
                      alt="tote bags photo"
                      loading="lazy"
                    />
                    <span>Tote Bags</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
