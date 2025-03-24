import { Link } from "react-router-dom";
import photographyImage from "../../assets/buddhachakra.png"
import paintingImage from "../../assets/wellpainting.png"


const ProductCollectionSection = () => {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col md:flex-row gap-8 ">
        {/* Painting Collection */}
        <div className="relative flex-1">
          <img
            src={paintingImage}
            alt="Painting"
            className="w-full h-[700px] object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-white bg-opacity-90 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Painting Collection
            </h2>
            <Link
              to="/collections/all?product=painting"
              className="text-gray-900 underLine"
            >
              Shop Now
            </Link>
          </div>
        </div>
        {/* Photography Collection */}
        <div className="relative flex-1">
          <img
            src={photographyImage}
            alt="photography"
            className="w-full h-[700px] object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-white bg-opacity-90 p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Photography Collection
            </h2>
            <Link
              to="/collections/all?product=photography"
              className="text-gray-900 underLine"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCollectionSection;