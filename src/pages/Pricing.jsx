import { FaGift, FaStar as PrFaStar, FaCrown, FaCheck, FaCheckCircle, FaCreditCard} from 'react-icons/fa';
import React, { useState, useEffect } from 'react';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import api from '../utils/api';
import SEOHead from '../components/SEOHead';

const PLAN_UI = {
  free:    { color: 'border-gray-300',   badge: 'bg-gray-100 text-gray-700',   icon: FaGift },
  basic:   { color: 'border-blue-400',   badge: 'bg-blue-100 text-blue-700',   icon: PrFaStar },
  premium: { color: 'border-emerald-500', badge: 'bg-emerald-100 text-emerald-700', icon: FaCrown },
};

// Payment number গুলো এখন Admin → Payment Settings থেকে আসে (hardcode নয়)

export default function Pricing() {
  const { lang } = useLang();
  const st = useSettings();
  const METHODS = [
    { id: 'bkash',  label: 'bKash',  number: st.bkashNumber  || '01XXXXXXXXX', color: 'bg-pink-100 border-pink-300' },
    { id: 'nagad',  label: 'Nagad',  number: st.nagadNumber  || '01XXXXXXXXX', color: 'bg-orange-100 border-orange-300' },
    { id: 'rocket', label: 'Rocket', number: st.rocketNumber || '01XXXXXXXXX', color: 'bg-purple-100 border-purple-300' },
  ];
  // ৩ ভাষা helper — bn / en / bl (Banglish)
  const tr = (b, e, l) => (lang === 'bn' ? b : lang === 'bl' ? l : e);
  const { user } = useAuth();
  const [plans, setPlans] = useState({});
  const [myPlan, setMyPlan] = useState(null);
  const [selected, setSelected] = useState(null);
  const [method, setMethod] = useState('');
  const [txId, setTxId] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // API fail করলেও plan card গুলো যেন কখনো হারিয়ে না যায় — built-in fallback
    const FALLBACK_PLANS = {
      free:    { price: 0,   jobLimit: 2,  durationDays: null, label: 'ফ্রি' },
      basic:   { price: 299, jobLimit: 10, durationDays: 30,   label: 'বেসিক' },
      premium: { price: 799, jobLimit: 50, durationDays: 30,   label: 'প্রিমিয়াম' },
    };
    api.get('/payment/plans')
      .then(r => setPlans(r.data && Object.keys(r.data).length ? r.data : FALLBACK_PLANS))
      .catch(() => setPlans(FALLBACK_PLANS));
    if (user) api.get('/payment/my/plan').then(r => setMyPlan(r.data)).catch(() => {});
  }, [user]);

  async function handleSubmit() {
    if (!selected || !method || !txId.trim()) {
      return setError(tr('সব তথ্য পূরণ করুন', 'Please fill in all fields', 'Shob tothyo purun korun'));
    }
    setLoading(true); setError('');
    try {
      await api.post('/payment/initiate', { plan: selected, method, transactionId: txId });
      setSuccess(tr('পেমেন্ট জমা হয়েছে! Admin approval-এর পর plan activate হবে।', 'Payment submitted! Your plan will activate after admin approval.', 'Payment joma hoyeche! Admin approval-er por plan activate hobe.'));
      setSelected(null); setMethod(''); setTxId('');
    } catch (e) {
      setError(e.response?.data?.message || 'Error');
    } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen py-10 px-4">
      <SEOHead title="Pricing - পরিকল্পনা ও মূল্য" description="iRooji-এর subscription plan দেখুন" url="/pricing" />
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2"><FaCreditCard className="inline align-[-2px]" /> {tr('সাবস্ক্রিপশন প্ল্যান', 'Subscription Plan', 'Subscription Plan')}</h1>
          <p className="text-gray-500">{tr('আপনার প্রয়োজন অনুযায়ী plan বেছে নিন', 'Choose the plan that fits your needs', 'Apnar proyojon onujayi plan beche nin')}</p>
          {myPlan && (
            <div className="inline-block mt-3 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium">
              {tr('বর্তমান Plan:', 'Current plan:', 'Bortoman plan:')} <strong>{myPlan.plan?.toUpperCase()}</strong>
              {myPlan.planExpiresAt && ` · ${tr('মেয়াদ', 'Expires', 'Meyad')}: ${new Date(myPlan.planExpiresAt).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB')}`}
            </div>
          )}
        </div>

        {/* Plan cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {Object.entries(plans).map(([key, plan]) => {
            const ui = PLAN_UI[key];
            const isActive = myPlan?.plan === key;
            return (
              <div
                key={key}
                onClick={() => {
                  if (key === 'free') return;
                  if (!user) {
                    setError(tr('Plan কিনতে আগে login করুন', 'Please log in first to purchase a plan', 'Plan kinte age login korun'));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    return;
                  }
                  setSelected(key);
                }}
                className={`bg-white rounded-2xl border-2 p-6 cursor-pointer irj-card-hover transition-all
                  ${ui.color} ${selected === key ? 'ring-2 ring-offset-2 ring-emerald-500 scale-105 shadow-lg' : 'hover:shadow-md'}
                  ${isActive ? 'bg-emerald-50' : ''}`}
              >
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2 flex justify-center" style={{ color: '#0F766E' }}>{ui.icon ? <ui.icon /> : null}</div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${ui.badge}`}>{plan.label}</span>
                </div>
                <div className="text-center mb-4">
                  <span className="text-3xl font-bold text-gray-900">
                    {plan.price === 0 ? tr('বিনামূল্যে', 'Free', 'Binamullye') : `৳${plan.price}`}
                  </span>
                  {plan.price > 0 && <span className="text-gray-400 text-sm">/{tr('মাস', 'month', 'mash')}</span>}
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><FaCheckCircle className="inline align-[-2px]" /> {tr(`${plan.jobLimit} টি চাকরি post করুন`, `Post ${plan.jobLimit} jobs`, `${plan.jobLimit} ti chakri post korun`)}</li>
                  {key !== 'free' && <li><FaCheckCircle className="inline align-[-2px]" /> Verified Badge</li>}
                  {key === 'premium' && <li><FaCheckCircle className="inline align-[-2px]" /> Featured listing priority</li>}
                  {key === 'premium' && <li><FaCheckCircle className="inline align-[-2px]" /> Analytics dashboard</li>}
                </ul>
                {isActive && (
                  <div className="mt-4 text-center text-emerald-600 font-semibold text-sm"><FaCheck className="inline align-[-2px]" /> {tr('বর্তমান Plan', 'Current Plan', 'Bortoman Plan')}</div>
                )}
                {key !== 'free' && !isActive && (
                  <button
                    onClick={() => setSelected(key)}
                    className={`mt-4 w-full py-2 rounded-lg text-sm font-semibold transition-colors
                      ${selected === key ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700'}`}
                  >
                    {selected === key ? tr('নির্বাচিত', 'Selected', 'Selected') : tr('Select করুন', 'Select', 'Select korun')}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Payment form */}
        {selected && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 max-w-md mx-auto">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              <FaCreditCard className="inline align-[-2px]" /> {tr('পেমেন্ট করুন', 'Make Payment', 'Payment korun')} — {plans[selected]?.label} Plan (৳{plans[selected]?.price})
            </h2>

            <div className="space-y-3 mb-5">
              {METHODS.map(m => (
                <div
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`border-2 rounded-xl p-3 cursor-pointer transition-all flex items-center gap-3
                    ${method === m.id ? 'border-emerald-500 bg-emerald-50' : m.color}`}
                >
                  <div className="font-bold text-sm w-16">{m.label}</div>
                  <div className="text-gray-500 text-xs">{tr(`Number: ${m.number} তে send করুন`, `Send to number: ${m.number}`, `Number: ${m.number} te send korun`)}</div>
                  {method === m.id && <span className="ml-auto text-emerald-600"><FaCheck className="inline align-[-2px]" /></span>}
                </div>
              ))}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID *</label>
              <input
                type="text"
                value={txId}
                onChange={e => setTxId(e.target.value)}
                placeholder={tr('যেমন: 8N4A2K3XYZ', 'e.g. 8N4A2K3XYZ', 'Jemon: 8N4A2K3XYZ')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <p className="text-xs text-gray-400 mt-1">{tr('পেমেন্ট করার পর যে Transaction ID পাবেন সেটি দিন', 'Enter the Transaction ID you receive after paying', 'Payment korar por je Transaction ID paben sheti din')}</p>
            </div>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
            {success && <p className="text-emerald-600 text-sm mb-3">{success}</p>}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-60"
            >
              {loading ? tr('জমা হচ্ছে...', 'Submitting...', 'Joma hocche...') : tr('পেমেন্ট জমা দিন', 'Submit Payment', 'Payment joma din')}
            </button>
            <p className="text-xs text-center text-gray-400 mt-2">{tr('Admin verification-এর পর plan activate হবে (সাধারণত ১-২৪ ঘণ্টা)', 'Plan activates after admin verification (usually 1-24 hours)', 'Admin verification-er por plan activate hobe (sadharonoto 1-24 ghonta)')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
