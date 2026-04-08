import Link from "next/link";

export default function Reviews() {
  return (
    <div className="reviews-section w-full">
      <div className="row flex flex-col justify-center">
        <h2 className="text-4xl poppins-bold text-center">Reviews</h2>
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
        </div>
        <Link href="reviews" className="review-button text-center">
          See More Reviews
        </Link>
      </div>
    </div>
  );
}
