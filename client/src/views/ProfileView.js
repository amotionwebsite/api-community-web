"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import { useAuthStore } from "../store/useAuthStore";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const DISCORD_MAIN_ROLES = ["Programmer", "Mahasiswa", "UI/UX Designer"];

const DISCORD_SKILL_ROLES = [
  "Fullstack Dev",
  "Frontend Dev",
  "Backend Dev",
  "Mobile Dev",
  "Mobile Coder (Termux)",
  "Database Engineer",
  "DevOps & Cloud",
  "Cyber Security",
  "AI & Data Science",
  "Game Dev",
  "QA / Software Tester",
];

const DEFAULT_FONT_OPTIONS = [
  { id: "default", label: "Standar", family: "var(--font-caviar), sans-serif" },
  { id: "luxury", label: "Luxury Serif", family: "Georgia, serif" },
  { id: "cyber", label: "Mono Code", family: "ui-monospace, monospace" },
  { id: "bold", label: "Extra Bold", family: "var(--font-tommy-extra), sans-serif" },
];

const BANNER_DEFAULT_OPTIONS = [
  { id: "none", label: "Statis" },
  { id: "aurora", label: "Aurora Gold" },
  { id: "emerald", label: "Emerald Pulse" },
  { id: "matrix", label: "Cyber Grid" },
];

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
      d="M12 2L14.6 4.2L18.4 3.8L19.8 7.2L23 9.2L22.2 12.7L23.8 16L21.1 18.4L20.7 22L17.2 22.8L14.8 24L12 22.2L9.2 24L6.8 22.8L3.3 22L2.9 18.4L0.2 16L1.8 12.7L1 9.2L4.2 7.2L5.6 3.8L9.4 4.2L12 2Z"
      fill="#e2c27d"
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

const ResetRotateSvg = () => (
  <svg
    width="15"
    height="15"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M4.479 9.287c.703-.157 1.61-.537 2.156.16a1.09 1.09 0 0 1-.005 1.359l-.246.232-2.673 1.802c-.277.16-.566.231-.885.151-1.075-.269-.847-1.519-.738-2.33a9.6 9.6 0 0 1 .348-1.583 10.05 10.05 0 0 1 6.937-6.726 10 10 0 0 1 3.781-.287c6.35.706 10.451 7.303 8.259 13.311a10.034 10.034 0 0 1-12.242 6.216 9.94 9.94 0 0 1-4.555-2.847l-.5-.591c-.293-.38-.673-.79-.59-1.311.119-.746 1.03-1.096 1.617-.62.196.159.472.602.568.725l.401.47a8.07 8.07 0 0 0 4.802 2.509c4.409.606 8.501-2.563 9.031-6.975.673-5.605-4.566-10.145-10.014-8.679a8 8 0 0 0-2.847 1.414c-1.178.917-2.117 2.185-2.605 3.6"
    />
  </svg>
);

const isVideoMediaUrl = (url) => {
  if (typeof url !== "string" || !url) return false;
  const clean = url.split(/[?#]/)[0].toLowerCase();
  return (
    [".mp4", ".webm", ".ogg"].some((ext) => clean.endsWith(ext)) ||
    url.startsWith("data:video/") ||
    url.includes("#video")
  );
};

const detectPlatformFromUrl = (rawUrl) => {
  const url = (rawUrl || "").toLowerCase();
  if (url.includes("tiktok.com")) return { id: "tiktok", label: "TikTok" };
  if (url.includes("instagram.com")) return { id: "instagram", label: "Instagram" };
  if (url.includes("github.com")) return { id: "github", label: "GitHub" };
  if (url.includes("youtube.com") || url.includes("youtu.be")) return { id: "youtube", label: "YouTube" };
  if (url.includes("x.com") || url.includes("twitter.com")) return { id: "x", label: "X" };
  if (url.includes("linkedin.com")) return { id: "linkedin", label: "LinkedIn" };
  if (url.includes("discord.gg") || url.includes("discord.com")) return { id: "discord", label: "Discord" };
  return { id: "website", label: "Website" };
};

const SocialPlatformLogo = ({ link }) => {
  const platform = detectPlatformFromUrl(link.url);
  const filterStyle =
    link.logoFilter === "gold"
      ? "sepia(1) saturate(2.4) hue-rotate(8deg) brightness(1.05)"
      : link.logoFilter === "mono"
      ? "grayscale(1) contrast(1.15)"
      : "none";

  if (platform.id === "website" && link.customLogo) {
    return (
      <img
        src={link.customLogo}
        alt={link.label || "Website"}
        style={{
          width: "14px",
          height: "14px",
          borderRadius: "4px",
          objectFit: "cover",
          filter: filterStyle,
        }}
      />
    );
  }

  switch (platform.id) {
    case "tiktok":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ filter: filterStyle }}>
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ filter: filterStyle }}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "github":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ filter: filterStyle }}>
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "youtube":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ filter: filterStyle }}>
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "x":
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ filter: filterStyle }}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ filter: filterStyle }}>
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "discord":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ filter: filterStyle }}>
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z" />
        </svg>
      );
    default:
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ filter: filterStyle }}>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
  }
};

export default function ProfileView() {
  const { user, loginDemo, logout, projects, feedPosts } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState(
    "Full-stack web developer & pegiat komunitas Anak Programmer Indonesia."
  );
  const [role, setRole] = useState("Programmer");
  const [badgeTag, setBadgeTag] = useState("Fullstack Dev");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [avatarZoom, setAvatarZoom] = useState(1);
  const [avatarRotation, setAvatarRotation] = useState(0);
  const [customFontStyle, setCustomFontStyle] = useState("default");
  const [customFontData, setCustomFontData] = useState("");
  const [customFontName, setCustomFontName] = useState("");
  const [bannerAnimationType, setBannerAnimationType] = useState("aurora");
  const [customBannerUrl, setCustomBannerUrl] = useState("");
  const [bannerMediaDuration, setBannerMediaDuration] = useState(0);
  const [bannerClipStart, setBannerClipStart] = useState(0);
  const [socialLinks, setSocialLinks] = useState([]);
  const [newLinkUrl, setNewLinkUrl] = useState("");
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [newLinkCustomLogo, setNewLinkCustomLogo] = useState("");
  const [newLinkFilter, setNewLinkFilter] = useState("none");

  const bannerVideoRef = useRef(null);
  const avatarFileInputRef = useRef(null);
  const fontFileInputRef = useRef(null);
  const bannerFileInputRef = useRef(null);
  const linkLogoInputRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    if (user.username) setUsername(user.username);
    if (user.bio) setBio(user.bio);
    if (user.avatarUrl !== undefined) setAvatarUrl(user.avatarUrl);
    if (user.avatarZoom !== undefined) setAvatarZoom(Number(user.avatarZoom) || 1);
    if (user.avatarRotation !== undefined) setAvatarRotation(Number(user.avatarRotation) || 0);
    if (user.customFontStyle) setCustomFontStyle(user.customFontStyle);
    if (user.customFontData !== undefined) setCustomFontData(user.customFontData);
    if (user.customFontName !== undefined) setCustomFontName(user.customFontName);
    if (user.bannerAnimationType) setBannerAnimationType(user.bannerAnimationType);
    if (user.customBannerUrl !== undefined) setCustomBannerUrl(user.customBannerUrl);
    if (user.customBannerClipStart !== undefined) setBannerClipStart(user.customBannerClipStart);
    if (Array.isArray(user.socialLinks)) setSocialLinks(user.socialLinks);

    const syncedDiscordRoles = Array.isArray(user.discordRoles)
      ? user.discordRoles
      : user.discordRole
      ? [user.discordRole]
      : ["Programmer"];

    const matchedMainRole = DISCORD_MAIN_ROLES.find((r) =>
      syncedDiscordRoles.some((dr) => dr.toLowerCase() === r.toLowerCase())
    );
    if (matchedMainRole) {
      setRole(matchedMainRole);
    } else if (user.role && DISCORD_MAIN_ROLES.includes(user.role)) {
      setRole(user.role);
    }

    const matchedSkillRole = DISCORD_SKILL_ROLES.find((s) =>
      syncedDiscordRoles.some((dr) => dr.toLowerCase() === s.toLowerCase())
    );
    if (user.discordJoined && matchedSkillRole) {
      setBadgeTag(matchedSkillRole);
    } else if (user.badgeTag && DISCORD_SKILL_ROLES.includes(user.badgeTag)) {
      setBadgeTag(user.badgeTag);
    } else {
      setBadgeTag(DISCORD_SKILL_ROLES[0]);
    }
  }, [user]);

  const followersCount = user?.followersCount ?? 0;
  const isVerified = Boolean(user?.verified);
  const canUploadAnimatedAvatar = followersCount >= 6000;
  const canUploadFont = followersCount >= 2000;
  const canUploadCustomBanner = followersCount >= 6000;
  const canAddSocialLinks = followersCount > 1000;

  const isDiscordJoined = Boolean(
    user?.discordJoined ||
      user?.discordId ||
      (Array.isArray(user?.discordRoles) && user.discordRoles.length > 0)
  );

  const syncedDiscordRoles = Array.isArray(user?.discordRoles)
    ? user.discordRoles
    : user?.discordRole
    ? [user.discordRole]
    : ["Programmer"];

  const availableDiscordMainRoles = DISCORD_MAIN_ROLES.filter((r) =>
    syncedDiscordRoles.some((dr) => dr.toLowerCase() === r.toLowerCase())
  );

  const detectedDiscordSkills = DISCORD_SKILL_ROLES.filter((s) =>
    syncedDiscordRoles.some((dr) => dr.toLowerCase() === s.toLowerCase())
  );

  const skillOptions =
    isDiscordJoined && detectedDiscordSkills.length > 0
      ? detectedDiscordSkills
      : DISCORD_SKILL_ROLES;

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

  const activeFontFamily =
    canUploadFont && customFontStyle === "uploaded" && customFontData
      ? "ApiUserCustomFont, var(--font-caviar), sans-serif"
      : DEFAULT_FONT_OPTIONS.find((f) => f.id === customFontStyle)?.family ||
        "var(--font-caviar), sans-serif";

  const getBannerBackground = () => {
    if (bannerAnimationType === "emerald") {
      return "linear-gradient(135deg, rgba(22, 60, 52, 0.85), rgba(14, 12, 10, 0.95), rgba(197, 160, 89, 0.35))";
    }
    if (bannerAnimationType === "matrix") {
      return "radial-gradient(circle at 20% 20%, rgba(197, 160, 89, 0.35), transparent 55%), repeating-linear-gradient(90deg, rgba(197, 160, 89, 0.08) 0px, rgba(197, 160, 89, 0.08) 1px, transparent 1px, transparent 18px), #14110e";
    }
    if (bannerAnimationType === "aurora") {
      return "linear-gradient(120deg, rgba(197, 160, 89, 0.34), rgba(32, 26, 20, 0.92), rgba(134, 92, 42, 0.38))";
    }
    return "linear-gradient(135deg, rgba(34, 28, 22, 0.95), rgba(18, 15, 12, 0.98))";
  };

  const handleAvatarFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isGif = file.type === "image/gif";
    const isVideo = file.type.startsWith("video/");
    if (!canUploadAnimatedAvatar && (isGif || isVideo)) {
      return;
    }

    setAvatarZoom(1);
    setAvatarRotation(0);

    if (isVideo) {
      const objectUrl = `${URL.createObjectURL(file)}#video`;
      setAvatarUrl(objectUrl);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFontFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomFontData(reader.result);
        setCustomFontName(file.name);
        setCustomFontStyle("uploaded");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleBannerFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = `${URL.createObjectURL(file)}#video`;
    setBannerClipStart(0);
    setBannerMediaDuration(0);

    if (file.type.startsWith("video/")) {
      const probe = document.createElement("video");
      probe.preload = "metadata";
      probe.onloadedmetadata = () => {
        setBannerMediaDuration(probe.duration || 0);
      };
      probe.src = objectUrl;
      setCustomBannerUrl(objectUrl);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomBannerUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLinkLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setNewLinkCustomLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSocialLink = () => {
    const raw = newLinkUrl.trim();
    if (!raw) return;
    const normalizedUrl = /^https?:///i.test(raw) ? raw : `https://${raw}`;
    const detected = detectPlatformFromUrl(normalizedUrl);
    const entry = {
      id: `link-${Date.now()}`,
      url: normalizedUrl,
      platform: detected.id,
      label: newLinkLabel.trim() || detected.label,
      customLogo: detected.id === "website" ? newLinkCustomLogo : "",
      logoFilter: newLinkFilter,
    };
    setSocialLinks((prev) => [...prev, entry]);
    setNewLinkUrl("");
    setNewLinkLabel("");
    setNewLinkCustomLogo("");
    setNewLinkFilter("none");
  };

  const handleRemoveSocialLink = (id) => {
    setSocialLinks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleBannerTimeUpdate = () => {
    const vid = bannerVideoRef.current;
    if (!vid) return;
    const start = Number(bannerClipStart) || 0;
    const end = start + 10;
    if (vid.currentTime < start || vid.currentTime >= end) {
      vid.currentTime = start;
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleanName = username.trim() || user?.username || "member_api";
    const resolvedRole = availableDiscordMainRoles.includes(role)
      ? role
      : availableDiscordMainRoles[0] || role;
    const resolvedSkill = skillOptions.includes(badgeTag)
      ? badgeTag
      : skillOptions[0];
    loginDemo({
      username: cleanName,
      email: user?.email || `${cleanName}@apicommunity.id`,
      bio: bio.trim(),
      role: resolvedRole,
      badgeTag: resolvedSkill,
      avatarUrl: avatarUrl.trim(),
      avatarZoom: Number(avatarZoom) || 1,
      avatarRotation: Number(avatarRotation) || 0,
      customFontStyle:
        !canUploadFont && customFontStyle === "uploaded"
          ? "default"
          : customFontStyle,
      customFontData: canUploadFont ? customFontData : "",
      customFontName: canUploadFont ? customFontName : "",
      bannerAnimationType: bannerAnimationType || "none",
      customBannerUrl: canUploadCustomBanner ? customBannerUrl.trim() : "",
      customBannerClipStart: canUploadCustomBanner
        ? Number(bannerClipStart) || 0
        : 0,
      customBannerClipDuration: 10,
      socialLinks: canAddSocialLinks ? socialLinks : [],
    });
    setEditing(false);
  };

  const detectedDraftPlatform = detectPlatformFromUrl(newLinkUrl);
  const isVideoBanner = isVideoMediaUrl(customBannerUrl);
  const isVideoAvatar = isVideoMediaUrl(avatarUrl);
  const maxClipStart = Math.max(0, Math.floor(bannerMediaDuration - 10));

  return (
    <div className="min-vh-100 d-flex flex-column handcrafted-canvas pt-5">
      {canUploadFont && customFontData && (
        <style>{
          `@font-face { font-family: "ApiUserCustomFont"; src: url("${customFontData}"); font-display: swap; }`
        }</style>
      )}
      <Navbar />

      <main
        className="container py-4 flex-grow-1 mb-4"
        style={{ maxWidth: "740px" }}
      >
        {!user ? (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, ease: SMOOTH_EASE }}
            className="smoked-glass p-4 text-center"
          >
            <div
              className="h4 mb-1.5"
              style={{
                fontFamily: "var(--font-helvetica), sans-serif",
                color: "#f2ece1",
              }}
            >
              Masuk ke Akun API
            </div>
            <p
              className="mb-3.5 mx-auto"
              style={{
                fontFamily: "var(--font-tommy-personal), sans-serif",
                fontSize: "0.86rem",
                color: "#9d958b",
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
                className="btn btn-sm px-4 py-1.5 rounded-pill"
                style={{
                  fontFamily: "var(--font-tommy-medium), sans-serif",
                  fontSize: "0.8rem",
                  background:
                    "linear-gradient(180deg, rgba(226, 194, 125, 0.32) 0%, rgba(197, 160, 89, 0.18) 100%)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1px solid rgba(235, 203, 134, 0.46)",
                  boxShadow: "inset 0 1px 0 rgba(255, 245, 220, 0.22)",
                  color: "#f6e7c4",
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
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              ease: SMOOTH_EASE,
              layout: { duration: 0.38, ease: SMOOTH_EASE },
            }}
            className="smoked-glass overflow-hidden"
          >
            {/* Banner Profil + Blur Halus di Bawah Banner */}
            <motion.div
              animate={
                bannerAnimationType !== "none"
                  ? {
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }
                  : undefined
              }
              transition={
                bannerAnimationType !== "none"
                  ? { duration: 8, repeat: Infinity, ease: "easeInOut" }
                  : undefined
              }
              className="position-relative w-100 overflow-hidden"
              style={{
                height: "136px",
                background: getBannerBackground(),
                backgroundSize: "200% 200%",
              }}
            >
              {canUploadCustomBanner && customBannerUrl ? (
                isVideoBanner ? (
                  <video
                    ref={bannerVideoRef}
                    src={customBannerUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedMetadata={(e) => {
                      const dur = e.currentTarget.duration || 0;
                      if (dur > 0) setBannerMediaDuration(dur);
                      e.currentTarget.currentTime = Number(bannerClipStart) || 0;
                    }}
                    onTimeUpdate={handleBannerTimeUpdate}
                    className="w-100 h-100 object-fit-cover"
                  />
                ) : (
                  <img
                    src={customBannerUrl}
                    alt="Custom Banner"
                    className="w-100 h-100 object-fit-cover"
                  />
                )
              ) : null}

              {/* Blur Halus & Transisi Gradasi di Tepi Bawah Banner (Di Atas @developer_api) */}
              <div
                aria-hidden="true"
                className="position-absolute start-0 end-0 bottom-0"
                style={{
                  height: "46px",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.85) 65%, #000 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.85) 65%, #000 100%)",
                  background:
                    "linear-gradient(to bottom, rgba(18, 15, 12, 0) 0%, rgba(18, 15, 12, 0.72) 72%, rgba(18, 15, 12, 0.96) 100%)",
                  pointerEvents: "none",
                }}
              />
            </motion.div>

            <div className="p-4 pt-2 position-relative" style={{ zIndex: 2 }}>
              <div className="d-flex align-items-start justify-content-between gap-2 mb-2 flex-wrap">
                <div className="d-flex align-items-center gap-3">
                  {/* Foto Profil (PP) dengan dukungan Zoom Out & Putar 360° Smooth */}
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 overflow-hidden position-relative"
                    style={{
                      width: "60px",
                      height: "60px",
                      marginTop: "-30px",
                      background:
                        "radial-gradient(circle at 30% 30%, rgba(197, 160, 89, 0.42), rgba(24, 20, 16, 0.94))",
                      border: "2px solid rgba(197, 160, 89, 0.58)",
                      boxShadow: "0 6px 18px rgba(0, 0, 0, 0.45)",
                      color: "#f2ece1",
                      fontFamily: "var(--font-tommy-extra), sans-serif",
                      fontSize: "1.2rem",
                    }}
                  >
                    {avatarUrl ? (
                      isVideoAvatar && canUploadAnimatedAvatar ? (
                        <video
                          src={avatarUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-100 h-100 object-fit-cover"
                          style={{
                            transform: `scale(${avatarZoom}) rotate(${avatarRotation}deg)`,
                            transition:
                              "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        />
                      ) : (
                        <img
                          src={avatarUrl}
                          alt={user.username}
                          className="w-100 h-100 object-fit-cover"
                          style={{
                            transform: `scale(${avatarZoom}) rotate(${avatarRotation}deg)`,
                            transition:
                              "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        />
                      )
                    ) : (
                      (user.username?.[0] || "A").toUpperCase()
                    )}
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
                      {/* Role Discord */}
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

                      {/* Keahlian Discord (#ambil-role) */}
                      <span
                        className="d-inline-block px-2.5 py-0.5 rounded-pill"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          fontSize: "0.68rem",
                          backgroundColor: "rgba(62, 106, 165, 0.2)",
                          border: "1px solid rgba(103, 175, 245, 0.38)",
                          color: "#93caff",
                        }}
                      >
                        {user.badgeTag || badgeTag}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-1.5 flex-shrink-0">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setEditing(!editing)}
                    className="btn btn-sm px-3 py-1 rounded-pill"
                    style={{
                      fontFamily: "var(--font-tommy-medium), sans-serif",
                      fontSize: "0.74rem",
                      background:
                        "linear-gradient(180deg, rgba(226, 194, 125, 0.32) 0%, rgba(197, 160, 89, 0.18) 100%)",
                      backdropFilter: "blur(14px)",
                      WebkitBackdropFilter: "blur(14px)",
                      border: "1px solid rgba(235, 203, 134, 0.46)",
                      boxShadow: "inset 0 1px 0 rgba(255, 245, 220, 0.22)",
                      color: "#f6e7c4",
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
                className="mb-2"
                style={{
                  fontFamily: "var(--font-tommy-regular), sans-serif",
                  fontSize: "0.85rem",
                  color: "#cfc7ba",
                  lineHeight: 1.6,
                }}
              >
                {user.bio || bio}
              </p>

              {/* Tautan Aesthetic di Bawah Bio (Terfilter Otomatis dengan Logo) */}
              {canAddSocialLinks && socialLinks.length > 0 && (
                <div className="d-flex align-items-center gap-1.5 flex-wrap mb-3">
                  {socialLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-inline-flex align-items-center gap-1.5 px-2.5 py-1 rounded-pill text-decoration-none"
                      style={{
                        backgroundColor: "rgba(24, 20, 16, 0.78)",
                        border: "1px solid rgba(197, 160, 89, 0.32)",
                        color: "#e6cfa1",
                        fontFamily: "var(--font-tommy-medium), sans-serif",
                        fontSize: "0.72rem",
                      }}
                    >
                      <SocialPlatformLogo link={item} />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              )}

              {/* Statistik Profil Lengkap */}
              <div className="row g-2 mb-1">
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

              {/* Form Edit Profil dengan Animasi Halus */}
              <AnimatePresence initial={false}>
                {editing && (
                  <motion.form
                    key="profile-edit-form"
                    initial={{ opacity: 0, height: 0, y: -10, scale: 0.99 }}
                    animate={{ opacity: 1, height: "auto", y: 0, scale: 1 }}
                    exit={{ opacity: 0, height: 0, y: -10, scale: 0.99 }}
                    transition={{
                      height: { duration: 0.38, ease: SMOOTH_EASE },
                      opacity: { duration: 0.28, ease: SMOOTH_EASE },
                      y: { duration: 0.34, ease: SMOOTH_EASE },
                      scale: { duration: 0.34, ease: SMOOTH_EASE },
                    }}
                    onSubmit={handleSaveProfile}
                    className="mt-3 pt-3 border-top d-flex flex-column gap-2.5 overflow-hidden"
                    style={{ borderColor: "rgba(197, 160, 89, 0.16)" }}
                  >
                    {/* Foto Profil (PP): <6K foto statis, 6K+ foto/GIF/video + Zoom Out + Putar 360° Smooth + Reset 0° */}
                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Foto Profil (PP){" "}
                        {canUploadAnimatedAvatar
                          ? "(Foto / GIF / Video • 6K+ Pengikut)"
                          : "(Foto Statis • GIF/Video terbuka di 6K+ Pengikut)"}
                      </label>
                      <input
                        ref={avatarFileInputRef}
                        type="file"
                        accept={
                          canUploadAnimatedAvatar
                            ? "image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"
                            : "image/jpeg,image/png,image/webp"
                        }
                        onChange={handleAvatarFileUpload}
                        className="d-none"
                      />
                      <div className="d-flex align-items-center gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => avatarFileInputRef.current?.click()}
                          className="btn btn-sm btn-glass-subtle px-3 py-1 rounded-pill"
                          style={{ fontSize: "0.72rem" }}
                        >
                          {canUploadAnimatedAvatar
                            ? "Upload Foto / GIF / Video PP"
                            : "Upload Foto PP"}
                        </button>
                        {avatarUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              setAvatarUrl("");
                              setAvatarZoom(1);
                              setAvatarRotation(0);
                            }}
                            className="btn btn-sm btn-glass-subtle px-2.5 py-1 rounded-pill"
                            style={{ fontSize: "0.7rem", color: "#e09f9f" }}
                          >
                            Hapus PP
                          </button>
                        )}
                      </div>

                      {avatarUrl && (
                        <div
                          className="mt-2 p-2.5 rounded-3 d-flex flex-column gap-2"
                          style={{
                            backgroundColor: "rgba(14, 12, 10, 0.65)",
                            border: "1px solid rgba(197, 160, 89, 0.22)",
                          }}
                        >
                          <div>
                            <div
                              className="d-flex justify-content-between mb-1"
                              style={{ fontSize: "0.7rem", color: "#e6cfa1" }}
                            >
                              <span>Zoom Foto Profil (Zoom Out / In)</span>
                              <span>{Math.round(avatarZoom * 100)}%</span>
                            </div>
                            <input
                              type="range"
                              min={0.5}
                              max={1.5}
                              step={0.02}
                              value={avatarZoom}
                              onChange={(e) =>
                                setAvatarZoom(Number(e.target.value))
                              }
                              className="form-range"
                            />
                          </div>

                          <div>
                            <div className="d-flex align-items-center justify-content-between mb-1">
                              <span
                                style={{ fontSize: "0.7rem", color: "#e6cfa1" }}
                              >
                                Putar 360° ({avatarRotation}°)
                              </span>
                              <button
                                type="button"
                                onClick={() => setAvatarRotation(0)}
                                title="Reset rotasi ke 0°"
                                className="btn btn-sm d-inline-flex align-items-center gap-1 px-2 py-0.5 rounded-pill"
                                style={{
                                  fontSize: "0.68rem",
                                  backgroundColor: "rgba(197, 160, 89, 0.16)",
                                  border: "1px solid rgba(197, 160, 89, 0.34)",
                                  color: "#f0d08a",
                                }}
                              >
                                <ResetRotateSvg />
                                <span>0°</span>
                              </button>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={360}
                              step={1}
                              value={avatarRotation}
                              onChange={(e) =>
                                setAvatarRotation(Number(e.target.value))
                              }
                              className="form-range"
                            />
                          </div>
                        </div>
                      )}
                    </div>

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
                      {/* Role tersinkron otomatis dari Discord */}
                      <div className="col-12 col-sm-6">
                        <label
                          className="form-label mb-1"
                          style={{ fontSize: "0.74rem", color: "#c5a059" }}
                        >
                          Role (Sinkron Role Discord)
                        </label>
                        <div className="d-flex gap-1.5 flex-wrap">
                          {DISCORD_MAIN_ROLES.map((r) => {
                            const unlockedInDiscord =
                              availableDiscordMainRoles.includes(r);
                            const active = role === r;
                            return (
                              <button
                                key={r}
                                type="button"
                                disabled={!unlockedInDiscord}
                                onClick={() => setRole(r)}
                                className="btn btn-sm px-2.5 py-1 rounded-pill"
                                style={{
                                  fontSize: "0.7rem",
                                  backgroundColor: active
                                    ? "rgba(197, 160, 89, 0.24)"
                                    : "rgba(28, 25, 21, 0.75)",
                                  border: "1px solid rgba(197, 160, 89, 0.34)",
                                  color: active ? "#f0d08a" : "#9d958b",
                                  opacity: unlockedInDiscord ? 1 : 0.45,
                                }}
                              >
                                {r}
                              </button>
                            );
                          })}
                        </div>
                        <div
                          className="mt-1"
                          style={{ fontSize: "0.66rem", color: "#8c847a" }}
                        >
                          Otomatis aktif sesuai role yang dipilih di Discord komunitas.
                        </div>
                      </div>

                      {/* Keahlian sesuai 11 role di #ambil-role Discord */}
                      <div className="col-12 col-sm-6">
                        <label
                          className="form-label mb-1"
                          style={{ fontSize: "0.74rem", color: "#c5a059" }}
                        >
                          Keahlian
                        </label>
                        <select
                          value={badgeTag}
                          onChange={(e) => setBadgeTag(e.target.value)}
                          className="form-select form-select-sm"
                          style={{
                            background: "rgba(14, 12, 10, 0.72)",
                            borderColor: "rgba(197, 160, 89, 0.24)",
                            color: "#f2ece1",
                          }}
                        >
                          {skillOptions.map((skill) => (
                            <option key={skill} value={skill}>
                              {skill}
                            </option>
                          ))}
                        </select>
                        <div
                          className="mt-1"
                          style={{ fontSize: "0.66rem", color: "#8c847a" }}
                        >
                          {isDiscordJoined && detectedDiscordSkills.length > 0
                            ? "Terdeteksi otomatis dari channel #ambil-role Discord."
                            : "Belum terhubung Discord — pilih keahlian sesuai minatmu."}
                        </div>
                      </div>
                    </div>

                    {/* Font (0-1K bawaan website, 2K+ bisa upload file font sendiri) */}
                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Font
                      </label>
                      <div className="d-flex gap-1.5 flex-wrap align-items-center">
                        {DEFAULT_FONT_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCustomFontStyle(opt.id)}
                            className="btn btn-sm px-2.5 py-1 rounded-pill"
                            style={{
                              fontSize: "0.7rem",
                              fontFamily: opt.family,
                              backgroundColor:
                                customFontStyle === opt.id
                                  ? "rgba(197, 160, 89, 0.24)"
                                  : "rgba(28, 25, 21, 0.75)",
                              border: "1px solid rgba(197, 160, 89, 0.34)",
                              color:
                                customFontStyle === opt.id
                                  ? "#f0d08a"
                                  : "#9d958b",
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}

                        {canUploadFont && (
                          <>
                            <input
                              ref={fontFileInputRef}
                              type="file"
                              accept=".ttf,.otf,.woff,.woff2"
                              onChange={handleFontFileUpload}
                              className="d-none"
                            />
                            <button
                              type="button"
                              onClick={() => fontFileInputRef.current?.click()}
                              className="btn btn-sm px-2.5 py-1 rounded-pill"
                              style={{
                                fontSize: "0.7rem",
                                backgroundColor:
                                  customFontStyle === "uploaded"
                                    ? "rgba(197, 160, 89, 0.24)"
                                    : "rgba(28, 25, 21, 0.75)",
                                border: "1px solid rgba(197, 160, 89, 0.34)",
                                color:
                                  customFontStyle === "uploaded"
                                    ? "#f0d08a"
                                    : "#cfc7ba",
                              }}
                            >
                              {customFontName
                                ? `Font: ${customFontName}`
                                : "Upload Font (.ttf/.woff2)"}
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Banner Default (0-5K) */}
                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Banner Default
                      </label>
                      <div className="d-flex gap-1.5 flex-wrap">
                        {BANNER_DEFAULT_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setBannerAnimationType(opt.id)}
                            className="btn btn-sm px-2.5 py-1 rounded-pill"
                            style={{
                              fontSize: "0.7rem",
                              backgroundColor:
                                bannerAnimationType === opt.id
                                  ? "rgba(197, 160, 89, 0.24)"
                                  : "rgba(28, 25, 21, 0.75)",
                              border: "1px solid rgba(197, 160, 89, 0.34)",
                              color:
                                bannerAnimationType === opt.id
                                  ? "#f0d08a"
                                  : "#9d958b",
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Banner (6K+ upload foto/video/gif + potong 10 detik) */}
                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Custom Banner{" "}
                        {canUploadCustomBanner
                          ? "(Terbuka • 6K+ Pengikut)"
                          : `(Terkunci • Butuh 6.000 pengikut, saat ini ${followersCount})`}
                      </label>
                      <input
                        ref={bannerFileInputRef}
                        type="file"
                        accept="image/*,image/gif,video/mp4,video/webm"
                        disabled={!canUploadCustomBanner}
                        onChange={handleBannerFileUpload}
                        className="d-none"
                      />
                      <div className="d-flex align-items-center gap-2 flex-wrap">
                        <button
                          type="button"
                          disabled={!canUploadCustomBanner}
                          onClick={() => bannerFileInputRef.current?.click()}
                          className="btn btn-sm btn-glass-subtle px-3 py-1 rounded-pill"
                          style={{ fontSize: "0.72rem" }}
                        >
                          Upload Foto / Video / GIF
                        </button>
                        {canUploadCustomBanner && customBannerUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              setCustomBannerUrl("");
                              setBannerMediaDuration(0);
                              setBannerClipStart(0);
                            }}
                            className="btn btn-sm btn-glass-subtle px-2.5 py-1 rounded-pill"
                            style={{ fontSize: "0.7rem", color: "#e09f9f" }}
                          >
                            Hapus Banner
                          </button>
                        )}
                      </div>

                      {canUploadCustomBanner && bannerMediaDuration > 10 && (
                        <div
                          className="mt-2 p-2.5 rounded-3"
                          style={{
                            backgroundColor: "rgba(14, 12, 10, 0.65)",
                            border: "1px solid rgba(197, 160, 89, 0.22)",
                          }}
                        >
                          <div
                            className="d-flex justify-content-between mb-1"
                            style={{ fontSize: "0.7rem", color: "#e6cfa1" }}
                          >
                            <span>Potong Klip Banner (Maks. 10 Detik)</span>
                            <span>
                              {bannerClipStart}s –{" "}
                              {Math.min(
                                Math.round(bannerMediaDuration),
                                bannerClipStart + 10
                              )}
                              s
                            </span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={maxClipStart}
                            step={1}
                            value={bannerClipStart}
                            onChange={(e) => {
                              const nextStart = Number(e.target.value);
                              setBannerClipStart(nextStart);
                              if (bannerVideoRef.current) {
                                bannerVideoRef.current.currentTime = nextStart;
                              }
                            }}
                            className="form-range"
                          />
                        </div>
                      )}
                    </div>

                    {/* Bio Singkat */}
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

                    {/* Tautan (> 1K followers) */}
                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Tautan{" "}
                        {canAddSocialLinks
                          ? "(Terbuka • > 1K Pengikut)"
                          : `(Terkunci • Butuh > 1.000 pengikut, saat ini ${followersCount})`}
                      </label>

                      <div className="d-flex flex-column gap-1.5">
                        <div className="d-flex gap-1.5 flex-wrap">
                          <input
                            type="text"
                            disabled={!canAddSocialLinks}
                            value={newLinkUrl}
                            onChange={(e) => setNewLinkUrl(e.target.value)}
                            placeholder="Tempel tautan TikTok, IG, GitHub, atau Website..."
                            className="form-control form-control-sm flex-grow-1"
                            style={{
                              background: "rgba(14, 12, 10, 0.72)",
                              borderColor: "rgba(197, 160, 89, 0.24)",
                              color: "#f2ece1",
                            }}
                          />
                          <input
                            type="text"
                            disabled={!canAddSocialLinks}
                            value={newLinkLabel}
                            onChange={(e) => setNewLinkLabel(e.target.value)}
                            placeholder={`Label (${detectedDraftPlatform.label})`}
                            className="form-control form-control-sm"
                            style={{
                              maxWidth: "155px",
                              background: "rgba(14, 12, 10, 0.72)",
                              borderColor: "rgba(197, 160, 89, 0.24)",
                              color: "#f2ece1",
                            }}
                          />
                        </div>

                        {canAddSocialLinks && newLinkUrl.trim() && (
                          <div
                            className="d-flex align-items-center justify-content-between gap-2 flex-wrap px-2 py-1.5 rounded-3"
                            style={{
                              backgroundColor: "rgba(14, 12, 10, 0.55)",
                              border: "1px solid rgba(197, 160, 89, 0.2)",
                            }}
                          >
                            <div className="d-flex align-items-center gap-1.5 flex-wrap">
                              <span style={{ fontSize: "0.7rem", color: "#9d958b" }}>
                                Terdeteksi:
                              </span>
                              <span
                                className="d-inline-flex align-items-center gap-1 px-2 py-0.5 rounded-pill"
                                style={{
                                  fontSize: "0.7rem",
                                  backgroundColor: "rgba(197, 160, 89, 0.16)",
                                  color: "#e6cfa1",
                                }}
                              >
                                <SocialPlatformLogo
                                  link={{
                                    url: newLinkUrl,
                                    customLogo: newLinkCustomLogo,
                                    logoFilter: newLinkFilter,
                                  }}
                                />
                                <span>{detectedDraftPlatform.label}</span>
                              </span>

                              {detectedDraftPlatform.id === "website" && (
                                <>
                                  <input
                                    ref={linkLogoInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleLinkLogoUpload}
                                    className="d-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      linkLogoInputRef.current?.click()
                                    }
                                    className="btn btn-sm btn-glass-subtle px-2 py-0.5 rounded-pill"
                                    style={{ fontSize: "0.68rem" }}
                                  >
                                    {newLinkCustomLogo
                                      ? "Ganti Logo Web"
                                      : "Upload Logo Web"}
                                  </button>
                                </>
                              )}

                              <select
                                value={newLinkFilter}
                                onChange={(e) => setNewLinkFilter(e.target.value)}
                                className="form-select form-select-sm py-0"
                                style={{
                                  width: "auto",
                                  fontSize: "0.68rem",
                                  background: "rgba(24, 20, 16, 0.85)",
                                  borderColor: "rgba(197, 160, 89, 0.28)",
                                  color: "#e6cfa1",
                                }}
                              >
                                <option value="none">Filter: Asli</option>
                                <option value="gold">Filter: Emas</option>
                                <option value="mono">Filter: Mono</option>
                              </select>
                            </div>

                            <button
                              type="button"
                              onClick={handleAddSocialLink}
                              className="btn btn-sm px-2.5 py-0.5 rounded-pill"
                              style={{
                                fontSize: "0.7rem",
                                background:
                                  "linear-gradient(180deg, rgba(226, 194, 125, 0.32) 0%, rgba(197, 160, 89, 0.18) 100%)",
                                border: "1px solid rgba(235, 203, 134, 0.46)",
                                color: "#f6e7c4",
                              }}
                            >
                              + Tambah Tautan
                            </button>
                          </div>
                        )}

                        {socialLinks.length > 0 && (
                          <div className="d-flex gap-1.5 flex-wrap mt-1">
                            {socialLinks.map((item) => (
                              <span
                                key={item.id}
                                className="d-inline-flex align-items-center gap-1.5 px-2.5 py-1 rounded-pill"
                                style={{
                                  fontSize: "0.7rem",
                                  backgroundColor: "rgba(24, 20, 16, 0.8)",
                                  border: "1px solid rgba(197, 160, 89, 0.28)",
                                  color: "#e6cfa1",
                                }}
                              >
                                <SocialPlatformLogo link={item} />
                                <span>{item.label}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSocialLink(item.id)}
                                  className="border-0 bg-transparent p-0 ms-1"
                                  style={{
                                    color: "#e09f9f",
                                    fontSize: "0.75rem",
                                    lineHeight: 1,
                                  }}
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="d-flex justify-content-end gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => setEditing(false)}
                        className="btn btn-sm btn-glass-subtle px-3 rounded-pill"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="btn btn-sm px-3 rounded-pill"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          background:
                            "linear-gradient(180deg, rgba(226, 194, 125, 0.32) 0%, rgba(197, 160, 89, 0.18) 100%)",
                          backdropFilter: "blur(14px)",
                          WebkitBackdropFilter: "blur(14px)",
                          border: "1px solid rgba(235, 203, 134, 0.46)",
                          boxShadow: "inset 0 1px 0 rgba(255, 245, 220, 0.22)",
                          color: "#f6e7c4",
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
