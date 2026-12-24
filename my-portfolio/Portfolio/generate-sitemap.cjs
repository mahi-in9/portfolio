const { SitemapStream, streamToPromise } = require("sitemap");
const { createWriteStream } = require("fs");

// Update hostname to https://drowsy.in once the custom domain is live on Amplify
const sitemap = new SitemapStream({
  hostname: "https://portfolio-mvmhgf.amplify.app",
});

// Single-page app entry URL
sitemap.write({ url: "/", changefreq: "monthly", priority: 1.0 });

sitemap.end();

streamToPromise(sitemap).then((data) => {
  createWriteStream("./public/sitemap.xml").write(data.toString());
});
