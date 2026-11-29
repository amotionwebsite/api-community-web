"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import Navbar from "@/components/Navbar";
import { useAuthStore } from "@/store/useAuthStore";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const NAV_SPRING = { type: "spring", stiffness: 430, damping: 28, mass: 0.85 };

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
        color: "#ff9b9b",
      };
    case "Workflow":
      return {
        backgroundColor: "rgba(56, 138, 92, 0.24)",
        borderColor: "rgba(95, 205, 142, 0.45)",
        color: "#9ef0be",
      };
    case "Diskusi Tech":
      return {
        backgroundColor: "rgba(197, 160, 89, 0.22)",
        borderColor: "rgba(197, 160, 89, 0.45)",
        color: "#ebd094",
      };
    case "Tips & Trik":
      return {
        backgroundColor: "rgba(62, 124, 185, 0.24)",
        borderColor: "rgba(105, 175, 245, 0.45)",
        color: "#9ed0ff",
      };
    default:
      return {
        backgroundColor: "rgba(138, 86, 196, 0.24)",
        borderColor: "rgba(176, 128, 238, 0.45)",
        color: "#cfaeff",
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
        d="M12.746 2.027a10 10 0 0 1 4.699 1.584c5.563 3.618 6.124 11.579 1.116 15.936a10 10 0 0 1-2.998 1.8 10.1 10.1 0 0 1-4.309.626 10 10 0 0 1-4.699-1.584C.992 16.771.431 8.81 5.439 4.453a10 10 0 0 1 2.998-1.8 10.1 10.1 0 0 1 4.309-.626M11 11H8a1 1 0 0 0-.44.102c-.967.473-.599 1.838.44 1.898h3v3c.06 1.039 1.425 1.407 1.898.44A1 1 0 0 0 13 16v-3h3a1 1 0 0 0 .44-.102c.967-.473.599-1.838-.44-1.898h-3V8a1 1 0 0 0-.102-.44C12.425 6.593 11.06 6.961 11 8Z"
      />
    ) : (
      <path
        fill="currentColor"
        d="M13 13v3c-.05.755-.802 1.269-1.5.866a1 1 0 0 1-.366-.366c-.101-.175-.121-.302-.134-.5v-3H8c-.755-.05-1.269-.802-.866-1.5.088-.152.214-.278.366-.366.175-.101.302-.121.5-.134h3V8c.05-.755.802-1.269 1.5-.866.152.088.278.214.366.366.101.175.121.302.134.5v3h3c.755.05 1.269.802.866 1.5a1 1 0 0 1-.366.366c-.175.101-.302.121-.5.134Zm5.809 6.325a10 10 0 0 1-3.791 2.212 10.1 10.1 0 0 1-4.563.345 10 10 0 0 1-3.503-1.247C1.179 17.254.289 9.233 5.192 4.675a10 10 0 0 1 3.79-2.212 10.1 10.1 0 0 1 4.563-.345 10 10 0 0 1 3.503 1.247c5.773 3.381 6.663 11.402 1.761 15.96m-7.435-15.3a8 8 0 0 0-4.377 1.733C2.03 9.744 3.51 17.709 9.585 19.629a8 8 0 0 0 7.418-1.387c4.967-3.985 3.487-11.951-2.588-13.871a8.1 8.1 0 0 0-3.041-.346"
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
        d="M15.324 7.026C16.308 7.186 16.961 8.031 17 9v11c-.022.535-.202 1.03-.586 1.414s-.879.564-1.414.586H4c-.535-.022-1.03-.202-1.414-.586S2.022 20.535 2 20V9c.046-1.146.854-1.954 2-2h11ZM20 15c0-.656-.167-1.543.56-1.898a1 1 0 0 1 1.065.118c.246.197.357.473.375.78v1c-.046 1.146-.854 1.954-2 2h-1l-.229-.026c-.797-.186-1.033-1.244-.396-1.754A1.04 1.04 0 0 1 19 15Zm1.229-6.974c.466.109.745.514.771.974v1c-.036.63-.584 1.124-1.229.974-.466-.109-.745-.514-.771-.974V9c.036-.63.584-1.124 1.229-.974M20 4c-.656 0-1.543.167-1.898-.56a1 1 0 0 1 .273-1.22A1.04 1.04 0 0 1 19 2h1c1.146.046 1.954.854 2 2v1l-.026.229c-.186.797-1.244 1.033-1.754.396A1.04 1.04 0 0 1 20 5ZM9 4v1a1.04 1.04 0 0 1-.22.625c-.51.637-1.568.401-1.754-.396L7 5V4c.046-1.146.854-1.954 2-2h1c.233.013.441.071.625.22a1 1 0 0 1 .155 1.405c-.197.246-.473.357-.78.375Zm6.229-1.974c.797.186 1.033 1.244.396 1.754A1.04 1.04 0 0 1 15 4h-1c-.307-.018-.583-.129-.78-.375a1 1 0 0 1-.194-.854c.109-.466.514-.745.974-.771h1Z"
      />
    ) : (
      <path
        fill="currentColor"
        d="M3.886 21.993C2.798 21.894 2.04 21.092 2 20V9c.018-.494.18-.961.513-1.333C2.897 7.239 3.431 7.021 4 7h11c.494.018.961.18 1.333.513.428.384.646.918.667 1.487v11c-.042 1.135-.865 1.958-2 2H4Zm.12-12.987v10.988h10.988V9.006Zm15.988 5.988c.015-.396-.096-1.085.14-1.494.436-.755 1.606-.601 1.832.241L22 14v1c-.042 1.135-.865 1.958-2 2h-1c-.271-.018-.511-.096-.707-.293-.535-.534-.282-1.477.448-1.673.376-.101.903-.027 1.253-.04m.04-6.253c.196-.73 1.139-.983 1.673-.448.197.196.275.436.293.707v1c-.018.271-.096.511-.293.707-.25.25-.624.351-.966.259-.453-.122-.711-.515-.741-.966V9Zm-.04-4.735c-.35-.013-.877.061-1.253-.04-.73-.196-.983-1.139-.448-1.673.196-.197.436-.275.707-.293h1c1.135.042 1.958.865 2 2v1l-.034.259c-.226.842-1.396.996-1.832.241-.236-.409-.125-1.098-.14-1.494m-10.988 0c-.013.35.061.877-.04 1.253-.196.73-1.139.983-1.673.448C7.096 5.511 7.018 5.271 7 5V4c.042-1.135.865-1.958 2-2h1l.259.034c.842.226.996 1.396.241 1.832-.409.236-1.098.125-1.494.14m4.735-.04c-.73-.196-.983-1.139-.448-1.673.196-.197.436-.275.707-.293h1c.271.018.511.096.707.293.25.25.351.624.259.966-.122.453-.515.711-.966.741h-1Z"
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
        d="M19.324 10.026c.984.16 1.637 1.005 1.676 1.974v8c-.017.43-.129.83-.386 1.181-.385.526-.973.793-1.614.819h-7c-.43-.017-.83-.129-1.181-.386-.526-.385-.793-.973-.819-1.614v-8c.046-1.146.854-1.954 2-2h7ZM14.732 3c.531 0 1.069-.059 1.592.026.984.16 1.637 1.005 1.676 1.974v3h-6c-2.266.065-3.935 1.734-4 4v7H5c-1.146-.046-1.954-.854-2-2V5c.039-.969.692-1.814 1.676-1.974C5.199 2.941 5.737 3 6.268 3c.433-.636.949-.97 1.732-1h5c.783.03 1.299.364 1.732 1M8.5 4a.514.514 0 0 0-.5.5v1c.017.216.127.403.342.475L8.5 6h4c.216-.017.403-.127.475-.342L13 5.5v-1a.514.514 0 0 0-.5-.5Z"
      />
    ) : (
      <path
        fill="currentColor"
        d="M18 9c.368 0 .923-.04 1.344.033.967.168 1.621 1.007 1.656 1.967v9c-.021.569-.239 1.103-.667 1.487-.372.333-.839.495-1.333.513h-8c-.96-.035-1.799-.689-1.967-1.656C8.96 19.923 9 19.368 9 19H5c-1.135-.042-1.958-.865-2-2V5c.035-.96.689-1.799 1.656-1.967C5.151 2.947 5.902 3 6.273 3c.392-.617.992-.973 1.727-1h5c.735.027 1.335.383 1.727 1 .508 0 1.279-.08 1.839.085C17.425 3.338 17.968 4.122 18 5Zm-6.994 2.006v8.988h7.988v-8.988ZM6 5l-.994.006v11.988L9 17v-6c.042-1.135.865-1.958 2-2h5l-.006-3.994L15 5c-.084 1.14-.827 1.957-2 2H8c-1.173-.043-1.916-.86-2-2m2.006-.994v.988h4.988v-.988Z"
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
        d="m17.174 15.76 3.654 3.654c.359.41.405 1.009 0 1.414s-1.004.359-1.414 0l-3.654-3.654c-1.408 1.022-2.767 1.643-4.523 1.794C5.216 19.486.57 13.705 2.394 7.934a8.52 8.52 0 0 1 5.54-5.54C13.705.57 19.486 5.216 18.968 11.237c-.151 1.756-.772 3.115-1.794 4.523m-6.903-9.734c-.704.164-1.002 1.037-.551 1.599.328.41.688.334 1.149.402a2.51 2.51 0 0 1 2.104 2.104l.053.598a.998.998 0 0 0 1.599.551c.402-.322.4-.799.349-1.27a4.6 4.6 0 0 0-.203-.932 4.54 4.54 0 0 0-3.781-3.052c-.189-.02-.505-.049-.719 0"
      />
    ) : (
      <path
        fill="currentColor"
        d="M13.865 7.51q.357.4.609.873c.334.627.527 1.343.524 2.055-.001.452-.235.861-.68 1.01-.25.084-.527.065-.763-.053-.543-.27-.512-.695-.576-1.21a2.51 2.51 0 0 0-1.863-2.107c-.587-.148-1.182.029-1.511-.633a1.005 1.005 0 0 1 .233-1.195c.64-.565 2.138-.065 2.779.276.47.251.894.586 1.248.984m3.311 8.252 3.652 3.652c.359.41.405 1.01 0 1.414-.404.405-1.004.359-1.414 0l-3.652-3.652c-1.145.85-2.399 1.459-3.814 1.702C5.871 19.921.72 14.327 2.272 8.355a8.5 8.5 0 0 1 1.979-3.618A8.55 8.55 0 0 1 7.68 2.478c6.112-2.146 12.292 3.095 11.198 9.47-.243 1.415-.852 2.669-1.702 3.814M9.938 4.025a6.5 6.5 0 0 0-3.844 1.697 6.5 6.5 0 0 0-1.727 2.622c-1.558 4.436 2.021 9.03 6.695 8.631a6.5 6.5 0 0 0 3.844-1.697 6.5 6.5 0 0 0 1.727-2.622c1.558-4.436-2.021-9.03-6.695-8.631"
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
        d="M18 11.716V19h1c.233.013.441.071.625.22.76.609.298 1.727-.625 1.78H3l-.229-.026c-.797-.186-1.033-1.244-.396-1.754A1.04 1.04 0 0 1 3 19h1V5c.046-1.146.854-1.954 2-2h8.137l-1.878 1.877c-.497.535-.82 1.174-.872 1.911-.062.884.275 1.689.87 2.33l2.12 2.123c1.096 1.018 2.308 1.112 3.623.475m-4.77 1.308a1.516 1.516 0 0 0-1.206 1.746 1.516 1.516 0 0 0 1.746 1.206 1.516 1.516 0 0 0 1.206-1.746 1.516 1.516 0 0 0-1.746-1.206m3.564-7.026H20a1 1 0 0 1 .44.102c.967.473.599 1.838-.44 1.898h-3.208c.254.255.579.502.675.871.19.726-.496 1.411-1.222 1.22-.197-.052-.301-.128-.453-.261l-2.12-2.123c-.179-.205-.292-.429-.292-.707s.114-.502.293-.707l2.12-2.119c.152-.133.256-.209.453-.26.727-.191 1.412.495 1.221 1.221-.096.367-.419.611-.673.865"
      />
    ) : (
      <path
        fill="currentColor"
        d="M6 5v14h10v-6.5c.031-.544.431-1 1-1s.969.456 1 1V19h1c.233.013.441.071.625.22.76.609.298 1.727-.625 1.78H3l-.229-.026c-.797-.186-1.033-1.244-.396-1.754A1.04 1.04 0 0 1 3 19h1V5l.026-.324C4.186 3.692 5.031 3.039 6 3h5.5c.46.026.865.305.974.771.15.645-.344 1.193-.974 1.229Zm7.77 6.024a1.516 1.516 0 0 1 1.206 1.746 1.516 1.516 0 0 1-1.746 1.206 1.516 1.516 0 0 1-1.206-1.746 1.516 1.516 0 0 1 1.746-1.206m3.024-5.025H20c.173.01.282.024.44.101.967.473.599 1.839-.44 1.899h-3.208c.254.254.579.501.675.869.191.727-.495 1.412-1.222 1.221-.197-.052-.301-.128-.453-.261l-2.12-2.123c-.179-.205-.292-.428-.292-.707s.113-.502.293-.706l2.12-2.12c.152-.133.256-.209.453-.261.726-.19 1.412.495 1.221 1.221-.096.368-.419.613-.673.867"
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
      d="m6.414 7 1.793 1.793c.499.569.33 1.464-.448 1.673a1 1 0 0 1-.518 0c-.194-.052-.299-.128-.448-.259l-3.5-3.5c-.422-.481-.381-1.233.207-1.573.175-.101.302-.121.5-.134h10c4.148.084 7.31 3.453 6.971 7.625a6.86 6.86 0 0 1-1.062 3.128C18.584 17.806 16.43 18.951 14 19H5c-.639-.042-1.142-.603-.966-1.259.122-.453.515-.711.966-.741h8.976c2.248-.053 4.183-1.4 4.823-3.596.178-.61.237-1.254.177-1.887-.252-2.638-2.401-4.455-5-4.517Z"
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
          ? "rgba(197, 160, 89, 0.28)"
          : "rgba(95, 135, 185, 0.24)",
        border: isSelf
          ? "1px solid rgba(235, 198, 118, 0.6)"
          : "1px solid rgba(150, 185, 225, 0.35)",
        color: isSelf ? "#f0d08a" : "#cfe2f7",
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
      className="px-3 py-2 rounded-3"
      style={{
        width: "fit-content",
        maxWidth: "82%",
        cursor: !disabled ? "grab" : "default",
        backgroundColor: "rgba(34, 31, 28, 0.86)",
        border: "1px solid rgba(145, 165, 195, 0.24)",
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
  const chatContainerRef = useRef(null);
  const [showTalkSettings, setShowTalkSettings] = useState(false);
  const [antiRasisEnabled, setAntiRasisEnabled] = useState(true);
  const [allowMemberLink, setAllowMemberLink] = useState(false);

  const [groups, setGroups] = useState([
    {
      id: "grp-1",
      name: "Bedah CORS & Next.js",
      topic: "Grup komunikasi cepat bahas error deploy & API.",
      tag: "Bug & Error",
      code: "cors-nextjs-101",
      adminUsername: "rizky_dev",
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

  useEffect(() => {
    if (viewMode === "room" && chatContainerRef.current) {
      const el = chatContainerRef.current;
      requestAnimationFrame(() => {
        el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
      });
    }
  }, [viewMode, activeRoomId, activeGroup?.messages?.length]);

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
    setTimeout(() => setAddClicked(false), 320);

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
      adminUsername: currentUsername,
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
    const rawCleanMsg = chatInput.trim();
    const blockedWords = ["anjing", "babi", "bangsat", "kontol", "memek", "ngentot", "tolol", "goblok", "cina", "pribumi", "kafir", "nigga", "nigger", "rasis"];
    const hasToxic = antiRasisEnabled && blockedWords.some((w) => new RegExp("\\b" + w + "\\b", "i").test(rawCleanMsg));
    if (hasToxic) {
      alert("Pesan ditahan oleh Filter Keamanan Talk (terdeteksi kata kasar/SARA).");
      return;
    }
    const cleanMsg = rawCleanMsg;
    if (!cleanMsg || !activeGroup) return;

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
                    const isCopied = copiedId === grp.id;
                    return (
                      <motion.div
                        key={grp.id}
                        layout
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="smoked-glass p-3"
                        style={{ borderColor: "rgba(197, 160, 89, 0.24)" }}
                      >
                        <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-1.5">
                          <div className="d-flex align-items-center gap-2 flex-wrap">
                            <span
                              style={{
                                fontFamily: "var(--font-tommy-bold), sans-serif",
                                fontSize: "0.94rem",
                                color: "#f2ece1",
                              }}
                            >
                              {grp.name}
                            </span>
                            <span
                              className="px-2 py-0.5 rounded-pill"
                              style={{
                                fontSize: "0.66rem",
                                backgroundColor: getTagStyle(grp.tag || "Diskusi Tech").backgroundColor,
                                border: `1px solid ${getTagStyle(grp.tag || "Diskusi Tech").borderColor}`,
                                color: getTagStyle(grp.tag || "Diskusi Tech").color,
                              }}
                            >
                              {grp.tag || "Diskusi Tech"}
                            </span>
                          </div>
                          <span
                            style={{
                              fontFamily: "var(--font-tommy-regular), sans-serif",
                              fontSize: "0.72rem",
                              color: "#9d958b",
                            }}
                          >
                            {grp.membersJoined || 1} anggota
                          </span>
                        </div>

                        {grp.topic && (
                          <p
                            className="mb-2.5"
                            style={{
                              fontFamily: "var(--font-tommy-regular), sans-serif",
                              fontSize: "0.78rem",
                              color: "#cfc5b7",
                              lineHeight: 1.45,
                              wordBreak: "break-word",
                            }}
                          >
                            {grp.topic}
                          </p>
                        )}

                        <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
                          {(grp.adminUsername === currentUsername || grp.allowMemberLink) && (
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.94 }}
                              transition={NAV_SPRING}
                              onClick={() => handleCopyLink(grp)}
                              className="btn btn-sm px-3 py-1 rounded-pill d-inline-flex align-items-center gap-1.5"
                              style={{
                                fontSize: "0.73rem",
                                fontFamily: "var(--font-tommy-medium), sans-serif",
                                backgroundColor: "rgba(38, 34, 29, 0.85)",
                                border: "1px solid rgba(197, 160, 89, 0.34)",
                                color: isCopied ? "#f0d08a" : "#e6cfa1",
                              }}
                            >
                              <CopyLinkSvg size={16} active={isCopied} />
                              <span>{isCopied ? "Link Tersalin" : "Salin Link"}</span>
                            </motion.button>
                          )}

                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.96 }}
                            transition={NAV_SPRING}
                            onClick={() => {
                              setActiveRoomId(grp.id);
                              setReplyTo(null);
                              setShowTalkSettings(false);
                              setViewMode("room");
                            }}
                            className="btn btn-sm px-3 py-1 rounded-pill d-inline-flex align-items-center gap-1.5 ms-auto"
                            style={{
                              fontSize: "0.73rem",
                              fontFamily: "var(--font-tommy-medium), sans-serif",
                              background: "linear-gradient(180deg, #e2c27d 0%, #c5a059 100%)",
                              color: "#16120e",
                              border: "1px solid rgba(255, 236, 188, 0.45)",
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
                {showTalkSettings && activeGroup.adminUsername === currentUsername && (
                  <div
                    className="p-2.5 mb-2.5 rounded-3"
                    style={{
                      backgroundColor: "rgba(18, 15, 12, 0.85)",
                      border: "1px solid rgba(197, 160, 89, 0.28)",
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-tommy-bold), sans-serif", color: "#e2c27d" }}>
                        Pengaturan Keamanan Talk (Admin)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyLink(activeGroup)}
                        className="btn btn-sm px-2.5 py-0.5 rounded-pill"
                        style={{
                          fontSize: "0.68rem",
                          backgroundColor: "rgba(197, 160, 89, 0.18)",
                          color: "#e2c27d",
                          border: "1px solid rgba(197, 160, 89, 0.35)",
                        }}
                      >
                        {copiedId === activeGroup.id ? "Link Tersalin" : "Salin Link Admin"}
                      </button>
                    </div>
                    <div className="d-flex flex-column gap-1.5" style={{ fontSize: "0.72rem", color: "#cfc5b7" }}>
                      <label className="d-flex align-items-center justify-content-between mb-0">
                        <span>Filter Otomatis Anti-Rasis & Kata Kasar</span>
                        <input
                          type="checkbox"
                          checked={antiRasisEnabled}
                          onChange={(e) => setAntiRasisEnabled(e.target.checked)}
                        />
                      </label>
                      <label className="d-flex align-items-center justify-content-between mb-0">
                        <span>Izinkan Member Menyalin Link Talk</span>
                        <input
                          type="checkbox"
                          checked={!!activeGroup.allowMemberLink}
                          onChange={(e) => {
                            const nextVal = e.target.checked;
                            setAllowMemberLink(nextVal);
                            setGroups((prev) =>
                              prev.map((g) => (g.id === activeGroup.id ? { ...g, allowMemberLink: nextVal } : g))
                            );
                          }}
                        />
                      </label>
                    </div>
                  </div>
                )}

                  <div className="smoked-glass p-3.5">
                    {activeGroup ? (
                      <>
                        <div
                          className="d-flex align-items-center justify-content-between gap-2 pb-2.5 mb-3 border-bottom flex-wrap"
                          style={{ borderColor: "rgba(197, 160, 89, 0.16)" }}
                        >
                          <div>
                            <div className="d-flex align-items-center gap-2 flex-wrap w-100">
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
                                    getTagStyle(activeGroup.tag || "Diskusi Tech")
                                      .borderColor
                                  }`,
                                  color: getTagStyle(
                                    activeGroup.tag || "Diskusi Tech"
                                  ).color,
                                }}
                              >
                                {activeGroup.tag || "Diskusi Tech"}
                              </span>
                    {(activeGroup.adminUsername === currentUsername) && (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        transition={NAV_SPRING}
                        onClick={() => setShowTalkSettings((prev) => !prev)}
                        title="Pengaturan Talk (Admin)"
                        className="btn btn-sm p-1 ms-auto border-0 d-inline-flex align-items-center justify-content-center"
                        style={{ background: "transparent" }}
                      >
                        {!showTalkSettings ? (
                          <svg width="22" height="22" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="#e2c27d" d="M12.474 8.03a3.9 3.9 0 0 1 2.02.845c3.12 2.54 1.029 7.522-2.968 7.096a3.9 3.9 0 0 1-2.02-.845c-3.12-2.54-1.029-7.522 2.968-7.096m-.747 1.991c-.43.058-.833.26-1.14.567-1.345 1.345-.195 3.646 1.686 3.392.43-.058.833-.26 1.14-.567 1.345-1.345.195-3.646-1.686-3.392m3.375-7.488c.414.054.809.251 1.178.429.526.254.938.493 1.42.823.36.246.813.538 1.046.937.245.421.18.833.177 1.296a3.4 3.4 0 0 0 .44 1.732c.241.418.576.773.97 1.051.605.427 1.234.519 1.474 1.309.258.851.281 3.12-.057 3.938-.083.2-.217.387-.379.532-.213.189-.484.286-.728.425a3.4 3.4 0 0 0-1.28 1.247 3.4 3.4 0 0 0-.44 1.732c.002.28.053.563-.005.842a1.5 1.5 0 0 1-.269.592c-.542.707-2.515 1.821-3.384 2.023-.803.187-1.198-.313-1.87-.623A3.3 3.3 0 0 0 12 20.503c-.482 0-.958.113-1.395.315-.792.366-1.134.895-2.082.561-.789-.279-1.535-.69-2.223-1.161-.484-.331-.987-.668-1.176-1.244-.108-.331-.049-.648-.047-.99a3.4 3.4 0 0 0-.44-1.732 3.3 3.3 0 0 0-.97-1.05c-.605-.427-1.234-.52-1.474-1.309-.263-.868-.263-2.916 0-3.784.067-.219.176-.404.329-.574.232-.261.537-.368.834-.537.42-.239.795-.556 1.083-.945a3.3 3.3 0 0 0 .623-1.667c.058-.637-.132-1.252.289-1.802.252-.328.614-.57.949-.799.482-.33.894-.569 1.42-.823.396-.191.88-.442 1.347-.444.487-.002.812.261 1.212.495A3.4 3.4 0 0 0 12 3.5c.482 0 .958-.114 1.395-.316.581-.268 1.019-.741 1.707-.651M7.064 5.715c.119 2.215-.998 4.151-2.977 5.155a8.7 8.7 0 0 0 0 2.263c1.979 1.003 3.096 2.939 2.977 5.154.61.468 1.248.838 1.958 1.133 1.86-1.212 4.096-1.212 5.956 0a8.6 8.6 0 0 0 1.958-1.133c-.119-2.215.998-4.15 2.977-5.154a8.7 8.7 0 0 0 0-2.263c-1.979-1.004-3.096-2.94-2.977-5.155a8.6 8.6 0 0 0-1.959-1.133c-1.859 1.212-4.095 1.212-5.954 0a8.6 8.6 0 0 0-1.959 1.133" />
                          </svg>
                        ) : (
                          <svg width="22" height="22" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="#000000" d="M15.181 2.537c.473.083 1.105.412 1.526.637q.61.326 1.169.733c.441.32.874.631 1.021 1.179.091.337.021.662.025 1.005.008.579.149 1.154.439 1.658a3.4 3.4 0 0 0 1.217 1.21c.522.31.978.438 1.206 1.064.11.301.162.918.179 1.106l.037.87c0 .507-.049 1.22-.148 1.72a1.53 1.53 0 0 1-.673 1.004c-.316.204-.662.33-.965.562a3.3 3.3 0 0 0-.853.964 3.4 3.4 0 0 0-.439 1.658c-.004.343.066.668-.025 1.005a1.5 1.5 0 0 1-.26.529c-.183.235-.561.504-.761.65-.738.537-1.571 1.01-2.439 1.301-.811.272-1.126-.076-1.78-.443a3.4 3.4 0 0 0-1.657-.45c-.582 0-1.151.166-1.657.45-.654.367-.969.715-1.78.443-.868-.291-1.701-.764-2.439-1.301-.2-.145-.578-.415-.761-.65a1.5 1.5 0 0 1-.26-.529c-.091-.337-.021-.662-.025-1.005a3.4 3.4 0 0 0-.439-1.658 3.4 3.4 0 0 0-1.217-1.209c-.642-.381-1.109-.486-1.275-1.321C2.049 13.22 2 12.505 2 11.999s.049-1.221.147-1.72c.083-.415.317-.773.674-1.003.317-.204.662-.33.965-.563.343-.263.636-.589.853-.964.29-.504.431-1.079.439-1.658.005-.452-.082-.854.126-1.278.259-.527 1.016-.994 1.491-1.292q.588-.369 1.221-.653c.356-.159.751-.353 1.156-.352.518 0 .843.293 1.271.533a3.35 3.35 0 0 0 2.088.421 3.5 3.5 0 0 0 1.226-.421c.529-.296.867-.627 1.524-.512m-3.588 6.489a3 3 0 0 0-1.714.852c-2.018 2.017-.295 5.475 2.528 5.094a3 3 0 0 0 1.714-.852c2.018-2.017.295-5.475-2.528-5.094" />
                          </svg>
                        )}
                      </motion.button>
                    )}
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
                              terhubung via link • geser chat orang lain ke kanan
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
                                    ? "rgba(197, 160, 89, 0.24)"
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
                          ref={chatContainerRef} style={{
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
                                    fontSize: "0.7rem",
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
                    className="d-flex justify-content-start mb-3"
                  >
                    <SwipeableOtherBubble
                      msg={msg}
                      onReply={setReplyTo}
                      disabled={false}
                    >
                      <div className="d-flex align-items-center gap-1.5 mb-1 px-1">
                        <UserAvatar
                          username={msg.sender}
                          avatarUrl={msg.avatar}
                          isSelf={false}
                        />
                        <span
                          style={{
                            fontFamily: "var(--font-tommy-medium), sans-serif",
                            fontSize: "0.72rem",
                            color: "#cfe2ff",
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
                          backgroundColor: "rgba(34, 31, 28, 0.9)",
                          border: "1px solid rgba(145, 165, 195, 0.24)",
                        }}
                      >
                        {msg.replyTo && (
                          <div
                            className="px-2 py-1 mb-1.5 rounded-2"
                            style={{
                              fontFamily: "var(--font-tommy-regular), sans-serif",
                              fontSize: "0.7rem",
                              color: "#d6e0f0",
                              backgroundColor: "rgba(12, 10, 8, 0.48)",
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
                          className="d-flex align-items-end gap-2 flex-wrap"
                          style={{
                            fontFamily: "var(--font-tommy-regular), sans-serif",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "0.82rem",
                              color: "#f2ece1",
                              lineHeight: 1.4,
                              wordBreak: "break-word",
                            }}
                          >
                            {msg.text}
                          </span>
                          <span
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
                                className="d-flex justify-content-end mb-3"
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
                    dragTransition={{ bounceStiffness: 900, bounceDamping: 40 }}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -34) {
                        setReplyTo({ sender: msg.sender, text: msg.text });
                      }
                    }}
                    className="d-flex flex-column align-items-end"
                    style={{
                      width: "fit-content",
                      maxWidth: "80%",
                      cursor: "grab",
                    }}
                  >
                    <div className="d-flex align-items-center gap-1.5 mb-1 px-1 justify-content-end">
                      <span
                        style={{
                          fontFamily: "var(--font-tommy-medium), sans-serif",
                          fontSize: "0.72rem",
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
                        backgroundColor: "rgba(197, 160, 89, 0.22)",
                        border: "1px solid rgba(226, 194, 125, 0.42)",
                      }}
                    >
                      {msg.replyTo && (
                        <div
                          className="px-2 py-1 mb-1.5 rounded-2"
                          style={{
                            fontFamily: "var(--font-tommy-regular), sans-serif",
                            fontSize: "0.7rem",
                            color: "#f5e8c9",
                            backgroundColor: "rgba(12, 10, 8, 0.48)",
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
                        className="d-flex align-items-end gap-2 flex-wrap"
                        style={{
                          fontFamily: "var(--font-tommy-regular), sans-serif",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.82rem",
                            color: "#f2ece1",
                            lineHeight: 1.4,
                            wordBreak: "break-word",
                          }}
                        >
                          {msg.text}
                        </span>
                        <span
                          style={{
                            fontSize: "0.66rem",
                            color: "#d4c3a3",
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
            });
              }
            }}
            className="px-3 py-2 rounded-3"
            style={{
              width: "fit-content",
              maxWidth: "82%",
              cursor: "grab",
              backgroundColor: "rgba(197, 160, 89, 0.2)",
              border:
                "1px solid rgba(226, 194, 125, 0.42)"
            }}>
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
                              fontSize: "0.75rem",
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
