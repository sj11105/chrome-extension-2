const cheerio = require("cheerio");

module.exports = (html) => {
  const $ = cheerio.load(html);
  const meta = JSON.parse($("script[type='application/ld+json']").html());

  return {
    username: meta.alternateName,
    displayName: meta.name,
    bio: meta.description,
    followers: meta.interactionStatistic[0].userInteractionCount,
    following: meta.interactionStatistic[1].userInteractionCount,
    posts: meta.interactionStatistic[2].userInteractionCount
  };
};
