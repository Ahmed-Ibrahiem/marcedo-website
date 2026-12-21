import { useLayoutEffect } from "react";
import Our_banner from "../../components/ui/OurBanner";
import { motion } from "framer-motion";
import {
  FaLocationDot,
  FaEnvelope,
  FaPhone,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const Contact_page = () => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="contact_area">
      <div className="container">
        <Our_banner
          page_data={{
            title: "Contact Us",
          }}
        />

        {/* Two cards: contact form + contact info */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(500px,1fr))] max-[750px]:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-12.5 my-25 w-full">
          {/* Contact form card */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{
              opacity: 1,
              x: 0,
              transition: { ease: "linear", duration: 0.5 },
            }}
            viewport={{ amount: 0.2, once: true }}
            className="flex flex-col gap-2.5 h-full p-17.5 max-[750px]:px-7.5 max-[750px]:py-10 rounded-[5px] bg-gray-light"
          >
            <h1 className="mb-2.5 text-[32px] font-medium text-black-lite">
              Ask Us Anything
            </h1>
            <p className="text-[15px] leading-[1.8] text-black-lite">
              Have a question or comment? Use the form below to send us a
              message or contact us by mail at:
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-6.25 mt-5 w-full"
            >
              <div className="flex flex-col gap-2.5">
                <label
                  htmlFor="name"
                  className="text-base font-medium cursor-pointer"
                >
                  Your Name*
                </label>
                <input
                  type="text"
                  id="name"
                  className="px-3.75 py-2.5 border border-border rounded-[5px] bg-white text-base outline-none focus:border-black-lite text-black-lite"
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <label
                  htmlFor="email"
                  className="text-base font-medium cursor-pointer"
                >
                  Your Email*
                </label>
                <input
                  type="text"
                  id="email"
                  className="px-3.75 py-2.5 border border-border rounded-[5px] bg-white text-base outline-none focus:border-black-lite text-black-lite"
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <label
                  htmlFor="phone"
                  className="text-base font-medium cursor-pointer"
                >
                  Your Phone Number*
                </label>
                <input
                  type="text"
                  id="phone"
                  className="px-3.75 py-2.5 border border-border rounded-[5px] bg-white text-base outline-none focus:border-black-lite text-black-lite"
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <label
                  htmlFor="message"
                  className="text-base font-medium cursor-pointer"
                >
                  Your Message*
                </label>
                <textarea
                  id="message"
                  className="h-25 px-3.75 py-2.5 border border-border rounded-[5px] bg-white text-base outline-none focus:border-black-lite text-black-lite"
                />
              </div>

              <button
                type="submit"
                className="w-fit px-8.75 py-3.75 rounded-[5px] border-none outline-none cursor-pointer bg-orange text-white text-base"
              >
                Submit Now
              </button>
            </form>
          </motion.div>

          {/* Contact info card */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{
              opacity: 1,
              x: 0,
              transition: { ease: "linear", duration: 0.5 },
            }}
            viewport={{ amount: 0.2, once: true }}
            className="flex flex-col gap-2.5 h-full p-17.5 max-[750px]:px-7.5 max-[750px]:py-10 rounded-[5px] bg-gray-light"
          >
            <h1 className="mb-2.5 text-[32px] font-medium text-black-lite">
              Get In Touch!
            </h1>
            <p className="text-[15px] leading-[1.8] text-black-lite">
              We'd love to hear from you - please use the form to send us your
              message or ideas. <br />
              Or simply pop in for a cup of fresh tea and a cookie:
            </p>

            <ul className="flex flex-col gap-12.5 my-7.5">
              <li className="flex items-center gap-3.75 text-base">
                <FaLocationDot size={20} />
                <p>Cairo , Egypt</p>
              </li>
              <li className="flex items-center gap-3.75 text-base">
                <FaEnvelope size={20} />
                <p>ahmedebrhihem935@gmail.com</p>
              </li>
              <li className="flex items-center gap-3.75 text-base">
                <FaPhone size={20} />
                <p>+20 101 156 0550</p>
              </li>
              <li className="flex items-center gap-3.75 text-base">
                <FaClock size={20} />
                <p>Open Time: 8:00AM - 6:00PM</p>
              </li>
            </ul>

            {/* Social media links */}
            <div className="flex items-center gap-3.75">
              <a
                href="##"
                className="flex-center w-12.5 h-12.5 rounded-full border border-(--gray-color) hover:bg-(--three-color) hover:text-white! duration-300"
              >
                <FaFacebookF size={22} />
              </a>
              <a
                href="##"
                className="flex-center w-12.5 h-12.5 rounded-full border border-(--gray-color) hover:bg-(--three-color) hover:text-white! duration-300"
              >
                <FaInstagram size={22} />
              </a>
              <a
                href="##"
                className="flex-center w-12.5 h-12.5 rounded-full border border-(--gray-color) hover:bg-(--three-color) hover:text-white! duration-300"
              >
                <FaXTwitter size={22} />
              </a>
              <a
                href="##"
                className="flex-center w-12.5 h-12.5 rounded-full border border-(--gray-color) hover:bg-(--three-color) hover:text-white! duration-300"
              >
                <FaYoutube size={22} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Google map */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.3, once: true }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13737.185997412802!2d31.0797021016437!3d30.597399114533022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f7d097745e2f7b%3A0x39ff2bf9d14bb528!2z2KfZhNiv2KjYp9mK2KjYqdiMINin2YTYr9io2KfYqNmK2KnYjCDZhdix2YPYsiDYqNix2YPYqSDYp9mE2LPYqNi52Iwg2YXYrdin2YHYuNipINin2YTZhdmG2YjZgdmK2Kk!5e0!3m2!1sar!2seg!4v1769699654080!5m2!1sar!2seg"
          width="100%"
          height="500"
          className="border-0"
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </motion.div>
    </div>
  );
};

export default Contact_page;
