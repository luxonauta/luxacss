const Robots = () => {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/"
      }
    ],
    sitemap: "https://www.luxacss.com/sitemap.xml",
    host: "https://www.luxacss.com"
  };
};

export default Robots;
