"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import { useAuthStore } from "../store/useAuthStore";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const VerifiedBadgeSvg = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    title="Akun Terverifikasi API"
  >
    <path
      d="M12 2L14.8 4.2L18.4 3.9L19.8 7.2L23 9.2L22.2 12.7L23.8 16L21.1 18.4L20.7 22L17.2 22.8L14.8 24L12 22.2L9.2 24L6.8 22.8L3.3 22L2.9 18.4L0.2 16L1.8 12.7L1 9.2L4.2 7.2L5.6 3.9L9.2 4.2L12 2Z"
      fill="#c5a059"
    />
    <path
      d="M8.5 12.2L10.8 14.5L15.8 9.5"
      stroke="#120f0c"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const NAME_FONT_OPTIONS = [
  { id: "default", label: "Standar", family: "var(--font-caviar), sans-serif" },
  { id: "luxury", label: "Luxury Serif (2K+)", family: "Georgia, serif" },
  { id: "cyber", label: "Mono Code (2K+)", family: "ui-monospace, monospace" },
  {
    id: "bold",
    label: "Extra Bold (2K+)",
    family: "var(--font-tommy-extra), sans-serif",
  },
];

const BANNER_ANIM_OPTIONS = [
  { id: "none", label: "Statis" },
  { id: "aurora", label: "Aurora Gold (5K+)" },
  { id: "emerald", label: "Emerald Pulse (5K+)" },
  { id: "matrix", label: "Cyber Grid (5K+)" },
];

export default function ProfileView() {
  const { user, loginDemo, logout, projects, feedPosts } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState(
    "Full-stack web developer & pegiat komunitas Anak Programmer Indonesia."
  );
  const [role, setRole] = useState("Programmer");
  const [badgeTag, setBadgeTag] = useState("Core Contributor");
  const [customFontStyle, setCustomFontStyle] = useState("luxury");
  const [bannerAnimationType, setBannerAnimationType] = useState("aurora");
  const [customBannerUrl, setCustomBannerUrl] = useState("");

  useEffect(() => {
    if (user?.username) setUsername(user.username);
    if (user?.bio) setBio(user.bio);
    if (user?.role) setRole(user.role);
    if (user?.badgeTag) setBadgeTag(user.badgeTag);
    if (user?.customFontStyle) setCustomFontStyle(user.customFontStyle);
    if (user?.bannerAnimationType)
      setBannerAnimationType(user.bannerAnimationType);
    if (user?.customBannerUrl !== undefined)
      setCustomBannerUrl(user.customBannerUrl);
  }, [user]);

  const followersCount = user?.followersCount ?? 0;
  const isVerified = Boolean(user?.verified);
  const canCustomFont = followersCount >= 2000;
  const canAnimBanner = followersCount >= 5000;
  const canCustomAnimBanner = followersCount >= 10000;

  const myProjects = user
    ? projects.filter(
        (p) => (p.author || "").toLowerCase() === user.username.toLowerCase()
      )
    : [];

  const myProjectsCount = myProjects.length;

  const myPostsCount = user
    ? feedPosts.filter(
        (f) => (f.author || "").toLowerCase() === user.username.toLowerCase()
      ).length
    : 0;

  const totalAppreciation =
    (user?.appreciationCount ?? 0) +
    myProjects.reduce((acc, item) => acc + (item.applause || 0), 0);

  const totalWebsiteVisits = user?.websiteVisitsCount ?? 0;

  const activeFontFamily = canCustomFont
    ? NAME_FONT_OPTIONS.find((f) => f.id === customFontStyle)?.family ||
      "var(--font-caviar), sans-serif"
    : "var(--font-caviar), sans-serif";

  const getBannerBackground = () => {
    if (canAnimBanner && bannerAnimationType === "emerald") {
      return "linear-gradient(135deg, rgba(22, 68, 52, 0.85), rgba(14, 12, 10, 0.95), rgba(197, 160, 89, 0.35))";
    }
    if (canAnimBanner && bannerAnimationType === "matrix") {
      return "radial-gradient(circle at 20% 30%, rgba(197, 160, 89, 0.35), transparent 55%), repeating-linear-gradient(90deg, rgba(197, 160, 89, 0.08) 0px, rgba(197, 160, 89, 0.08) 1px, transparent 1px, transparent 18px), #14110e";
    }
    return "linear-gradient(120deg, rgba(197, 160, 89, 0.34), rgba(32, 26, 20, 0.92), rgba(124, 92, 42, 0.38))";
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleanName = username.trim() || user?.username || "member_api";
    loginDemo({
      username: cleanName,
      email: user?.email || `${cleanName}@apicommunity.id`,
      bio: bio.trim(),
      role: role.trim() || "Programmer",
      badgeTag: badgeTag.trim() || "Member API",
      customFontStyle: canCustomFont ? customFontStyle : "default",
      bannerAnimationType: canAnimBanner ? bannerAnimationType : "none",
      customBannerUrl: canCustomAnimBanner ? customBannerUrl.trim() : "",
    });
    setEditing(false);
  };

  return (
    <div className="min-vh-100 d-flex flex-column handcrafted-canvas pb-5">
      <Navbar />

      <main
        className="container py-4 flex-grow-1 mb-4"
        style={{ maxWidth: "740px" }}
      >
        {!user ? (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, ease: SMOOTH_EASE }}
            className="smoked-glass p-4 text-center"
          >
            <h1
              className="h4 mb-1.5"
              style={{
                fontFamily: "var(--font-coolvetica), sans-serif",
                color: "#f2ece1",
              }}
            >
              Masuk ke Akun API
            </h1>
            <p
              className="mb-3.5 mx-auto"
              style={{
                fontFamily: "var(--font-tommy-personal), sans-serif",
                fontSize: "0.86rem",
                color: "#b8ad9e",
                maxWidth: "420px",
                lineHeight: 1.6,
              }}
            >
              Kamu belum masuk ke akun komunitas. Silakan masuk atau daftar
              terlebih dahulu untuk mengakses profil, mengedit identitas
              developer, dan mengelola karyamu.
            </p>
            <div className="d-inline-flex align-items-center gap-2">
              <Link
                href="/login"
                className="btn btn-sm btn-segan px-4 py-1.5 rounded-pill"
                style={{
                  fontFamily: "var(--font-tommy-medium), sans-serif",
                  fontSize: "0.8rem",
                }}
              >
                Masuk Sekarang
              </Link>
              <Link
                href="/register"
                className="btn btn-sm btn-glass-subtle px-4 py-1.5 rounded-pill"
                style={{
                  fontFamily: "var(--font-tommy-medium), sans-serif",
                  fontSize: "0.8rem",
                }}
              >
                Daftar Akun
              </Link>
            </div>
          </motion.section>
        ) : (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: SMOOTH_EASE }}
            className="smoked-glass overflow-hidden"
          >
            {/* Banner Profil (Animasi 5K+ & Custom Banner Animasi 10K+) */}
            <motion.div
              animate={
                canAnimBanner && bannerAnimationType !== "none"
                  ? {
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }
                  : undefined
              }
              transition={
                canAnimBanner && bannerAnimationType !== "none"
                  ? { duration: 8, repeat: Infinity, ease: "easeInOut" }
                  : undefined
              }
              className="position-relative w-100 overflow-hidden"
              style={{
                height: "132px",
                background: getBannerBackground(),
                backgroundSize: "200% 200%",
                borderBottom: "1px solid rgba(197, 160, 89, 0.2)",
              }}
            >
              {canCustomAnimBanner && customBannerUrl ? (
                /\.(mp4|webm)$/i.test(customBannerUrl) ? (
                  <video
                    src={customBannerUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-100 h-100 object-fit-cover"
                  />
                ) : (
                  <img
                    src={customBannerUrl}
                    alt="Custom Banner Animasi"
                    className="w-100 h-100 object-fit-cover"
                  />
                )
              ) : null}

              <div className="position-absolute top-0 end-0 p-2 d-flex gap-1.5 flex-wrap">
                {canCustomAnimBanner && (
                  <span
                    className="px-2 py-0.5 rounded-pill"
                    style={{
                      fontSize: "0.64rem",
                      backgroundColor: "rgba(14, 12, 10, 0.78)",
                      border: "1px solid rgba(240, 208, 138, 0.45)",
                      color: "#f0d08a",
                    }}
                  >
                    10K+ Custom Animated Banner
                  </span>
                )}
                {canAnimBanner && !canCustomAnimBanner && (
                  <span
                    className="px-2 py-0.5 rounded-pill"
                    style={{
                      fontSize: "0.64rem",
                      backgroundColor: "rgba(14, 12, 10, 0.78)",
                      border: "1px solid rgba(197, 160, 89, 0.38)",
                      color: "#e6cfa1",
                    }}
                  >
                    5K+ Animated Banner
                  </span>
                )}
              </div>
            </motion.div>

            <div className="p-4 pt-3">
              <div className="d-flex align-items-start justify-content-between gap-3 mb-2 flex-wrap">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: "56px",
                      height: "56px",
                      marginTop: "-28px",
                      background:
                        "radial-gradient(circle at 30% 30%, rgba(197, 160, 89, 0.42), rgba(184, 107, 67, 0.24))",
                      border: "2px solid rgba(197, 160, 89, 0.55)",
                      color: "#f2ece1",
                      fontFamily: "var(--font-tommy-extra), sans-serif",
                      fontSize: "1.2rem",
                    }}
                  >
                    {(user.username?.[0] || "A").toUpperCase()}
                  </div>

                  <div>
                    <div className="d-flex align-items-center gap-1.5 flex-wrap">
                      <span
                        style={{
                          fontFamily: activeFontFamily,
                          fontSize: "0.98rem",
                          fontWeight: 700,
                          color: "#e6cfa1",
                        }}
                      >
                        @{user.username}
                      </span>
                      {isVerified && <VerifiedBadgeSvg size={16} />}
                    </div>

                    <div className="d-flex align-items-center gap-1.5 flex-wrap mt-1">
                      {/* Tag Nama (Programmer dll) */}
                      <span
                        className="d-inline-block px-2.5 py-0.5 rounded-pill"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          fontSize: "0.68rem",
                          backgroundColor: "rgba(197, 160, 89, 0.16)",
                          border: "1px solid rgba(197, 160, 89, 0.34)",
                          color: "#e6cfa1",
                        }}
                      >
                        {user.role || role}
                      </span>

                      {/* Tag (Badge) */}
                      <span
                        className="d-inline-block px-2.5 py-0.5 rounded-pill"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          fontSize: "0.66rem",
                          backgroundColor: "rgba(62, 136, 185, 0.2)",
                          border: "1px solid rgba(103, 179, 245, 0.38)",
                          color: "#b5e0ff",
                        }}
                      >
                        {user.badgeTag || badgeTag}
                      </span>

                      {/* Status Verifikasi */}
                      {isVerified && (
                        <span
                          className="d-inline-block px-2 py-0.5 rounded-pill"
                          style={{
                            fontFamily: "var(--font-tommy-medium), sans-serif",
                            fontSize: "0.65rem",
                            backgroundColor: "rgba(56, 138, 92, 0.2)",
                            border: "1px solid rgba(95, 205, 142, 0.38)",
                            color: "#aef6ca",
                          }}
                        >
                          Verified API
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-1.5 flex-shrink-0">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEditing(!editing)}
                    className="btn btn-sm btn-segan px-3 py-1 rounded-pill"
                    style={{
                      fontFamily: "var(--font-tommy-medium), sans-serif",
                      fontSize: "0.74rem",
                    }}
                  >
                    {editing ? "Tutup Edit" : "Edit Profil"}
                  </motion.button>

                  <button
                    type="button"
                    onClick={logout}
                    className="btn btn-sm btn-glass-subtle px-2.5 py-1 rounded-pill"
                    style={{
                      fontFamily: "var(--font-tommy-medium), sans-serif",
                      fontSize: "0.74rem",
                    }}
                  >
                    Keluar
                  </button>
                </div>
              </div>

              <p
                className="mb-3"
                style={{
                  fontFamily: "var(--font-tommy-regular), sans-serif",
                  fontSize: "0.85rem",
                  color: "#cfc5b5",
                  lineHeight: 1.6,
                }}
              >
                {user.bio || bio}
              </p>

              {/* Statistik Profil Lengkap (Pengikut, Apresiasi, Kunjungan Web, Karya) */}
              <div className="row g-2 mb-3">
                <div className="col-6 col-sm-3">
                  <div
                    className="p-2.5 rounded-3 text-center"
                    style={{
                      backgroundColor: "rgba(14, 12, 10, 0.55)",
                      border: "1px solid rgba(197, 160, 89, 0.16)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-tommy-extra), sans-serif",
                        fontSize: "1rem",
                        color: "#f0d08a",
                      }}
                    >
                      {followersCount.toLocaleString("id-ID")}
                    </div>
                    <div style={{ fontSize: "0.7rem", color: "#9d958b" }}>
                      Total Pengikut
                    </div>
                  </div>
                </div>

                <div className="col-6 col-sm-3">
                  <div
                    className="p-2.5 rounded-3 text-center"
                    style={{
                      backgroundColor: "rgba(14, 12, 10, 0.55)",
                      border: "1px solid rgba(197, 160, 89, 0.16)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-tommy-extra), sans-serif",
                        fontSize: "1rem",
                        color: "#f2ece1",
                      }}
                    >
                      {totalAppreciation.toLocaleString("id-ID")}
                    </div>
                    <div style={{ fontSize: "0.7rem", color: "#9d958b" }}>
                      Total Apresiasi
                    </div>
                  </div>
                </div>

                <div className="col-6 col-sm-3">
                  <div
                    className="p-2.5 rounded-3 text-center"
                    style={{
                      backgroundColor: "rgba(14, 12, 10, 0.55)",
                      border: "1px solid rgba(197, 160, 89, 0.16)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-tommy-extra), sans-serif",
                        fontSize: "1rem",
                        color: "#f2ece1",
                      }}
                    >
                      {totalWebsiteVisits.toLocaleString("id-ID")}
                    </div>
                    <div style={{ fontSize: "0.7rem", color: "#9d958b" }}>
                      Kunjungan Web
                    </div>
                  </div>
                </div>

                <div className="col-6 col-sm-3">
                  <div
                    className="p-2.5 rounded-3 text-center"
                    style={{
                      backgroundColor: "rgba(14, 12, 10, 0.55)",
                      border: "1px solid rgba(197, 160, 89, 0.16)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-tommy-extra), sans-serif",
                        fontSize: "1rem",
                        color: "#f2ece1",
                      }}
                    >
                      {myProjectsCount} / {myPostsCount}
                    </div>
                    <div style={{ fontSize: "0.7rem", color: "#9d958b" }}>
                      Karya / Feed
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Milestone Followers (2K, 5K, 10K) */}
              <div
                className="p-2.5 rounded-3 mb-2 d-flex align-items-center justify-content-between gap-2 flex-wrap"
                style={{
                  backgroundColor: "rgba(24, 20, 16, 0.65)",
                  border: "1px solid rgba(197, 160, 89, 0.18)",
                  fontSize: "0.71rem",
                }}
              >
                <span style={{ color: canCustomFont ? "#aef6ca" : "#9d958b" }}>
                  {canCustomFont ? "✓" : "🔒"} 2K Foll: Custom Font Nama
                </span>
                <span style={{ color: canAnimBanner ? "#aef6ca" : "#9d958b" }}>
                  {canAnimBanner ? "✓" : "🔒"} 5K Foll: Animasi Banner
                </span>
                <span
                  style={{ color: canCustomAnimBanner ? "#aef6ca" : "#9d958b" }}
                >
                  {canCustomAnimBanner ? "✓" : "🔒"} 10K Foll: Custom Banner
                  Animasi
                </span>
              </div>

              {/* Form Edit Profil */}
              <AnimatePresence initial={false}>
                {editing && (
                  <motion.form
                    initial={{ opacity: 0, height: 0, y: -6 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -6 }}
                    transition={{ duration: 0.32, ease: SMOOTH_EASE }}
                    onSubmit={handleSaveProfile}
                    className="mt-3 pt-3 border-top d-flex flex-column gap-2.5 overflow-hidden"
                    style={{ borderColor: "rgba(197, 160, 89, 0.16)" }}
                  >
                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Username
                      </label>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="form-control form-control-sm"
                        style={{
                          background: "rgba(14, 12, 10, 0.72)",
                          borderColor: "rgba(197, 160, 89, 0.24)",
                          color: "#f2ece1",
                        }}
                      />
                    </div>

                    <div className="row g-2">
                      <div className="col-12 col-sm-6">
                        <label
                          className="form-label mb-1"
                          style={{ fontSize: "0.74rem", color: "#c5a059" }}
                        >
                          Tag Nama (misal: Programmer, UI/UX, Backend)
                        </label>
                        <input
                          type="text"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="Contoh: Programmer"
                          className="form-control form-control-sm"
                          style={{
                            background: "rgba(14, 12, 10, 0.72)",
                            borderColor: "rgba(197, 160, 89, 0.24)",
                            color: "#f2ece1",
                          }}
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label
                          className="form-label mb-1"
                          style={{ fontSize: "0.74rem", color: "#c5a059" }}
                        >
                          Tag (Badge)
                        </label>
                        <input
                          type="text"
                          value={badgeTag}
                          onChange={(e) => setBadgeTag(e.target.value)}
                          placeholder="Contoh: Core Contributor"
                          className="form-control form-control-sm"
                          style={{
                            background: "rgba(14, 12, 10, 0.72)",
                            borderColor: "rgba(197, 160, 89, 0.24)",
                            color: "#f2ece1",
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Nama Custom / Font Custom{" "}
                        {canCustomFont
                          ? "(Terbuka • 2K+ Pengikut)"
                          : `(Terkunci • Butuh 2.000 pengikut, saat ini ${followersCount})`}
                      </label>
                      <div className="d-flex gap-1.5 flex-wrap">
                        {NAME_FONT_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={!canCustomFont && opt.id !== "default"}
                            onClick={() => setCustomFontStyle(opt.id)}
                            className="btn btn-sm px-2.5 py-1 rounded-pill"
                            style={{
                              fontSize: "0.7rem",
                              fontFamily: opt.family,
                              backgroundColor:
                                customFontStyle === opt.id
                                  ? "rgba(197, 160, 89, 0.28)"
                                  : "rgba(28, 25, 21, 0.75)",
                              border: "1px solid rgba(197, 160, 89, 0.34)",
                              color:
                                customFontStyle === opt.id
                                  ? "#f0d08a"
                                  : "#b8ad9e",
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Animasi Banner{" "}
                        {canAnimBanner
                          ? "(Terbuka • 5K+ Pengikut)"
                          : `(Terkunci • Butuh 5.000 pengikut, saat ini ${followersCount})`}
                      </label>
                      <div className="d-flex gap-1.5 flex-wrap">
                        {BANNER_ANIM_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={!canAnimBanner && opt.id !== "none"}
                            onClick={() => setBannerAnimationType(opt.id)}
                            className="btn btn-sm px-2.5 py-1 rounded-pill"
                            style={{
                              fontSize: "0.7rem",
                              backgroundColor:
                                bannerAnimationType === opt.id
                                  ? "rgba(197, 160, 89, 0.28)"
                                  : "rgba(28, 25, 21, 0.75)",
                              border: "1px solid rgba(197, 160, 89, 0.34)",
                              color:
                                bannerAnimationType === opt.id
                                  ? "#f0d08a"
                                  : "#b8ad9e",
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Custom Profile Banner Animasi (.gif / .mp4 / .webm){" "}
                        {canCustomAnimBanner
                          ? "(Terbuka • 10K+ Pengikut)"
                          : `(Terkunci • Butuh 10.000 pengikut, saat ini ${followersCount})`}
                      </label>
                      <input
                        type="text"
                        disabled={!canCustomAnimBanner}
                        value={customBannerUrl}
                        onChange={(e) => setCustomBannerUrl(e.target.value)}
                        placeholder={
                          canCustomAnimBanner
                            ? "https://... atau /banner-custom.mp4"
                            : "Terkunci hingga mencapai 10.000 pengikut"
                        }
                        className="form-control form-control-sm"
                        style={{
                          background: "rgba(14, 12, 10, 0.72)",
                          borderColor: "rgba(197, 160, 89, 0.24)",
                          color: "#f2ece1",
                        }}
                      />
                    </div>

                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Bio Singkat
                      </label>
                      <textarea
                        rows={2}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="form-control form-control-sm"
                        style={{
                          background: "rgba(14, 12, 10, 0.72)",
                          borderColor: "rgba(197, 160, 89, 0.24)",
                          color: "#f2ece1",
                        }}
                      />
                    </div>

                    <div className="d-flex justify-content-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditing(false)}
                        className="btn btn-sm btn-glass-subtle px-3"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="btn btn-sm btn-segan px-3"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                        }}
                      >
                        Simpan Profil
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        )}
      </main>
    </div>
  );
}
