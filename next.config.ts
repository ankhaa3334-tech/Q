import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    DATABASE_URL:
      "postgresql://neondb_owner:npg_Uq2ELtWG0nwo@ep-blue-cell-ah3d4pxe-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
    API_KEY: "AIzaSyDaDUXa3e09f_CH6-LJnXlJl-S7O_VhgkE  ",
  },
};

export default nextConfig;
