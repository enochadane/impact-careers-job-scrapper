export const parseRelativeTime = (relativeTime) => {
  const currentTime = new Date();

  if (relativeTime.includes("minute")) {
    const minutesAgo = parseInt(relativeTime);
    return new Date(currentTime.getTime() - minutesAgo * 60000);
  } else if (relativeTime.includes("hour")) {
    const hoursAgo = parseInt(relativeTime);
    return new Date(currentTime.getTime() - hoursAgo * 3600000);
  } else if (relativeTime.includes("day")) {
    const daysAgo = parseInt(relativeTime);
    return new Date(currentTime.getTime() - daysAgo * 86400000);
  } else if (relativeTime.includes("month")) {
    const monthsAgo = parseInt(relativeTime);
    return new Date(
      currentTime.getFullYear(),
      currentTime.getMonth() - monthsAgo
    );
  } else {
    return currentTime;
  }
};
