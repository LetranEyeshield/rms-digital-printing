import Link from "next/link";

export default function Products() {
  return (
    <div className="products-section flex flex-col justify-center">
      <h2 className="text-4xl poppins-bold text-center">Our Products</h2>
      <div className="product-wrapper flex justify-center">
        <div className="product-content">
          {/* <Link href="/products#mugs-h3">
            <img src="gallery-mug.jpg" alt="mug photo" loading="lazy" />
            <span>Mugs</span>
          </Link> */}
          <Link href="/mugs">
            <img src="gallery-mug.jpg" alt="mug photo" loading="lazy" />
            <span>Mugs</span>
          </Link>
        </div>
        <div className="product-content">
          <Link href="/sintra">
            <img
              src="sintra-board.jpg"
              alt="sintra board photo"
              loading="lazy"
            />
            <span>Sintra Boards</span>
          </Link>
        </div>
        <div className="product-content">
          <Link href="/money-envelopes">
            <img
              src="money-envelope.jpg"
              alt="money envelope photo"
              loading="lazy"
            />
            <span>Money Envelopes</span>
          </Link>
        </div>
        <div className="product-content">
          <Link href="/ref-magnets">
            <img src="ref-magnets.jpg" alt="ref magnets photo" loading="lazy" />
            <span>Ref Magnets</span>
          </Link>
        </div>
        <div className="product-content">
          <Link href="/loot-bags">
            <img src="loot-bags.jpg" alt="loot bags photo" loading="lazy" />
            <span>Loot Bags</span>
          </Link>
        </div>
        <div className="product-content">
          <Link href="/tote-bags">
            <img src="tote-bags.jpg" alt="loot bags photo" loading="lazy" />
            <span>Tote Bags</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
