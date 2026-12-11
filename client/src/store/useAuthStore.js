
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "../lib/supabaseClient";

export const INITIAL_SHOWCASE_PROJECTS = [];

const mapRowToProject = (row) => ({
  id: row.id,
  userId: row.user_id,
  title: row.title,
  author: row.author_name,
  desc: row.description,
  stack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
  bannerUrl: row.banner_url || "",
  demoUrl: row.demo_url || "",
  applause: row.appreciations ?? 0,
  replies: [],
  isNew: false,
});

const mapRowToFeedPost = (row) => ({
  id: row.id,
  userId: row.user_id,
  author: row.author_name,
  avatar: row.author_avatar || "",
  category: row.category || "Diskusi Tech",
  tag: row.category || "Diskusi Tech",
  title: row.title || "",
  content: row.content,
  snippet: row.content,
  code: row.code_snippet || "",
  imageUrl: row.image_url || "",
  upvotes: row.upvotes ?? 0,
  replies: [],
  timeAgo: "Baru saja",
  createdAt: row.created_at,
});

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      projects: [],
      likedProjectIds: [],
      feedPosts: [],
      memberProfiles: {},
      isRealtimeReady: false,

      // Mengambil data asli & menyalakan sinkronisasi Realtime Supabase
      initRealtimeData: async () => {
        const [{ data: postsData }, { data: worksData }] = await Promise.all([
          supabase
            .from("posts")
            .select("*")
            .order("created_at", { ascending: false }),
          supabase
            .from("works")
            .select("*")
            .order("appreciations", { ascending: false }),
        ]);

        set({
          feedPosts: (postsData || []).map(mapRowToFeedPost),
          projects: (worksData || []).map(mapRowToProject),
        });

        if (get().isRealtimeReady) return;
        set({ isRealtimeReady: true });

        supabase
          .channel("api-community-realtime")
          .on(
            "postgres_changes",
            { event: "*", schema: "public", table: "posts" },
            (payload) => {
              if (payload.eventType === "INSERT") {
                const newPost = mapRowToFeedPost(payload.new);
                set((state) => ({
                  feedPosts: state.feedPosts.some((p) => p.id === newPost.id)
                    ? state.feedPosts
                    : [newPost, ...state.feedPosts],
                }));
              } else if (payload.eventType === "DELETE") {
                set((state) => ({
                  feedPosts: state.feedPosts.filter((p) => p.id !== payload.old.id),
                }));
              } else if (payload.eventType === "UPDATE") {
                const updated = mapRowToFeedPost(payload.new);
                set((state) => ({
                  feedPosts: state.feedPosts.map((p) =>
                    p.id === updated.id ? { ...p, ...updated } : p
                  ),
                }));
              }
            }
          )
          .on(
            "postgres_changes",
            { event: "*", schema: "public", table: "works" },
            (payload) => {
              if (payload.eventType === "INSERT") {
                const newWork = mapRowToProject(payload.new);
                set((state) => ({
                  projects: state.projects.some((w) => w.id === newWork.id)
                    ? state.projects
                    : [newWork, ...state.projects],
                }));
              } else if (payload.eventType === "DELETE") {
                set((state) => ({
                  projects: state.projects.filter((w) => w.id !== payload.old.id),
                }));
              } else if (payload.eventType === "UPDATE") {
                const updated = mapRowToProject(payload.new);
                set((state) => ({
                  projects: state.projects.map((w) =>
                    w.id === updated.id ? { ...w, ...updated } : w
                  ),
                }));
              }
            }
          )
          .subscribe();
      },

      loginDemo: ({
        id,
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
            ...state.user,
            id: id || state.user?.id || null,
            username: username || state.user?.username || email?.split("@")[0] || "member",
            email: email || state.user?.email || "",
            bio:
              bio !== undefined
                ? bio
                : state.user?.bio || "Member komunitas Anak Programmer Indonesia.",
            role: role !== undefined ? role : state.user?.role || "Programmer",
            badgeTag:
              badgeTag !== undefined ? badgeTag : state.user?.badgeTag || "Member",
            verified:
              verified !== undefined ? Boolean(verified) : state.user?.verified ?? true,
            followersCount:
              followersCount !== undefined
                ? Number(followersCount)
                : state.user?.followersCount ?? 0,
            appreciationCount:
              appreciationCount !== undefined
                ? Number(appreciationCount)
                : state.user?.appreciationCount ?? 0,
            websiteVisitsCount:
              websiteVisitsCount !== undefined
                ? Number(websiteVisitsCount)
                : state.user?.websiteVisitsCount ?? 0,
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
          };
          return { user: updatedUser, token: "supabase-session" };
        }),

      logout: async () => {
        await supabase.auth.signOut();
        set({ user: null, token: null });
      },

      setProjects: (updater) =>
        set((state) => ({
          projects:
            typeof updater === "function" ? updater(state.projects) : updater,
        })),

      // Tambah Karya baru langsung ke Supabase
      addProject: async (project) => {
        const { data: authData } = await supabase.auth.getUser();
        const userId = authData?.user?.id || get().user?.id;
        if (!userId) return;

        const { data, error } = await supabase
          .from("works")
          .insert({
            user_id: userId,
            author_name: project.author || get().user?.username || "member",
            title: project.title,
            description: project.desc || project.description || "",
            demo_url: project.demoUrl || "",
            tech_stack: project.stack || [],
          })
          .select()
          .single();

        if (!error && data) {
          const mapped = mapRowToProject(data);
          set((state) => ({
            projects: state.projects.some((w) => w.id === mapped.id)
              ? state.projects
              : [mapped, ...state.projects],
          }));
        }
      },

      // Hapus Karya milik sendiri dari Supabase
      deleteProject: async (id) => {
        const { error } = await supabase.from("works").delete().eq("id", id);
        if (!error) {
          set((state) => ({
            projects: state.projects.filter((p) => p.id !== id),
          }));
        }
      },

      toggleProjectLike: async (id) => {
        const state = get();
        const liked = state.likedProjectIds.includes(id);
        const target = state.projects.find((p) => p.id === id);
        if (!target) return;

        const nextApplause = Math.max(0, (target.applause || 0) + (liked ? -1 : 1));
        set({
          likedProjectIds: liked
            ? state.likedProjectIds.filter((x) => x !== id)
            : [...state.likedProjectIds, id],
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, applause: nextApplause } : p
          ),
        });

        await supabase
          .from("works")
          .update({ appreciations: nextApplause })
          .eq("id", id);
      },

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

      // Tambah Postingan Feed / Forum langsung ke Supabase
      addFeedPost: async (post) => {
        const { data: authData } = await supabase.auth.getUser();
        const userId = authData?.user?.id || get().user?.id;
        if (!userId) return;

        const { data, error } = await supabase
          .from("posts")
          .insert({
            user_id: userId,
            author_name: post.author || get().user?.username || "member",
            category: post.category || post.tag || "Diskusi Tech",
            title: post.title || null,
            content: post.content || post.snippet || "",
            code_snippet: post.code || null,
            image_url: post.imageUrl || null,
          })
          .select()
          .single();

        if (!error && data) {
          const mapped = mapRowToFeedPost(data);
          set((state) => ({
            feedPosts: state.feedPosts.some((p) => p.id === mapped.id)
              ? state.feedPosts
              : [mapped, ...state.feedPosts],
          }));
        }
      },

      // Hapus Postingan Feed / Forum milik sendiri dari Supabase
      deleteFeedPost: async (id) => {
        const { error } = await supabase.from("posts").delete().eq("id", id);
        if (!error) {
          set((state) => ({
            feedPosts: state.feedPosts.filter((p) => p.id !== id),
          }));
        }
      },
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
