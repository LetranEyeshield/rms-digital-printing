import Image from "next/image";
import Header from "./components/Header";
import Banner from "./components/Banner";
import About from "./components/About";
import Products from "./components/Products";
import Reviews from "./components/Reviews";
import ContactForm from "./components/Contact";

export default function Home() {
  return (
    <div className="wrapper flex flex-col justify-center">
      <Header />
      <Banner />
      <About />
      <Products />
      <Reviews  />
      <ContactForm />
    </div>
  );
}
