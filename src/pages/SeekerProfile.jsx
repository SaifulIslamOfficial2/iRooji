import React, { useState, useEffect } from 'react';
import { FaCheck, FaClipboardList, FaDownload, FaFileAlt, FaLink, FaLock, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import SEOHead from '../components/SEOHead';

export default function SeekerProfile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setProfile(null);
    api.get(`/public-profile/seeker/${id}`)
      .then(r => setProfile(r.data))
      .catch(e => setError(e.response?.data?.message || 'প্রোফাইল পাওয়া যায়নি'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-emerald-600 rounded-full animate-spin" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4"><FaLock className="inline align-[-2px]" /></div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">{error}</h2>
        <Link to="/jobs" className="text-emerald-600 hover:underline text-sm">চাকরি দেখুন →</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <SEOHead title={`${profile.name} - Seeker Profile`} description={profile.bio} url={`/seeker/${id}`} />
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-5">
          <div className="h-20 bg-gradient-to-r from-emerald-600 to-teal-500" />
          <div className="px-6 pb-6">
            <div className="flex items-end gap-4 -mt-10 mb-4">
              {profile.profilePic ? (
                <img referrerPolicy="no-referrer" src={profile.profilePic} alt={profile.name}
                  className="w-20 h-20 rounded-full border-4 border-white object-cover shadow" />
              ) : (
                <div className="w-20 h-20 rounded-full border-4 border-white bg-emerald-100 flex items-center justify-center text-3xl shadow">
                  {profile.name?.[0]}
                </div>
              )}
              <div className="mb-2">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold text-gray-900">{profile.name}</h1>
                  {profile.isVerified && (
                    <span title="Verified" className="text-blue-500 text-lg"><FaCheck className="inline align-[-2px]" /></span>
                  )}
                </div>
                {profile.district && (
                  <p className="text-sm text-gray-500"><FaMapMarkerAlt className="inline align-[-2px]" /> {profile.district}</p>
                )}
              </div>
            </div>

            {/* Bio */}
            {profile.bio && (
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{profile.bio}</p>
            )}

            {/* Stats row */}
            <div className="flex gap-4 mb-4">
              {profile.acceptedApplications > 0 && (
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">{profile.acceptedApplications}</div>
                  <div className="text-xs text-gray-500">চাকরি পেয়েছেন</div>
                </div>
              )}
              {profile.plan && profile.plan !== 'free' && (
                <div className="text-center">
                  <div className="text-2xl"><FaStar className="inline align-[-2px]" /></div>
                  <div className="text-xs text-gray-500">{profile.plan} member</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
          <h2 className="font-bold text-gray-900 mb-4"><FaClipboardList className="inline align-[-2px]" /> বিস্তারিত তথ্য</h2>
          <div className="space-y-3">
            {profile.category && (
              <div className="flex gap-3">
                <span className="text-gray-400 text-sm w-28">Category</span>
                <span className="text-gray-800 text-sm font-medium">{profile.category}</span>
              </div>
            )}
            {profile.experience && (
              <div className="flex gap-3">
                <span className="text-gray-400 text-sm w-28">অভিজ্ঞতা</span>
                <span className="text-gray-800 text-sm">{profile.experience}</span>
              </div>
            )}
            {profile.certificate && (
              <div className="flex gap-3">
                <span className="text-gray-400 text-sm w-28">যোগ্যতা</span>
                <span className="text-gray-800 text-sm">{profile.certificate}</span>
              </div>
            )}
            {profile.skills && (
              <div className="flex gap-3">
                <span className="text-gray-400 text-sm w-28">দক্ষতা</span>
                <div className="flex flex-wrap gap-1.5">
                  {profile.skills.split(',').map((s, i) => (
                    <span key={i} className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs">
                      {s.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CV Download */}
        {profile.cvUrl && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
            <h2 className="font-bold text-gray-900 mb-3"><FaFileAlt className="inline align-[-2px]" /> CV / Resume</h2>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              <FaDownload className="inline align-[-2px]" /> CV Download করুন
            </a>
          </div>
        )}

        {/* Social */}
        {(profile.socialLinks?.facebook || profile.socialLinks?.linkedin) && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-3"><FaLink className="inline align-[-2px]" /> Social Links</h2>
            <div className="flex gap-3">
              {profile.socialLinks?.facebook && (
                <a href={profile.socialLinks.facebook} target="_blank" rel="noreferrer"
                  className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
                  Facebook
                </a>
              )}
              {profile.socialLinks?.linkedin && (
                <a href={profile.socialLinks.linkedin} target="_blank" rel="noreferrer"
                  className="px-4 py-2 bg-sky-100 text-sky-700 rounded-lg text-sm font-medium hover:bg-sky-200 transition-colors">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
