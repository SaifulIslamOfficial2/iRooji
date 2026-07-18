import React, { useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import SEOHead from "../components/SEOHead";
import { useLang } from "../context/LangContext";
import { useHomeJobs } from "../hooks/useHomeJobs";
import HeroSection from "../components/home/HeroSection";
import TrustedMarquee from "../components/home/TrustedMarquee";
import CategoriesGrid from "../components/home/CategoriesGrid";
import FeaturedJobsGrid from "../components/home/FeaturedJobsGrid";
import IslamicSection from "../components/home/IslamicSection";
import {
  TuitionSection,
  EmployerBento,
  AppPromo,
  NewsletterCTA,
} from "../components/home/MoreSections";
import { WhyIrooji, Testimonials } from "../components/home/HomeExtras";
import DistrictSection from "../components/home/DistrictSection";
import QawmiPathFinder from "../components/home/QawmiPathFinder";
import CTABanner from "../components/home/CTABanner";

/**
 * Home — premium landing page-এর hubohu structure:
 * Hero → Trusted → Categories → Featured Jobs → Islamic → Tuition
 * → Employer Bento → Why → Testimonials → App Promo → Newsletter
 * (+ District, Qawmi, CTA — iRooji-র নিজস্ব section, admin toggle-able)
 */
export default function Home() {
  const { user } = useAuth();
  const { lang, t } = useLang();
  const st = useSettings();
  const { featured, latest, nearby } = useHomeJobs(user?.district);

  const totalVisibleJobs = useMemo(() => {
    const all = [featured, latest, nearby].flatMap((x) =>
      Array.isArray(x) ? x : [],
    );
    const ids = new Set(all.map((j) => j?._id).filter(Boolean));
    return ids.size || null;
  }, [featured, latest, nearby]);

  return (
    <>
      <div className="flex items-center justify-center bg-white">
        <span className="py-3 text-lg font-medium text-red-500">
          This website is under construction
        </span>
      </div>
      <SEOHead url="/" />
      <div className="bg-white fade-in">
        {/* 1. Hero — Stripe/Linear style, search wired to /jobs */}
        <HeroSection
          totalVisibleJobs={totalVisibleJobs}
          featuredJobs={featured}
          heroStats={{
            institutions: st.heroInstitutions,
            seekers: st.heroSeekers,
          }}
        />

        {/* 2. Trusted scrolling strip — নাম আসে Companies API থেকে */}
        {st.showTrustedMarquee && <TrustedMarquee />}

        {/* 3. Categories — demo card design, আসল category + live count */}
        {st.showCategories && <CategoriesGrid />}

        {/* 4. Featured jobs — demo card design, আসল চাকরি + working bookmark */}
        {st.showJobSections && (
          <FeaturedJobsGrid
            featured={featured}
            latest={latest}
            totalVisibleJobs={totalVisibleJobs}
          />
        )}

        {/* 5. Islamic jobs — signature green section */}
        {st.showIslamicSection && <IslamicSection />}

        {/* 6. Tuition marketplace — আসল tuition চাকরি */}
        {st.showTuition && <TuitionSection />}

        {/* 7. Employer bento grid */}
        {st.showEmployerBento && <EmployerBento />}

        {/* 8. Why iRooji */}
        {st.showWhy && <WhyIrooji />}

        {/* 9. Testimonials carousel */}
        {st.showTestimonials && <Testimonials />}

        {/* 10. App promo — coming soon */}
        {st.showAppPromo && <AppPromo />}

        {/* 11. Newsletter → register + job alerts */}
        {st.showNewsletter && <NewsletterCTA />}

        {/* iRooji-র নিজস্ব section গুলো (demo-তে ছিল না, admin চাইলে বন্ধ করতে পারে) */}
        {st.showDistricts && (
          <DistrictSection
            lang={lang}
            viewAll={lang === "bn" ? "সব দেখুন" : "View all"}
          />
        )}
        {st.showQawmi && <QawmiPathFinder />}
        {st.showCTABanner && (
          <CTABanner lang={lang} registerLabel={t.register} />
        )}
      </div>
    </>
  );
}
