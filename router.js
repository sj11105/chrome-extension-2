const scrapeLinkedIn = require("./scrapers/linkedin.scraper");
const scrapeInstagram = require("./scrapers/instagram.scraper");


module.exports = (req, res) => {
  const { url, html } = req.body;

  let result;

  if (url.includes("linkedin.com/in/")) {
    console.log(" LinkedIn detected");
    result = scrapeLinkedIn(html);
    console.log(" Scraped:", result);
    return res.json({ platform: "linkedin", data: result });
  }

  if (url.includes("instagram.com/")) {
    result = scrapeInstagram(html);
    return res.json({ platform: "instagram", data: result });
  }

  return res.status(400).json({ error: "Unsupported URL" });
};
