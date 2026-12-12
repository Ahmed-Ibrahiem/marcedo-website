export const formate_date = (date) => {
  const formatedDate = new Date(date); // Convert string to Date object
  return formatedDate.toLocaleDateString("en", {
    month: "short", // Short month name (e.g., Jan, Feb)
    day: "numeric", // Day of the month
    year: "numeric", // Full year
  });
};

export const formateTimestampToDateAndTime = (timestamp) => {
  if (!timestamp) {
    return {
      date: "",
      time: "",
    };
  }

  const date = new Date(timestamp.seconds * 1000);

  return {
    date: new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).format(date),

    time: new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(date),
  };
};
