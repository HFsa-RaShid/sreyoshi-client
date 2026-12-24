"use client";

import React from "react";
import { ShopSettings, useShopSettings } from "@/hooks/useShopSettings";

type PageField = "ourStory" | "privacyPolicy" | "termsConditions" | "refundPolicy";

/** The editor saves an empty document as "<p><br></p>". */
const hasContent = (html?: string): html is string =>
  !!html && (html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim() !== "" || html.includes("<img"));

export const getPageContent = (settings: ShopSettings | undefined, field: PageField) =>
  hasContent(settings?.[field]) ? settings[field] : undefined;

export function ContentCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="w-full bg-[#FAF9F6] min-h-screen py-28 px-6 md:px-16 lg:px-24 text-[#1E2E24]">
      <div className="container mx-auto max-w-3xl bg-white p-6 md:p-10 rounded-2xl border border-gray-100 shadow-sm">
        <h1 className="font-serif text-2xl md:text-3xl font-normal mb-6">{title}</h1>
        <div className="rich-text text-sm text-gray-600 leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

/** A page written in the admin panel's Shop Settings; `children` show until it has been written. */
export default function ContentPage({
  title,
  field,
  children,
}: {
  title: string;
  field: PageField;
  children: React.ReactNode;
}) {
  const { data: settings, isLoading } = useShopSettings();
  const content = getPageContent(settings, field);

  return (
    <ContentCard title={title}>
      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-4 bg-gray-100 rounded w-3/4" />
          <div className="h-4 bg-gray-100 rounded w-full" />
          <div className="h-4 bg-gray-100 rounded w-5/6" />
        </div>
      ) : content ? (
        <div dangerouslySetInnerHTML={{ __html: content }} />
      ) : (
        children
      )}
    </ContentCard>
  );
}
