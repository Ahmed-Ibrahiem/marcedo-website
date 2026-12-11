import { FaCheck } from "react-icons/fa";

const Success_Toast = ({ message }) => {
  return (
    // .success_operation
    <div className=" flex h-full w-full items-center justify-between gap-2.5 rounded-[5px] bg-orange-lite py-2.5 px-2.5 text-sm text-black">
      {/* Check icon badge */}
      <div className="flex h-6.5 min-h-6.5 w-7.5 min-w-7.5 items-center justify-center rounded-[5px] bg-orange text-base text-white">
        <FaCheck size={12} />
      </div>

      <p className="min-w-0 wrap-break-word">{message}</p>
    </div>
  );
};

export default Success_Toast;
