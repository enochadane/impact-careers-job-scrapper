import puppeteerExtra from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";
import { getJobs } from "./lib/getJobs.js";
import { getJobDescription } from "./lib/getJobDescription.js";
import { sendJobsToBackend } from "./lib/sendJobsToBackend.js";
import cron from "node-cron";

puppeteerExtra.use(StealthPlugin());

export const scrapeJobs = async () => {
  const browser = await puppeteerExtra.launch();

  const page = await browser.newPage();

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
  }

  await sendJobsToBackend(jobs);
  await browser.close();
};

// Schedule the scraper to run every 24 hours
cron.schedule("0 0 0 * * *", async () => {
  console.log("Starting scraper...");
  await scrapeJobs();
  console.log("Scraper completed.");
});
