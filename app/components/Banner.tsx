import Link from "next/link";

export default function Banner() {
  return (
    <div className="banner">
      <div className="row flex flex-col justify-center">
        <h1 className="text-5xl poppins-extrabold text-center">
          Welcome to RM&apos;S Digital Printing
        </h1>
        <img className="image-banner" src="/banner.jpg" alt="Company Banner" loading="lazy"/>
        <p className="text-lg text-center">
          Your one-stop solution for all your printing needs. We offer
          high-quality digital printing services for businesses and individuals
          alike.
        </p>
        <Link href="/products" className="banner-button text-center">
          Explore Our Products
        </Link>
      </div>
    </div>
  );
}
