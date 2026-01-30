import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";

export default function CustomerReviews() {
  const reviews = [
    {
      text: "Great support and quick responses. Everything was explained clearly.",
      name: "William Johnson",
      img: "https://i.pravatar.cc/100?img=1",
    },
    {
      text: "The eligibility checker saved me time and confusion. Very easy to use.",
      name: "William Johnson",
      img: "https://i.pravatar.cc/100?img=2",
    },
    {
      text: "Professional and secure service. I felt confident submitting my application.",
      name: "William Johnson",
      img: "https://i.pravatar.cc/100?img=3",
    },
    {
      text: "Clear steps and regular updates. No stress at all.",
      name: "William Johnson",
      img: "https://i.pravatar.cc/100?img=4",
    },
     {
      text: "Great support and quick responses. Everything was explained clearly.",
      name: "William Johnson",
      img: "https://i.pravatar.cc/100?img=1",
    },
    {
      text: "The eligibility checker saved me time and confusion. Very easy to use.",
      name: "William Johnson",
      img: "https://i.pravatar.cc/100?img=2",
    },
    {
      text: "Professional and secure service. I felt confident submitting my application.",
      name: "William Johnson",
      img: "https://i.pravatar.cc/100?img=3",
    },
    {
      text: "Clear steps and regular updates. No stress at all.",
      name: "William Johnson",
      img: "https://i.pravatar.cc/100?img=4",
    },
  ];

  return (
    <section className="bg-red-500 md:py-20 py-10" id="reviews">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center text-white mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Customer <span className="italic">Reviews</span>
          </h2>
          <p className="text-red-100">
            See what travelers say about their experience with our service.
          </p>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 3000 }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-xl p-6 shadow-lg h-full flex flex-col justify-between">
                <p className="text-gray-700 text-sm relative">
                  <span className="absolute -top-3 -left-1 text-red-500 text-2xl font-bold">
                    “
                  </span>
                  {item.text}
                </p>

                <div className="border-t mt-6 pt-4 flex items-center gap-3">
                  <img src={item.img} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <div className="text-yellow-400 text-xs">★★★★★</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
