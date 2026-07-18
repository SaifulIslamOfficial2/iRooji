import React, { useState, useRef } from 'react';
import { FaFilePdf, FaUpload, FaTrash, FaDownload, FaCheckCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import api from '../utils/api';

export default function CvUpload() {
  const { user, updateUser } = useAuth();
  const { lang }             = useLang();
  const inputRef             = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError]    = useState('');
  const [success, setSuccess] = useState('');

  const hasCv = !!user?.cvUrl;

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError(lang === 'bn' ? 'শুধুমাত্র PDF ফাইল আপলোড করুন।' : 'Only PDF files allowed.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError(lang === 'bn' ? 'ফাইলের আকার সর্বোচ্চ ৫ MB হতে পারবে।' : 'Max file size is 5 MB.');
      return;
    }
    setError(''); setSuccess('');
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('cv', file);
      const { data } = await api.post('/profile/upload-cv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      updateUser({ cvUrl: data.cvUrl });
      setSuccess(lang === 'bn' ? 'CV সফলভাবে আপলোড হয়েছে!' : 'CV uploaded successfully!');
    } catch (err) {
      setError(err.response?.data?.message || (lang === 'bn' ? 'আপলোড ব্যর্থ হয়েছে।' : 'Upload failed.'));
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(lang === 'bn' ? 'CV মুছে দেবেন?' : 'Delete CV?')) return;
    try {
      await api.delete('/profile/cv');
      updateUser({ cvUrl: '' });
      setSuccess(lang === 'bn' ? 'CV মুছে ফেলা হয়েছে।' : 'CV deleted.');
    } catch (_) {}
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5">
      <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
        <FaFilePdf className="text-red-500" />
        {lang === 'bn' ? 'CV / Resume' : 'CV / Resume'}
      </h3>

      {hasCv ? (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <FaCheckCircle className="text-green-600 text-xl flex-shrink-0" />
            <div>
              <p className="font-semibold text-green-800 text-sm">
                {lang === 'bn' ? 'CV আপলোড করা আছে' : 'CV Uploaded'}
              </p>
              <p className="text-xs text-green-600">
                {lang === 'bn' ? 'নিয়োগকর্তারা আপনার CV দেখতে পাবেন।' : 'Employers can view your CV.'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <a href={user.cvUrl} target="_blank" rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white text-sm font-semibold py-2 rounded-xl hover:bg-green-700 transition-colors">
              <FaDownload className="text-xs" />
              {lang === 'bn' ? 'দেখুন / ডাউনলোড' : 'View / Download'}
            </a>
            <button onClick={() => inputRef.current?.click()}
              className="flex-1 flex items-center justify-center gap-2 bg-white border border-green-200 text-green-700 text-sm font-semibold py-2 rounded-xl hover:bg-green-50 transition-colors">
              <FaUpload className="text-xs" />
              {lang === 'bn' ? 'পরিবর্তন করুন' : 'Change'}
            </button>
            <button onClick={handleDelete}
              className="w-10 flex items-center justify-center bg-white border border-red-200 text-red-500 rounded-xl hover:bg-red-50 transition-colors">
              <FaTrash className="text-xs" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-[#d4f78a] hover:bg-[#ECFDF5]/30 transition-all"
        >
          <FaFilePdf className="text-3xl text-gray-300 mx-auto mb-2" />
          <p className="font-semibold text-gray-600 text-sm mb-1">
            {uploading
              ? (lang === 'bn' ? 'আপলোড হচ্ছে...' : 'Uploading...')
              : (lang === 'bn' ? 'PDF আপলোড করুন' : 'Upload PDF CV')
            }
          </p>
          <p className="text-xs text-gray-400">
            {lang === 'bn' ? 'সর্বোচ্চ ৫ MB • শুধুমাত্র PDF' : 'Max 5MB • PDF only'}
          </p>
          {uploading && (
            <div className="mt-3 w-6 h-6 border-2 border-[#e8fbc0] border-t-primary-600 rounded-full animate-spin mx-auto" />
          )}
        </div>
      )}

      <input ref={inputRef} type="file" accept=".pdf,application/pdf" className="hidden" onChange={handleFile} />

      {error   && <p className="text-xs text-red-600 mt-2 font-medium">{error}</p>}
      {success && <p className="text-xs text-green-600 mt-2 font-medium">{success}</p>}
    </div>
  );
}
