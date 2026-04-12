"use client";
// import { useEffect } from "react";
// import Banner from "../components/Banner";

export default function Reviews() {
  // useEffect(() => {
  //   const section = document.getElementById("reviews-h2");
  //   if (section) {
  //     section.scrollIntoView({
  //       behavior: "smooth",
  //     });
  //   }
  // }, []);

  return (
    <>
      {/* <Banner /> */}
      <div className="reviews-page">
        <h2 id="reviews-h2" className="text-4xl poppins-bold text-center">
          Reviews
        </h2>
        <div className="reviews-wrapper flex flex-col justify-center gap-8">
          <div className="review-content flex flex-col justify-center gap-4 text-center border-2 border-gray-300 rounded-lg">
            <span className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </span>
            <p className="text-lg poppins-regular text-center leading-relaxed">
              Thank You so much RM&apos;s Digital Printing.. Super ganda at
              super affordable price pa.. Sa uulitin po😊❤
            </p>
            <span className="author text-sm poppins-regular text-center">
              - Myrasol Fruto Orpiano -
            </span>
          </div>
          <div className="review-content flex flex-col justify-center gap-4 text-center border-2 border-gray-300 rounded-lg">
            <span className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </span>
            <p className="text-lg poppins-regular text-center leading-relaxed">
              Thank you RM&apos;s Digital Printing s magandang souvenir na
              ginawa nyo sa aking kapatid noong binyag nya.
            </p>
            <span className="author text-sm poppins-regular text-center">
              - Emma Rhose Baniaga -
            </span>
          </div>
          <div className="review-content flex flex-col justify-center gap-4 text-center border-2 border-gray-300 rounded-lg">
            <span className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </span>
            <p className="text-lg poppins-regular text-center leading-relaxed">
              Thank you RM&apos;s Digital Printing for the beautiful souvenir
              for my daughter's christening.
            </p>
            <span className="author text-sm poppins-regular text-center">
              - Rosemarie Macarling Baniaga -
            </span>
          </div>
          <div className="review-content flex flex-col justify-center gap-4 text-center border-2 border-gray-300 rounded-lg">
            <span className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </span>
            <p className="text-lg poppins-regular text-center leading-relaxed">
              Thank you so much RM&apos;s Digital Printing sa napakagandang Mug
              Souvenir namen for wedding. 😍 sobrang nagustohan ko at ng asawa
              ko ung design ng mugs, Super Love it ❤️😍 Thankyou ulit sa uulitin
              hehehe Order ulit soon, Godbless po. ❤️
            </p>
            <span className="author text-sm poppins-regular text-center">
              - Jessica Fernandez Alviar -
            </span>
          </div>
          <div className="review-content flex flex-col justify-center gap-4 text-center border-2 border-gray-300 rounded-lg">
            <span className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </span>
            <p className="text-lg poppins-regular text-center leading-relaxed">
              Maraming salamat RM&apos;s Mug Printing 4 the mugs. Love it
              tlga😍😘😍. Nagustuhan ng naneng ko. Sa uulitin ul8. Thank you
            </p>
            <span className="author text-sm poppins-regular text-center">
              - Lerma Lagmay -
            </span>
          </div>
          <div className="review-content flex flex-col justify-center gap-4 text-center border-2 border-gray-300 rounded-lg">
            <span className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </span>
            <p className="text-lg poppins-regular text-center leading-relaxed">
              Maraming salamat po, super satisfied. Napaka ganda po ng print,
              oorder po uli' ako next time
            </p>
            <span className="author text-sm poppins-regular text-center">
              - Gloria Macarling -
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
