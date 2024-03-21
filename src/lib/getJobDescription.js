export const getJobDescription = async (page, url) => {
  await page.goto(url, {
    waitUntil: "networkidle0",
  });

  await page.waitForSelector("div.tiptap.ProseMirror");

  const description = await page.evaluate(
    () => document.querySelector("div.tiptap.ProseMirror").innerHTML
  );

  const applyLink = await page.evaluate(() => {
    const applyButton = document.querySelector('a[href*="source=remote.com"]');
    return applyButton ? applyButton.href : null;
  });

  return {
    description,
    applyLink,
  };
};
