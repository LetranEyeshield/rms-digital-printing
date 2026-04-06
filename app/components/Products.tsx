import Link from "next/link";

export default function Products() {
  return (
    <div className="products-page flex flex-col justify-center">
      <h2 className="text-4xl poppins-bold text-center">Our Products</h2>
      <div className="row flex justify-center gap-8">
        <div className="product-content">
          <Link href="/products#mugs-h3">
            <img src="mug-thumbnail.jpg" alt="mug photo" loading="lazy" />
            <span>Mugs</span>
          </Link>
        </div>
        <div className="product-content">
          <Link href="/products#sintra-h3">
            <img
              src="sintra-board.jpg"
              alt="sintra board photo"
              loading="lazy"
            />
            <span>Sintra Boards</span>
          </Link>
        </div>
      </div>
      <div className="product-content">
        <Link href="/products#money-h3">
          <img
            src="money-envelope.jpg"
            alt="money envelope photo"
            loading="lazy"
          />
          <span>Money Envelopes</span>
        </Link>
      </div>
    </div>
  );
}
