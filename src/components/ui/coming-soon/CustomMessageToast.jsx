import { Link } from "react-router-dom";
import { useNotificationContext } from "@/context/NotificationContext";

const Custom_message_toast = () => {
  const { all_message, there_is_message } = useNotificationContext();

  return (
    there_is_message && (
      // .message_container
      <div className="fixed top-0 left-0 z-5000 flex w-full flex-col gap-5 p-5">
        {all_message.map((message, index) => {
          return <Message key={index} message={message} />;
        })}
      </div>
    )
  );
};

const Message = ({ message }) => {
  return (
    <div className="fade-in flex w-full content-center justify-center gap-3.75 bg-gray-light p-2.5 text-center text-lg font-medium">
      <h3>
        {message && message.title
          ? message.title
          : "This Feature Will Comming Soon"}
      </h3>
      {message && message.link && (
        <Link
          className="text-base text-orange underline decoration-orange"
          to={message.link.url}
        >
          {message.link.name}
        </Link>
      )}
    </div>
  );
};

export default Custom_message_toast;
