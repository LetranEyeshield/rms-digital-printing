"use client";
import "yet-another-react-lightbox/styles.css";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { useState } from "react";
import Image from "next/image";

export default function Mugs() {
  //FOR GALLERY
  const totalImages = 3; // Change this to the actual number of images you have in the /money-envelopes/ folder
  const IMAGES = Array.from({ length: totalImages }, (_, i) => ({
    // src: `/images/gallery/photo-${i + 1}.jpg`,
    src: `/money-envelopes/${i + 1}.jpg`,
  }));

  const getImages = IMAGES.length;

  const ITEMS_PER_PAGE = 10;

  const [page, setPage] = useState(1);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const paginatedImages = IMAGES.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const totalPages = Math.ceil(IMAGES.length / ITEMS_PER_PAGE);
  return (
    <>
      <h3 id="envelopes-h3" className="text-3xl poppins-bold">
        MONEY ENVELOPES
      </h3>
      <div className="gallery-image-wrapper grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 px-4">
        {paginatedImages.map((img, idx) => (
          <div
            key={idx}
            onClick={() => setOpenIndex((page - 1) * ITEMS_PER_PAGE + idx)}
            className="cursor-pointer"
          >
            <Image
              src={img.src}
              alt={`Gallery ${idx}`}
              width={400}
              height={300}
              loading="lazy"
              className="rounded shadow object-cover cursor-pointer"
            />
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination-div">
        {/* First */}
        <button
          onClick={() => setPage(1)}
          disabled={page === 1}
          className="bg-blue-400 text-white rounded disabled:opacity-50"
        >
          First
        </button>

        {/* Prev */}
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="bg-blue-400 rounded disabled:opacity-50"
        >
          Prev
        </button>

        {/* 🔥 Dynamic Page Numbers (e.g. 2 3 4 5 6) */}
        {(() => {
          const PAGE_WINDOW = 5; // how many numbers to show
          let start = Math.max(1, page - Math.floor(PAGE_WINDOW / 2));
          let end = start + PAGE_WINDOW - 1;

          if (end > totalPages) {
            end = totalPages;
            start = Math.max(1, end - PAGE_WINDOW + 1);
          }

          return Array.from({ length: end - start + 1 }, (_, i) => {
            const p = start + i;
            return (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-1 rounded ${
                  page === p ? "bg-white text-black" : "bg-blue-400 text-white"
                }`}
              >
                {p}
              </button>
            );
          });
        })()}

        {/* Next */}
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="bg-blue-400 text-white rounded disabled:opacity-50"
        >
          Next
        </button>

        {/* Last */}
        <button
          onClick={() => setPage(totalPages)}
          disabled={page === totalPages}
          className="bg-blue-400 text-white rounded disabled:opacity-50"
        >
          Last
        </button>
      </div>
      {/* <div className="get-images-count">{getImages + " Images"}</div> */}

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
    </>
  );
}
