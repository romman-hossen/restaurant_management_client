/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  async redirects() {
    return [
      { source: "/admin", destination: "/admin/dashboard", permanent: false },
      { source: "/food", destination: "/items", permanent: false },
      { source: "/signup", destination: "/register", permanent: false },
      // Dashboard addresses of the first version of this website
      { source: "/admin/manageorders", destination: "/admin/orders", permanent: false },
      { source: "/admin/managefooditem", destination: "/admin/menu", permanent: false },
      { source: "/admin/addfooditem", destination: "/admin/menu", permanent: false },
      { source: "/admin/managecatagori", destination: "/admin/categories", permanent: false },
      { source: "/admin/addcatagori", destination: "/admin/categories", permanent: false },
      { source: "/admin/managepayment", destination: "/admin/payments", permanent: false },
      { source: "/dashboard", destination: "/admin/dashboard", permanent: false },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
