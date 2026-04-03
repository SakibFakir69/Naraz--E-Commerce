import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import banar1 from "../assets/newar.jpg";
import banar2 from "../assets/offer.jpg";
import banar3 from "../assets/Quality.jpg";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const banners = [
  {
    id: 1,
    image: banar1,
    title: "Big Sale 50% Off",
    subtitle: "Discover amazing products today",
  },
  {
    id: 2,
    image: banar2,
    title: "New Arrivals",
    subtitle: "Latest trends just for you",
  },
  {
    id: 3,
    image: banar3,
    title: "Premium Quality",
    subtitle: "Best products, best price",
  },
];

const Banner = () => {
  return (
    <div className="w-[90%] flex justify-center items-center mx-auto mt-2">
      <Swiper

        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={{ clickable: false }}
        navigation
        loop
        className="md:h-[70vh] rounded-2xl"
      >
        {banners.map((banner) => (
          <SwiperSlide

          


          
          key={banner.id}>
            <div
              className="relative h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${banner.image})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gray-500/20 blur-3xl"></div>

              {/* Content */}
              <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
                <div className="max-w-2xl text-white">
                  <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
                    {banner.title}
                  </h1>
                  <p className="text-lg md:text-xl mb-6 opacity-90">
                    {banner.subtitle}
                  </p>

                  <button className="px-8 py-3 rounded-full bg-teal-600 hover:bg-teal-700 transition font-semibold shadow-lg">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
