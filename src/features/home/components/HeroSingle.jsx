import { useNotificationContext } from "@/context/NotificationContext";

// The animate-hero-* classes are defined in hero-theme.css.
// Each element starts hidden (opacity-0) and animates in only while its slide is active.
const HeroSingle = ({ activeIndex, index, slider }) => {
  const { add_message } = useNotificationContext();
  const active = activeIndex === index;

  return (
    // .hero_single
    <div
      style={{ backgroundImage: `url(${slider.background})` }}
      className="relative h-h-128.75 w-full overflow-hidden rounded-[50px] bg-cover bg-center bg-no-repeat p-20 max-[850px]:flex max-[850px]:h-100 max-[850px]:flex-col max-[850px]:items-center max-[850px]:justify-between max-[850px]:px-7.5 max-[850px]:py-20 max-[850px]:text-center"
    >
      <h2
        className={`mt-5 mb-7.5 w-85 text-[70px] leading-[1.4] opacity-0 max-[1030px]:text-[50px] max-[850px]:mt-0 max-[850px]:max-w-full max-[850px]:text-[max(45px,6vw)] ${
          active ? "animate-hero-title" : ""
        }`}
      >
        {slider.title}
      </h2>

      <p
        className={`mb-7 text-lg text-white capitalize opacity-0 ${
          active ? "animate-hero-desc" : ""
        }`}
      >
        {slider.description}
      </p>

      <button
        onClick={() => add_message({ title: "This Feature Will Coming Soon" })}
        date-id_product={slider.product_id}
        className={`mt-3.75 cursor-pointer rounded-[10px] border-none bg-white px-6.25 py-2.5 text-lg text-orange opacity-0 font-bold hover:bg-orange hover:text-white max-[850px]:text-[16px] ${
          active ? "animate-hero-btn" : ""
        }`}
      >
        Shop Now
      </button>

      {/* .img_box */}
      <div
        className={`absolute right-25 -bottom-25 h-137.5 w-137.5 opacity-0 max-[1150px]:right-0 max-[1150px]:w-125 max-[1030px]:right-0 max-[1030px]:bottom-0 max-[1030px]:h-125 max-[1030px]:w-100 max-[850px]:hidden ${
          active ? "animate-hero-img" : ""
        }`}
      >
        <img
          className="max-w-full object-contain"
          src={slider.img}
          alt=""
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default HeroSingle;
