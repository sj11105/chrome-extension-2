const cheerio = require("cheerio");

module.exports = (html) => {
  const $ = cheerio.load(html);

  return {
    name: $("h1").first().text().trim(),
    headline: $(".text-body-medium").first().text().trim(),
    location: $(".text-body-small.inline").first().text().trim(),
    followers: $("[href*='followers']").text().replace(/\D/g, ""),
    connections: $("[href*='connections']").text().replace(/\D/g, "")
  };
};
