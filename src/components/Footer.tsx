
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <footer className="bg-[#173F31] text-white px-6 py-10 mt-auto">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-2xl font-bold text-[#D6B46A]">WedPlan</h2>
          <p className="text-sm text-gray-300 mt-3">
            Your trusted partner for a beautiful and memorable wedding.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-[#D6B46A] mb-3">Quick Links</h3>
          <div className="flex flex-col gap-2 text-sm text-gray-300">
            <Link href="/">Home</Link>
            <Link href="/services">Browse Services</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-[#D6B46A] mb-3">Contact & Social</h3>
          <p className="text-sm text-gray-300 mb-3">
            sabikunnahar0506@gmail.com
          </p>
          <div className="flex gap-4 text-sm text-gray-300">
            <a
              href="https://www.facebook.com/tajkiatabassum.suoyaiba/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a
              href="https://www.linkedin.com/in/sabikun-noor/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-white/20 mt-8 pt-5 text-center text-sm text-gray-400">
        © 2026 WedPlan. All rights reserved.
      </div>
    </footer>
  );
}
