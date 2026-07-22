import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LangContext";
import { useSettings } from "../context/SettingsContext";
import { useProfileForm } from "../hooks/useProfileForm";
import { applicationService } from "../services/applicationService";
import { profileService } from "../services/profileService";
import {
  FaBookmark,
  FaCheckCircle,
  FaClipboardList,
  FaUserCircle,
  FaComments,
  FaBell,
  FaBriefcase,
} from "react-icons/fa";
import DashboardLayout from "../layouts/DashboardLayout";
import ProfileTab from "../components/dashboard/seeker/ProfileTab";
import ApplicationsTab from "../components/dashboard/seeker/ApplicationsTab";
import SavedJobsTab from "../components/dashboard/seeker/SavedJobsTab";
import MessagesTab from "../components/dashboard/seeker/MessagesTab";
import JobAlertsTab from "../components/dashboard/seeker/JobAlertsTab";
import { FaUser, FaMapMarkerAlt } from "react-icons/fa";

export default function SeekerDashboard() {
  const { user, updateUser } = useAuth();
  const { lang } = useLang();
  const [tab, setTab] = useState("profile");
  const [apps, setApps] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);

  const {
    form,
    updateField,
    saveProfile,
    saved,
    saveErr,
    handlePicUpload,
    uploading,
    picInputRef,
  } = useProfileForm(user, updateUser);

  useEffect(() => {
    if (tab === "applications") {
      setDataLoading(true);
      applicationService
        .getMyList()
        .then(setApps)
        .catch(console.error)
        .finally(() => setDataLoading(false));
    }
    if (tab === "saved") {
      setDataLoading(true);
      profileService
        .getSavedJobs()
        .then(setSavedJobs)
        .catch(console.error)
        .finally(() => setDataLoading(false));
    }
  }, [tab]);

  const t = (bn, en) => (lang === "bn" ? bn : en);
  const st = useSettings();

  // Admin messaging বন্ধ করলে কেউ যদি "messages" tab-এ থাকে —
  // blank content-এর বদলে profile-এ ফিরিয়ে আনা
  useEffect(() => {
    if (tab === "messages" && st.messagingEnabled === false) setTab("profile");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, st.messagingEnabled]);

  const navigate = useNavigate();

  const TABS = [
    { key: "profile", label: t("প্রোফাইল", "Profile"), icon: <FaUserCircle /> },
    {
      key: "applications",
      label: t("আবেদন", "Applications"),
      icon: <FaClipboardList />,
    },
    { key: "saved", label: t("সংরক্ষিত", "Saved Jobs"), icon: <FaBookmark /> },
    // Admin বন্ধ করলে "বার্তা" tab-ই দেখাবে না
    ...(st.messagingEnabled !== false
      ? [{ key: "messages", label: t("বার্তা", "Messages"), icon: <FaComments /> }]
      : []),
    {
      key: "job-alerts",
      label: t("Job Alert", "Job Alerts"),
      icon: <FaBell />,
    },
    {
      key: "my-posts",
      label: t("আমার চাকরি পোস্ট", "My Job Posts"),
      icon: <FaBriefcase />,
    },
  ];

  const stats = [
    {
      value: apps.length || 0,
      label: t("মোট আবেদন", "Total Applied"),
      icon: <FaClipboardList />,
    },
    {
      value: apps.filter((a) => a.status === "accepted").length || 0,
      label: t("গৃহীত", "Accepted"),
      icon: <FaCheckCircle />,
    },
    {
      value: savedJobs.length || 0,
      label: t("সংরক্ষিত চাকরি", "Saved Jobs"),
      icon: <FaBookmark />,
    },
  ];

  return (
    <DashboardLayout
      title={t("আমার ড্যাশবোর্ড", "My Dashboard")}
      subtitle={t(`স্বাগতম, ${user?.name}`, `Welcome, ${user?.name}`)}
      stats={stats}
      tabs={TABS}
      activeTab={tab}
      onTabChange={(k) =>
        k === "my-posts" ? navigate("/employer") : setTab(k)
      }
    >
      {tab === "profile" && (
        <ProfileTab
          lang={lang}
          user={user}
          form={form}
          updateField={updateField}
          saveProfile={saveProfile}
          saved={saved}
          saveErr={saveErr}
          handlePicUpload={handlePicUpload}
          uploading={uploading}
          picInputRef={picInputRef}
        />
      )}
      {tab === "applications" && (
        <ApplicationsTab lang={lang} apps={apps} loading={dataLoading} user={user} />
      )}
      {tab === "saved" && (
        <SavedJobsTab lang={lang} savedJobs={savedJobs} loading={dataLoading} />
      )}
      {tab === "messages" && st.messagingEnabled !== false && <MessagesTab lang={lang} user={user} />}
      {tab === "job-alerts" && <JobAlertsTab />}
    </DashboardLayout>
  );
}
