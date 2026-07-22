import React, { useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import SEOHead from "../components/SEOHead";
import { useLang } from "../context/LangContext";
import { useHomeJobs } from "../hooks/useHomeJobs";
import HeroSection from "../components/home/HeroSection";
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
 * Home — সব section-এর ক্রম (audience অনুযায়ী গোছানো):
 * Hero → Categories → Featured Jobs → Islamic → Tuition
 * → Why → Testimonials → App Promo → Newsletter → District → Qawmi
 * → Employer Bento → Register CTA → Partner Carousel (MainLayout-এ) → Footer
 *
 * নীতি: প্রথমে সব seeker-focused content (চাকরি, বিশ্বাস, testimonials, finder tools),
 * শেষে employer pitch + Register CTA পাশাপাশি — যাতে scroll করে আসা visitor-কে
 * সরাসরি registration-এর দিকে নিয়ে যায়, মাঝপথে audience না বদলায়।
 * (+ admin toggle দিয়ে প্রতিটা section আলাদাভাবে বন্ধ/চালু করা যায়)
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

        {/* "Trusted by 850+" strip সরানো হয়েছে — Collaboration (PartnerCarousel) section-টাই থাকছে */}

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

        {/* 7. Why iRooji */}
        {st.showWhy && <WhyIrooji />}

        {/* 8. Testimonials carousel */}
        {st.showTestimonials && <Testimonials />}

        {/* 9. App promo — coming soon */}
        {st.showAppPromo && <AppPromo />}

        {/* 10. Newsletter → register + job alerts */}
        {st.showNewsletter && <NewsletterCTA />}

        {/* iRooji-র নিজস্ব section গুলো (demo-তে ছিল না, admin চাইলে বন্ধ করতে পারে) */}
        {st.showDistricts && (
          <DistrictSection
            lang={lang}
            viewAll={lang === "bn" ? "সব দেখুন" : "View all"}
          />
        )}
        {st.showQawmi && <QawmiPathFinder />}

        {/* Employer bento grid — আগে seeker-focused content (Islamic/Why/Testimonials)-এর
            মাঝখানে ছিল, ফলে চাকরিপ্রার্থীর browsing flow হঠাৎ employer pitch দিয়ে ভেঙে যেত।
            এখন Register CTA-র ঠিক আগে বসানো — যারা এতদূর scroll করেছে (উভয় audience-ই),
            "employer-দের জন্য এই সুবিধা আছে" দেখিয়ে সরাসরি Registration-এ নিয়ে যায়। */}
        {st.showEmployerBento && <EmployerBento />}

        {st.showCTABanner && (
          <CTABanner lang={lang} registerLabel={t.register} />
        )}
      </div>
    </>
  );
}
