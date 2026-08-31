import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next.js 16 requires qualities to be allowlisted explicitly; 75 stays
    // the default for incidental images, 90 is used for the prominent
    // marketing photography (About/Portfolio/Services/Testimonials).
    qualities: [75, 90],
  },
};

export default nextConfig;
