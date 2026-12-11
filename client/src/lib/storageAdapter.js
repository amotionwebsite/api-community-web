import { supabase, isSupabaseConfigured } from "./supabaseClient";

/**
 * Multi-provider image uploader:
 * 1. Cloudinary (utama, gratis ~25 kredit/bulan & kompresi WebP otomatis)
 * 2. Supabase Storage bucket "media" (fallback jika Cloudinary penuh / belum diset)
 * 3. Data URL terkompresi (fallback lokal jika belum terhubung ke cloud)
 */
export async function uploadCommunityImage(file, folder = "general") {
  if (!file) return "";

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  // Jalur 1: Cloudinary
  if (cloudName && uploadPreset) {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);
      formData.append("folder", `api-community/${folder}`);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: "POST", body: formData }
      );
      if (res.ok) {
        const data = await res.json();
        if (data.secure_url) return data.secure_url;
      }
    } catch (_) {
      // Lanjut ke jalur cadangan jika kuota Cloudinary tercapai
    }
  }

  // Jalur 2: Supabase Storage (bucket "media")
  if (isSupabaseConfigured && supabase) {
    try {
      const ext = file.name?.split(".").pop() || "webp";
      const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage
        .from("media")
        .upload(filePath, file, { upsert: true });

      if (!error) {
        const { data } = supabase.storage.from("media").getPublicUrl(filePath);
        if (data?.publicUrl) return data.publicUrl;
      }
    } catch (_) {
      // Lanjut ke fallback lokal
    }
  }

  // Jalur 3: Fallback Base64 lokal agar tetap bisa dites sebelum cloud disambungkan
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}
