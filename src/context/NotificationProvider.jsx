import { useEffect, useState } from "react";
import { NotificationContext } from "./NotificationContext";

// Create notification Context

// Provider component to manage notifications globally
const NotificationProvider = ({ children }) => {
  // Flag to indicate if there is any active message
  const [there_is_message, set_there_is_message] = useState(false);

  // Array to store all notifications/messages
  const [all_message, set_all_message] = useState([]);

  // Function to add a new message to the list
  const add_message = (message) => {
    set_all_message((prev) => [...prev, message]);
  };

  // Effect runs whenever messages change
  useEffect(() => {
    // If no messages exist, do nothing
    if (all_message.length <= 0) return;

    // Set flag to indicate that a message is present
    set_there_is_message(true);

    // Automatically clear messages after 5 seconds
    const timer = setTimeout(() => {
      set_all_message([]);
      set_there_is_message(false);
    }, 5000);

    // Cleanup timeout on re-render or unmount
    return () => clearTimeout(timer);
  }, [all_message]);

  // Values exposed to consuming components
  const value = {
    there_is_message, // boolean flag for UI
    add_message, // function to add messages
    all_message, // list of messages
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;
