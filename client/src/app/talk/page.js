"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { Trash } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";
import { useAuthStore } from "@/store/useAuthStore";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const NAV_SPRING = { type: "spring", stiffness: 450, damping: 28, mass: 0.85 };

const TAG_OPTIONS = [
  "Bug & Error",
  "Workflow",
  "Diskusi Tech",
  "Tips & Trik",
  "Karya API",
];

const getTagStyle = (tag) => {
  switch (tag) {
    case "Bug & Error":
      return {
        backgroundColor: "rgba(185, 62, 62, 0.24)",
        borderColor: "rgba(235, 95, 95, 0.45)",
        color: "#ffb5b5",
      };
    case "Workflow":
      return {
        backgroundColor: "rgba(56, 138, 92, 0.24)",
        borderColor: "rgba(95, 205, 142, 0.45)",
        color: "#aef6ca",
      };
    case "Diskusi Tech":
      return {
        backgroundColor: "rgba(197, 160, 89, 0.22)",
        borderColor: "rgba(197, 160, 89, 0.45)",
        color: "#e6cfa1",
      };
    case "Tips & Trik":
      return {
        backgroundColor: "rgba(62, 136, 185, 0.24)",
        borderColor: "rgba(103, 179, 245, 0.45)",
        color: "#b5e0ff",
      };
    default:
      return {
        backgroundColor: "rgba(136, 86, 156, 0.24)",
        borderColor: "rgba(176, 120, 200, 0.45)",
        color: "#dcbeff",
      };
  }
};

const AddTalkSvg = ({ size = 16, active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#090807" : "currentColor"}
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v8" />
    <path d="M8 12h8" />
  </svg>
);

const CopyLinkSvg = ({ size = 15, active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#f0d08a" : "currentColor"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const PasteSvg = ({ size = 15, active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#f0d08a" : "currentColor"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" />
  </svg>
);

const SearchIconSvg = ({ size = 15, active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#090807" : "currentColor"}
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const JoinRoomSvg = ({ size = 15, active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#090807" : "currentColor"}
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <polyline points="10 17 15 12 10 7" />
    <line x1="15" y1="12" x2="3" y2="12" />
  </svg>
);

const BackArrowSvg = ({ size = 15, active = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? "#f0d08a" : "currentColor"}
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 12H5" />
    <path d="m12 19-7-7 7-7" />
  </svg>
);

const SendPlaneSvg = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#16120e"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22l-4-9-9-4 20-7z" />
  </svg>
);

const UserAvatar = ({ username = "member_api", avatarUrl = "", isSelf = false }) => {
  const initial = String(username || "U").charAt(0).toUpperCase();
  return (
    <span
      className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 overflow-hidden"
      style={{
        width: "22px",
        height: "22px",
        backgroundColor: isSelf
          ? "rgba(197, 160, 89, 0.38)"
          : "rgba(95, 135, 185, 0.36)",
        border: isSelf
          ? "1px solid rgba(235, 198, 118, 0.6)"
          : "1px solid rgba(150, 185, 225, 0.55)",
        color: isSelf ? "#f0d08a" : "#efe2f3",
        fontFamily: "var(--font-tommy-extra), sans-serif",
        fontSize: "0.66rem",
      }}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={username}
          className="w-100 h-100 object-fit-cover"
        />
      ) : (
        initial
      )}
    </span>
  );
};

const SwipeableOtherBubble = ({ msg, onReply, disabled, children }) => {
  const controls = useAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={controls}
      drag={!disabled ? "x" : false}
      dragConstraints={{ left: 0, right: 72 }}
      dragElastic={0.25}
      dragSnapToOrigin
      dragTransition={{ bounceStiffness: 900, bounceDamping: 40 }}
      onDragEnd={async (_, info) => {
        if (info.offset.x > 34) {
          onReply({ id: msg.id, sender: msg.sender, text: msg.text });
        }
        await controls.start({
          x: 0,
          scale: 1,
          opacity: 1,
          transition: { duration: 0.14, ease: "easeOut" },
        });
      }}
      className="d-flex flex-column align-items-start"
      style={{
        width: "fit-content",
        maxWidth: "82%",
        cursor: !disabled ? "grab" : "default",
      }}
    >
      {children}
    </motion.div>
  );
};

const formatClockTime = (isoString) => {
  if (!isoString) {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const mapDbGroup = (row) => ({
  id: row.id,
  creatorId: row.creator_id,
  name: row.title,
  topic: row.description || "",
  tag: row.category || "Diskusi Tech",
  code: row.invite_code || row.id,
  createdAt: row.created_at,
});

const mapDbMessage = (row) => ({
  id: row.id,
  groupId: row.group_id,
  userId: row.user_id,
  sender: row.sender_name,
  text: row.content,
  replyToId: row.reply_to_id || null,
  time: formatClockTime(row.created_at),
  createdAt: row.created_at,
});

export default function TalkPage() {
  const { user } = useAuthStore();
  const currentUsername = user?.username || "member_api";
  const currentAvatar = user?.avatar || user?.avatarUrl || "";

  const [groupName, setGroupName] = useState("");
  const [topic, setTopic] = useState("");
  const [selectedTag, setSelectedTag] = useState("Bug & Error");
  const [nameError, setNameError] = useState(false);
  const [shakeTick, setShakeTick] = useState(0);
  const [addClicked, setAddClicked] = useState(false);
  const [backClicked, setBackClicked] = useState(false);
  const errorTimerRef = useRef(null);

  const [groups, setGroups] = useState([]);
  const [messagesByGroup, setMessagesByGroup] = useState({});
  const [loadingGroups, setLoadingGroups] = useState(true);

  const [linkInput, setLinkInput] = useState("");
  const [pasteActive, setPasteActive] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [foundGroup, setFoundGroup] = useState(null);
  const [searchNotFound, setSearchNotFound] = useState(false);
  const [joiningRoomId, setJoiningRoomId] = useState(null);

  const [activeRoomId, setActiveRoomId] = useState(null);
  const [viewMode, setViewMode] = useState("list");
  const [chatInput, setChatInput] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    return () => {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, []);

  // 1. Ambil daftar Talk Grup & aktifkan Realtime listener
  useEffect(() => {
    if (!supabase) return;

    const loadGroups = async () => {
      setLoadingGroups(true);
      const { data } = await supabase
        .from("talk_groups")
        .select("*")
        .order("created_at", { ascending: false });

      const mapped = (data || []).map(mapDbGroup);
      setGroups(mapped);
      setLoadingGroups(false);

      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const roomParam = params.get("room");
        if (roomParam) {
          const matched = mapped.find((g) => g.code === roomParam);
          if (matched) {
            setActiveRoomId(matched.id);
            setViewMode("room");
          }
        }
      }
    };

    loadGroups();

    const groupChannel = supabase
      .channel("talk-groups-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "talk_groups" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const added = mapDbGroup(payload.new);
            setGroups((prev) =>
              prev.some((g) => g.id === added.id) ? prev : [added, ...prev]
            );
          } else if (payload.eventType === "DELETE") {
            setGroups((prev) => prev.filter((g) => g.id !== payload.old.id));
            setActiveRoomId((prev) => (prev === payload.old.id ? null : prev));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(groupChannel);
    };
  }, []);

  // 2. Ambil pesan untuk ruang aktif & dengarkan pesan baru / terhapus secara Realtime
  useEffect(() => {
    if (!supabase || !activeRoomId) return;

    const loadMessages = async () => {
      const { data } = await supabase
        .from("talk_messages")
        .select("*")
        .eq("group_id", activeRoomId)
        .order("created_at", { ascending: true });

      setMessagesByGroup((prev) => ({
        ...prev,
        [activeRoomId]: (data || []).map(mapDbMessage),
      }));
    };

    loadMessages();

    const msgChannel = supabase
      .channel(`talk-messages-${activeRoomId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "talk_messages",
          filter: `group_id=eq.${activeRoomId}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const incoming = mapDbMessage(payload.new);
            setMessagesByGroup((prev) => {
              const existing = prev[activeRoomId] || [];
              if (existing.some((m) => m.id === incoming.id)) return prev;
              return { ...prev, [activeRoomId]: [...existing, incoming] };
            });
          } else if (payload.eventType === "DELETE") {
            setMessagesByGroup((prev) => ({
              ...prev,
              [activeRoomId]: (prev[activeRoomId] || []).filter(
                (m) => m.id !== payload.old.id
              ),
            }));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(msgChannel);
    };
  }, [activeRoomId]);

  const activeGroup = groups.find((g) => g.id === activeRoomId) || null;
  const activeMessages = activeGroup ? messagesByGroup[activeGroup.id] || [] : [];

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages.length]);

  const getGroupLink = (code) => {
    if (typeof window !== "undefined" && window.location?.origin) {
      return `${window.location.origin}/talk?room=${code}`;
    }
    return `/talk?room=${code}`;
  };

  const isGroupOwner = (grp) => {
    if (!grp || !user) return false;
    return Boolean(user.id && grp.creatorId === user.id);
  };

  const triggerNameError = () => {
    setNameError(true);
    setShakeTick((n) => n + 1);
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    errorTimerRef.current = setTimeout(() => {
      setNameError(false);
    }, 5000);
  };

  const handleCreateTalk = async (e) => {
    e.preventDefault();
    if (!user) return;
    setAddClicked(true);
    setTimeout(() => setAddClicked(false), 220);

    const cleanName = groupName.trim();
    if (!cleanName) {
      triggerNameError();
      return;
    }

    setNameError(false);
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);

    const { data: authData } = await supabase.auth.getUser();
    const creatorId = authData?.user?.id || user?.id;
    if (!creatorId) return;

    const { data, error } = await supabase
      .from("talk_groups")
      .insert({
        creator_id: creatorId,
        title: cleanName,
        category: selectedTag,
        description: topic.trim(),
      })
      .select()
      .single();

    if (!error && data) {
      const created = mapDbGroup(data);
      setGroups((prev) =>
        prev.some((g) => g.id === created.id) ? prev : [created, ...prev]
      );
      setGroupName("");
      setTopic("");
      setActiveRoomId(created.id);
      setReplyTo(null);
      setViewMode("room");
    }
  };

  const handleDeleteGroup = async (grp) => {
    if (!isGroupOwner(grp)) return;
    if (!window.confirm(`Hapus grup Talk "${grp.name}" beserta seluruh pesannya?`)) {
      return;
    }
    const { error } = await supabase
      .from("talk_groups")
      .delete()
      .eq("id", grp.id);

    if (!error) {
      setGroups((prev) => prev.filter((g) => g.id !== grp.id));
      if (activeRoomId === grp.id) {
        setActiveRoomId(null);
        setViewMode("groups");
      }
    }
  };

  const handlePasteClick = async () => {
    setPasteActive(true);
    let pasted = "";
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.readText) {
        pasted = (await navigator.clipboard.readText()) || "";
      }
    } catch {
      pasted = "";
    }
    if (pasted.trim()) {
      setLinkInput(pasted.trim());
      setSearchNotFound(false);
    }
    setTimeout(() => {
      setPasteActive(false);
    }, 350);
  };

  const handleSearchRoom = (e) => {
    e.preventDefault();
    setSearchActive(true);
    setTimeout(() => setSearchActive(false), 350);

    const raw = linkInput.trim();
    if (!raw) {
      setFoundGroup(null);
      setSearchNotFound(false);
      return;
    }

    let extractedRoom = raw;
    try {
      const parsed = new URL(raw);
      const qRoom = parsed.searchParams.get("room");
      if (qRoom) extractedRoom = qRoom;
    } catch {
      const match = raw.match(/[?&]room=([^&\s]+)/);
      if (match?.[1]) extractedRoom = decodeURIComponent(match[1]);
    }

    const needle = extractedRoom.toLowerCase();
    const matched = groups.find(
      (g) =>
        g.code.toLowerCase() === needle ||
        getGroupLink(g.code).toLowerCase() === raw.toLowerCase() ||
        g.name.toLowerCase().includes(needle)
    );

    if (matched) {
      setFoundGroup(matched);
      setSearchNotFound(false);
    } else {
      setFoundGroup(null);
      setSearchNotFound(true);
    }
  };

  const handleJoinFoundRoom = (grp) => {
    setJoiningRoomId(grp.id);
    setTimeout(() => {
      setJoiningRoomId(null);
      setActiveRoomId(grp.id);
      setReplyTo(null);
      setViewMode("room");
    }, 280);
  };

  const handleBackToList = () => {
    setBackClicked(true);
    setTimeout(() => {
      setBackClicked(false);
      setReplyTo(null);
      setViewMode("list");
    }, 180);
  };

  const handleCopyLink = async (grp) => {
    if (!isGroupOwner(grp)) return;
    const link = getGroupLink(grp.code);
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(link);
      } else {
        throw new Error("no clipboard");
      }
    } catch {
      if (typeof document !== "undefined") {
        const ta = document.createElement("textarea");
        ta.value = link;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
    }
    setCopiedId(grp.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!user || !activeGroup) return;
    const cleanMsg = chatInput.trim();
    if (!cleanMsg) return;

    const { data: authData } = await supabase.auth.getUser();
    const senderId = authData?.user?.id || user?.id;
    if (!senderId) return;

    const targetReplyId = replyTo?.id || null;
    setChatInput("");
    setReplyTo(null);

    const { data, error } = await supabase
      .from("talk_messages")
      .insert({
        group_id: activeGroup.id,
        user_id: senderId,
        sender_name: currentUsername,
        content: cleanMsg,
        reply_to_id: targetReplyId,
      })
      .select()
      .single();

    if (!error && data) {
      const inserted = mapDbMessage(data);
      setMessagesByGroup((prev) => {
        const existing = prev[activeGroup.id] || [];
        if (existing.some((m) => m.id === inserted.id)) return prev;
        return { ...prev, [activeGroup.id]: [...existing, inserted] };
      });
    }
  };

  const handleDeleteMessage = async (msgId) => {
    if (!activeGroup) return;
    const { error } = await supabase
      .from("talk_messages")
      .delete()
      .eq("id", msgId);

    if (!error) {
      setMessagesByGroup((prev) => ({
        ...prev,
        [activeGroup.id]: (prev[activeGroup.id] || []).filter(
          (m) => m.id !== msgId
        ),
      }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: SMOOTH_EASE }}
      className="min-vh-100 d-flex flex-column handcrafted-canvas pb-5"
    >
      <Navbar />

      <main
        className={`container pt-2 pb-4 flex-grow-1 mb-4 d-flex flex-column ${
          !user ? "justify-content-center" : "justify-content-start"
        }`}
        style={{ maxWidth: "740px" }}
      >
        {!user ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: SMOOTH_EASE }}
            className="smoked-glass p-4 text-center"
            style={{ borderColor: "rgba(197, 160, 89, 0.32)" }}
          >
            <p
              className="mb-3"
              style={{
                fontFamily: "var(--font-tommy-medium), sans-serif",
                fontSize: "0.92rem",
                color: "#f2ece1",
                lineHeight: 1.5,
              }}
            >
              Masuk dulu yuk, biar jadi bagian dari Anak Programmer Indonesia
            </p>
            <div className="d-flex align-items-center justify-content-center gap-2">
              <Link
                href="/login"
                className="px-4 py-1.5 rounded-pill text-decoration-none"
                style={{
                  background:
                    "linear-gradient(180deg, #e2c27d 0%, #c5a059 100%)",
                  color: "#120f0c",
                  fontFamily: "var(--font-tommy-medium), sans-serif",
                  fontSize: "0.78rem",
                }}
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="px-3.5 py-1.5 rounded-pill text-decoration-none"
                style={{
                  backgroundColor: "rgba(38, 35, 31, 0.72)",
                  border: "1px solid rgba(197, 160, 89, 0.32)",
                  color: "#e6cfa1",
                  fontFamily: "var(--font-tommy-medium), sans-serif",
                  fontSize: "0.78rem",
                }}
              >
                Daftar
              </Link>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Navigasi Mode */}
            <div
              className="d-flex align-items-center justify-content-between gap-1.5 mb-3 p-1.5 rounded-pill"
              style={{
                background: "rgba(24, 21, 18, 0.72)",
                border: "1px solid rgba(197, 160, 89, 0.24)",
              }}
            >
              {[
                { id: "list", label: "Buat & Cari Talk" },
                { id: "groups", label: `Talk Grup (${groups.length})` },
                { id: "room", label: "Ruang Komunikasi" },
              ].map((tab) => {
                const active = viewMode === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    transition={NAV_SPRING}
                    onClick={() => {
                      if (tab.id === "room" && !activeRoomId && groups[0]) {
                        setActiveRoomId(groups[0].id);
                      }
                      setViewMode(tab.id);
                    }}
                    className="btn btn-sm flex-grow-1 py-1.5 px-2 rounded-pill border-0 position-relative overflow-hidden"
                    style={{
                      fontFamily: "var(--font-tommy-medium), sans-serif",
                      fontSize: "0.73rem",
                      background: "transparent",
                      color: active ? "#16120e" : "#efe2f3",
                      transition: "color 0.25s ease",
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="talkNavPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="position-absolute top-0 start-0 w-100 h-100 rounded-pill"
                        style={{
                          background:
                            "linear-gradient(180deg, #e2c27d 0%, #c5a059 100%)",
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span className="position-relative" style={{ zIndex: 1 }}>
                      {tab.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {viewMode === "list" ? (
                <motion.div
                  key="talk-list-view"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                >
                  {/* Form Masuk via Link Komunikasi */}
                  <form
                    onSubmit={handleSearchRoom}
                    className="smoked-glass p-3.5 mb-3"
                  >
                    <div
                      className="mb-2"
                      style={{
                        fontFamily: "var(--font-tommy-extra), sans-serif",
                        fontSize: "0.86rem",
                        color: "#f2ece1",
                      }}
                    >
                      Masuk Ruang via Link
                    </div>

                    <div className="d-flex align-items-center gap-2 mb-2">
                      <input
                        type="text"
                        value={linkInput}
                        onChange={(e) => {
                          setLinkInput(e.target.value);
                          if (searchNotFound) setSearchNotFound(false);
                        }}
                        placeholder="Tempel link komunikasi yang dibagikan..."
                        className="form-control form-control-sm"
                        style={{
                          backgroundColor: "rgba(14, 12, 10, 0.72)",
                          borderColor: "rgba(197, 160, 89, 0.24)",
                          color: "#f2ece1",
                        }}
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.93 }}
                        transition={NAV_SPRING}
                        onClick={handlePasteClick}
                        className="btn btn-sm px-2.5 py-1.5 rounded-pill d-inline-flex align-items-center gap-1 flex-shrink-0"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          fontSize: "0.73rem",
                          backgroundColor: "rgba(38, 34, 29, 0.85)",
                          border: "1px solid rgba(197, 160, 89, 0.34)",
                          color: pasteActive ? "#f0d08a" : "#e6cfa1",
                        }}
                      >
                        <PasteSvg size={15} active={pasteActive} />
                        <span>Paste</span>
                      </motion.button>
                    </div>

                    <div className="d-flex justify-content-end">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.94 }}
                        transition={NAV_SPRING}
                        className="btn btn-sm px-3 py-1.5 rounded-pill d-inline-flex align-items-center gap-1.5"
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          fontSize: "0.74rem",
                          background:
                            "linear-gradient(180deg, #e2c27d 0%, #c5a059 100%)",
                          color: "#16120e",
                          border: "1px solid rgba(255, 236, 188, 0.45)",
                        }}
                      >
                        <SearchIconSvg size={15} active={searchActive} />
                        <span>Search</span>
                      </motion.button>
                    </div>

                    {searchNotFound && (
                      <div
                        className="mt-2"
                        style={{
                          fontFamily: "var(--font-tommy-regular), sans-serif",
                          fontSize: "0.74rem",
                          color: "#ff9e9e",
                        }}
                      >
                        Ruang komunikasi tidak ditemukan.
                      </div>
                    )}

                    {foundGroup && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                        className="mt-2.5 p-2.5 rounded-3 d-flex align-items-center justify-content-between gap-2 flex-wrap"
                        style={{
                          backgroundColor: "rgba(26, 22, 18, 0.85)",
                          border: "1px solid rgba(197, 160, 89, 0.34)",
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontFamily: "var(--font-tommy-extra), sans-serif",
                              fontSize: "0.84rem",
                              color: "#f2ece1",
                            }}
                          >
                            {foundGroup.name}
                          </div>
                          <div
                            style={{
                              fontFamily:
                                "var(--font-tommy-regular), sans-serif",
                              fontSize: "0.72rem",
                              color: "#9d958b",
                            }}
                          >
                            {foundGroup.tag}
                          </div>
                        </div>

                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.94 }}
                          transition={NAV_SPRING}
                          onClick={() => handleJoinFoundRoom(foundGroup)}
                          className="btn btn-sm px-3 py-1 rounded-pill d-inline-flex align-items-center gap-1.5"
                          style={{
                            fontFamily: "var(--font-tommy-medium), sans-serif",
                            fontSize: "0.73rem",
                            background:
                              "linear-gradient(180deg, #e2c27d 0%, #c5a059 100%)",
                            color: "#16120e",
                            border: "1px solid rgba(255, 236, 188, 0.45)",
                          }}
                        >
                          <JoinRoomSvg
                            size={16}
                            active={joiningRoomId === foundGroup.id}
                          />
                          <span>Gabung keruang</span>
                        </motion.button>
                      </motion.div>
                    )}
                  </form>

                  {/* Form Buat Talk */}
                  <motion.form
                    key={shakeTick}
                    onSubmit={handleCreateTalk}
                    animate={
                      nameError
                        ? {
                            x: [0, -6, 6, -4, 4, -2, 2, 0],
                          }
                        : { x: 0 }
                    }
                    transition={{ duration: 0.36, ease: SMOOTH_EASE }}
                    className="smoked-glass p-3.5 mb-3"
                    style={{
                      borderColor: nameError
                        ? "rgba(235, 85, 85, 0.85)"
                        : "rgba(197, 160, 89, 0.2)",
                      backgroundColor: nameError
                        ? "rgba(52, 22, 22, 0.42)"
                        : undefined,
                      transition:
                        "background-color 0.25s ease, border-color 0.25s ease",
                    }}
                  >
                    <h1
                      className="h6 mb-1"
                      style={{
                        fontFamily: "var(--font-tommy-extra), sans-serif",
                        color: "#f2ece1",
                      }}
                    >
                      Talk — Grup Komunikasi
                    </h1>
                    <p
                      className="mb-3"
                      style={{
                        fontFamily: "var(--font-tommy-regular), sans-serif",
                        fontSize: "0.8rem",
                        color: nameError ? "#ff9e9e" : "#9d958b",
                      }}
                    >
                      {nameError
                        ? "Isi Nama Talk Kamu dulu ya (notifikasi hilang dalam 5 detik)."
                        : "Buat grup komunikasi khusus topik tertentu."}
                    </p>

                    <div className="d-flex flex-column gap-2">
                      <input
                        type="text"
                        value={groupName}
                        onChange={(e) => {
                          setGroupName(e.target.value);
                          if (nameError && e.target.value.trim()) {
                            setNameError(false);
                            if (errorTimerRef.current) {
                              clearTimeout(errorTimerRef.current);
                            }
                          }
                        }}
                        placeholder="Nama Talk Kamu"
                        className="form-control form-control-sm"
                        style={{
                          backgroundColor: nameError
                            ? "rgba(120, 24, 24, 0.45)"
                            : "rgba(14, 12, 10, 0.72)",
                          borderColor: nameError
                            ? "rgba(245, 85, 85, 0.9)"
                            : "rgba(197, 160, 89, 0.24)",
                          color: "#f2ece1",
                        }}
                      />

                      <input
                        type="text"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Deskripsi Talk Kamu"
                        className="form-control form-control-sm"
                        style={{
                          backgroundColor: "rgba(14, 12, 10, 0.72)",
                          borderColor: "rgba(197, 160, 89, 0.24)",
                          color: "#f2ece1",
                        }}
                      />

                      <div className="d-flex align-items-center gap-1.5 flex-wrap pt-1">
                        {TAG_OPTIONS.map((tag) => {
                          const activeTag = selectedTag === tag;
                          const style = getTagStyle(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => setSelectedTag(tag)}
                              className="btn btn-sm px-2.5 py-0.5 rounded-pill"
                              style={{
                                fontFamily:
                                  "var(--font-tommy-medium), sans-serif",
                                fontSize: "0.7rem",
                                backgroundColor: style.backgroundColor,
                                border: `1px solid ${style.borderColor}`,
                                color: style.color,
                                opacity: activeTag ? 1 : 0.72,
                                transform: activeTag
                                  ? "scale(1.03)"
                                  : "scale(1)",
                                transition: "all 0.2s ease",
                              }}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>

                      <div className="d-flex justify-content-end pt-1">
                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.03, y: -1 }}
                          whileTap={{ scale: 0.94 }}
                          transition={NAV_SPRING}
                          className="btn btn-sm px-3.5 py-1.5 rounded-pill d-inline-flex align-items-center gap-1.5"
                          style={{
                            fontFamily: "var(--font-tommy-medium), sans-serif",
                            fontSize: "0.74rem",
                            background:
                              "linear-gradient(180deg, #e2c27d 0%, #c5a059 100%)",
                            color: "#16120e",
                            border: "1px solid rgba(255, 236, 188, 0.45)",
                          }}
                        >
                          <AddTalkSvg size={16} active={addClicked} />
                          <span>Buat Talk</span>
                        </motion.button>
                      </div>
                    </div>
                  </motion.form>
                </motion.div>
              ) : viewMode === "groups" ? (
                <motion.div
                  key="talk-groups"
                  initial={{ opacity: 0, y: 10, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                >
                  {loadingGroups ? (
                    <div
                      className="smoked-glass p-4 text-center"
                      style={{ fontSize: "0.82rem", color: "#9d958b" }}
                    >
                      Memuat daftar Talk Grup...
                    </div>
                  ) : groups.length === 0 ? (
                    <div
                      className="smoked-glass p-4 text-center"
                      style={{ fontSize: "0.84rem", color: "#9d958b" }}
                    >
                      Belum ada Talk Grup. Buat ruang komunikasi pertamamu di tab{" "}
                      <strong>Buat &amp; Cari Talk</strong>!
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-2.5">
                      <AnimatePresence initial={false}>
                        {groups.map((grp) => {
                          const tagStyle = getTagStyle(
                            grp.tag || "Diskusi Tech"
                          );
                          const isCopied = copiedId === grp.id;
                          const owner = isGroupOwner(grp);

                          return (
                            <motion.div
                              key={grp.id}
                              layout
                              initial={{ opacity: 0, y: 10, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -12, scale: 0.97 }}
                              transition={{ duration: 0.26, ease: SMOOTH_EASE }}
                              className="smoked-glass p-3.5"
                            >
                              <div className="d-flex align-items-center justify-content-between gap-2 mb-1.5 flex-wrap">
                                <div className="d-flex align-items-center gap-2 flex-wrap">
                                  <span
                                    style={{
                                      fontFamily:
                                        "var(--font-tommy-extra), sans-serif",
                                      fontSize: "0.92rem",
                                      color: "#f2ece1",
                                    }}
                                  >
                                    {grp.name}
                                  </span>
                                  <span
                                    className="px-2.5 py-0.5 rounded-pill"
                                    style={{
                                      fontFamily:
                                        "var(--font-tommy-medium), sans-serif",
                                      fontSize: "0.68rem",
                                      backgroundColor: tagStyle.backgroundColor,
                                      border: `1px solid ${tagStyle.borderColor}`,
                                      color: tagStyle.color,
                                    }}
                                  >
                                    {grp.tag || "Diskusi Tech"}
                                  </span>
                                </div>

                                {owner && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteGroup(grp)}
                                    title="Hapus grup Talk"
                                    className="btn btn-sm px-2 py-0.5 rounded-pill d-inline-flex align-items-center gap-1"
                                    style={{
                                      fontSize: "0.7rem",
                                      backgroundColor:
                                        "rgba(220, 68, 68, 0.14)",
                                      border:
                                        "1px solid rgba(235, 95, 95, 0.35)",
                                      color: "#f28b8b",
                                    }}
                                  >
                                    <Trash size={13} />
                                    <span>Hapus</span>
                                  </button>
                                )}
                              </div>

                              {grp.topic && (
                                <p
                                  className="mb-2"
                                  style={{
                                    fontSize: "0.8rem",
                                    color: "#cfc5b5",
                                  }}
                                >
                                  {grp.topic}
                                </p>
                              )}

                              {owner ? (
                                <div
                                  className="p-2 rounded-2 mb-2.5"
                                  style={{
                                    fontSize: "0.72rem",
                                    color: "#e6cfa1",
                                    backgroundColor: "rgba(14, 12, 10, 0.65)",
                                    border:
                                      "1px solid rgba(197, 160, 89, 0.16)",
                                    wordBreak: "break-all",
                                  }}
                                >
                                  {getGroupLink(grp.code)}
                                </div>
                              ) : (
                                <div
                                  className="p-2 rounded-2 mb-2.5"
                                  style={{
                                    fontSize: "0.71rem",
                                    color: "#9d958b",
                                    backgroundColor: "rgba(14, 12, 10, 0.45)",
                                    border:
                                      "1px solid rgba(197, 160, 89, 0.12)",
                                  }}
                                >
                                  Link undangan hanya dapat disalin oleh pembuat
                                  grup.
                                </div>
                              )}

                              <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
                                {owner ? (
                                  <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.94 }}
                                    transition={NAV_SPRING}
                                    onClick={() => handleCopyLink(grp)}
                                    className="btn btn-sm px-3 py-1 rounded-pill d-inline-flex align-items-center gap-1.5"
                                    style={{
                                      fontSize: "0.72rem",
                                      fontFamily:
                                        "var(--font-tommy-medium), sans-serif",
                                      backgroundColor:
                                        "rgba(38, 34, 29, 0.85)",
                                      border:
                                        "1px solid rgba(197, 160, 89, 0.34)",
                                      color: isCopied ? "#f0d08a" : "#e6cfa1",
                                    }}
                                  >
                                    <CopyLinkSvg size={15} active={isCopied} />
                                    <span>
                                      {isCopied
                                        ? "Link Tersalin"
                                        : "Salin Link"}
                                    </span>
                                  </motion.button>
                                ) : (
                                  <span
                                    style={{
                                      fontSize: "0.7rem",
                                      color: "#9d958b",
                                    }}
                                  >
                                    Akses Member
                                  </span>
                                )}

                                <motion.button
                                  type="button"
                                  whileHover={{ scale: 1.03 }}
                                  whileTap={{ scale: 0.94 }}
                                  transition={NAV_SPRING}
                                  onClick={() => {
                                    setActiveRoomId(grp.id);
                                    setReplyTo(null);
                                    setViewMode("room");
                                  }}
                                  className="btn btn-sm px-3 py-1 rounded-pill d-inline-flex align-items-center gap-1.5"
                                  style={{
                                    fontSize: "0.73rem",
                                    fontFamily:
                                      "var(--font-tommy-medium), sans-serif",
                                    background:
                                      "linear-gradient(180deg, #e2c27d 0%, #c5a059 100%)",
                                    color: "#16120e",
                                    border:
                                      "1px solid rgba(255, 236, 188, 0.45)",
                                  }}
                                >
                                  <span>Join Talk</span>
                                </motion.button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              ) : (
                /* Ruang Komunikasi Realtime */
                <motion.div
                  key="talk-room-view"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                >
                  <div className="mb-2 d-flex align-items-center justify-content-between">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, x: -2 }}
                      whileTap={{ scale: 0.94 }}
                      transition={NAV_SPRING}
                      onClick={handleBackToList}
                      className="btn btn-sm px-3 py-1 rounded-pill d-inline-flex align-items-center gap-1.5"
                      style={{
                        fontFamily: "var(--font-tommy-medium), sans-serif",
                        fontSize: "0.74rem",
                        backgroundColor: "rgba(38, 34, 29, 0.85)",
                        border: "1px solid rgba(197, 160, 89, 0.34)",
                        color: backClicked ? "#f0d08a" : "#e6cfa1",
                      }}
                    >
                      <BackArrowSvg size={15} active={backClicked} />
                      <span>Kembali</span>
                    </motion.button>

                    {activeGroup && isGroupOwner(activeGroup) && (
                      <button
                        type="button"
                        onClick={() => handleDeleteGroup(activeGroup)}
                        className="btn btn-sm px-2.5 py-1 rounded-pill d-inline-flex align-items-center gap-1"
                        style={{
                          fontSize: "0.71rem",
                          backgroundColor: "rgba(220, 68, 68, 0.14)",
                          border: "1px solid rgba(235, 95, 95, 0.35)",
                          color: "#f28b8b",
                        }}
                      >
                        <Trash size={13} />
                        <span>Hapus Grup</span>
                      </button>
                    )}
                  </div>

                  <div className="smoked-glass p-3.5">
                    {activeGroup ? (
                      <>
                        <div
                          className="d-flex align-items-center justify-content-between gap-2 pb-2.5 mb-3 border-bottom flex-wrap"
                          style={{ borderColor: "rgba(197, 160, 89, 0.16)" }}
                        >
                          <div>
                            <div className="d-flex align-items-center gap-2 flex-wrap">
                              <span
                                style={{
                                  fontFamily:
                                    "var(--font-tommy-extra), sans-serif",
                                  fontSize: "0.94rem",
                                  color: "#f2ece1",
                                }}
                              >
                                {activeGroup.name}
                              </span>
                              <span
                                className="px-2 py-0.5 rounded-pill"
                                style={{
                                  fontSize: "0.66rem",
                                  backgroundColor: getTagStyle(
                                    activeGroup.tag || "Diskusi Tech"
                                  ).backgroundColor,
                                  border: `1px solid ${
                                    getTagStyle(
                                      activeGroup.tag || "Diskusi Tech"
                                    ).borderColor
                                  }`,
                                  color: getTagStyle(
                                    activeGroup.tag || "Diskusi Tech"
                                  ).color,
                                }}
                              >
                                {activeGroup.tag || "Diskusi Tech"}
                              </span>
                            </div>
                            <div
                              style={{
                                fontFamily:
                                  "var(--font-tommy-regular), sans-serif",
                                fontSize: "0.72rem",
                                color: "#9d958b",
                              }}
                            >
                              Realtime Talk • geser pesan untuk membalas
                            </div>
                          </div>
                        </div>

                        {/* Daftar Grup Cepat */}
                        <div className="d-flex align-items-center gap-1.5 overflow-auto pb-2 mb-3">
                          {groups.map((item) => {
                            const selected = item.id === activeGroup.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                  setActiveRoomId(item.id);
                                  setReplyTo(null);
                                }}
                                className="btn btn-sm px-2.5 py-1 rounded-pill flex-shrink-0"
                                style={{
                                  fontSize: "0.7rem",
                                  fontFamily:
                                    "var(--font-tommy-medium), sans-serif",
                                  backgroundColor: selected
                                    ? "rgba(197, 160, 89, 0.26)"
                                    : "rgba(28, 25, 21, 0.65)",
                                  border: "1px solid rgba(197, 160, 89, 0.3)",
                                  color: selected ? "#f2ece1" : "#b8ad9e",
                                }}
                              >
                                {item.name}
                              </button>
                            );
                          })}
                        </div>

                        {/* Area Balon Chat Realtime */}
                        <div
                          className="d-flex flex-column gap-2.5 mb-3 p-2.5 rounded-3"
                          style={{
                            minHeight: "250px",
                            maxHeight: "380px",
                            overflowY: "auto",
                            backgroundColor: "rgba(12, 10, 8, 0.55)",
                            border: "1px solid rgba(197, 160, 89, 0.14)",
                          }}
                        >
                          {activeMessages.length === 0 ? (
                            <div
                              className="text-center my-auto"
                              style={{ fontSize: "0.78rem", color: "#8f8578" }}
                            >
                              Belum ada pesan di ruang ini. Mulai obrolan
                              pertamamu!
                            </div>
                          ) : (
                            activeMessages.map((msg) => {
                              const isSelf =
                                (user.id && msg.userId === user.id) ||
                                msg.sender === currentUsername;
                              const repliedMsg = msg.replyToId
                                ? activeMessages.find(
                                    (m) => m.id === msg.replyToId
                                  )
                                : null;

                              if (!isSelf) {
                                return (
                                  <div
                                    key={msg.id}
                                    className="d-flex justify-content-start"
                                  >
                                    <SwipeableOtherBubble
                                      msg={msg}
                                      onReply={setReplyTo}
                                      disabled={false}
                                    >
                                      <div className="d-flex align-items-center gap-1.5 mb-1 justify-content-start">
                                        <UserAvatar
                                          username={msg.sender}
                                          isSelf={false}
                                        />
                                        <span
                                          style={{
                                            fontFamily:
                                              "var(--font-tommy-medium), sans-serif",
                                            fontSize: "0.73rem",
                                            color: "#efe2f3",
                                          }}
                                        >
                                          @{msg.sender}
                                        </span>
                                      </div>

                                      <div
                                        className="px-3 py-2 rounded-3"
                                        style={{
                                          width: "fit-content",
                                          maxWidth: "100%",
                                          backgroundColor:
                                            "rgba(34, 31, 28, 0.86)",
                                          border:
                                            "1px solid rgba(145, 160, 185, 0.24)",
                                        }}
                                      >
                                        {repliedMsg && (
                                          <div
                                            className="px-2 py-1 mb-1.5 rounded-2"
                                            style={{
                                              fontSize: "0.7rem",
                                              color: "#d6cbb9",
                                              backgroundColor:
                                                "rgba(12, 10, 8, 0.48)",
                                              borderLeft: "2px solid #c5a059",
                                            }}
                                          >
                                            <div style={{ fontWeight: 600 }}>
                                              @{repliedMsg.sender}
                                            </div>
                                            <div className="text-truncate">
                                              {repliedMsg.text}
                                            </div>
                                          </div>
                                        )}

                                        <div className="d-flex align-items-end justify-content-between gap-2.5 flex-wrap">
                                          <span
                                            style={{
                                              fontSize: "0.82rem",
                                              color: "#f2ece1",
                                              lineHeight: 1.48,
                                              wordBreak: "break-word",
                                            }}
                                          >
                                            {msg.text}
                                          </span>
                                          <span
                                            className="ms-auto"
                                            style={{
                                              fontSize: "0.66rem",
                                              color: "#9d958b",
                                              lineHeight: 1,
                                            }}
                                          >
                                            {msg.time}
                                          </span>
                                        </div>
                                      </div>
                                    </SwipeableOtherBubble>
                                  </div>
                                );
                              }

                              return (
                                <div
                                  key={msg.id}
                                  className="d-flex justify-content-end"
                                >
                                  <motion.div
                                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{
                                      duration: 0.14,
                                      ease: "easeOut",
                                    }}
                                    drag="x"
                                    dragConstraints={{ left: -72, right: 0 }}
                                    dragElastic={0.25}
                                    dragSnapToOrigin
                                    dragTransition={{
                                      bounceStiffness: 900,
                                      bounceDamping: 40,
                                    }}
                                    onDragEnd={(_, info) => {
                                      if (info.offset.x < -34) {
                                        setReplyTo({
                                          id: msg.id,
                                          sender: msg.sender,
                                          text: msg.text,
                                        });
                                      }
                                    }}
                                    className="d-flex flex-column align-items-end"
                                    style={{
                                      width: "fit-content",
                                      maxWidth: "82%",
                                      cursor: "grab",
                                    }}
                                  >
                                    <div className="d-flex align-items-center gap-1.5 mb-1 justify-content-end">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleDeleteMessage(msg.id)
                                        }
                                        title="Hapus pesan"
                                        className="btn btn-sm p-0 border-0 bg-transparent"
                                        style={{ color: "#f28b8b" }}
                                      >
                                        <Trash size={12} />
                                      </button>
                                      <span
                                        style={{
                                          fontFamily:
                                            "var(--font-tommy-medium), sans-serif",
                                          fontSize: "0.73rem",
                                          color: "#f0d08a",
                                        }}
                                      >
                                        @{msg.sender}
                                      </span>
                                      <UserAvatar
                                        username={msg.sender}
                                        avatarUrl={currentAvatar}
                                        isSelf={true}
                                      />
                                    </div>

                                    <div
                                      className="px-3 py-2 rounded-3"
                                      style={{
                                        width: "fit-content",
                                        maxWidth: "100%",
                                        backgroundColor:
                                          "rgba(197, 160, 89, 0.2)",
                                        border:
                                          "1px solid rgba(226, 194, 125, 0.42)",
                                      }}
                                    >
                                      {repliedMsg && (
                                        <div
                                          className="px-2 py-1 mb-1.5 rounded-2"
                                          style={{
                                            fontSize: "0.7rem",
                                            color: "#d6cbb9",
                                            backgroundColor:
                                              "rgba(12, 10, 8, 0.48)",
                                            borderLeft: "2px solid #c5a059",
                                          }}
                                        >
                                          <div style={{ fontWeight: 600 }}>
                                            @{repliedMsg.sender}
                                          </div>
                                          <div className="text-truncate">
                                            {repliedMsg.text}
                                          </div>
                                        </div>
                                      )}

                                      <div className="d-flex align-items-end justify-content-between gap-2.5 flex-wrap">
                                        <span
                                          style={{
                                            fontSize: "0.82rem",
                                            color: "#f2ece1",
                                            lineHeight: 1.48,
                                            wordBreak: "break-word",
                                          }}
                                        >
                                          {msg.text}
                                        </span>
                                        <span
                                          className="ms-auto"
                                          style={{
                                            fontSize: "0.66rem",
                                            color: "#e6cfa1",
                                            lineHeight: 1,
                                          }}
                                        >
                                          {msg.time}
                                        </span>
                                      </div>
                                    </div>
                                  </motion.div>
                                </div>
                              );
                            })
                          )}
                          <div ref={chatBottomRef} />
                        </div>

                        {/* Preview Balas Chat */}
                        <AnimatePresence>
                          {replyTo && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                              className="d-flex align-items-center justify-content-between gap-2 px-2.5 py-1.5 mb-2 rounded-3"
                              style={{
                                fontSize: "0.72rem",
                                color: "#e6cfa1",
                                backgroundColor: "rgba(38, 33, 27, 0.78)",
                                borderLeft: "3px solid #c5a059",
                              }}
                            >
                              <div className="text-truncate">
                                Membalas <strong>@{replyTo.sender}</strong>:{" "}
                                {replyTo.text}
                              </div>
                              <button
                                type="button"
                                onClick={() => setReplyTo(null)}
                                className="btn btn-sm p-0 px-1.5 text-decoration-none"
                                style={{ fontSize: "0.7rem", color: "#f2ece1" }}
                              >
                                Batal
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Input Kirim Pesan */}
                        <form
                          onSubmit={handleSendMessage}
                          className="d-flex align-items-center gap-2"
                        >
                          <input
                            type="text"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            placeholder="Tulis pesan komunikasi..."
                            className="form-control form-control-sm"
                            style={{
                              backgroundColor: "rgba(14, 12, 10, 0.78)",
                              borderColor: "rgba(197, 160, 89, 0.28)",
                              color: "#f2ece1",
                            }}
                          />
                          <motion.button
                            type="submit"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.94 }}
                            transition={NAV_SPRING}
                            className="btn btn-sm px-3 py-1.5 rounded-pill flex-shrink-0 d-inline-flex align-items-center gap-1.5"
                            style={{
                              fontFamily:
                                "var(--font-tommy-medium), sans-serif",
                              fontSize: "0.74rem",
                              background:
                                "linear-gradient(180deg, #e2c27d 0%, #c5a059 100%)",
                              color: "#16120e",
                              border: "1px solid rgba(255, 236, 188, 0.45)",
                            }}
                          >
                            <span>Kirim</span>
                            <SendPlaneSvg size={14} />
                          </motion.button>
                        </form>
                      </>
                    ) : (
                      <p
                        className="mb-0"
                        style={{ fontSize: "0.8rem", color: "#9d958b" }}
                      >
                        Belum ada grup Talk. Buat grup dulu di tab Buat &amp;
                        Cari Talk.
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </main>
    </motion.div>
  );
}
