import { NextIntlClientProvider } from "next-intl";
import {
  setRequestLocale,
  getMessages,
  getTranslations,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Banner from "@/components/Banner";
import NavBar from "@/components/NavBar";
import ContributorsSection from "@/components/Contributors/ContributorsSection";
import Footer from "@/components/Footer";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;

  // Check if the locale is supported
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }
  const messages = await getMessages();

  // Set the request locale
  setRequestLocale(locale);

  const tA11y = await getTranslations("A11y");

  return (
    <NextIntlClientProvider messages={messages}>
      {/* First focusable element: keyboard and screen reader users can skip
          straight to the page content instead of tabbing through the whole
          navigation. Visually hidden until focused. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#10052d] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:ring-2 focus:ring-pink"
      >
        {tA11y("skip-to-content")}
      </a>
      <NavBar locale={locale} />
      <Banner />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <ContributorsSection />
      <Footer />
    </NextIntlClientProvider>
  );
}
