import { FaCheck } from "react-icons/fa";

export const success_toast_options = {
  className: "!p-0 !h-fit !bg-[color:var(--orange-lite-color)]",
  progressClassName: "!bg-[color:var(--orange-color)]",
};

const Success_Toast = ({ message }) => {
  return (
    // .success_operation
    <div className="flex h-full w-full items-center justify-between gap-2.5 rounded-[5px] bg-orange-lite py-2.5 pr-8.75 pl-3.75 text-sm text-black">
      <p className="min-w-0 wrap-break-word">{message}</p>

      {/* Check icon badge */}
      <div className="flex h-6.5 min-h-6.5 w-7.5 min-w-7.5 items-center justify-center rounded-[5px] bg-orange text-base text-white">
        <FaCheck size={12} />
      </div>
    </div>
  );
};

export default Success_Toast;
