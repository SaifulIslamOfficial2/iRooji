import React from 'react';
import SectionHeader from '../ui/SectionHeader';
import DistrictGrid from './DistrictGrid';

export default function DistrictSection({ lang, viewAll }) {
  return (
    <section className="bg-white border-y border-gray-200 py-12">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          title={lang === 'bn' ? 'জেলা অনুযায়ী খুঁজুন' : 'Browse by District'}
          subtitle={lang === 'bn' ? 'নিজের এলাকার কাছাকাছি সুযোগগুলো আগে দেখুন' : 'Prioritize opportunities close to home'}
          link="/districts"
          linkText={viewAll}
        />
        <DistrictGrid limit={4} />
      </div>
    </section>
  );
}
