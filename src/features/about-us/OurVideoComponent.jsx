import { FaXmark } from "react-icons/fa6";

const Our_video_component = ({ video_url, stop_video }) => {
  return (
    // Fullscreen overlay
    <div className="fixed top-0 left-0 z-1000 flex-center w-full h-full bg-black/50">
      <div className="relative w-850 h-112.5 max-w-212.5 max-[767px]:mx-3.75 min-[768px]:max-[1199px]:max-w-[85%]">
        {/* Close button */}
        <button
          type="button"
          onClick={() => stop_video()}
          className="absolute -top-10 left-0 flex-center w-10 h-10 text-lg border-none outline-none cursor-pointer bg-(--orange-color) text-(--white-color)"
        >
          <FaXmark />
        </button>

        <iframe
          src={video_url}
          title="YouTube video"
          allowFullScreen
          className="block w-full max-w-full h-120 p-3.75 bg-(--white-color) max-[767px]:h-auto max-[767px]:my-25"
        ></iframe>
      </div>
    </div>
  );
};

export default Our_video_component;
