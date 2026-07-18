import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import JobGrid from '../jobs/JobGrid';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.38 } },
};

export default function HomeJobSections({ lang, user, featured, latest, nearby, loading, appliedIds, sectionSub, viewAll, latestJobsTitle }) {
  return (
    <section className="max-w-6xl mx-auto px-5 py-12 space-y-12">
      {/* Nearby */}
      {user?.district && nearby.length > 0 && (
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <SectionHeader
            title={lang === 'bn' ? `${user.district}-এর চাকরি` : `Jobs in ${user.district}`}
            subtitle={sectionSub}
            link={`/jobs?district=${encodeURIComponent(user.district)}`}
            linkText={viewAll}
          />
          <JobGrid jobs={nearby.slice(0, 6)} appliedJobIds={appliedIds} />
        </motion.div>
      )}

      {/* Featured */}
      {featured.length > 0 && (
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <SectionHeader
            title={lang === 'bn' ? 'ফিচার্ড চাকরি' : 'Featured Jobs'}
            subtitle={sectionSub}
            link="/jobs?featured=true"
            linkText={viewAll}
          />
          <JobGrid jobs={featured.slice(0, 6)} appliedJobIds={appliedIds} />
        </motion.div>
      )}

      {/* Latest */}
      {latest.length > 0 && (
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <SectionHeader title={latestJobsTitle} subtitle={sectionSub} link="/jobs" linkText={viewAll} />
          <JobGrid jobs={latest.slice(0, 6)} appliedJobIds={appliedIds} />
        </motion.div>
      )}

      {/* Empty / loading */}
      {loading && featured.length === 0 && latest.length === 0 && (
        <JobGrid jobs={[]} loading={true} />
      )}
    </section>
  );
}
