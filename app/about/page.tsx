"use client";
// import { useEffect } from "react";
// import Banner from "../components/Banner";

export default function About() {
  // useEffect(() => {
  //   const section = document.getElementById("about-h2");
  //   if (section) {
  //     section.scrollIntoView({
  //       behavior: "smooth",
  //     });
  //   }
  // }, []);
  return (
    <>
      {/* <Banner /> */}
      <div className="about-page">
        <div className="row">
          <h2 id="about-h2" className="text-4xl poppins-bold text-center">
            About Us
          </h2>
          <p className="text-center leading-relaxed">
            At RM&apos;S Digital Printing, creativity meets quality in every
            product we make. What started with custom-printed mugs has grown
            into a one-stop shop for personalized items perfect for gifts,
            events, and business needs. We specialize in mug printing, Sintra
            boards, money envelopes, ref magnets, loot bags, and tote bags, all
            designed with care and printed with precision. Whether you're
            celebrating a milestone, promoting your brand, or simply adding a
            personal touch, RM'S Digital Printing is here to bring your ideas to
            life. With a strong focus on customer satisfaction, we turn your
            vision into beautifully crafted keepsakes that leave a lasting
            impression. Whether you need business cards, flyers, banners, or any
            other printing services, we have the expertise and resources to meet
            your needs. We pride ourselves on our attention to detail and our
            ability to bring your vision to life. Contact us today to learn more
            about how we can help you with your printing needs.
          </p>
          <p className="text-center leading-relaxed">
            Thank you for choosing RMS Digital Printing. We look forward to
            partnering with you on your next printing project and helping you
            achieve your vision with our exceptional services.
          </p>
          <h3 className="location-h2 text-3xl poppins-bold text-center">
            Our Location
          </h3>
          <iframe
            src="https://www.google.com/maps/embed?pb=!4v1775869040452!6m8!1m7!1sQlKsptc44OziF1WlGC6iqg!2m2!1d15.9947516386304!2d120.5405910662674!3f260.53!4f-9.069999999999993!5f0.7820865974627469"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </>
  );
}
