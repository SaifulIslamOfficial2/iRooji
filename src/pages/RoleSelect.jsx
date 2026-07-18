import { FaSearch as RsFaSearch, FaBuilding as RsFaBuilding, FaCheck, FaMosque} from 'react-icons/fa';
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import api from '../utils/api';

export default function RoleSelect() {
  const { lang } = useLang();
  const { updateUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Expect state passed from GoogleCallback: { token, user }
  const passedState = location.state;

  useEffect(() => {
    // If no pending Google user in state, redirect away
    if (!passedState?.token || !passedState?.pendingUser) {
      navigate('/login', { replace: true });
    }
  }, [passedState, navigate]);

  const roles = [
    {
      id: 'seeker',
      icon: RsFaSearch,
      title: lang === 'bn' ? 'চাকরি খুঁজছি' : 'Job Seeker',
      desc:
        lang === 'bn'
          ? 'আমি চাকরি খুঁজছি এবং নিয়োগকর্তাদের কাছে আবেদন করতে চাই।'
          : 'I am looking for a job and want to apply to employers.',
    },
    {
      id: 'employer',
      icon: RsFaBuilding,
      title: lang === 'bn' ? 'নিয়োগকর্তা' : 'Employer',
      desc:
        lang === 'bn'
          ? 'আমি কর্মী নিয়োগ করতে চাই এবং চাকরির বিজ্ঞাপন দিতে চাই।'
          : 'I want to hire people and post job listings.',
    },
  ];

  const handleConfirm = async () => {
    if (!selected) {
      setError(lang === 'bn' ? 'একটি ভূমিকা বেছে নিন' : 'Please select a role');
      return;
    }
    setLoading(true);
    setError('');
    try {
      // Save token first so api interceptor can use it
      localStorage.setItem('token', passedState.token);

      // Update role on the backend
      const { data } = await api.patch('/auth/update-role', { role: selected });

      const finalUser = {
        ...passedState.pendingUser,
        role: data.role || selected,
        token: passedState.token,
      };

      localStorage.setItem('user', JSON.stringify(finalUser));
      updateUser(finalUser);

      if (finalUser.role === 'employer') navigate('/employer', { replace: true });
      else navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || (lang === 'bn' ? 'ত্রুটি হয়েছে' : 'Something went wrong'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 fade-in">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-4xl"><FaMosque className="inline align-[-2px]" /></span>
            <span className="text-2xl font-bold text-gray-900">iRooji</span>
          </div>
          <h1 className="text-2xl font-bold">
            {lang === 'bn' ? 'আপনি কে?' : 'Who are you?'}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {lang === 'bn'
              ? 'আপনার ভূমিকা বেছে নিন — এটি পরে পরিবর্তন করা যাবে না'
              : 'Choose your role — this cannot be changed later'}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelected(r.id)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-start gap-4 ${
                selected === r.id
                  ? 'border-[#10B981] bg-[#ECFDF5]'
                  : 'border-gray-200 hover:border-[#d4f78a] hover:bg-gray-50'
              }`}
            >
              <span className="text-3xl mt-0.5" style={{ color: '#0F766E' }}>{r.icon ? <r.icon /> : null}</span>
              <div>
                <p className="font-bold text-gray-900 text-base">{r.title}</p>
                <p className="text-sm text-gray-500 mt-0.5">{r.desc}</p>
              </div>
              {selected === r.id && (
                <span className="ml-auto text-[#0F766E] text-xl font-bold"><FaCheck className="inline align-[-2px]" /></span>
              )}
            </button>
          ))}

          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading || !selected}
            className="w-full bg-teal-800 text-white font-bold py-3 rounded-xl hover:bg-teal-900 transition-all disabled:opacity-60 mt-2"
          >
            {loading
              ? lang === 'bn'
                ? 'সংরক্ষণ হচ্ছে...'
                : 'Saving...'
              : lang === 'bn'
              ? 'নিশ্চিত করুন'
              : 'Confirm & Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}
