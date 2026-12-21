import { memo, useEffect, useState } from "react";

const gray_border = "border-[color:var(--gray-light-color)]";
const bold = "[font-weight:var(--bold-font)]";

// Convert a time difference (ms) into days / hours / minutes / seconds
const getTimeLeft = (targetTime) => {
  const diff = targetTime - Date.now();

  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
};

const emptyTime = { days: 0, hours: 0, minutes: 0, seconds: 0 };

// The timer state lives here, so only these 4 boxes re-render every second
const CountdownTimer = ({ deadline }) => {
  // Lazy initializer: the first render already shows the correct time
  const [timeLeft, setTimeLeft] = useState(
    () => getTimeLeft(new Date(deadline).getTime()) ?? emptyTime,
  );

  useEffect(() => {
    const targetTime = new Date(deadline).getTime();

    // Guard against an invalid date string (NaN would break the timer)
    if (Number.isNaN(targetTime)) return;

    const tick = () => {
      const next = getTimeLeft(targetTime);

      // Deadline reached: show zeros and stop the interval
      if (!next) {
        setTimeLeft(emptyTime);
        clearInterval(counter);
        return;
      }

      // One setState per tick instead of four
      setTimeLeft(next);
    };

    const counter = setInterval(tick, 1000);

    return () => clearInterval(counter);
  }, [deadline]);

  const timer_parts = [
    { value: timeLeft.days, unit: "d" },
    { value: timeLeft.hours, unit: "h" },
    { value: timeLeft.minutes, unit: "m" },
    { value: timeLeft.seconds, unit: "s" },
  ];

  return (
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
  );
};

export default memo(CountdownTimer);
