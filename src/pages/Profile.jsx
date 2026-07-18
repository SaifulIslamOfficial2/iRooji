import React from 'react';
import ProfileSettings from '../components/ProfileSettings';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const label = ['admin', 'subadmin'].includes(user?.role) ? 'Admin Profile' : 'My Profile';

  return (
    <div className="max-w-5xl mx-auto px-5 py-8 fade-in">
      <ProfileSettings roleLabel={label} />
    </div>
  );
}
