import puppeteerExtra from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";
import cron from "node-cron";

import { getJobs } from "./lib/getJobs.js";
import { getJobDescription } from "./lib/getJobDescription.js";
import { sendJobsToBackend } from "./lib/sendJobsToBackend.js";
import { parseRelativeTime } from "./lib/parseRelativeTime.js";

puppeteerExtra.use(StealthPlugin());

export const scrapeJobs = async () => {
  try {
    const browser = await puppeteerExtra.launch({
      executablePath: '/usr/bin/chromium-browser',
      args: ["--no-sandbox", "--disabled-setupid-sandbox"],
    });

    const page = await browser.newPage();
    page.setDefaultTimeout(100000);

    const client = await page.createCDPSession();
    await client.send("Network.clearBrowserCookies");
    await client.send("Network.clearBrowserCache");

    page.setUserAgent(
      "Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.9a1) Gecko/20070308 Minefield/3.0a1"
    );

    const searchURL = "https://remote.com/jobs/all";

    const jobs = await getJobs(page, searchURL);

    for (let i = 0; i < jobs.length; i++) {
      const url = jobs[i].link;
      const { description, applyLink } = await getJobDescription(page, url);
      jobs[i].description = description;
      jobs[i].applyLink = applyLink;

      const time = parseRelativeTime(jobs[i].time);
      jobs[i].time = time;
    }

    await sendJobsToBackend(jobs);
    await browser.close();
  } catch (error) {
    console.log("Error running scrapper: ", error);
  }
};

// Schedule the scraper to run every 24 hours
cron.schedule("0 */5 * * * *", async () => {
  console.log("Starting scraper...");
  await scrapeJobs();
  console.log("Scraper completed.");
});
