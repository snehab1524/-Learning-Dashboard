"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Shield,
  Sliders,
  Database,
  Save,
  CheckCircle2,
  Flame,
  Key,
  Bell,
  Clock,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { useProfile } from "@/components/context/ProfileContext";

type TabType = "profile" | "security" | "preferences" | "system";

export default function SettingsPage() {
  const { name, streak, email, updateProfile } = useProfile();
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  // Profile Form States
  const [formName, setFormName] = useState(name);
  const [formStreak, setFormStreak] = useState(streak);
  const [studentBio, setStudentBio] = useState("Undergraduate Computer Science Student passionate about AI.");

  // Password / Security States
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [enable2FA, setEnable2FA] = useState(false);

  // Preference States
  const [dailyGoal, setDailyGoal] = useState("45");
  const [reminderTime, setReminderTime] = useState("09:00");
  const [notifyWeekly, setNotifyWeekly] = useState(true);
  const [notifyBadges, setNotifyBadges] = useState(true);

  // Toast / Status Feedback
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 3000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formName, formStreak);
    triggerToast("Profile details updated successfully!");
  };

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      triggerToast("New passwords do not match!");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    triggerToast("Security credentials updated!");
  };

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    triggerToast("Preferences saved!");
  };

  const handleSystemReset = () => {
    localStorage.clear();
    triggerToast("App cache cleared. Reloading...");
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight text-white md:text-3xl uppercase">
          Settings Console
        </h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)] font-medium">
          Configure credentials, interface preferences, daily milestones, and system states.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Navigation Sidebar Tabs */}
        <div className="lg:col-span-3 flex flex-col gap-1.5">
          {[
            { id: "profile", label: "Student Profile", icon: User },
            { id: "security", label: "Security & Credentials", icon: Shield },
            { id: "preferences", label: "Preferences & Goals", icon: Sliders },
            { id: "system", label: "System & Cache", icon: Database },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`relative flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 text-left ${
                  isSelected
                    ? "text-white bg-white/[0.03] border border-white/[0.06] shadow-lg"
                    : "text-[var(--text-secondary)] hover:text-white hover:bg-white/[0.01]"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="active-settings-pill"
                    className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-[var(--accent-primary)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon
                  className={`h-4.5 w-4.5 ${
                    isSelected ? "text-[var(--accent-primary)]" : "text-[var(--text-secondary)]"
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Area */}
        <div className="lg:col-span-9 rounded-2xl border border-white/[0.04] bg-[#0f111a]/60 backdrop-blur-xl p-6 shadow-2xl min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              {/* Profile Settings */}
              {activeTab === "profile" && (
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div className="flex items-center gap-4 border-b border-white/[0.04] pb-4">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-secondary)] p-0.5 shadow-xl">
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-[#08090c] text-lg font-black text-white uppercase">
                        {formName.substring(0, 2)}
                      </div>
                      <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#0f111a] border border-white/[0.08] shadow-md cursor-pointer hover:bg-white/[0.04]">
                        <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      </div>
                    </div>
                    <div>
                      <h2 className="text-sm font-black text-white uppercase">Avatar Customization</h2>
                      <p className="text-[10px] text-[var(--text-muted)] mt-0.5">
                        Generated dynamically from your registered name.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                        Display Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs text-white placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                        Registered Email
                      </label>
                      <input
                        type="email"
                        disabled
                        value={email || "sneha@example.com"}
                        className="w-full rounded-xl border border-white/[0.04] bg-white/[0.01] px-4 py-2.5 text-xs text-[var(--text-muted)] cursor-not-allowed outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                      Student Bio
                    </label>
                    <textarea
                      rows={3}
                      value={studentBio}
                      onChange={(e) => setStudentBio(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs text-white placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)] resize-none"
                    />
                  </div>

                  {/* Learning Streak Control */}
                  <div className="space-y-3 rounded-xl border border-white/[0.03] bg-white/[0.01] p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Flame className="h-4 w-4 text-[var(--accent-primary)]" />
                        <span className="text-xs font-bold uppercase tracking-wide text-white">Daily Streak Adjust</span>
                      </div>
                      <span className="text-xs font-bold text-[var(--accent-primary)]">{formStreak} Days</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={formStreak}
                      onChange={(e) => setFormStreak(parseInt(e.target.value, 10) || 0)}
                      className="w-full h-1 bg-white/[0.05] rounded-lg appearance-none cursor-pointer accent-[var(--accent-primary)]"
                    />
                    <p className="text-[9px] text-[var(--text-muted)] leading-relaxed">
                      Slide to manually update your current study streak for dashboard testing purposes.
                    </p>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-white/[0.04]">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Save className="h-4 w-4" />
                      Save Changes
                    </button>
                  </div>
                </form>
              )}

              {/* Security Tab */}
              {activeTab === "security" && (
                <form onSubmit={handleSaveSecurity} className="space-y-5">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-secondary)] mb-4">
                    Password & Session Management
                  </h2>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                        Current Password
                      </label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs text-white placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)]"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                          New Password
                        </label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs text-white placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs text-white placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Two Factor authentication card */}
                  <div className="flex items-center justify-between rounded-xl border border-white/[0.03] bg-white/[0.01] p-4 mt-6">
                    <div className="space-y-1 pr-4">
                      <span className="block text-xs font-bold uppercase tracking-wider text-white">
                        Two-Factor Authentication (2FA)
                      </span>
                      <span className="block text-[9px] text-[var(--text-muted)] leading-relaxed">
                        Add an extra layer of protection using authenticator tokens.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEnable2FA(!enable2FA)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none ${
                        enable2FA ? "bg-[var(--accent-primary)]" : "bg-white/10"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          enable2FA ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-white/[0.04]">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Key className="h-4 w-4" />
                      Update Password
                    </button>
                  </div>
                </form>
              )}

              {/* Preferences Tab */}
              {activeTab === "preferences" && (
                <form onSubmit={handleSavePreferences} className="space-y-6">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-secondary)] mb-4">
                    Dashboard Metrics & Time Goals
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Goal target */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                        Daily Learning Goal (minutes)
                      </label>
                      <select
                        value={dailyGoal}
                        onChange={(e) => setDailyGoal(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs text-white outline-none focus:border-[var(--accent-primary)]"
                      >
                        <option value="15" className="bg-[#0f111a]">15 Minutes / day</option>
                        <option value="30" className="bg-[#0f111a]">30 Minutes / day</option>
                        <option value="45" className="bg-[#0f111a]">45 Minutes / day</option>
                        <option value="60" className="bg-[#0f111a]">60 Minutes / day</option>
                        <option value="120" className="bg-[#0f111a]">120 Minutes / day</option>
                      </select>
                    </div>

                    {/* Notification hour */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        Daily Study Reminder
                      </label>
                      <input
                        type="time"
                        value={reminderTime}
                        onChange={(e) => setReminderTime(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs text-white outline-none focus:border-[var(--accent-primary)]"
                      />
                    </div>
                  </div>

                  {/* Notification List */}
                  <div className="space-y-4 pt-4 border-t border-white/[0.04]">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                      Notification Options
                    </span>

                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifyWeekly}
                          onChange={(e) => setNotifyWeekly(e.target.checked)}
                          className="h-4 w-4 rounded border-white/[0.06] bg-white/[0.02] text-[var(--accent-primary)] focus:ring-0"
                        />
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-white">Weekly Performance Report</span>
                          <span className="text-[9px] text-[var(--text-muted)]">Get study logs via email every Monday morning.</span>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifyBadges}
                          onChange={(e) => setNotifyBadges(e.target.checked)}
                          className="h-4 w-4 rounded border-white/[0.06] bg-white/[0.02] text-[var(--accent-primary)] focus:ring-0"
                        />
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-white">Achievement Updates</span>
                          <span className="text-[9px] text-[var(--text-muted)]">Receive immediate emails when new badges are unlocked.</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-white/[0.04]">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Bell className="h-4 w-4" />
                      Save Preferences
                    </button>
                  </div>
                </form>
              )}

              {/* System State Tab */}
              {activeTab === "system" && (
                <div className="space-y-6">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-secondary)] mb-4">
                    Integrations & Client State
                  </h2>

                  <div className="space-y-4">
                    {/* Database status */}
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.03] bg-white/[0.01] p-4">
                      <div className="space-y-1">
                        <span className="block text-xs font-bold uppercase tracking-wider text-white">
                          Supabase Connectivity
                        </span>
                        <span className="block text-[9px] text-[var(--text-muted)]">
                          Active client synchronization engine status.
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                        Connected
                      </span>
                    </div>

                    {/* App Cache Reset */}
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.03] bg-white/[0.01] p-4">
                      <div className="space-y-1 pr-4">
                        <span className="block text-xs font-bold uppercase tracking-wider text-white">
                          Reset Application Data
                        </span>
                        <span className="block text-[9px] text-[var(--text-muted)] leading-relaxed">
                          Clear local storage profile name, streaks, cache keys, and logout.
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleSystemReset}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-rose-400 hover:bg-rose-500/10 transition-colors"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Reset App
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Toast Notification Container */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/[0.04]">
            <AnimatePresence>
              {showSavedToast && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold"
                >
                  <CheckCircle2 className="h-4.5 w-4.5" />
                  {toastMessage}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
