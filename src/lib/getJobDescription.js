export const getJobDescription = async (page, url) => {
  try {
    await page.goto(url, {
      waitUntil: "networkidle2",
      timeout: 100000,
    });

    await page.waitForSelector("div.tiptap.ProseMirror");

    const description = await page.evaluate(
      () => document.querySelector("div.tiptap.ProseMirror").innerHTML
    );

    const applyLink = await page.evaluate(() => {
      const applyButton = document.querySelector(
        'a[href*="source=remote.com"]'
      );
      return applyButton ? applyButton.href : null;
    });

    return {
      description,
      applyLink,
    };
  } catch (error) {
    console.log("Error while scrapping job description: ", error);
  }
};
