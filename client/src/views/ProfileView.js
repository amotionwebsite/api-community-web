"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import { useAuthStore } from "../store/useAuthStore";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const DISCORD_MAIN_ROLES = [
  {
    id: "Programmer",
    label: "Programmer",
    bg: "rgba(130, 196, 65, 0.18)",
    border: "rgba(130, 196, 65, 0.45)",
    color: "#a8e06c",
  },
  {
    id: "Mahasiswa",
    label: "Mahasiswa",
    bg: "rgba(45, 136, 216, 0.18)",
    border: "rgba(45, 136, 216, 0.45)",
    color: "#7ec0f8",
  },
  {
    id: "UI/UX Designer",
    label: "UI/UX Designer",
    bg: "rgba(168, 85, 247, 0.18)",
    border: "rgba(168, 85, 247, 0.45)",
    color: "#d49eff",
  },
];

const DISCORD_SKILL_ROLES = [
  { label: "Fullstack Dev", bg: "rgba(130, 196, 65, 0.18)", border: "rgba(130, 196, 65, 0.44)", color: "#a8e06c" },
  { label: "Frontend Dev", bg: "rgba(38, 132, 214, 0.2)", border: "rgba(66, 165, 245, 0.44)", color: "#7cc2ff" },
  { label: "Backend Dev", bg: "rgba(185, 28, 44, 0.24)", border: "rgba(229, 72, 88, 0.46)", color: "#ff8c96" },
  { label: "Mobile Dev", bg: "rgba(88, 52, 156, 0.26)", border: "rgba(139, 102, 214, 0.46)", color: "#bfa3ff" },
  { label: "Mobile Coder (Termux)", bg: "rgba(194, 152, 36, 0.2)", border: "rgba(226, 184, 68, 0.46)", color: "#f3d274" },
  { label: "Database Engineer", bg: "rgba(26, 168, 118, 0.2)", border: "rgba(52, 211, 153, 0.44)", color: "#73e8bc" },
  { label: "DevOps & Cloud", bg: "rgba(160, 174, 192, 0.18)", border: "rgba(203, 213, 225, 0.4)", color: "#e2e8f0" },
  { label: "Cyber Security", bg: "rgba(71, 85, 105, 0.28)", border: "rgba(148, 163, 184, 0.42)", color: "#cbd5e1" },
  { label: "AI & Data Science", bg: "rgba(168, 42, 186, 0.22)", border: "rgba(217, 70, 239, 0.45)", color: "#f09aff" },
  { label: "Game Dev", bg: "rgba(168, 134, 62, 0.22)", border: "rgba(212, 175, 95, 0.44)", color: "#ebd08e" },
  { label: "QA / Software Tester", bg: "rgba(192, 108, 214, 0.2)", border: "rgba(224, 148, 242, 0.44)", color: "#ebb5fa" },
];

const DEFAULT_FONT_OPTIONS = [
  { id: "default", label: "Standar", family: "var(--font-caviar), sans-serif" },
  { id: "luxury", label: "Luxury Serif", family: "Georgia, serif" },
  { id: "cyber", label: "Mono Code", family: "ui-monospace, monospace" },
  { id: "bold", label: "Extra Bold", family: "var(--font-tommy-extra), sans-serif" },
];

const BANNER_DEFAULT_OPTIONS = [
  {
    id: "none",
    label: "Standar",
    bg: "linear-gradient(135deg, rgba(38, 32, 25, 0.96), rgba(20, 17, 14, 0.98))",
  },
  {
    id: "aurora",
    label: "Golden",
    bg: "linear-gradient(120deg, rgba(197, 160, 89, 0.36), rgba(34, 27, 20, 0.92), rgba(146, 102, 46, 0.4))",
  },
  {
    id: "emerald",
    label: "Emerald Pulse",
    bg: "linear-gradient(135deg, rgba(22, 68, 58, 0.88), rgba(14, 16, 14, 0.95), rgba(197, 160, 89, 0.3))",
  },
  {
    id: "matrix",
    label: "Cyber Grid",
    bg: "radial-gradient(circle at 20% 20%, rgba(197, 160, 89, 0.34), transparent 60%), repeating-linear-gradient(90deg, rgba(197, 160, 89, 0.12) 0px, rgba(197, 160, 89, 0.12) 1px, transparent 1px, transparent 14px), #16120e",
  },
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

const UploadActionSvg = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M6.006 10.006v9.988h11.988v-9.988c-.664-.025-1.331.037-1.994-.006-.451-.03-.844-.288-.966-.741a1 1 0 0 1 0-.518c.122-.453.515-.711.966-.741h2c.799.029 1.524.474 1.84 1.224.104.247.15.509.16.776v10c-.032.878-.575 1.662-1.434 1.915A2.3 2.3 0 0 1 18 22H6c-1.135-.042-1.958-.865-2-2V10c.018-.494.18-.961.513-1.333C4.897 8.239 5.431 8.021 6 8h2c.36.024.68.178.866.5.177.307.177.693 0 1-.186.322-.506.476-.866.5-.663.043-1.33-.019-1.994.006M11 5.414l-.793.793c-.149.131-.254.207-.448.259-.843.226-1.561-.711-1.125-1.466l.159-.207 2.5-2.5C11.497 2.114 11.722 2 12 2s.503.114.707.293l2.5 2.5.159.207c.436.755-.282 1.692-1.125 1.466-.194-.052-.299-.128-.448-.259L13 5.414V14c-.036.543-.428 1-1 1s-.964-.457-1-1Z"
    />
  </svg>
);

const UploadInfoSvg = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M11.741 16.966a1 1 0 0 1-.607-.466c-.439-.76.29-1.69 1.127-1.466.254.068.475.238.607.466.439.76-.29 1.69-1.127 1.466m-.707-10.225c.262-.978 1.67-.978 1.932 0L13 7v6c-.03.451-.288.844-.741.966-.656.176-1.217-.327-1.259-.966V7Zm7.775 12.584a10 10 0 0 1-3.791 2.212 10.1 10.1 0 0 1-4.563.345 10 10 0 0 1-3.503-1.247C1.179 17.254.289 9.233 5.192 4.675a10 10 0 0 1 3.79-2.212 10.1 10.1 0 0 1 4.563-.345 10 10 0 0 1 3.503 1.247c5.773 3.381 6.663 11.402 1.761 15.96m-7.435-15.3a8 8 0 0 0-4.377 1.733C2.03 9.744 3.51 17.709 9.585 19.629a8 8 0 0 0 7.418-1.387c4.967-3.985 3.487-11.951-2.588-13.871a8.1 8.1 0 0 0-3.041-.346"
    />
  </svg>
);

const DeleteTrashSvg = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M19 7v12.04a3.1 3.1 0 0 1-.332 1.34c-.517.997-1.522 1.575-2.628 1.62H7.96c-.788-.032-1.52-.314-2.083-.877S5.032 19.828 5 19.04V7c-.352 0-1.102.096-1.5-.134-.755-.436-.601-1.606.241-1.832L4 5h3.279l.561-1.683A2.025 2.025 0 0 1 9.668 2h4.664a2.03 2.03 0 0 1 1.828 1.317L16.721 5H20l.259.034c.842.226.996 1.396.241 1.832-.398.23-1.148.134-1.5.134M7 7v11.96c.009.23.057.44.195.628.204.28.509.398.845.412h7.92c.443-.018.84-.246.986-.684.042-.126.049-.22.054-.356V7Zm2.725-2.995L9.387 5h5.226l-.338-.995Z"
    />
  </svg>
);

const LinkChainSvg = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M18.261 10.8a1 1 0 0 1-.26-.72c.031-.678.68-1.061 1.302-.907.686.169 1.336.52 1.879.968 2.099 1.732 2.425 4.863.72 6.988-.954 1.188-2.364 1.827-3.873 1.871h-6.058c-1.912-.055-3.612-1.061-4.464-2.8-1.21-2.469-.173-5.484 2.293-6.693.599-.293 2.01-.722 2.649-.4.675.339.732 1.314.1 1.729-.285.187-.576.148-.9.186a3 3 0 0 0-1.256.446c-1.844 1.173-1.844 3.891 0 5.064.498.317 1.051.451 1.636.468h5.942c1.669-.048 3.027-1.285 3.027-3a3 3 0 0 0-.452-1.585 3.03 3.03 0 0 0-1.48-1.219c-.298-.113-.58-.15-.805-.396M4.223 14.676C.402 13.225-.132 7.972 3.318 5.778c.804-.511 1.707-.751 2.653-.778h6.058c1.699.049 3.271.869 4.193 2.318a5.02 5.02 0 0 1-1.093 6.584c-.859.689-1.966 1.105-3.071 1.096-.272-.002-.516-.067-.723-.251a1.01 1.01 0 0 1 .116-1.583c.285-.187.576-.148.9-.186a3 3 0 0 0 1.989-1.103c1.196-1.491.692-3.729-1.022-4.569-.426-.209-.875-.292-1.347-.306H6.029a3.3 3.3 0 0 0-1.041.176c-2.044.732-2.65 3.366-1.134 4.919.227.232.492.428.781.576.449.23.996.246 1.253.743a1.01 1.01 0 0 1-.674 1.437c-.332.073-.689-.06-.991-.175"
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

  if ((link.category === "website" || platform.id === "website") && link.customLogo) {
    return (
      <img
        src={link.customLogo}
        alt={link.label || "Website"}
        style={{
          width: "15px",
          height: "15px",
          borderRadius: link.isSquareLogo ? "5px" : "0px",
          backgroundColor: "transparent",
          objectFit: "contain",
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

export default function ProfileView({ targetUsername = "" }) {
  const searchParams = useSearchParams();
  const { user, loginDemo, logout, projects, feedPosts, memberProfiles } =
    useAuthStore();

  const queryUser = decodeURIComponent(
    (targetUsername || searchParams?.get("user") || "").trim()
  );

  const isOwnProfile = Boolean(
    user &&
      (!queryUser ||
        queryUser.toLowerCase() === (user.username || "").toLowerCase())
  );

  const publicProfileRecord = queryUser
    ? (memberProfiles || {})[queryUser.toLowerCase()] || {
        username: queryUser,
        bio: "Developer komunitas Anak Programmer Indonesia.",
        role: "Programmer",
        badgeTag: "Fullstack Dev",
        verified: false,
        followersCount: 0,
        appreciationCount: 0,
        websiteVisitsCount: 0,
        customFontStyle: "default",
        customFontData: "",
        bannerAnimationType: "aurora",
        customBannerUrl: "",
        customBannerZoom: 1,
        customBannerOffsetX: 0,
        customBannerOffsetY: 0,
        avatarUrl: "",
        avatarZoom: 1,
        avatarRotation: 0,
        avatarOffsetX: 0,
        avatarOffsetY: 0,
        socialLinks: [],
      }
    : null;

  const displayedProfile = isOwnProfile ? user : publicProfileRecord;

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
  const [avatarOffsetX, setAvatarOffsetX] = useState(0);
  const [avatarOffsetY, setAvatarOffsetY] = useState(0);
  const [showAvatarEditor, setShowAvatarEditor] = useState(false);
  const [customFontStyle, setCustomFontStyle] = useState("default");
  const [customFontData, setCustomFontData] = useState("");
  const [customFontName, setCustomFontName] = useState("");
  const [bannerAnimationType, setBannerAnimationType] = useState("aurora");
  const [customBannerUrl, setCustomBannerUrl] = useState("");
  const [bannerZoom, setBannerZoom] = useState(1);
  const [bannerOffsetX, setBannerOffsetX] = useState(0);
  const [bannerOffsetY, setBannerOffsetY] = useState(0);
  const [showBannerEditor, setShowBannerEditor] = useState(false);
  const [bannerMediaDuration, setBannerMediaDuration] = useState(0);
  const [bannerClipStart, setBannerClipStart] = useState(0);
  const [socialLinks, setSocialLinks] = useState([]);
  const [newLinkUrl, setNewLinkUrl] = useState("");
  const [newLinkCategory, setNewLinkCategory] = useState("social");
  const [newLinkCustomLogo, setNewLinkCustomLogo] = useState("");
  const [newLinkIsSquare, setNewLinkIsSquare] = useState(false);
  const [newLinkFilter, setNewLinkFilter] = useState("none");

  const bannerVideoRef = useRef(null);
  const avatarFileInputRef = useRef(null);
  const fontFileInputRef = useRef(null);
  const bannerFileInputRef = useRef(null);
  const linkLogoInputRef = useRef(null);

  useEffect(() => {
    if (!isOwnProfile) {
      setEditing(false);
      setShowAvatarEditor(false);
      setShowBannerEditor(false);
    }
  }, [isOwnProfile, queryUser]);

  useEffect(() => {
    if (!user || !isOwnProfile) return;
    if (user.username) setUsername(user.username);
    if (user.bio) setBio(user.bio);
    if (user.avatarUrl !== undefined) setAvatarUrl(user.avatarUrl);
    if (user.avatarZoom !== undefined) setAvatarZoom(Number(user.avatarZoom) || 1);
    if (user.avatarRotation !== undefined) setAvatarRotation(Number(user.avatarRotation) || 0);
    if (user.avatarOffsetX !== undefined) setAvatarOffsetX(Number(user.avatarOffsetX) || 0);
    if (user.avatarOffsetY !== undefined) setAvatarOffsetY(Number(user.avatarOffsetY) || 0);
    if (user.customFontStyle) setCustomFontStyle(user.customFontStyle);
    if (user.customFontData !== undefined) setCustomFontData(user.customFontData);
    if (user.customFontName !== undefined) setCustomFontName(user.customFontName);
    if (user.bannerAnimationType) setBannerAnimationType(user.bannerAnimationType);
    if (user.customBannerUrl !== undefined) setCustomBannerUrl(user.customBannerUrl);
    if (user.customBannerZoom !== undefined) setBannerZoom(Number(user.customBannerZoom) || 1);
    if (user.customBannerOffsetX !== undefined) setBannerOffsetX(Number(user.customBannerOffsetX) || 0);
    if (user.customBannerOffsetY !== undefined) setBannerOffsetY(Number(user.customBannerOffsetY) || 0);
    if (user.customBannerClipStart !== undefined) setBannerClipStart(user.customBannerClipStart);
    if (Array.isArray(user.socialLinks)) setSocialLinks(user.socialLinks);

    const syncedDiscordRoles = Array.isArray(user.discordRoles)
      ? user.discordRoles
      : user.discordRole
      ? [user.discordRole]
      : ["Programmer"];

    const matchedMainRole = DISCORD_MAIN_ROLES.find((r) =>
      syncedDiscordRoles.some((dr) => dr.toLowerCase() === r.id.toLowerCase())
    );
    if (matchedMainRole) {
      setRole(matchedMainRole.id);
    } else if (
      user.role &&
      DISCORD_MAIN_ROLES.some((r) => r.id === user.role)
    ) {
      setRole(user.role);
    }

    const matchedSkillRole = DISCORD_SKILL_ROLES.find((s) =>
      syncedDiscordRoles.some((dr) => dr.toLowerCase() === s.label.toLowerCase())
    );
    if (user.discordJoined && matchedSkillRole) {
      setBadgeTag(matchedSkillRole.label);
    } else if (
      user.badgeTag &&
      DISCORD_SKILL_ROLES.some((s) => s.label === user.badgeTag)
    ) {
      setBadgeTag(user.badgeTag);
    } else {
      setBadgeTag(DISCORD_SKILL_ROLES[0].label);
    }
  }, [user, isOwnProfile]);

  const effectiveProfile = isOwnProfile
    ? {
        ...user,
        username: username || user?.username || "",
        bio,
        role,
        badgeTag,
        avatarUrl,
        avatarZoom,
        avatarRotation,
        avatarOffsetX,
        avatarOffsetY,
        customFontStyle,
        customFontData,
        bannerAnimationType,
        customBannerUrl,
        customBannerZoom: bannerZoom,
        customBannerOffsetX: bannerOffsetX,
        customBannerOffsetY: bannerOffsetY,
        customBannerClipStart: bannerClipStart,
        socialLinks,
      }
    : displayedProfile;

  const followersCount = effectiveProfile?.followersCount ?? 0;
  const isVerified = Boolean(effectiveProfile?.verified);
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
    syncedDiscordRoles.some((dr) => dr.toLowerCase() === r.id.toLowerCase())
  );

  const detectedDiscordSkills = DISCORD_SKILL_ROLES.filter((s) =>
    syncedDiscordRoles.some((dr) => dr.toLowerCase() === s.label.toLowerCase())
  );

  const skillOptions =
    isDiscordJoined && detectedDiscordSkills.length > 0
      ? detectedDiscordSkills
      : DISCORD_SKILL_ROLES;

  const activeMainRoleMeta =
    DISCORD_MAIN_ROLES.find((r) => r.id === effectiveProfile?.role) ||
    DISCORD_MAIN_ROLES[0];

  const activeSkillMeta =
    DISCORD_SKILL_ROLES.find((s) => s.label === effectiveProfile?.badgeTag) ||
    DISCORD_SKILL_ROLES[0];

  const profileUsernameLower = (effectiveProfile?.username || "").toLowerCase();

  const myProjects = profileUsernameLower
    ? projects.filter(
        (p) => (p.author || "").toLowerCase() === profileUsernameLower
      )
    : [];
  const myProjectsCount = myProjects.length;

  const myPostsCount = profileUsernameLower
    ? feedPosts.filter(
        (f) => (f.author || "").toLowerCase() === profileUsernameLower
      ).length
    : 0;

  const totalAppreciation =
    (effectiveProfile?.appreciationCount ?? 0) +
    myProjects.reduce((acc, item) => acc + (item.applause || 0), 0);

  const totalWebsiteVisits = effectiveProfile?.websiteVisitsCount ?? 0;

  // 1: Font yang dipakai user (bawaan maupun upload) selalu dirender baik untuk pemilik maupun pengunjung profil
  const hasUploadedFont = Boolean(
    canUploadFont &&
      effectiveProfile?.customFontStyle === "uploaded" &&
      effectiveProfile?.customFontData
  );

  const activeFontFamily = hasUploadedFont
    ? "ApiUserCustomFont, var(--font-caviar), sans-serif"
    : DEFAULT_FONT_OPTIONS.find(
        (f) => f.id === effectiveProfile?.customFontStyle
      )?.family || "var(--font-caviar), sans-serif";

  const getBannerBackground = () => {
    const matched = BANNER_DEFAULT_OPTIONS.find(
      (opt) => opt.id === effectiveProfile?.bannerAnimationType
    );
    return matched ? matched.bg : BANNER_DEFAULT_OPTIONS[0].bg;
  };

  const handleAvatarFileUpload = (e) => {
    if (!isOwnProfile) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const isGif = file.type === "image/gif";
    const isVideo = file.type.startsWith("video/");
    if (!canUploadAnimatedAvatar && (isGif || isVideo)) {
      return;
    }

    setAvatarZoom(1);
    setAvatarRotation(0);
    setAvatarOffsetX(0);
    setAvatarOffsetY(0);

    if (isVideo) {
      const objectUrl = `${URL.createObjectURL(file)}#video`;
      setAvatarUrl(objectUrl);
      setShowAvatarEditor(true);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
        setShowAvatarEditor(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFontFileUpload = (e) => {
    if (!isOwnProfile) return;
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

  // 3: Upload Custom Banner -> langsung buka kontrol geser kiri/kanan/atas/bawah & zoom out -> Selesai
  const handleBannerFileUpload = (e) => {
    if (!isOwnProfile) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = `${URL.createObjectURL(file)}#video`;
    setBannerClipStart(0);
    setBannerMediaDuration(0);
    setBannerZoom(1);
    setBannerOffsetX(0);
    setBannerOffsetY(0);

    if (file.type.startsWith("video/")) {
      const probe = document.createElement("video");
      probe.preload = "metadata";
      probe.onloadedmetadata = () => {
        setBannerMediaDuration(probe.duration || 0);
      };
      probe.src = objectUrl;
      setCustomBannerUrl(objectUrl);
      setShowBannerEditor(true);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCustomBannerUrl(reader.result);
        setShowBannerEditor(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLinkLogoUpload = (e) => {
    if (!isOwnProfile) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const dataUrl = reader.result;
        const imgProbe = new Image();
        imgProbe.onload = () => {
          const ratio =
            imgProbe.height > 0 ? imgProbe.width / imgProbe.height : 1;
          setNewLinkIsSquare(ratio >= 0.88 && ratio <= 1.12);
          setNewLinkCustomLogo(dataUrl);
        };
        imgProbe.src = dataUrl;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSocialLink = () => {
    if (!isOwnProfile) return;
    const raw = newLinkUrl.trim();
    if (!raw) return;
    const normalizedUrl = /^https?:///i.test(raw) ? raw : `https://${raw}`;
    const detected = detectPlatformFromUrl(normalizedUrl);
    const isWebsite = newLinkCategory === "website";
    const entry = {
      id: `link-${Date.now()}`,
      url: normalizedUrl,
      category: newLinkCategory,
      platform: isWebsite ? "website" : detected.id,
      label: isWebsite
        ? "Website"
        : detected.id === "website"
        ? "Sosial Media"
        : detected.label,
      customLogo: isWebsite ? newLinkCustomLogo : "",
      isSquareLogo: isWebsite ? newLinkIsSquare : false,
      logoFilter: newLinkFilter,
    };
    setSocialLinks((prev) => [...prev, entry]);
    setNewLinkUrl("");
    setNewLinkCustomLogo("");
    setNewLinkIsSquare(false);
    setNewLinkFilter("none");
  };

  const handleRemoveSocialLink = (id) => {
    if (!isOwnProfile) return;
    setSocialLinks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleBannerTimeUpdate = () => {
    const vid = bannerVideoRef.current;
    if (!vid) return;
    const start = Number(effectiveProfile?.customBannerClipStart) || 0;
    const end = start + 10;
    if (vid.currentTime < start || vid.currentTime >= end) {
      vid.currentTime = start;
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!isOwnProfile || !user) return;
    const cleanName = username.trim() || user?.username || "member_api";
    const validMainIds = availableDiscordMainRoles.map((r) => r.id);
    const resolvedRole = validMainIds.includes(role)
      ? role
      : validMainIds[0] || role;
    const validSkillLabels = skillOptions.map((s) => s.label);
    const resolvedSkill = validSkillLabels.includes(badgeTag)
      ? badgeTag
      : validSkillLabels[0];
    loginDemo({
      username: cleanName,
      email: user?.email || `${cleanName}@apicommunity.id`,
      bio: bio.trim(),
      role: resolvedRole,
      badgeTag: resolvedSkill,
      avatarUrl: avatarUrl.trim(),
      avatarZoom: Number(avatarZoom) || 1,
      avatarRotation: Number(avatarRotation) || 0,
      avatarOffsetX: Number(avatarOffsetX) || 0,
      avatarOffsetY: Number(avatarOffsetY) || 0,
      customFontStyle:
        !canUploadFont && customFontStyle === "uploaded"
          ? "default"
          : customFontStyle,
      customFontData: canUploadFont ? customFontData : "",
      customFontName: canUploadFont ? customFontName : "",
      bannerAnimationType: bannerAnimationType || "none",
      customBannerUrl: canUploadCustomBanner ? customBannerUrl.trim() : "",
      customBannerZoom: canUploadCustomBanner ? Number(bannerZoom) || 1 : 1,
      customBannerOffsetX: canUploadCustomBanner ? Number(bannerOffsetX) || 0 : 0,
      customBannerOffsetY: canUploadCustomBanner ? Number(bannerOffsetY) || 0 : 0,
      customBannerClipStart: canUploadCustomBanner
        ? Number(bannerClipStart) || 0
        : 0,
      customBannerClipDuration: 10,
      socialLinks: canAddSocialLinks ? socialLinks : [],
    });
    setShowAvatarEditor(false);
    setShowBannerEditor(false);
    setEditing(false);
  };

  const detectedDraftPlatform = detectPlatformFromUrl(newLinkUrl);
  const shownBannerUrl = effectiveProfile?.customBannerUrl || "";
  const shownAvatarUrl = effectiveProfile?.avatarUrl || "";
  const isVideoBanner = isVideoMediaUrl(shownBannerUrl);
  const isVideoAvatar = isVideoMediaUrl(shownAvatarUrl);
  const maxClipStart = Math.max(0, Math.floor(bannerMediaDuration - 10));

  const shownAvatarTransform = `translate(${
    effectiveProfile?.avatarOffsetX ?? 0
  }%, ${effectiveProfile?.avatarOffsetY ?? 0}%) scale(${
    effectiveProfile?.avatarZoom ?? 1
  }) rotate(${effectiveProfile?.avatarRotation ?? 0}deg)`;

  const shownBannerTransform = `translate(${
    effectiveProfile?.customBannerOffsetX ?? 0
  }%, ${effectiveProfile?.customBannerOffsetY ?? 0}%) scale(${
    effectiveProfile?.customBannerZoom ?? 1
  })`;

  const shownLinks = Array.isArray(effectiveProfile?.socialLinks)
    ? effectiveProfile.socialLinks
    : [];

  return (
    <div className="min-vh-100 d-flex flex-column handcrafted-canvas pt-5">
      {hasUploadedFont && (
        <style>{
          `@font-face { font-family: "ApiUserCustomFont"; src: url("${effectiveProfile.customFontData}"); font-display: swap; }`
        }</style>
      )}
      <style>{
        `
        .api-gold-range {
          accent-color: #e2c27d;
          cursor: pointer;
          transition: opacity 0.25s ease;
        }
        .api-gold-range::-webkit-slider-thumb {
          background: linear-gradient(180deg, #f5dca0 0%, #c5a059 100%);
          border: 1px solid rgba(255, 245, 220, 0.7);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
          transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .api-gold-range::-webkit-slider-thumb:active {
          transform: scale(1.16);
        }
        `
      }</style>
      <Navbar />

      <main
        className="container py-4 flex-grow-1 mb-4"
        style={{ maxWidth: "740px" }}
      >
        {!displayedProfile ? (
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
              duration: 0.48,
              ease: SMOOTH_EASE,
              layout: { duration: 0.42, ease: SMOOTH_EASE },
            }}
            className="smoked-glass overflow-hidden"
          >
            {/* Banner Profil + Geser X/Y & Zoom Out + Blur Halus di Bawah Banner */}
            <motion.div
              animate={
                effectiveProfile?.bannerAnimationType !== "none"
                  ? {
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }
                  : undefined
              }
              transition={
                effectiveProfile?.bannerAnimationType !== "none"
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
              {canUploadCustomBanner && shownBannerUrl ? (
                isVideoBanner ? (
                  <video
                    ref={bannerVideoRef}
                    src={shownBannerUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedMetadata={(e) => {
                      const dur = e.currentTarget.duration || 0;
                      if (dur > 0) setBannerMediaDuration(dur);
                      e.currentTarget.currentTime =
                        Number(effectiveProfile?.customBannerClipStart) || 0;
                    }}
                    onTimeUpdate={handleBannerTimeUpdate}
                    className="w-100 h-100 object-fit-cover"
                    style={{
                      transform: shownBannerTransform,
                      transition:
                        "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />
                ) : (
                  <img
                    src={shownBannerUrl}
                    alt="Custom Banner"
                    className="w-100 h-100 object-fit-cover"
                    style={{
                      transform: shownBannerTransform,
                      transition:
                        "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />
                )
              ) : null}

              {/* Blur Halus & Transisi Gradasi di Tepi Bawah Banner */}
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
                  {/* Foto Profil (PP) */}
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.25, ease: SMOOTH_EASE }}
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
                    {shownAvatarUrl ? (
                      isVideoAvatar && canUploadAnimatedAvatar ? (
                        <video
                          src={shownAvatarUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-100 h-100 object-fit-cover"
                          style={{
                            transform: shownAvatarTransform,
                            transition:
                              "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        />
                      ) : (
                        <img
                          src={shownAvatarUrl}
                          alt={effectiveProfile.username}
                          className="w-100 h-100 object-fit-cover"
                          style={{
                            transform: shownAvatarTransform,
                            transition:
                              "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        />
                      )
                    ) : (
                      (effectiveProfile.username?.[0] || "A").toUpperCase()
                    )}
                  </motion.div>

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
                        @{effectiveProfile.username}
                      </span>
                      {isVerified && <VerifiedBadgeSvg size={16} />}
                    </div>

                    <div className="d-flex align-items-center gap-1.5 flex-wrap mt-1">
                      <span
                        className="d-inline-block px-2.5 py-0.5 rounded-pill"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          fontSize: "0.68rem",
                          backgroundColor: activeMainRoleMeta.bg,
                          border: `1px solid ${activeMainRoleMeta.border}`,
                          color: activeMainRoleMeta.color,
                        }}
                      >
                        {activeMainRoleMeta.label}
                      </span>

                      <span
                        className="d-inline-block px-2.5 py-0.5 rounded-pill"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          fontSize: "0.68rem",
                          backgroundColor: activeSkillMeta.bg,
                          border: `1px solid ${activeSkillMeta.border}`,
                          color: activeSkillMeta.color,
                        }}
                      >
                        {activeSkillMeta.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2: Tombol Edit Profil & Keluar HANYA muncul untuk pemilik akun (bukan pengunjung) */}
                {isOwnProfile ? (
                  <div className="d-flex align-items-center gap-1.5 flex-shrink-0">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                      onClick={() => {
                        setEditing(!editing);
                        setShowAvatarEditor(false);
                        setShowBannerEditor(false);
                      }}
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

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={logout}
                      className="btn btn-sm btn-glass-subtle px-2.5 py-1 rounded-pill"
                      style={{
                        fontFamily: "var(--font-tommy-medium), sans-serif",
                        fontSize: "0.74rem",
                      }}
                    >
                      Keluar
                    </motion.button>
                  </div>
                ) : (
                  <Link
                    href="/profile"
                    className="btn btn-sm btn-glass-subtle px-3 py-1 rounded-pill"
                    style={{
                      fontFamily: "var(--font-tommy-medium), sans-serif",
                      fontSize: "0.72rem",
                    }}
                  >
                    Profil Saya
                  </Link>
                )}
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
                {effectiveProfile.bio ||
                  "Developer komunitas Anak Programmer Indonesia."}
              </p>

              {/* Tautan Aesthetic di Bawah Bio */}
              {canAddSocialLinks && shownLinks.length > 0 && (
                <div className="d-flex align-items-center gap-1.5 flex-wrap mb-3">
                  {shownLinks.map((item) => (
                    <motion.a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -1, scale: 1.02 }}
                      transition={{ duration: 0.2, ease: SMOOTH_EASE }}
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
                    </motion.a>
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

              {/* 2: Form Edit Profil HANYA bisa dibuka oleh pemilik profil */}
              <AnimatePresence initial={false}>
                {isOwnProfile && editing && (
                  <motion.form
                    key="profile-edit-form"
                    initial={{ opacity: 0, height: 0, y: -12, scale: 0.985 }}
                    animate={{ opacity: 1, height: "auto", y: 0, scale: 1 }}
                    exit={{ opacity: 0, height: 0, y: -12, scale: 0.985 }}
                    transition={{
                      height: { duration: 0.44, ease: SMOOTH_EASE },
                      opacity: { duration: 0.32, ease: SMOOTH_EASE },
                      y: { duration: 0.38, ease: SMOOTH_EASE },
                      scale: { duration: 0.38, ease: SMOOTH_EASE },
                    }}
                    onSubmit={handleSaveProfile}
                    className="mt-3 pt-3 border-top d-flex flex-column gap-3 overflow-hidden"
                    style={{ borderColor: "rgba(197, 160, 89, 0.16)" }}
                  >
                    {/* Upload Foto Profile + Zoom Out + Geser Kiri/Kanan/Atas/Bawah + Putar 360° */}
                    <div>
                      <label
                        className="form-label mb-1.5"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Upload Foto Profile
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
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                          onClick={() => avatarFileInputRef.current?.click()}
                          className="btn btn-sm btn-glass-subtle d-inline-flex align-items-center gap-1.5 px-3 py-1 rounded-pill"
                          style={{ fontSize: "0.72rem", color: "#f2ece1" }}
                        >
                          <UploadActionSvg size={14} />
                          <span>Upload Foto Profile</span>
                        </motion.button>

                        {avatarUrl && !showAvatarEditor && (
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                            onClick={() => setShowAvatarEditor(true)}
                            className="btn btn-sm btn-glass-subtle px-2.5 py-1 rounded-pill"
                            style={{ fontSize: "0.71rem", color: "#e6cfa1" }}
                          >
                            Atur Posisi, Zoom & Rotasi
                          </motion.button>
                        )}

                        {avatarUrl && (
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                            onClick={() => {
                              setAvatarUrl("");
                              setAvatarZoom(1);
                              setAvatarRotation(0);
                              setAvatarOffsetX(0);
                              setAvatarOffsetY(0);
                              setShowAvatarEditor(false);
                            }}
                            className="btn btn-sm d-inline-flex align-items-center gap-1.5 px-2.5 py-1 rounded-pill"
                            style={{
                              fontSize: "0.71rem",
                              backgroundColor: "rgba(220, 68, 68, 0.14)",
                              border: "1px solid rgba(235, 95, 95, 0.36)",
                              color: "#f28b8b",
                            }}
                          >
                            <DeleteTrashSvg size={14} />
                            <span>Hapus Foto Profile</span>
                          </motion.button>
                        )}
                      </div>

                      {canUploadAnimatedAvatar && (
                        <div
                          className="d-inline-flex align-items-center gap-1.5 mt-1.5"
                          style={{ fontSize: "0.68rem", color: "#e6cfa1" }}
                        >
                          <UploadInfoSvg size={13} />
                          <span>Anda bisa memakai video / GIF</span>
                        </div>
                      )}

                      <AnimatePresence initial={false}>
                        {avatarUrl && showAvatarEditor && (
                          <motion.div
                            key="avatar-adjust-panel"
                            initial={{ opacity: 0, height: 0, y: -6 }}
                            animate={{ opacity: 1, height: "auto", y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -6 }}
                            transition={{ duration: 0.34, ease: SMOOTH_EASE }}
                            className="mt-2 p-2.5 rounded-3 d-flex flex-column gap-2 overflow-hidden"
                            style={{
                              backgroundColor: "rgba(14, 12, 10, 0.68)",
                              border: "1px solid rgba(197, 160, 89, 0.26)",
                            }}
                          >
                            <div>
                              <div
                                className="d-flex justify-content-between mb-1"
                                style={{ fontSize: "0.7rem", color: "#e6cfa1" }}
                              >
                                <span>Zoom Out / In Foto Profile</span>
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
                                className="form-range api-gold-range"
                              />
                            </div>

                            <div className="row g-2">
                              <div className="col-6">
                                <div
                                  className="d-flex justify-content-between mb-1"
                                  style={{ fontSize: "0.68rem", color: "#e6cfa1" }}
                                >
                                  <span>Geser Kiri / Kanan</span>
                                  <span>{avatarOffsetX}%</span>
                                </div>
                                <input
                                  type="range"
                                  min={-50}
                                  max={50}
                                  step={1}
                                  value={avatarOffsetX}
                                  onChange={(e) =>
                                    setAvatarOffsetX(Number(e.target.value))
                                  }
                                  className="form-range api-gold-range"
                                />
                              </div>
                              <div className="col-6">
                                <div
                                  className="d-flex justify-content-between mb-1"
                                  style={{ fontSize: "0.68rem", color: "#e6cfa1" }}
                                >
                                  <span>Geser Atas / Bawah</span>
                                  <span>{avatarOffsetY}%</span>
                                </div>
                                <input
                                  type="range"
                                  min={-50}
                                  max={50}
                                  step={1}
                                  value={avatarOffsetY}
                                  onChange={(e) =>
                                    setAvatarOffsetY(Number(e.target.value))
                                  }
                                  className="form-range api-gold-range"
                                />
                              </div>
                            </div>

                            <div>
                              <div className="d-flex align-items-center justify-content-between mb-1">
                                <span
                                  style={{ fontSize: "0.7rem", color: "#e6cfa1" }}
                                >
                                  Putar 360° ({avatarRotation}°)
                                </span>
                                <motion.button
                                  type="button"
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.94, rotate: -35 }}
                                  transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                                  onClick={() => {
                                    setAvatarRotation(0);
                                    setAvatarOffsetX(0);
                                    setAvatarOffsetY(0);
                                    setAvatarZoom(1);
                                  }}
                                  title="Reset posisi & rotasi ke 0°"
                                  className="btn btn-sm d-inline-flex align-items-center gap-1 px-2 py-0.5 rounded-pill"
                                  style={{
                                    fontSize: "0.68rem",
                                    background:
                                      "linear-gradient(180deg, rgba(226, 194, 125, 0.28) 0%, rgba(197, 160, 89, 0.16) 100%)",
                                    border: "1px solid rgba(235, 203, 134, 0.44)",
                                    color: "#f6e7c4",
                                  }}
                                >
                                  <ResetRotateSvg />
                                  <span>0°</span>
                                </motion.button>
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
                                className="form-range api-gold-range"
                              />
                            </div>

                            <div className="d-flex justify-content-end">
                              <motion.button
                                type="button"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.96 }}
                                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                                onClick={() => setShowAvatarEditor(false)}
                                className="btn btn-sm px-3 py-0.5 rounded-pill"
                                style={{
                                  fontSize: "0.7rem",
                                  background:
                                    "linear-gradient(180deg, rgba(226, 194, 125, 0.32) 0%, rgba(197, 160, 89, 0.18) 100%)",
                                  border: "1px solid rgba(235, 203, 134, 0.46)",
                                  color: "#f6e7c4",
                                }}
                              >
                                Selesai
                              </motion.button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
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

                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Role
                      </label>
                      <div className="d-flex gap-1.5 flex-wrap">
                        {DISCORD_MAIN_ROLES.map((r) => {
                          const unlockedInDiscord =
                            availableDiscordMainRoles.some(
                              (item) => item.id === r.id
                            );
                          const active = role === r.id;
                          return (
                            <motion.button
                              key={r.id}
                              type="button"
                              whileHover={
                                unlockedInDiscord ? { scale: 1.03 } : undefined
                              }
                              whileTap={
                                unlockedInDiscord ? { scale: 0.96 } : undefined
                              }
                              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                              disabled={!unlockedInDiscord}
                              onClick={() => setRole(r.id)}
                              className="btn btn-sm px-2.5 py-1 rounded-pill"
                              style={{
                                fontSize: "0.7rem",
                                backgroundColor: active
                                  ? r.bg
                                  : "rgba(24, 21, 18, 0.72)",
                                border: `1px solid ${
                                  active ? r.border : "rgba(197, 160, 89, 0.2)"
                                }`,
                                color: active ? r.color : "#9d958b",
                                opacity: unlockedInDiscord ? 1 : 0.45,
                              }}
                            >
                              {r.label}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Keahlian
                      </label>
                      <div className="d-flex gap-1.5 flex-wrap">
                        {skillOptions.map((skill) => {
                          const active = badgeTag === skill.label;
                          return (
                            <motion.button
                              key={skill.label}
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.96 }}
                              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                              onClick={() => setBadgeTag(skill.label)}
                              className="btn btn-sm px-2.5 py-1 rounded-pill"
                              style={{
                                fontSize: "0.7rem",
                                backgroundColor: active
                                  ? skill.bg
                                  : "rgba(24, 21, 18, 0.72)",
                                border: `1px solid ${
                                  active
                                    ? skill.border
                                    : "rgba(197, 160, 89, 0.2)"
                                }`,
                                color: active ? skill.color : "#9d958b",
                              }}
                            >
                              {skill.label}
                            </motion.button>
                          );
                        })}
                      </div>
                      <div
                        className="mt-1"
                        style={{ fontSize: "0.66rem", color: "#8c847a" }}
                      >
                        {isDiscordJoined && detectedDiscordSkills.length > 0
                          ? "Terdeteksi otomatis dari role Discord kamu."
                          : "Belum terhubung Discord — pilih keahlian sesuai role server."}
                      </div>
                    </div>

                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Font
                      </label>
                      <div className="d-flex gap-1.5 flex-wrap align-items-center">
                        {DEFAULT_FONT_OPTIONS.map((opt) => (
                          <motion.button
                            key={opt.id}
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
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
                          </motion.button>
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
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.96 }}
                              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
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
                            </motion.button>
                          </>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Banner Default
                      </label>
                      <div className="d-flex gap-1.5 flex-wrap">
                        {BANNER_DEFAULT_OPTIONS.map((opt) => {
                          const active = bannerAnimationType === opt.id;
                          return (
                            <motion.button
                              key={opt.id}
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.96 }}
                              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                              onClick={() => setBannerAnimationType(opt.id)}
                              className="btn btn-sm px-3 py-1 rounded-pill"
                              style={{
                                fontSize: "0.7rem",
                                background: opt.bg,
                                border: active
                                  ? "1px solid rgba(235, 203, 134, 0.75)"
                                  : "1px solid rgba(197, 160, 89, 0.26)",
                                boxShadow: active
                                  ? "inset 0 1px 0 rgba(255, 245, 220, 0.28)"
                                  : "none",
                                color: active ? "#f6e7c4" : "#cfc7ba",
                              }}
                            >
                              {opt.label}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 3: Custom Banner dengan Geser Kiri/Kanan/Atas/Bawah & Zoom Out disamakan dengan PP */}
                    <div>
                      <label
                        className="form-label mb-1"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        Custom Banner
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
                        <motion.button
                          type="button"
                          whileHover={
                            canUploadCustomBanner ? { scale: 1.03 } : undefined
                          }
                          whileTap={
                            canUploadCustomBanner ? { scale: 0.96 } : undefined
                          }
                          transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                          disabled={!canUploadCustomBanner}
                          onClick={() => bannerFileInputRef.current?.click()}
                          className="btn btn-sm btn-glass-subtle d-inline-flex align-items-center gap-1.5 px-3 py-1 rounded-pill"
                          style={{ fontSize: "0.72rem", color: "#f2ece1" }}
                        >
                          <UploadActionSvg size={14} />
                          <span>Upload Custom Banner</span>
                        </motion.button>

                        {canUploadCustomBanner &&
                          customBannerUrl &&
                          !showBannerEditor && (
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.96 }}
                              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                              onClick={() => setShowBannerEditor(true)}
                              className="btn btn-sm btn-glass-subtle px-2.5 py-1 rounded-pill"
                              style={{ fontSize: "0.71rem", color: "#e6cfa1" }}
                            >
                              Atur Posisi & Zoom
                            </motion.button>
                          )}

                        {canUploadCustomBanner && customBannerUrl && (
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                            onClick={() => {
                              setCustomBannerUrl("");
                              setBannerMediaDuration(0);
                              setBannerClipStart(0);
                              setBannerZoom(1);
                              setBannerOffsetX(0);
                              setBannerOffsetY(0);
                              setShowBannerEditor(false);
                            }}
                            className="btn btn-sm d-inline-flex align-items-center gap-1.5 px-2.5 py-1 rounded-pill"
                            style={{
                              fontSize: "0.71rem",
                              backgroundColor: "rgba(220, 68, 68, 0.14)",
                              border: "1px solid rgba(235, 95, 95, 0.36)",
                              color: "#f28b8b",
                            }}
                          >
                            <DeleteTrashSvg size={14} />
                            <span>Hapus Custom Banner</span>
                          </motion.button>
                        )}
                      </div>

                      {canUploadCustomBanner && (
                        <div
                          className="d-inline-flex align-items-center gap-1.5 mt-1.5"
                          style={{ fontSize: "0.68rem", color: "#e6cfa1" }}
                        >
                          <UploadInfoSvg size={13} />
                          <span>Anda bisa upload GIF dan video</span>
                        </div>
                      )}

                      <AnimatePresence initial={false}>
                        {canUploadCustomBanner &&
                          customBannerUrl &&
                          showBannerEditor && (
                            <motion.div
                              key="banner-adjust-panel"
                              initial={{ opacity: 0, height: 0, y: -6 }}
                              animate={{ opacity: 1, height: "auto", y: 0 }}
                              exit={{ opacity: 0, height: 0, y: -6 }}
                              transition={{ duration: 0.34, ease: SMOOTH_EASE }}
                              className="mt-2 p-2.5 rounded-3 d-flex flex-column gap-2 overflow-hidden"
                              style={{
                                backgroundColor: "rgba(14, 12, 10, 0.68)",
                                border: "1px solid rgba(197, 160, 89, 0.26)",
                              }}
                            >
                              <div>
                                <div
                                  className="d-flex justify-content-between mb-1"
                                  style={{ fontSize: "0.7rem", color: "#e6cfa1" }}
                                >
                                  <span>Zoom Out / In Banner</span>
                                  <span>{Math.round(bannerZoom * 100)}%</span>
                                </div>
                                <input
                                  type="range"
                                  min={0.5}
                                  max={1.5}
                                  step={0.02}
                                  value={bannerZoom}
                                  onChange={(e) =>
                                    setBannerZoom(Number(e.target.value))
                                  }
                                  className="form-range api-gold-range"
                                />
                              </div>

                              <div className="row g-2">
                                <div className="col-6">
                                  <div
                                    className="d-flex justify-content-between mb-1"
                                    style={{
                                      fontSize: "0.68rem",
                                      color: "#e6cfa1",
                                    }}
                                  >
                                    <span>Geser Kiri / Kanan</span>
                                    <span>{bannerOffsetX}%</span>
                                  </div>
                                  <input
                                    type="range"
                                    min={-50}
                                    max={50}
                                    step={1}
                                    value={bannerOffsetX}
                                    onChange={(e) =>
                                      setBannerOffsetX(Number(e.target.value))
                                    }
                                    className="form-range api-gold-range"
                                  />
                                </div>
                                <div className="col-6">
                                  <div
                                    className="d-flex justify-content-between mb-1"
                                    style={{
                                      fontSize: "0.68rem",
                                      color: "#e6cfa1",
                                    }}
                                  >
                                    <span>Geser Atas / Bawah</span>
                                    <span>{bannerOffsetY}%</span>
                                  </div>
                                  <input
                                    type="range"
                                    min={-50}
                                    max={50}
                                    step={1}
                                    value={bannerOffsetY}
                                    onChange={(e) =>
                                      setBannerOffsetY(Number(e.target.value))
                                    }
                                    className="form-range api-gold-range"
                                  />
                                </div>
                              </div>

                              <div className="d-flex justify-content-between align-items-center">
                                <motion.button
                                  type="button"
                                  whileHover={{ scale: 1.04 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => {
                                    setBannerZoom(1);
                                    setBannerOffsetX(0);
                                    setBannerOffsetY(0);
                                  }}
                                  className="btn btn-sm d-inline-flex align-items-center gap-1 px-2 py-0.5 rounded-pill"
                                  style={{
                                    fontSize: "0.68rem",
                                    backgroundColor: "rgba(197, 160, 89, 0.14)",
                                    border: "1px solid rgba(197, 160, 89, 0.3)",
                                    color: "#e6cfa1",
                                  }}
                                >
                                  <ResetRotateSvg />
                                  <span>Reset Posisi</span>
                                </motion.button>

                                <motion.button
                                  type="button"
                                  whileHover={{ scale: 1.03 }}
                                  whileTap={{ scale: 0.96 }}
                                  onClick={() => setShowBannerEditor(false)}
                                  className="btn btn-sm px-3 py-0.5 rounded-pill"
                                  style={{
                                    fontSize: "0.7rem",
                                    background:
                                      "linear-gradient(180deg, rgba(226, 194, 125, 0.32) 0%, rgba(197, 160, 89, 0.18) 100%)",
                                    border: "1px solid rgba(235, 203, 134, 0.46)",
                                    color: "#f6e7c4",
                                  }}
                                >
                                  Selesai
                                </motion.button>
                              </div>
                            </motion.div>
                          )}
                      </AnimatePresence>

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
                            className="form-range api-gold-range"
                          />
                        </div>
                      )}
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

                    <div>
                      <label
                        className="form-label mb-1.5 d-flex align-items-center gap-1.5"
                        style={{ fontSize: "0.74rem", color: "#c5a059" }}
                      >
                        <LinkChainSvg size={14} />
                        <span>Tautan Anda</span>
                      </label>

                      <div className="d-flex flex-column gap-2">
                        <input
                          type="text"
                          disabled={!canAddSocialLinks}
                          value={newLinkUrl}
                          onChange={(e) => setNewLinkUrl(e.target.value)}
                          placeholder="https://tautankamu"
                          className="form-control form-control-sm"
                          style={{
                            background: "rgba(14, 12, 10, 0.72)",
                            borderColor: "rgba(197, 160, 89, 0.24)",
                            color: "#f2ece1",
                          }}
                        />

                        <div className="d-flex align-items-center gap-1.5 flex-wrap">
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                            disabled={!canAddSocialLinks}
                            onClick={() => setNewLinkCategory("social")}
                            className="btn btn-sm px-3 py-1 rounded-pill"
                            style={{
                              fontSize: "0.7rem",
                              backgroundColor:
                                newLinkCategory === "social"
                                  ? "rgba(197, 160, 89, 0.24)"
                                  : "rgba(28, 25, 21, 0.75)",
                              border: "1px solid rgba(197, 160, 89, 0.34)",
                              color:
                                newLinkCategory === "social"
                                  ? "#f0d08a"
                                  : "#9d958b",
                            }}
                          >
                            Sosial Media
                          </motion.button>

                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                            disabled={!canAddSocialLinks}
                            onClick={() => setNewLinkCategory("website")}
                            className="btn btn-sm px-3 py-1 rounded-pill"
                            style={{
                              fontSize: "0.7rem",
                              backgroundColor:
                                newLinkCategory === "website"
                                  ? "rgba(197, 160, 89, 0.24)"
                                  : "rgba(28, 25, 21, 0.75)",
                              border: "1px solid rgba(197, 160, 89, 0.34)",
                              color:
                                newLinkCategory === "website"
                                  ? "#f0d08a"
                                  : "#9d958b",
                            }}
                          >
                            Website
                          </motion.button>

                          {canAddSocialLinks && newLinkCategory === "website" && (
                            <>
                              <input
                                ref={linkLogoInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleLinkLogoUpload}
                                className="d-none"
                              />
                              <motion.button
                                type="button"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.96 }}
                                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                                onClick={() =>
                                  linkLogoInputRef.current?.click()
                                }
                                className="btn btn-sm btn-glass-subtle px-2.5 py-1 rounded-pill"
                                style={{ fontSize: "0.7rem", color: "#e6cfa1" }}
                              >
                                {newLinkCustomLogo
                                  ? "Ganti Logo Website"
                                  : "Upload Logo Website"}
                              </motion.button>
                            </>
                          )}
                        </div>

                        {canAddSocialLinks && newLinkUrl.trim() && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                            className="d-flex align-items-center justify-content-between gap-2 flex-wrap px-2.5 py-1.5 rounded-3"
                            style={{
                              backgroundColor: "rgba(14, 12, 10, 0.55)",
                              border: "1px solid rgba(197, 160, 89, 0.2)",
                            }}
                          >
                            <div className="d-flex align-items-center gap-1.5 flex-wrap">
                              <span
                                className="d-inline-flex align-items-center gap-1.5 px-2 py-0.5 rounded-pill"
                                style={{
                                  fontSize: "0.7rem",
                                  backgroundColor:
                                    newLinkCategory === "website" &&
                                    newLinkCustomLogo
                                      ? "transparent"
                                      : "rgba(197, 160, 89, 0.14)",
                                  color: "#e6cfa1",
                                }}
                              >
                                <SocialPlatformLogo
                                  link={{
                                    url: newLinkUrl,
                                    category: newLinkCategory,
                                    customLogo: newLinkCustomLogo,
                                    isSquareLogo: newLinkIsSquare,
                                    logoFilter: newLinkFilter,
                                  }}
                                />
                                <span>
                                  {newLinkCategory === "website"
                                    ? "Website"
                                    : detectedDraftPlatform.label}
                                </span>
                              </span>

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

                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.96 }}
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
                            </motion.button>
                          </motion.div>
                        )}

                        {socialLinks.length > 0 && (
                          <div className="d-flex gap-1.5 flex-wrap mt-0.5">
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
                                    color: "#f28b8b",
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
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setShowAvatarEditor(false);
                          setShowBannerEditor(false);
                          setEditing(false);
                        }}
                        className="btn btn-sm btn-glass-subtle px-3 rounded-pill"
                      >
                        Batal
                      </motion.button>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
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
                      </motion.button>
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
