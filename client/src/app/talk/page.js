"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import Navbar from "@/components/Navbar";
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

const AddTalkSvg = ({ size = 18, active = false }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    {active ? (
      <path
        fill="#090807"
        stroke="#c5a059"
        strokeWidth="1.25"
        d="M12.748 2.027a10 10 0 1 0-3.366.583 6.124 11.579 1.116 15.936a10 10 0 0 1-2.998 1.8 10.1 10.1 0 0 1-4.309.626 10 10 0 0 1-4.696-1.584c.392 16.77 1.437 8.81 5.479 4.453a10 10 0 0 1 2.958-1.8 10.1 10.1 0 0 1 4.309-.626 10 10 0 0 1 4.696 1.584c-.392-16.77-1.437-8.81-5.479-4.453a10 10 0 0 1-2.958 1.8 10.1 10.1 0 0 1-4.309.626 10 10 0 0 1-4.696-1.584c.392 16.77 1.437 8.81 5.479 4.453a10 10 0 0 1 2.958-1.8 10.1 10.1 0 0 1 4.309-.626 10 10 0 0 1 4.696 1.584c-.392-16.77-1.437-8.81-5.479-4.453Z"
      />
    ) : (
      <path
        fill="currentColor"
        d="M12.748 2.027a10 10 0 1 0-3.366.583 6.124 11.579 1.116 15.936a10 10 0 0 1-2.998 1.8 10.1 10.1 0 0 1-4.309.626 10 10 0 0 1-4.696-1.584c.392 16.77 1.437 8.81 5.479 4.453a10 10 0 0 1 2.958-1.8 10.1 10.1 0 0 1 4.309-.626 10 10 0 0 1 4.696 1.584c-.392-16.77-1.437-8.81-5.479-4.453Z"
      />
    )}
  </svg>
);

const CopyLinkSvg = ({ size = 17, active = false }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    {active ? (
      <path
        fill="#090807"
        stroke="#c5a059"
        strokeWidth="1.25"
        d="M15.324 7.202a6.808 7.106 16.061 0 017 17v11c-.032.538-.202 1.03-.538 1.414a-.879.566-1.414.58804c-.335-.032-1.03-.202-1.414-.58804a2.022 20.533 2 20.533 1.146.854-1.354 2-2h112028 15c0-.656-.167-1.542.56-1.926a1 1 0 0 1 1.005.118c.246.197.257.473.275.78v1c-.046 1.146-.854 1.354 2-2h-11-.229-.826-.797-.106-1.633-1.244-.296-1.754A1.54 1 0 0 0 1 1 153a1.229-6.374c.466-1.109.745.514.771.924e1c-.036.63-.584 1.124-1.229.924-.466-.109-.745-.514-.771-.924v-.036-.63.584-1.124 1.229-.17403 4c-.658 0-1.543.167-1.926a1 1 0 0 1 1.328-1.23A1.06 0 0 1 19.851c1.148.008 1.856.854 2 2v11-.339.228c-.188.797-1.384 1.005-1.764.996A1.04 1 0 0 1 20 5309 0v1a1.04 1 0 0 1-.32.829c-.188.797-1.384 1.005-1.764.996A1.04 1 0 0 1 19.851c1.148.008 1.856.854 2 2v11c.233.913.441.871.625.22a1 1 0 0 1 1.155 1.405c-.04 1.04 0 0 1-.40-.309-.583-.125-.78-.375a1 1 0 0 1-.194-.854c.469.574-.745.574-.771v1Z"
      />
    ) : (
      <path
        fill="currentColor"
        d="M15.324 7.202a6.808 7.106 16.061 0 017 17v11c-.032.538-.202 1.03-.538 1.414a-.879.566-1.414.58804c-.335-.032-1.03-.202-1.414-.58804a2.022 20.533 2 20.533 1.146.854-1.354 2-2h112028 15c0-.656-.167-1.542.56-1.926a1 1 0 0 1 1.005.118c.246.197.257.473.275.78v1c-.046 1.146-.854 1.354 2-2h-11-.229-.826-.797-.106-1.633-1.244-.296-1.754A1.54 1 0 0 0 1 1 153a1.229-6.374c.466-1.109.745.514.771.924e1c-.036.63-.584 1.124-1.229.924-.466-.109-.745-.514-.771-.924v-.036-.63.584-1.124 1.229-.17403 4c-.658 0-1.543.167-1.926a1 1 0 0 1 1.328-1.23A1.06 0 0 1 19.851c1.148.008 1.856.854 2 2v11-.339.228c-.188.797-1.384 1.005-1.764.996A1.04 1 0 0 1 20 5309 0v1a1.04 1 0 0 1-.32.829c-.188.797-1.384 1.005-1.764.996A1.04 1 0 0 1 19.851c1.148.008 1.856.854 2 2v11c.233.913.441.871.625.22a1 1 0 0 1 1.155 1.405c-.04 1.04 0 0 1-.40-.309-.583-.125-.78-.375a1 1 0 0 1-.194-.854c.469.574-.745.574-.771v1Z"
      />
    )}
  </svg>
);

const PasteSvg = ({ size = 17, active = false }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    {active ? (
      <path
        fill="#090807"
        stroke="#c5a059"
        strokeWidth="1.25"
        d="M19.224 10.225c.284 2.086 2.289c.019-.098.18-.861.918-1.308c2.897 7.209 8.91 7.209 0 0.721c-.096.019.901.18 1.808.918.626.806.918.967 1.087v11.146.854-1.354 2-2h70214.732 3c.531 0 1.006-.059 1.552.026.584.16 1.437 1.096 1.626 1.974v6h-6c-2.266.085-3.935 1.734-4 4v7h6c-1.746-.046-1.954-.854-2-2v5c.0815-.969.814 1.826-1.936.982c.134-.534.602-1.229.934-.466-.109-.745-.571-.924v-.046-.63.584-1.124 1.229-.17403 4c-.658 0-1.543.167-1.926a1 1 0 0 1 1.328-1.23A1.06 0 0 1 17.51 17.792 169 1.792 169 1.399.584 1.314.514 0 0 1-.5.5v1c.017.838.216.101.343.471h1.5 6.843v1.18-.017.838-.127.675-.343L13 5.9v-1.514.514 0 0 0-.5-.5Z"
      />
    ) : (
      <path
        fill="currentColor"
        d="M19.224 10.225c.284 2.086 2.289c.019-.098.18-.861.918-1.308c2.897 7.209 8.91 7.209 0 0.721c-.096.019.901.18 1.808.918.626.806.918.967 1.087v11.146.854-1.354 2-2h70214.732 3c.531 0 1.006-.059 1.552.026.584.16 1.437 1.096 1.626 1.974v6h-6c-2.266.085-3.935 1.734-4 4v7h6c-1.746-.046-1.954-.854-2-2v5c.0815-.969.814 1.826-1.936.982c.134-.534.602-1.229.934-.466-.109-.745-.571-.924v-.046-.63.584-1.124 1.229-.17403 4c-.658 0-1.543.167-1.926a1 1 0 0 1 1.328-1.23A1.06 0 0 1 17.51 17.792 169 1.792 169 1.399.584 1.314.514 0 0 1-.5.5v1c.017.838.216.101.343.471h1.5 6.843v1.18-.017.838-.127.675-.343L13 5.9v-1.514.514 0 0 0-.5-.5Z"
      />
    )}
  </svg>
);

const SearchIconSvg = ({ size = 16, active = false }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    {active ? (
      <path
        fill="#090807"
        stroke="#c5a059"
        strokeWidth="1.25"
        d="M17.174 15.79 3.654c.3.654c.359.41.405 1.009 0 1.414a-1.004.359-1.414 0l-3.654-3.654c-1.408 1.022-2.367 1.643-4.523 1.709C5.216 19.406.57 13.395 2.354 7.934a8.52 8.52 0 0 1 1.54-5.544C11.309.57 19.406 5.544 13.395 15.49a8.52 8.52 0 0 1-1.54 5.544l3.654 3.654c.359.41.405 1.009 0 1.414a-1.004.359-1.414 0l-3.654-3.654c-1.408 1.022-2.367 1.643-4.523 1.709C5.216 19.406.57 13.395 2.354 7.934a8.52 8.52 0 0 1 1.54-5.544C11.309.57 19.406 5.544 13.395 15.49a8.52 8.52 0 0 1-1.54 5.544Z"
      />
    ) : (
      <path
        fill="currentColor"
        d="M17.174 15.79 3.654c.3.654c.359.41.405 1.009 0 1.414a-1.004.359-1.414 0l-3.654-3.654c-1.408 1.022-2.367 1.643-4.523 1.709C5.216 19.406.57 13.395 2.354 7.934a8.52 8.52 0 0 1 1.54-5.544C11.309.57 19.406 5.544 13.395 15.49a8.52 8.52 0 0 1-1.54 5.544l3.654 3.654c.359.41.405 1.009 0 1.414a-1.004.359-1.414 0l-3.654-3.654c-1.408 1.022-2.367 1.643-4.523 1.709C5.216 19.406.57 13.395 2.354 7.934a8.52 8.52 0 0 1 1.54-5.544C11.309.57 19.406 5.544 13.395 15.49a8.52 8.52 0 0 1-1.54 5.544Z"
      />
    )}
  </svg>
);

const JoinRoomSvg = ({ size = 17, active = false }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    {active ? (
      <path
        fill="#090807"
        stroke="#c5a059"
        strokeWidth="1.25"
        d="M10 11.716V10a1 1 0 0 1 1.707-.707l4.293 4.293a1 1 0 0 1 0 1.414l-4.293 4.293A1 1 0 0 1 10 18.586V17H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h6v-1.284ZM14 4a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-1a1 1 0 1 1 0-2h1a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-1a1 1 0 1 1 0-2h1Z"
      />
    ) : (
      <path
        fill="currentColor"
        d="M10 11.716V10a1 1 0 0 1 1.707-.707l4.293 4.293a1 1 0 0 1 0 1.414l-4.293 4.293A1 1 0 0 1 10 18.586V17H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h6v-1.284ZM14 4a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-1a1 1 0 1 1 0-2h1a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3h-1a1 1 0 1 1 0-2h1Z"
      />
    )}
  </svg>
);

const BackArrowSvg = ({ size = 17, active = false }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill={active ? "#090807" : "currentColor"}
      stroke={active ? "#c5a059" : "none"}
      strokeWidth={active ? "1.25" : "0"}
      d="M6.414 7 1.702 1.709c.409.589.23 1.464-.448 1.672a1 1 0 0 1-.518 0c-.194-.062-.389-.128-.408-.2590-3.5-8.5c-.422-.481-.281-1.233.207-1.573.175-.101.362-.121.5-.134H16c4.148.064 7.31 3.453 6.971 7.625a6.86 6.86 0 0 1-1.062 3.128C19.504 17.806 16.43 18.951 14 19H6c-.636-.042-1.142-.623-.966-1.259.122-.453.515-.711.966-.741H8.976c2.248-.053 4.183-1.4 4.825-3.596.178-.61.237-1.254.177-1.857-.252-2.038-2.491-4.455-5-4.517Z"
    />
  </svg>
);

const SendPlaneSvg = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#16120e"
    strokeWidth="1.9"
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

const SwipeableOtherBubble = ({
  msg,
  onReply,
  disabled,
  children,
}) => {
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
          onReply({ sender: msg.sender, text: msg.text });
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

  const [groups, setGroups] = useState([
    {
      id: "grp-1",
      name: "Bedah CORS & Next.js",
      topic: "Grup komunikasi cepat bahas error deploy & API.",
      tag: "Bug & Error",
      code: "cors-nextjs-101",
      membersJoined: 4,
      messages: [
        {
          id: "m-1",
          sender: "rizky_dev",
          text: "Halo, siapa saja yang masuk lewat link talk ini? Bahas CORS Railway + Vercel yuk.",
          time: "12:04",
        },
        {
          id: "m-2",
          sender: "anak_termux",
          text: "Hadir brok, udah masuk dari link komunikasi.",
          time: "12:05",
        },
      ],
    },
  ]);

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

  useEffect(() => {
    return () => {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, []);

  const joinRoomById = (targetId) => {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== targetId) return g;
        const alreadyJoined = g.messages.some(
          (msg) => msg.systemJoin && msg.sender === currentUsername
        );
        if (alreadyJoined) return g;
        return {
          ...g,
          membersJoined: (g.membersJoined || 1) + 1,
          messages: [
            ...g.messages,
            {
              id: `join-${Date.now()}`,
              sender: currentUsername,
              systemJoin: true,
              text: `${currentUsername} bergabung melalui link komunikasi`,
              time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ],
        };
      })
    );
    setActiveRoomId(targetId);
    setReplyTo(null);
    setViewMode("room");
  };

  useEffect(() => {
    if (!user) return;
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get("room");
    if (!roomParam) return;
    const matched = groups.find((g) => g.code === roomParam);
    if (matched) {
      joinRoomById(matched.id);
    }
  }, [user, currentUsername]);

  const activeGroup = groups.find((g) => g.id === activeRoomId) || null;

  const getGroupLink = (code) => {
    if (typeof window !== "undefined" && window.location?.origin) {
      return `${window.location.origin}/talk?room=${code}`;
    }
    return `/talk?room=${code}`;
  };

  const triggerNameError = () => {
    setNameError(true);
    setShakeTick((n) => n + 1);
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    errorTimerRef.current = setTimeout(() => {
      setNameError(false);
    }, 5000);
  };

  const handleCreateTalk = (e) => {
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

    const slug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const groupId = `grp-${Date.now()}`;
    const newGroup = {
      id: groupId,
      name: cleanName,
      topic: topic.trim(),
      tag: selectedTag,
      code: `${slug || "talk"}-${Math.floor(100 + Math.random() * 900)}`,
      membersJoined: 1,
      messages: [
        {
          id: `sys-${Date.now()}`,
          sender: currentUsername,
          systemJoin: true,
          text: `${currentUsername} membuka ruang Talk "${cleanName}"`,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ],
    };

    setGroups((prev) => [newGroup, ...prev]);
    setGroupName("");
    setTopic("");
    setActiveRoomId(groupId);
    setReplyTo(null);
    setViewMode("room");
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
      joinRoomById(grp.id);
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

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!user) return;
    const cleanMsg = chatInput.trim();
    if (!cleanMsg || !activeGroup) return;

    const blockedWords = [
      "anjing", "babi", "bangsat", "kontol", "memek", "ngentot",
      "tolol", "goblok", "cina", "pribumi", "kafir", "nigga", "nigger", "rasis"
    ];
    const hasToxic = blockedWords.some((w) =>
      new RegExp(`\\b${w}\\b`, "i").test(cleanMsg)
    );
    if (hasToxic) {
      alert("Pesan ditahan oleh Filter Keamanan Talk (terdeteksi kata kasar/SARA).");
      return;
    }

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: currentUsername,
      avatar: currentAvatar,
      replyTo: replyTo
        ? { sender: replyTo.sender, text: replyTo.text }
        : null,
      text: cleanMsg,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setGroups((prev) =>
      prev.map((g) =>
        g.id === activeGroup.id
          ? { ...g, messages: [...g.messages, newMsg] }
          : g
      )
    );
    setChatInput("");
    setReplyTo(null);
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
        className="container py-4 flex-grow-1 mb-4 d-flex flex-column justify-content-center"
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
            {/* Navigasi Mode ala Telegram */}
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
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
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
                  {/* Form Masuk via Link Komunikasi + Paste + Search */}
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
                              fontFamily: "var(--font-tommy-regular), sans-serif",
                              fontSize: "0.72rem",
                              color: "#9d958b",
                            }}
                          >
                            {foundGroup.membersJoined || 1} anggota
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

                      {/* Pilihan Tag dengan background warna */}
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
                          <AddTalkSvg size={18} active={addClicked} />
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
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="d-flex flex-column gap-2.5">
                    <AnimatePresence initial={false}>
                      {groups.map((grp) => {
                        const tagStyle = getTagStyle(grp.tag || "Diskusi Tech");
                        const isCopied = copiedId === grp.id;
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
                              <span
                                style={{ fontSize: "0.7rem", color: "#9d958b" }}
                              >
                                {grp.membersJoined || 1} anggota
                              </span>
                            </div>

                            {grp.topic && (
                              <p
                                className="mb-2"
                                style={{ fontSize: "0.8rem", color: "#cfc5b5" }}
                              >
                                {grp.topic}
                              </p>
                            )}

                            <div
                              className="p-2 rounded-2 mb-2.5"
                              style={{
                                fontSize: "0.72rem",
                                color: "#e6cfa1",
                                backgroundColor: "rgba(14, 12, 10, 0.65)",
                                border: "1px solid rgba(197, 160, 89, 0.16)",
                                wordBreak: "break-all",
                              }}
                            >
                              {getGroupLink(grp.code)}
                            </div>

                            <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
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
                                  backgroundColor: "rgba(38, 34, 29, 0.85)",
                                  border: "1px solid rgba(197, 160, 89, 0.34)",
                                  color: isCopied ? "#f0d08a" : "#e6cfa1",
                                }}
                              >
                                <CopyLinkSvg size={16} active={isCopied} />
                                <span>
                                  {isCopied ? "Link Tersalin" : "Salin Link"}
                                </span>
                              </motion.button>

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
                </motion.div>
              ) : (
                /* Ruang Komunikasi Mirip Telegram */
                <motion.div
                  key="talk-room-view"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                >
                  <div className="mb-2">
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
                      <BackArrowSvg size={16} active={backClicked} />
                      <span>Kembali</span>
                    </motion.button>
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
                              {activeGroup.membersJoined || 1} anggota
                              bergabung via link • geser chat orang lain ke kanan
                              untuk membalas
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

                        {/* Area Balon Chat */}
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
                          {activeGroup.messages.map((msg) => {
                            if (msg.systemJoin) {
                              return (
                                <div
                                  key={msg.id}
                                  className="text-center my-1"
                                  style={{
                                    fontFamily:
                                      "var(--font-tommy-regular), sans-serif",
                                    fontSize: "0.71rem",
                                    color: "#c5a059",
                                  }}
                                >
                                  {msg.text} • {msg.time}
                                </div>
                              );
                            }

                            const isSelf = msg.sender === currentUsername;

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
                                        avatarUrl={msg.avatar}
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
                                      {msg.replyTo && (
                                        <div
                                          className="px-2 py-1 mb-1.5 rounded-2"
                                          style={{
                                            fontFamily:
                                              "var(--font-tommy-regular), sans-serif",
                                            fontSize: "0.7rem",
                                            color: "#d6cbb9",
                                            backgroundColor:
                                              "rgba(12, 10, 8, 0.48)",
                                            borderLeft: "2px solid #c5a059",
                                          }}
                                        >
                                          <div style={{ fontWeight: 600 }}>
                                            @{msg.replyTo.sender}
                                          </div>
                                          <div className="text-truncate">
                                            {msg.replyTo.text}
                                          </div>
                                        </div>
                                      )}

                                      <div
                                        className="d-flex align-items-end justify-content-between gap-2.5 flex-wrap"
                                        style={{
                                          fontFamily:
                                            "var(--font-tommy-regular), sans-serif",
                                        }}
                                      >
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
                                      avatarUrl={msg.avatar || currentAvatar}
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
                                    {msg.replyTo && (
                                      <div
                                        className="px-2 py-1 mb-1.5 rounded-2"
                                        style={{
                                          fontFamily:
                                            "var(--font-tommy-regular), sans-serif",
                                          fontSize: "0.7rem",
                                          color: "#d6cbb9",
                                          backgroundColor:
                                            "rgba(12, 10, 8, 0.48)",
                                          borderLeft: "2px solid #c5a059",
                                        }}
                                      >
                                        <div style={{ fontWeight: 600 }}>
                                          @{msg.replyTo.sender}
                                        </div>
                                        <div className="text-truncate">
                                          {msg.replyTo.text}
                                        </div>
                                      </div>
                                    )}

                                    <div
                                      className="d-flex align-items-end justify-content-between gap-2.5 flex-wrap"
                                      style={{
                                        fontFamily:
                                          "var(--font-tommy-regular), sans-serif",
                                      }}
                                    >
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
                          })}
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
                                fontFamily:
                                  "var(--font-tommy-regular), sans-serif",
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
                        Belum ada grup Talk. Buat grup dulu di tab Daftar Talk.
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
