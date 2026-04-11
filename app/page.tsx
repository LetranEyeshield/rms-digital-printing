import Image from "next/image";

import About from "./components/About";
import Products from "./components/Products";
import Reviews from "./components/Reviews";
import ContactForm from "./components/Contact";
import Banner from "./components/Banner";

export default function Home() {
  return (
    <>
      <Banner />
      <About />
      <Products />
      <Reviews />
      <ContactForm />
    </>
  );
}
