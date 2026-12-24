"use client";

import React from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { Category } from "@/Types/types";
import { useGetCategoriesForCustomer } from "@/hooks/useCustomerData";
import { useShopSettings } from "@/hooks/useShopSettings";

interface FooterLink {
  label: string;
  href: string;
}

const brandLinks: FooterLink[] = [
  { label: "Our Story", href: "/our-story" },
  { label: "Authenticity", href: "/authenticity" },
];

const quickLinks: FooterLink[] = [
  { label: "All Products", href: "/shop" },
  { label: "New Arrivals", href: `/shop?promotion=${encodeURIComponent("New Arrivals")}` },
  { label: "Best Sellers", href: `/shop?promotion=${encodeURIComponent("Best Sellers")}` },
  { label: "Trending", href: "/shop?promotion=Trending" },
];

const policyLinks: FooterLink[] = [
  { label: "Shipping & Delivery", href: "/shipping-delivery" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

const helpLinks: FooterLink[] = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "Trade License", href: "/trade-license" },
];

function LinkColumn({ title, links, className }: { title: string; links: FooterLink[]; className: string }) {
  return (
    <div className={`col-span-1 flex flex-col gap-4 ${className}`}>
      <h4 className="text-[#8FA887] text-xs uppercase font-bold tracking-widest">{title}</h4>
      <ul className="flex flex-col gap-2.5 text-xs uppercase font-medium">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-[#8FA887] transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { data: categories = [] } = useGetCategoriesForCustomer() as { data?: Category[] };
  const { data: settings } = useShopSettings();

  const categoryLinks = categories.slice(0, 7).map((category) => ({
    label: category.name,
    href: `/shop?category=${category._id}`,
  }));

  const socialLinks = [
    { label: "Facebook", href: settings?.facebookUrl, icon: FaFacebookF },
    { label: "Instagram", href: settings?.instagramUrl, icon: FaInstagram },
    { label: "YouTube", href: settings?.youtubeUrl, icon: FaYoutube },
    { label: "LinkedIn", href: settings?.linkedinUrl, icon: FaLinkedinIn },
  ].filter((link) => link.href);

  return (
    <footer className="w-full bg-[#1E2E24] text-white pt-16 pb-8 px-6 md:px-16 lg:px-24 border-t border-[#2D4A3E] font-sans tracking-wide">
      <div className="container mx-auto">
        {/* TOP SECTION: GRID COLUMNS */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-8 pb-12 border-b border-[#2D4A3E] text-white ">
          {/* 1. BRAND COLUMN (3 Cols) */}
          <div className="col-span-2 lg:col-span-3 flex flex-col gap-5">
            <div className="flex flex-col select-none">
              <div className="flex items-start gap-0.5 relative">
                <span className="text-[#8FA887] text-lg absolute -top-3 left-15">
                  🍃
                </span>
                <span className="font-serif text-3xl font-semibold text-white tracking-wide mt-1">
                  Sreyoshi
                </span>
              </div>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#8FA887] font-medium mt-0.5">
                Shop. Love. Live.
              </span>
            </div>

            <ul className="flex flex-col gap-3 text-xs uppercase font-medium tracking-wider">
              {brandLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#8FA887] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {socialLinks.length > 0 && (
              <div className="pt-2">
                <span className="text-xs text-[#8FA887] uppercase font-semibold tracking-widest block mb-3">
                  Share Your Love
                </span>
                <div className="flex items-center gap-3">
                  {socialLinks.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full border border-[#2D4A3E] flex items-center justify-center hover:bg-[#8FA887] hover:text-[#1E2E24] transition-all"
                    >
                      <Icon size={13} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <LinkColumn title="Top Categories" links={categoryLinks} className="lg:col-span-2" />
          <LinkColumn title="Quick Links" links={quickLinks} className="lg:col-span-2" />
          <LinkColumn title="Policies" links={policyLinks} className="lg:col-span-2" />
          <LinkColumn title="Help" links={helpLinks} className="lg:col-span-3" />
        </div>

        {/* BOTTOM SECTION: COMPACT IN-LINE LINKS & COPYRIGHT */}
        <div className="mt-6 pt-6 flex flex-col items-center gap-4 text-[11px] text-[#728A79] tracking-wider">
          
          <p className="text-center text-[#728A79] mt-2 font-light">
            Copyright © {new Date().getFullYear()} Sreyoshi Limited. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
