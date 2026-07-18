import { useState, useRef } from 'react';
import { profileService } from '../services/profileService';

/**
 * useProfileForm — handles profile update and picture upload.
 * Shared between SeekerDashboard and EmployerDashboard.
 */
export function useProfileForm(user, updateUser) {
  const picInputRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [saved, setSaved]         = useState(false);
  const [saveErr, setSaveErr]     = useState('');

  const [form, setForm] = useState({
    name:        user?.name        || '',
    email:       user?.email       || '',
    phone:       user?.phone       || '',
    district:    user?.district    || '',
    category:    user?.category    || '',
    experience:  user?.experience  || '',
    certificate: user?.certificate || '',
    bio:         user?.bio         || '',
    isAvailable:     user?.isAvailable !== false,
    skills:          user?.skills          || '',
    isProfilePublic: user?.isProfilePublic !== false,
    jobAlertEmail:   user?.jobAlertEmail   !== false,
    socialLinks: {
      facebook: user?.socialLinks?.facebook || '',
      linkedin: user?.socialLinks?.linkedin || '',
    },
  });

  const updateField = (field, value) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaved(false);
    setSaveErr('');
    try {
      const data = await profileService.update(form);
      updateUser(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setSaveErr(err.response?.data?.message || 'Error saving profile');
    }
  };

  const handlePicUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('profilePic', file);
      const data = await profileService.uploadPic(formData);
      updateUser({ profilePic: data.profilePic });
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return {
    form, setForm, updateField,
    saveProfile, saved, saveErr,
    handlePicUpload, uploading, picInputRef,
  };
}
