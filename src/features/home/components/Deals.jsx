import { useEffect, useState } from "react";
import { assets, deals_data } from "../../../assets/assets";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RiArrowRightUpLongLine } from "react-icons/ri";

// ---------------------------------------------------------------------------
// Shared class fragments (kept as full literal strings so Tailwind can detect them)
// ---------------------------------------------------------------------------
const gray_border = "border-[color:var(--gray-light-color)]";
const bold = "[font-weight:var(--bold-font)]";
const regular = "[font-weight:var(--regular-font)]";

// Curved corner that "cuts" into the card (.supporter, ::before, ::after)
const supporter_styles = [
  "absolute right-[15px] bottom-[15px] size-[50px] bg-transparent",
  "rounded-[100%_0_0_0] border-t-2 border-l-2",
  gray_border,
  // ::before
  "before:absolute before:content-[''] before:-top-[17px] before:-right-[15px]",
  "before:h-[16px] before:w-[15px] before:rounded-[0_0_100%_0]",
  "before:border-r-2 before:border-b-2 before:border-[color:var(--gray-light-color)]",
  "max-[1200px]:before:h-[16.5px]",
  // ::after
  "after:absolute after:content-[''] after:-bottom-[15px] after:-left-[16px]",
  "after:h-[15px] after:w-[15.5px] after:rounded-[0_0_100%_0]",
  "after:border-r-2 after:border-b-2 after:border-[color:var(--gray-light-color)]",
  "max-[1200px]:after:w-[15px]",
].join(" ");

// Side banner wrapper with the white curved corners (.side_banner1 / .side_banner2 + ::before/::after)
const side_banner_styles = [
  "relative h-[49%] max-h-[49%] w-full overflow-hidden",
  "max-[1275px]:h-full max-[1275px]:max-h-full",
  // ::after
  "after:absolute after:content-[''] after:bottom-[45px] after:-right-[15px]",
  "after:h-[30px] after:w-[35px] after:bg-transparent after:rounded-[0_0_100%_0]",
  "after:border-r-[15px] after:border-b-[15px] after:border-white",
  // ::before
  "before:absolute before:content-[''] before:-bottom-[15px] before:right-[44px] before:z-[2]",
  "before:h-[30px] before:w-[35px] before:bg-transparent before:rounded-[0_0_100%_0]",
  "before:border-r-[15px] before:border-b-[15px] before:border-white",
].join(" ");

// Round arrow button on the banners (.banner_icon)
const banner_icon_styles = [
  "absolute right-0 bottom-0 z-[2] flex size-[50px] items-center justify-center",
  "rounded-full border-2 border-[color:var(--orange-color)] bg-[color:var(--white-color)]",
  "[outline:10px_solid_var(--white-color)]",
  "hover:shadow-[inset_0_0_5px_var(--orange-color)]",
].join(" ");

// Spec rows (.product_brand / .product_os / ...)
const spec_row = `flex items-center gap-5 text-[length:var(--font-18)] max-[950px]:text-[length:var(--font-16)] ${regular}`;

const specs = [
  ["Brand Name:", "Apple"],
  ["Operating System:", "iOS 17"],
  ["Memory:", "128 GB"],
  ["Screen:", "6.1"],
  ["Model:", "iPhone 15"],
];

// Section that displays a featured deal with a countdown timer and side banners
const Deals = () => {
  // Tracks which color variant is currently selected
  const [currentImgColor, setCurrentImgColor] = useState("black");

  // The target date when the deal expires
  const deals_event_day = "Dec , 8 , 2026 20:33:59";

  // Countdown timer states
  const [numberOfDays, setNumberOfDays] = useState(0);
  const [numberOfHours, setNumberOfHours] = useState(0);
  const [numberOfMinutes, setNumberOfMinutes] = useState(0);
  const [numberOfSeconds, setNumberOfSeconds] = useState(0);

  // Calculate and update the countdown every second
  useEffect(() => {
    const event_day = new Date(deals_event_day).getTime();

    const updateTimer = () => {
      const current_day = new Date().getTime();
      const diff = event_day - current_day;

      if (diff <= 0) {
        setNumberOfDays(0);
        setNumberOfHours(0);
        setNumberOfMinutes(0);
        setNumberOfSeconds(0);
        return false;
      }

      setNumberOfDays(Math.floor(diff / (1000 * 60 * 60 * 24)));
      setNumberOfHours(
        Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      );
      setNumberOfMinutes(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));
      setNumberOfSeconds(Math.floor((diff % (1000 * 60)) / 1000));
      return true;
    };

    // تحديث فوري عند التحميل بدون انتظار أول ثانية
    const hasRemainingTime = updateTimer();
    if (!hasRemainingTime) return;

    const counter = setInterval(() => {
      const stillRunning = updateTimer();
      if (!stillRunning) {
        clearInterval(counter);
      }
    }, 1000);

    return () => clearInterval(counter);
  }, []);

  const timer_parts = [
    { value: numberOfDays, unit: "d" },
    { value: numberOfHours, unit: "h" },
    { value: numberOfMinutes, unit: "m" },
    { value: numberOfSeconds, unit: "s" },
  ];

  return (
    <div className="mt-[50px] w-full">
      <div className="container flex flex-wrap gap-5">
        {/* Main deal card section */}
        <motion.div
          initial={{
            x: -100,
            opacity: 0,
          }}
          whileInView={{
            x: 0,
            opacity: 1,
            transition: { ease: "linear", duration: 0.5 },
          }}
          viewport={{ amount: 0.2, once: true }}
          className="relative flex max-h-full w-[max(65%,600px)] grow flex-col gap-5"
        >
          <h2 className="w-full rounded-[15px] bg-[color:var(--orange-lite-color)] p-[15px] pl-[30px] text-[length:var(--font-20)] font-semibold">
            Deals Of The Day
          </h2>
          <div className="relative">
            <div
              className={`flex h-[530px] w-full gap-5 rounded-[15px] border-2 px-[15px] py-10 ${gray_border} [mask:radial-gradient(80px_at_bottom_right,#0000_98%,#000)] max-[750px]:h-full max-[750px]:flex-wrap max-[750px]:gap-[30px]`}
            >
              {/* Thumbnail gallery — clicking a thumbnail switches the main image */}
              <div className="flex flex-col gap-5">
                {deals_data.variants.map((variable, index) => {
                  const active = currentImgColor == variable.color;
                  return (
                    <button
                      className={`flex size-[100px] items-center justify-center rounded-[10px] border-2 max-[950px]:size-[80px] ${
                        active
                          ? "border-[color:var(--border-color)] bg-[color:var(--border-color)]"
                          : `${gray_border} bg-transparent`
                      }`}
                      key={index}
                      onClick={() => setCurrentImgColor(variable.color)}
                    >
                      {/* w-[200px] came from `.deals_section img`; it is capped by max-w */}
                      <img
                        className="w-[200px] max-h-[90px] max-w-[90px] object-contain max-[950px]:max-h-[70px] max-[950px]:max-w-[70px]"
                        src={variable.image}
                        alt=""
                        loading="lazy"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Main product image — only the selected color variant is visible */}
              <div className="relative flex w-[270px] max-w-[280px] items-center justify-center max-[950px]:min-w-[200px] max-[750px]:max-w-[200px] max-[750px]:min-w-[150px]">
                {render_main_images(deals_data.variants, currentImgColor)}
              </div>

              {/* Product info and specs */}
              <div className="flex flex-col gap-[15px] max-[950px]:min-w-[320px] max-[750px]:max-w-[250px] max-[750px]:min-w-[250px]">
                <h3
                  className={`mb-2.5 text-[length:var(--font-20)] max-[950px]:text-[length:var(--font-18)] ${bold}`}
                >
                  Apple iPhone 15 (128G) - Black
                </h3>
                <div className="flex items-center gap-2.5 text-[length:var(--font-20)] max-[950px]:text-[length:var(--font-18)]">
                  <span className={`text-[color:var(--orange-color)] ${bold}`}>
                    <span
                      className={`text-[length:var(--font-14)] text-[color:var(--black-color)] max-[950px]:text-[length:var(--font-13)] ${regular}`}
                    >
                      EGP
                    </span>{" "}
                    36,599
                  </span>
                  <span className="line-through">40,000</span>
                </div>

                {specs.map(([label, value]) => (
                  <p key={label} className={spec_row}>
                    <span className={bold}>{label}</span> {value}
                  </p>
                ))}

                {/* Countdown timer showing remaining time for the deal */}
                <div
                  className={`mt-5 flex items-center gap-[15px] border-b pb-[15px] max-[950px]:flex-col max-[950px]:items-start ${gray_border}`}
                >
                  <span
                    className={`w-[130px] text-[length:var(--font-14)] leading-[1.5] uppercase max-[950px]:w-full ${bold}`}
                  >
                    hurry up! promotion will expires in
                  </span>
                  <div className="flex items-center gap-[15px]">
                    {timer_parts.map(({ value, unit }) => (
                      <span
                        key={unit}
                        className={`h-[45px] w-[60px] rounded-[10px] border-2 text-center text-[length:var(--font-18)] leading-[2.4] max-[950px]:h-[40px] max-[950px]:w-[50px] max-[950px]:text-[length:var(--font-16)] max-[950px]:leading-[2.3] ${gray_border} ${bold}`}
                      >
                        {value}
                        {unit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Progress bar showing how many units have been sold */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex h-2.5 w-full items-center overflow-hidden rounded-[20px] bg-[#ededed]">
                    <span
                      className="h-full bg-[color:var(--orange-color)]"
                      style={{ width: `${(24 / 50) * 100}%` }}
                    ></span>
                  </div>
                </div>
                <p
                  className={`flex items-center gap-2.5 text-[length:var(--font-14)] ${bold}`}
                >
                  <span className="text-[color:var(--orange-color)]">
                    Sold:
                  </span>{" "}
                  24 / 50
                </p>
              </div>
            </div>
            <div className={supporter_styles}></div>
          </div>

          {/* Button to navigate to the full product details page */}
          <Link
            to={`/product_detials/`}
            className="absolute right-0 bottom-0 flex size-[50px] cursor-pointer items-center justify-center rounded-full bg-[color:var(--orange-color)] text-white! hover:shadow-[0_0_5px_var(--orange-color)]"
          >
            <RiArrowRightUpLongLine size={30} />
          </Link>
        </motion.div>

        {/* Side banners linking to other products */}
        <motion.div
          initial={{
            x: 100,
            opacity: 0,
          }}
          whileInView={{
            x: 0,
            opacity: 1,
            transition: { ease: "linear", duration: 0.5 },
          }}
          viewport={{ amount: 0.2, once: true }}
          className="flex max-h-[600px] w-[30%] min-w-[400px] grow flex-col justify-between gap-5 max-[1275px]:max-h-[250px] max-[1275px]:min-w-[48%] max-[1275px]:flex-row max-[950px]:max-h-[500px] max-[950px]:flex-col"
        >
          <div className={side_banner_styles}>
            <div className="relative flex h-full items-center justify-center overflow-hidden rounded-[15px]">
              <img
                loading="lazy"
                src={assets.deals_side_banner1}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <Link className={banner_icon_styles}>
              <RiArrowRightUpLongLine size={30} className="text-orange!" />
            </Link>
          </div>
          <div className={side_banner_styles}>
            <div className="relative flex h-full items-center justify-center overflow-hidden rounded-[15px]">
              <img
                src={assets.deals_side_banner2}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <Link to={`/product_detials/1`} className={banner_icon_styles}>
              <RiArrowRightUpLongLine size={30} className="text-orange!" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// Main product images — the selected variant is shown, the rest are scaled to 0 and hidden
const render_main_images = (variants, current_color) =>
  variants.map((variable, index) => {
    const active = current_color == variable.color;
    return (
      <img
        loading="lazy"
        src={variable.image}
        key={index}
        className={`w-full max-w-full object-contain [transition:var(--slow-transition)] ${
          active
            ? "relative [transform:scale(1)_rotateY(0)] opacity-100"
            : "absolute [transform:scale(0)_rotateY(360deg)] opacity-0"
        }`}
      />
    );
  });

export default Deals;
