import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RiArrowRightUpLongLine } from "react-icons/ri";
import { dealsData } from "@/data/data";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";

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
  "rounded-full border-2 border-orange bg-[color:var(--white-color)]",
  "[outline:10px_solid_var(--white-color)]",
  "hover:shadow-[inset_0_0_5px_var(--orange-color)]",
].join(" ");

// Spec rows (.product_brand / .product_os / ...)
const spec_row = `flex items-center gap-5 text-lg max-[950px]:text-[length:var(--font-16)] ${regular}`;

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
    <div className="mt-12.5 w-full">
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
          <h2 className="w-full rounded-xl bg-orange-lite p-3.75 pl-7.5 text-xl font-semibold">
            Deals Of The Day
          </h2>
          <div className="relative">
            <div
              className={`flex h-132.5 w-full gap-5 rounded-xl border-2 px-3.75 py-10 ${gray_border} [mask:radial-gradient(80px_at_bottom_right,#0000_98%,#000)] max-[750px]:h-full max-[750px]:flex-wrap max-[750px]:gap-7.5`}
            >
              {/* Thumbnail gallery — clicking a thumbnail switches the main image */}
              <div className="flex flex-col gap-5">
                {dealsData.variants.map((variable, index) => {
                  const active = currentImgColor == variable.color;
                  return (
                    <button
                      className={`flex size-25 items-center justify-center rounded-[10px] border-2 max-[950px]:size-20 ${
                        active
                          ? "border-border bg-border"
                          : `${gray_border} bg-transparent`
                      }`}
                      key={index}
                      onClick={() => setCurrentImgColor(variable.color)}
                    >
                      {/* w-50 came from `.deals_section img`; it is capped by max-w */}
                      <img
                        className="w-50 max-h-22.5 max-w-22.5 object-contain max-[950px]:max-h-17.5 max-[950px]:max-w-17.5"
                        src={optimizeCloudinaryUrl(variable.image, 500)}
                        alt=""
                        loading="lazy"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Main product image — only the selected color variant is visible */}
              <div className="relative flex w-67.5 max-w-70 items-center justify-center max-[950px]:min-w-50 max-[750px]:max-w-50 max-[750px]:min-w-37.5">
                {render_main_images(dealsData.variants, currentImgColor)}
              </div>

              {/* Product info and specs */}
              <div className="flex flex-col gap-3.75 max-[950px]:min-w-[320px] max-[750px]:max-w-62.5 max-[750px]:min-w-62.5">
                <h3 className={`mb-2.5 text-xl max-[950px]:text-lg ${bold}`}>
                  Apple iPhone 15 (128G) - Black
                </h3>
                <div className="flex items-center gap-2.5 text-xl max-[950px]:text-lg">
                  <span className={`text-orange ${bold}`}>
                    <span
                      className={`text-sm text-black max-[950px]:text-[13px] ${regular}`}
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
                  className={`mt-5 flex items-center gap-3.75 border-b pb-3.75 max-[950px]:flex-col max-[950px]:items-start ${gray_border}`}
                >
                  <span
                    className={`w-32.5 text-sm leading-normal uppercase max-[950px]:w-full ${bold}`}
                  >
                    hurry up! promotion will expires in
                  </span>
                  <div className="flex items-center gap-3.75">
                    {timer_parts.map(({ value, unit }) => (
                      <span
                        key={unit}
                        className={`h-11.25 w-15 rounded-[10px] border-2 text-center text-lg leading-[2.4] max-[950px]:h-10 max-[950px]:w-12.5 max-[950px]:text-[16px] max-[950px]:leading-[2.3] ${gray_border} ${bold}`}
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
                      className="h-full bg-orange"
                      style={{ width: `${(24 / 50) * 100}%` }}
                    ></span>
                  </div>
                </div>
                <p className={`flex items-center gap-2.5 text-sm ${bold}`}>
                  <span className="text-orange">Sold:</span> 24 / 50
                </p>
              </div>
            </div>
            <div className={supporter_styles}></div>
          </div>

          {/* Button to navigate to the full product details page */}
          <Link
            to={`/product_detials/`}
            className="absolute right-0 bottom-0 flex size-12.5 cursor-pointer items-center justify-center rounded-full bg-orange text-white! hover:shadow-[0_0_5px_var(--orange-color)]"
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
          className="flex max-h-150 w-[30%] min-w-100 grow flex-col justify-between gap-5 max-[1275px]:max-h-62.5 max-[1275px]:min-w-[48%] max-[1275px]:flex-row max-[950px]:max-h-[500px] max-[950px]:flex-col"
        >
          <div className={side_banner_styles}>
            <div className="relative flex h-full items-center justify-center overflow-hidden rounded-xl">
              <img
                loading="lazy"
                src={optimizeCloudinaryUrl(
                  "https://res.cloudinary.com/dsqaber42/image/upload/v1797157805/deals_side_banner1_uzpnbe.jpg",
                  500,
                )}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <Link className={banner_icon_styles}>
              <RiArrowRightUpLongLine size={30} className="text-orange!" />
            </Link>
          </div>
          <div className={side_banner_styles}>
            <div className="relative flex h-full items-center justify-center overflow-hidden rounded-xl">
              <img
                src={optimizeCloudinaryUrl(
                  "https://res.cloudinary.com/dsqaber42/image/upload/v1797157806/deals_side_banner2_sxd61o.jpg",
                  500,
                )}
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
        src={optimizeCloudinaryUrl(variable.image, 500)}
        key={index}
        className={`w-full max-w-full object-contain duration-700! ${
          active
            ? "relative transform-[scale(1)_rotateY(0)] opacity-100"
            : "absolute transform-[scale(0)_rotateY(360deg)] opacity-0"
        }`}
      />
    );
  });

export default Deals;
