const BLOCKED_SPAM_KEYWORDS = [
  "slot gacor",
  "judol",
  "judi online",
  "togel",
  "maxwin",
  "scatter hitam",
  "casino online",
  "sbobet",
  "rtp live",
  "deposit pulsa tanpa potongan",
];

const DANGEROUS_EXTENSIONS = [
  ".exe",
  ".apk",
  ".bat",
  ".cmd",
  ".sh",
  ".msi",
  ".scr",
  ".html",
  ".htm",
  ".svg",
  ".php",
  ".js",
];

export function sanitizeExternalUrl(rawUrl) {
  if (typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "";
    }
    return parsed.toString();
  } catch {
    return "";
  }
}

export function containsBlockedSpam(text) {
  if (typeof text !== "string" || !text) return false;
  const lower = text.toLowerCase();
  return BLOCKED_SPAM_KEYWORDS.some((kw) => lower.includes(kw));
}

export function validateMediaUpload(
  file,
  { allowAnimated = false, maxImageMB = 5, maxVideoMB = 20 } = {}
) {
  if (!file || typeof file.name !== "string") {
    return { ok: false, reason: "File tidak valid." };
  }

  const lowerName = file.name.toLowerCase();
  if (DANGEROUS_EXTENSIONS.some((ext) => lowerName.endsWith(ext))) {
    return {
      ok: false,
      reason: "Format file berbahaya ditolak demi keamanan akun.",
    };
  }

  const allowedStatic = ["image/jpeg", "image/png", "image/webp"];
  const allowedAnimated = [
    ...allowedStatic,
    "image/gif",
    "video/mp4",
    "video/webm",
  ];
  const allowedTypes = allowAnimated ? allowedAnimated : allowedStatic;

  if (!allowedTypes.includes(file.type)) {
    return {
      ok: false,
      reason: allowAnimated
        ? "Gunakan format JPG, PNG, WEBP, GIF, MP4, atau WEBM."
        : "Gunakan format gambar JPG, PNG, atau WEBP.",
    };
  }

  const isVideo = file.type.startsWith("video/");
  const maxBytes = (isVideo ? maxVideoMB : maxImageMB) * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      ok: false,
      reason: `Ukuran file melebihi batas maksimal ${
        isVideo ? maxVideoMB : maxImageMB
      } MB.`,
    };
  }

  return { ok: true, reason: "" };
}
