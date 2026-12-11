import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_THREADS } from "../data/threads";

export const INITIAL_SHOWCASE_PROJECTS = [
  {
    id: "p1",
    title: "eMotion / Loopin Project",
    author: "jason_franklin",
    desc: "Platform komunitas dan streaming terpadu dengan ruang Circle, Reels, dan pemutar musik tersinkronisasi.",
    stack: ["Next.js", "Node.js", "MongoDB"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 48,
    replies: [
      { id: "r1", author: "rizky_dev", text: "UI glassmorphism-nya halus banget bang!" },
    ],
    isNew: false,
  },
  {
    id: "p2",
    title: "Bot Guard WhatsApp API",
    author: "apigroup_official",
    desc: "Otomasi moderasi grup developer berbasis Baileys & PM2 yang ringan dijalankan langsung di Termux.",
    stack: ["Node.js", "Baileys", "Termux"],
    bannerUrl: "",
    demoUrl: "https://discord.gg/7A4ctyYt",
    applause: 41,
    replies: [],
    isNew: false,
  },
  {
    id: "p3",
    title: "Termux Node Deploy CLI",
    author: "anak_termux",
    desc: "CLI ringan untuk auto-build, cek log PM2, dan push proyek Next.js langsung dari terminal Android.",
    stack: ["Node.js", "Bash", "Termux"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 36,
    replies: [],
    isNew: false,
  },
  {
    id: "p4",
    title: "Nusantara UI Kit Dark",
    author: "nadia_ixa",
    desc: "Komponen React & Tailwind CSS bertema dark-glass editorial dengan tipografi lokal Indonesia.",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 33,
    replies: [],
    isNew: false,
  },
  {
    id: "p5",
    title: "CORS & JWT Debugger Web",
    author: "rizky_dev",
    desc: "Alat uji header CORS, preflight OPTIONS, dan inspeksi payload JWT secara instan di browser.",
    stack: ["Next.js", "TypeScript", "Express.js"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 29,
    replies: [],
    isNew: false,
  },
  {
    id: "p6",
    title: "IndoDev Markdown Notes",
    author: "fajar_code",
    desc: "Aplikasi catatan ngoding offline-first dengan syntax highlighter dan ekspor cepat ke Gist.",
    stack: ["Vue.js", "Vite", "SQLite"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 25,
    replies: [],
    isNew: false,
  },
  {
    id: "p7",
    title: "Webhook Relay Tunnel",
    author: "dimas_net",
    desc: "Penerus webhook lokal untuk testing bot WhatsApp dan payment gateway tanpa IP publik.",
    stack: ["Go", "Docker", "Cloudflare"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 19,
    replies: [],
    isNew: false,
  },
  {
    id: "p8",
    title: "Supabase Schema Visualizer",
    author: "salsa_db",
    desc: "Visualisasi relasi tabel PostgreSQL dan generator RLS policy otomatis untuk proyek fullstack.",
    stack: ["PostgreSQL", "Supabase", "React"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 18,
    replies: [],
    isNew: false,
  },
  {
    id: "p9",
    title: "Pixel Icon Forge",
    author: "rehan_ui",
    desc: "Editor ikon pixel-art 24x24 berbasis kanvas web yang langsung menghasilkan kode SVG bersih.",
    stack: ["JavaScript", "HTML5", "CSS3"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 16,
    replies: [],
    isNew: false,
  },
  {
    id: "p10",
    title: "API Rate-Limit Guard",
    author: "bagas_sec",
    desc: "Middleware ringan berbasis Redis untuk melindungi endpoint REST API dari spam request.",
    stack: ["Node.js", "Redis", "Nginx"],
    bannerUrl: "",
    demoUrl: "https://api-community-web.vercel.app",
    applause: 14,
    replies: [],
    isNew: false,
  },
];

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      projects: INITIAL_SHOWCASE_PROJECTS,
      likedProjectIds: [],
      feedPosts: INITIAL_THREADS,
      memberProfiles: {},
      loginDemo: ({
        username,
        email,
        bio,
        role,
        verified,
        badgeTag,
        followersCount,
        appreciationCount,
        websiteVisitsCount,
        customFontStyle,
        bannerAnimationType,
        customBannerUrl,
      }) =>
        set((state) => {
        const updatedUser = {
          user: {
            ...state.user,
            username: username || state.user?.username || email.split("@")[0],
            email: email || state.user?.email || "member@apicommunity.id",
            bio:
              bio !== undefined
                ? bio
                : state.user?.bio ||
                  "Full-stack web developer & pegiat komunitas Anak Programmer Indonesia.",
            role:
              role !== undefined
                ? role
                : state.user?.role || "Programmer",
            badgeTag:
              badgeTag !== undefined
                ? badgeTag
                : state.user?.badgeTag || "Core Contributor",
            verified:
              verified !== undefined
                ? Boolean(verified)
                : state.user?.verified ?? true,
            followersCount:
              followersCount !== undefined
                ? Number(followersCount)
                : state.user?.followersCount ?? 10500,
            appreciationCount:
              appreciationCount !== undefined
                ? Number(appreciationCount)
                : state.user?.appreciationCount ?? 342,
            websiteVisitsCount:
              websiteVisitsCount !== undefined
                ? Number(websiteVisitsCount)
                : state.user?.websiteVisitsCount ?? 1280,
            customFontStyle:
              customFontStyle !== undefined
                ? customFontStyle
                : state.user?.customFontStyle || "luxury",
            bannerAnimationType:
              bannerAnimationType !== undefined
                ? bannerAnimationType
                : state.user?.bannerAnimationType || "aurora",
            customBannerUrl:
              customBannerUrl !== undefined
                ? customBannerUrl
                : state.user?.customBannerUrl || "",
          },
          token: "demo-jwt-token",
        };
      }),
      logout: () => set({ user: null, token: null }),
      setProjects: (updater) =>
        set((state) => ({
          projects:
            typeof updater === "function" ? updater(state.projects) : updater,
        })),
      toggleProjectLike: (id) =>
        set((state) => {
          const liked = state.likedProjectIds.includes(id);
          return {
            likedProjectIds: liked
              ? state.likedProjectIds.filter((x) => x !== id)
              : [...state.likedProjectIds, id],
            projects: state.projects.map((p) =>
              p.id === id
                ? { ...p, applause: p.applause + (liked ? -1 : 1) }
                : p
            ),
          };
        }),
      incrementWebsiteVisit: (id) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                websiteVisitsCount: (state.user.websiteVisitsCount ?? 0) + 1,
              }
            : null,
          projects: id
            ? state.projects.map((p) =>
                p.id === id ? { ...p, visits: (p.visits || 0) + 1 } : p
              )
            : state.projects,
        })),
      addFeedPost: (post) =>
        set((state) => ({
          feedPosts: [post, ...state.feedPosts],
        })),
    }),
    {
      name: "api-community-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        likedProjectIds: state.likedProjectIds,
        memberProfiles: state.memberProfiles,
      }),
    }
  )
);
