import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Section component responsible for a single counter item
const Section = ({ data, counter_ref }) => {
  // Flag to ensure the counter runs only once
  const is_counter_done = useRef(false);

  // Flag to ensure scroll event is attached only once
  const animation_done = useRef(false);

  // State to store the current counter value
  const [count, set_count] = useState(0);

  // Function that handles the counter animation logic
  const counter_func = useCallback(() => {
    is_counter_done.current = true;

    // Target number to reach
    const target = +data.count;

    // Total animation duration (ms)
    const time = 3000;

    // Interval time between updates (ms)
    const frame = 40;

    // Number of steps based on duration and frame
    const step = time / frame;

    // Increment value per step
    const increment = target / step;

    let counter = 0;

    // Timer to animate the counter
    const timer = setInterval(() => {
      counter += increment;

      // Update state with floored value to avoid decimals
      set_count(Math.floor(counter));

      // Stop animation when target is reached
      if (counter >= target) {
        clearInterval(timer);
      }
    }, frame);
  }, [data.count]);

  // Scroll handler to trigger counter when section becomes visible
  const handle_event = useCallback(() => {
    if (
      counter_ref.current &&
      window.scrollY >= counter_ref.current.offsetTop - 400 &&
      !is_counter_done.current
    ) {
      counter_func();
    }
  }, [counter_func, counter_ref]);

  // Attach scroll event listener once
  useEffect(() => {
    // Make the animation play once
    animation_done.current = true;

    window.addEventListener("scroll", handle_event);

    // Cleanup function to remove the event listener
    return () => window.removeEventListener("scroll", handle_event);
  }, [handle_event]);

  return (
    // The ::before / ::after lines grow from 0 to full height on hover
    <div
      className="group relative flex-center-col gap-3.75 w-full h-full rounded-[10px] overflow-hidden bg-[#f7f7f7]
      before:content-[''] before:absolute before:top-0 before:left-0 before:w-0.75 before:h-0 before:bg-(--orange-color) before:transition-all before:duration-300 before:ease-out group-hover:before:h-full
      after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0.75 after:h-0 after:bg-(--orange-color) after:transition-all after:duration-300 after:ease-out group-hover:after:h-full"
    >
      <h2 className="text-[30px] min-[1000px]:text-[42px] font-medium">
        + {count}
      </h2>
      <p className="text-base">{data.title}</p>
    </div>
  );
};

// Main component that renders all counter sections
const Counter_template = ({ counter_data }) => {
  // Reference to the counter container
  const counter_ref = useRef();

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3, once: true }}
      ref={counter_ref}
      className="grid grid-cols-1 min-[769px]:grid-cols-2 min-[1000px]:grid-cols-4 auto-rows-[160px] gap-7.5"
    >
      {counter_data.map((data, index) => {
        // Pass shared ref to each section
        return <Section key={index} data={data} counter_ref={counter_ref} />;
      })}
    </motion.div>
  );
};

export default Counter_template;
