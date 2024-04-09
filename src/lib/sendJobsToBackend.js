import dotenv from "dotenv";
dotenv.config({ path: ".env" });

export const sendJobsToBackend = async (jobs) => {
  try {
    const response = await fetch(
      `${process.env.BACKEND_URL}/jobs/scraped-jobs`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jobs }),
      }
    );

    if (response.ok) {
      console.log("Scraped jobs sent to backend successfully");
    } else {
      console.error("Failed to send scraped jobs to backend", response);
    }
  } catch (error) {
    console.error("Error sending scraped jobs to backend:", error);
  }
};
