import BannerImg from '../assets/pngwing 1.png';

const Banner = () => {
  return (
    <div className="w-[90%] mx-auto mb-12">
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 bg-gray-100 rounded-2xl px-8 py-12 lg:px-20 lg:py-16">
        
        {/* Text Section */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-[55px] font-semibold leading-tight lg:leading-[1.15] mb-6 lg:mb-10">
            Books to freshen up <br className="hidden sm:block" /> your bookshelf
          </h1>
          <button className="btn btn-soft btn-accent px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base">
            View The List
          </button>
        </div>

        {/* Image Section */}
        <div className="flex justify-center lg:justify-end flex-shrink-0">
          <img
            src={BannerImg}
            alt="Books Banner"
            className="w-48 sm:w-64 lg:w-80 object-contain"
          />
        </div>

      </div>
    </div>
  );
};

export default Banner;