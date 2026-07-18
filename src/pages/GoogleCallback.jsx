import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function GoogleCallback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { updateUser } = useAuth();

  useEffect(() => {
    const token = params.get('token');
    const userRaw = params.get('user');
    const isNew = params.get('isNew') === 'true'; // backend signals new user

    if (!token || !userRaw) {
      navigate('/login', { replace: true });
      return;
    }
    try {
      const user = JSON.parse(decodeURIComponent(userRaw));

      // Single Account System: role bachai নেই — নতুন-পুরাতন সবাই সরাসরি login
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ ...user, token }));
      updateUser({ ...user, token });

      if (user.role === 'admin') navigate('/admin', { replace: true });
      else navigate('/dashboard', { replace: true });
    } catch {
      navigate('/login', { replace: true });
    }
  }, [params, navigate, updateUser]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500 text-sm">Signing you in with Google...</p>
      </div>
    </div>
  );
}
