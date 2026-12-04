import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 95],
    localPatterns: [
      {
        pathname: '/**',
      },
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/admission%20atd',
        destination: '/admissions',
        permanent: true,
      },
      {
        source: '/admission-atd',
        destination: '/admissions',
        permanent: true,
      },
      {
        source: '/tuition%20fee',
        destination: '/admissions',
        permanent: true,
      },
      {
        source: '/tuition-fee',
        destination: '/admissions',
        permanent: true,
      },
      {
        source: '/course%20outline',
        destination: '/programs',
        permanent: true,
      },
      {
        source: '/course-atd',
        destination: '/programs',
        permanent: true,
      },
      {
        source: '/about%20us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/aboutus-atd',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/mansehra%20contact',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/contact-atd',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/mansehra%20campus%20home',
        destination: 'https://abbottlawmansehra.com',
        permanent: true,
      },
      {
        source: '/mansehra-campus',
        destination: 'https://abbottlawmansehra.com',
        permanent: true,
      },
      {
        source: '/events',
        destination: '/news-events',
        permanent: true,
      },
      {
        source: '/news',
        destination: '/news-events',
        permanent: true,
      },
      {
        source: '/news-and-events',
        destination: '/news-events',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
