export const getJobs = async (page, searchURL) => {
  try {
    const jobListingSelector =
      "article.sc-18d118e1-0.sc-24ac3a60-1.cShuPW.lbBfqa";

    await page.goto(searchURL, {
      waitUntil: "networkidle2",
      timeout: 100000,
    });

    await page.waitForSelector(jobListingSelector);

    const jobListings = await page.evaluate((jobListingSelector) => {
      const articles = document.querySelectorAll(jobListingSelector);
      const listingsData = [];
      for (const article of articles) {
        const data = {};

        const titleElement = article.querySelector("span.sc-7b9b9acb-0.ikuXKV");
        if (titleElement) {
          data.title = titleElement.textContent.trim();
        }

        const timeElement = article.querySelector("span.sc-7b9b9acb-0.gbQnUV");
        if (timeElement) {
          data.time = timeElement.textContent.trim();
        }

        const companyElement = article.querySelector(
          "span.sc-7b9b9acb-0.epkbnY"
        );
        if (companyElement) {
          data.company = companyElement.textContent.trim();
        }

        const detailsLink = article.querySelector("a");

        if (detailsLink) {
          const detailsUrl = detailsLink.getAttribute("href");
          data.link = `https://remote.com${detailsUrl}`;
        }

        const locationElement = article.querySelector(
          "span.sc-7b9b9acb-0.iRsKqs.sc-d36f5d56-2.fJfFCu"
        );
        if (locationElement) {
          data.location = locationElement.textContent.trim();
        }

        const detailsList = article.querySelector(
          "div.sc-485d66d8-0.sc-39e987ab-0.kXSpEL.dRMRSc.sc-ce587679-0.dQufbG ul"
        );
        if (detailsList) {
          const details = [];
          for (const item of detailsList.querySelectorAll("li")) {
            const detailText = item
              .querySelector("span.sc-7b9b9acb-0.cDzjFH")
              .textContent.trim();
            details.push(detailText);
          }
          data.workPlace = details.length > 0 ? details[0] : "";
          data.location = details.length > 1 ? details[1] : "";
          data.jobType = details.length > 2 ? details[2] : "";
        }

        listingsData.push(data);
      }
      return listingsData;
    }, jobListingSelector);

    return jobListings;
  } catch (error) {
    console.log("Error while scrapping list of jobs: ", error);
  }
};
