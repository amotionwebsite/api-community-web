"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "../components/Navbar";

const InfoSvg = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M11 12c-.465-.061-.834-.25-.986-.741a1 1 0 0 1 1-.399c.188-.322.506-.454.984-.54c.571.237.983.429 1 v5.154c.182.14.348.162.366.386A1.01 1 0 0 1 13 17.858c-.282.168-.479.155-.166-.371-.818-.018-.282-.168-.479-.155-.386-.248-.7072a.361.361 0 0 1-.887-.466c.489-.76.29-1.09 1.128c.196.356.068.479.8 0 0 1-.465.127-.464c-.483.12.006c-1.75-.119-2.446-.721-4.805-1.712C1.854 16.668.9325 5.169 4.703a0.8 0 0 1 3.148-1.399 10.2 10.2 0 0 1 4.428-.624c1.75.119 2.446.721 4.805 1.712 5.399 3.382 5.825 1.091 1.185 19.157 15.359a9.8 9.8 0 0 1-3.348 1.899 10.2 10.2 0 0 1-4.428.624c-1.75-.119-2.446-.721-4.805-1.712-5.399-3.382-5.825-1.091-1.185-19.157-15.359a9.8 9.8 0 0 1 3.348-1.899 10.2 10.2 0 0 1 4.428-.624c1.75.119 2.446.721 4.805 1.712 5.399 3.382 5.825 1.091 1.185 19.157 15.359a9.8 9.8 0 0 1-3.348 1.899 10.2 10.2 0 0 1-4.428.624m.116-17.347a8 8 0 0 0-4.377 1.733C2.83 9.744 3.51 12.708 5.585 15.825a8 8 0 0 0 4.377-1.733c1.907-1.481 11.951-2.585 11.875a8.1 8.1 0 0 0-3.841-.946"
    />
  </svg>
);

const FlagSvg = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M6 15.618V21c-.012.398-.322.325-.134.561 0 0 1-.609.406C4.688 22.142 4.042 21.639 4 21V5.238c.025-.82.331-1.018.943-2.181.496-.61 1.434-.812 1.653-.6 43 3.522-.544 5.138.154.411.178.764.433 1.191.62.466.215.967.354 1.477.41.704.077 1.394-.019 2.058-.22403.403-1.151c.827-.213 1.478.438 1.265 1.265A1.695 1.695 0 0 1 19.664 15.618c-.623-.487-.244-.875-.626-.255-.966-.403-.279-.835-.252-.75-.399.78-.453 1.564-.332 2.288-.143 2.952-.287 2.389 1.452-12.352 3.035-.421 1.322-.683 1.421-.322-.683 1.421-.322-.683 1.43.387.259.201.403.219 1.039a10.2 10.2 0 0 1-4.428.624c-1.75-.119-2.446-.721-4.805-1.712-5.399-3.382-5.825-1.091-1.185-19.157-15.359a9.8 9.8 0 0 1 3.348-1.899 10.2 10.2 0 0 1 4.428-.624c1.75.119 2.446.721 4.805 1.712 5.399 3.382 5.825-1.091 1.185-19.157 15.359a9.8 9.8 0 0 1 3.348-1.899 10.2 10.2 0 0 1 4.428-.624c1.75.119 2.446.721 4.805 1.712 5.399 3.382 5.825-1.091 1.185-19.157 15.359a9.8 9.8 0 0 1 3.348-1.899 10.2 10.2 0 0 1 4.428-.624c1.75.119 2.446.721 4.805 1.712 5.399 3.382 5.825-1.091 1.185-19.157 15.359a9.8 9.8 0 0 1 3.348-1.899 10.2 10.2 0 0 1 4.428-.624m.116-17.347a8 8 0 0 0-4.377 1.733C2.83 9.744 3.51 12.708 5.585 15.825a8 8 0 0 0 4.377-1.733c1.907-1.481 11.951-2.585 11.875a8.1 8.1 0 0 0-3.841-.946"
    />
  </svg>
);

const CheckMisiSvg = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className="flex-shrink-0 mt-0.5"
    style={{ color: "#76a582" }}
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M14.522 4.497a8.06 8.06 0 0 0-4.238-.105 8 8 0 0 0-2.168 1.546c-2.575 2.189-2.975 9.295 1 12.484 3.255 2.012 8.023 2.257 10.883-.796a8 8 0 0 0 2.044-4.209c.069-.428.093-.812.011-.91-.338-1.222-.4961-.783-.594-.49-2.029-3.946-.2397-.291-.854-.152-1.402-.101-2.034.16-2.186.682-4.348 1.947-6.215.288-1.858-2.041 1.632-2.668-.226-.478-.454-.58-.345-.323 1.195-.552 1.891-.157 1.657-.554 2.177.102.283.236.245.465.236.705 1.379-.17 2.648-.17 4.825 0 1-.017-.524.218-.995.789-1.122.581-.039.181.215.392.451.164.922.07 1.399.581.26.528.351.588.973.165 1.002 2.553 1.927 6.523.566 1.748 1.613 4.155 1.089-.981.872 1 1.42 1.034-.937 1.097-1.184-2.889.532c-.231-.114-.48-.273-.734.388a1 1 0 0 1-.44.288c-.172-.1.224-.43-.1.746.275-.229.667-.386-.918-.5166-2.388-7.193a1 1 0 0 1 .175 1.75 9 9 0 0 0-.954.45e-1.103 1.193-.141 3.234 1.521 2.064.36-.858.697-.232.954-.46.963.85-.985 1.878 1.455 3.405 2.802 4.173"
    />
  </svg>
);

const LoveSvg = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M11.671 6.976c.934 9.327.844 5.931 4.974.937 4.244-2.431 2.755-5.649 9.606-.713.983-1.453.969-2.207 1.607-.358.231-.792.494-1.328.697v7.5 2.5 0 0 1-.907.144-.768-.041-1.518-.552-2.18c.955a1 01 0 0 1-1.414-1.289c6.185 16.27.866 2.668 2.636 7.962 8.583 3.758 8.311 1.045 12 6.867a-1.88 1.487c-2.88-1.582-4.877-.58-5.955 1.588a5.7 5 7 009-.756 2.551c-.181 2.175 2.493 5.611 4.872 7.279.18.23 2.726 1.878 3.165 1.823.268-.027.539-.253.76-.399-.541c-1.785-1.19-3.267-2.203-2.979-5.224.445-2.28 2.803-3.714 4.918-2.475a9 9 0 0 1 1.193-.141 3.234 1.521 2.064.36-.858.697-.232.954-.46.963.85-.985 1.878 1.455 3.405 2.802 4.173"
    />
  </svg>
);

const DiscordSvg = ({ size = 17 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M17.047 17.716-.881-.896-.652.341-.788.31-1.647.885a10.9 10.9 0 0 1-.6.948 54-.679-.179-.814-.266-1.487-.683-.58.062.179.886.565 1.141.678.698.648.011 1.4 14-.465 1.434-.229-.031-.338-1.222-.4961-.783-.594-.49-2.029-3.946-.2397-.291-.854-.152-1.402-.101-2.034.16-2.186.682-4.348 1.947-6.215.288-1.858-2.041 1.632-2.668-.226-.478-.454-.58-.345-.323 1.195-.552 1.891-.157 1.657-.554 2.177.102.283.236.245.465.236.705 1.379-.17 2.648-.17 4.825 0 1-.017-.524.218-.995.789-1.122.581-.039.181.215.392.451.164.922.07 1.399.581.26.528.351.588.973.165 1.002 2.553 1.927 6.523.566 1.748 1.613 4.155 1.089-.981.872 1 1.42 1.034-.937 1.097-1.184-2.889.532c-.231-.114-.48-.273-.734.388a1 1 0 0 1-.44.288c-.172-.1.224-.43-.1.746.275-.229.667-.386-.918-.5166-2.388-7.193a1 1 0 0 1 .175 1.75 9 9 0 0 0-.954.45e-1.103 1.193-.141 3.234 1.521 2.064.36-.858.697-.232.954-.46.963.85-.985 1.878 1.455 3.405 2.802 4.173"
    />
  </svg>
);

const SupportHandSvg = ({ size = 17 }) => (
  <svg
    width={size}
    height={size}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
  >
    <path d="M0 0h24v24H0z" fill="none" />
    <path
      fill="currentColor"
      d="M11.671 6.976c.934 9.327.844 5.931 4.974.937 4.244-2.431 2.755-5.649 9.606-.713.983-1.453.969-2.207 1.607-.358.231-.792.494-1.328.697v7.5 2.5 0 0 1-.907.144-.768-.041-1.518-.552-2.18c.955a1 01 0 0 1-1.414-1.289c6.185 16.27.866 2.668 2.636 7.962 8.583 3.758 8.311 1.045 12 6.867a-1.88 1.487c-2.88-1.582-4.877-.58-5.955 1.588a5.7 5 7 009-.756 2.551c-.181 2.175 2.493 5.611 4.872 7.279.18.23 2.726 1.878 3.165 1.823.268-.027.539-.253.76-.399-.541c-1.785-1.19-3.267-2.203-2.979-5.224.445-2.28 2.803-3.714 4.918-2.475a9 9 0 0 1 1.193-.141 3.234 1.521 2.064.36-.858.697-.232.954-.46.963.85-.985 1.878 1.455 3.405 2.802 4.173"
    />
  </svg>
);

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

export default function DashboardView() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bannerY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const bannerScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <div className="min-vh-100 d-flex flex-column handcrafted-canvas pb-5">
      <Navbar />

      <main className="container py-4 flex-grow-1 mb-4" style={{ maxWidth: "740px" }}>
        {/* 1. Hero Sambutan dengan Video Banner API & Animasi Masuk-Keluar Scroll */}
        <motion.section
          ref={heroRef}
          initial={{ opacity: 0, y: 18, scale: 0.985, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.16 }}
          transition={{ duration: 0.65, ease: SMOOTH_EASE }}
          className="smoked-glass overflow-hidden mb-3 text-start"
        >
          {/* Area Video Banner Full-bleed */}
          <div
            className="position-relative w-100 overflow-hidden"
            style={{
              height: "242px",
              backgroundColor: "#15120f",
            }}
          >
            <motion.video
              style={{
                y: bannerY,
                scale: bannerScale,
                objectPosition: "center 26%",
              }}
              src="/banners.mp4"
              poster="/banners.png"
              autoPlay
              loop
              muted
              playsInline
              className="w-100 h-100 object-fit-cover"
            />

            {/* Blur tipis dan halus hanya di bagian bawah banner agar logo banner tetap jelas */}
            <div
              className="position-absolute bottom-0 start-0 w-100"
              style={{
                height: "64px",
                backdropFilter: "blur(5px)",
                WebkitBackdropFilter: "blur(5px)",
                maskImage:
                  "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 100%)",
                pointerEvents: "none",
                zIndex: 1,
              }}
            />

            {/* Lapisan Fade Gelap Halus Menyatu ke Dasar Kapsul */}
            <div
              className="position-absolute bottom-0 start-0 w-100"
              style={{
                height: "74px",
                background:
                  "linear-gradient(to top, #15120f 0%, rgba(21, 18, 15, 0.84) 44%, rgba(21, 18, 15, 0.28) 72%, rgba(21, 18, 15, 0) 100%)",
                pointerEvents: "none",
                zIndex: 2,
              }}
            />
          </div>

          {/* Judul + Deskripsi Rapat */}
          <div
            className="px-4 pb-4 position-relative"
            style={{ marginTop: "-10px", zIndex: 3 }}
          >
            <h1
              style={{
                fontFamily: "var(--font-coolvetica), sans-serif",
                color: "#f2ece1",
                lineHeight: 1.24,
                textShadow: "0 2px 12px rgba(0, 0, 0, 0.7)",
              }}
              className="h3 mb-1.5"
            >
              Selamat Datang di Website Anak Programmer Indonesia
            </h1>

            <p
              className="mb-0"
              style={{
                fontFamily: "var(--font-tommy-personal), sans-serif",
                fontWeight: 400,
                fontSize: "0.86rem",
                color: "#cfc5b5",
                lineHeight: 1.66,
              }}
            >
              Ruang singgah digital bagi developer Indonesia untuk saling bantu
              bedah error, berbagi catatan ngoding lintas perangkat, dan merilis
              karya teknologi bersama-sama tanpa batasan latar belakang.
            </p>
          </div>
        </motion.section>

        {/* 2. Tentang Anak Programmer Indonesia (Animasi Keluar-Masuk Saat Scroll Atas/Bawah) */}
        <motion.section
          initial={{ opacity: 0, y: 24, scale: 0.975 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.56, ease: SMOOTH_EASE }}
          className="smoked-glass p-4 mb-3 text-start"
        >
          <div
            className="d-flex align-items-center gap-2 mb-2"
            style={{
              fontFamily: "var(--font-tommy-medium), sans-serif",
              fontSize: "0.76rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#c5a059",
            }}
          >
            <InfoSvg size={18} />
            <span>Tentang Anak Programmer Indonesia</span>
          </div>

          <p
            className="mb-0"
            style={{
              fontFamily: "var(--font-tommy-personal), sans-serif",
              fontWeight: 400,
              fontSize: "0.88rem",
              color: "#b8ad9e",
              lineHeight: 1.7,
            }}
          >
            Anak Programmer Indonesia (API) lahir dari semangat kolaborasi
            akar rumput—mulai dari pelajar yang baru menulis baris HTML pertama
            di layar ponsel hingga engineer yang membangun sistem skala
            produksi. Di sini setiap pertanyaan dihargai, setiap bug dibedah
            bareng, dan setiap karya kecil dirayakan sebagai langkah maju.
          </p>
        </motion.section>

        {/* 3. Visi & Misi Komunitas API (Tanpa API // 01, 3 Pilar Utama & Nomor 01-03, Animasi Scroll Dua Arah) */}
        <motion.section
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.58, ease: SMOOTH_EASE }}
          className="smoked-glass p-4 mb-3 text-start"
        >
          <div
            className="d-flex align-items-center gap-2 mb-3"
            style={{
              fontFamily: "var(--font-tommy-medium), sans-serif",
              fontSize: "0.76rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#c5a059",
            }}
          >
            <FlagSvg size={18} />
            <span>Visi &amp; Misi Komunitas API</span>
          </div>

          {/* Kartu Visi Utama */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.48, ease: SMOOTH_EASE }}
            className="p-3.5 mb-3.5 rounded-4 position-relative overflow-hidden"
            style={{
              backgroundColor: "#16130f",
              backgroundImage:
                "radial-gradient(circle at 92% 18%, rgba(197, 160, 89, 0.14) 0%, transparent 55%), repeating-linear-gradient(135deg, rgba(197, 160, 89, 0.04) 0px, rgba(197, 160, 89, 0.04) 1px, transparent 1px, transparent 10px)",
              border: "1px solid rgba(197, 160, 89, 0.22)",
              boxShadow: "inset 0 1px 0 rgba(255, 240, 200, 0.06)",
            }}
          >
            <div className="mb-1.5">
              <span
                className="px-2.5 py-0.5 rounded-pill"
                style={{
                  fontFamily: "var(--font-tommy-medium), sans-serif",
                  fontSize: "0.68rem",
                  letterSpacing: "0.06em",
                  backgroundColor: "rgba(197, 160, 89, 0.16)",
                  border: "1px solid rgba(197, 160, 89, 0.35)",
                  color: "#e6cfa1",
                }}
              >
                VISI UTAMA
              </span>
            </div>

            <p
              className="mb-0"
              style={{
                fontFamily: "var(--font-tommy-personal), sans-serif",
                fontSize: "0.87rem",
                color: "#f2ece1",
                lineHeight: 1.64,
              }}
            >
              Menjadi wadah kolaborasi programmer Indonesia yang inklusif dan
              terbuka bagi siapa saja—membuktikan bahwa keterbatasan perangkat
              bukanlah penghalang untuk melahirkan inovasi digital.
            </p>
          </motion.div>

          {/* Header Misi Komunitas */}
          <span
            className="d-block mb-2.5"
            style={{
              fontFamily: "var(--font-tommy-medium), sans-serif",
              fontSize: "0.76rem",
              letterSpacing: "0.06em",
              color: "#c5a059",
            }}
          >
            MISI KOMUNITAS
          </span>

          {/* Daftar Misi dengan Animasi Keluar-Masuk Saat Scroll */}
          <div className="d-flex flex-column gap-2">
            {[
              "Membangun budaya saling bantu tanpa menghakimi dalam memecahkan bug, error, dan arsitektur kode.",
              "Mendorong anggota berani merilis side-project sejak dini serta memberi masukan yang membangun.",
              "Menghubungkan developer lintas daerah Indonesia dalam diskusi rutin dan kolaborasi proyek terbuka.",
            ].map((misi, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.44,
                  delay: i * 0.06,
                  ease: SMOOTH_EASE,
                }}
                className="p-2.5 rounded-3 d-flex align-items-start gap-2.5"
                style={{
                  backgroundColor: "rgba(14, 12, 10, 0.55)",
                  border: "1px solid rgba(197, 160, 89, 0.14)",
                }}
              >
                <CheckMisiSvg size={18} />
                <span
                  className="flex-grow-1"
                  style={{
                    fontFamily: "var(--font-tommy-personal), sans-serif",
                    fontSize: "0.84rem",
                    color: "#cfc5b5",
                    lineHeight: 1.6,
                  }}
                >
                  {misi}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 4. Support API + Animasi Tombol Join Discord & Support Komunitas */}
        <motion.section
          initial={{ opacity: 0, y: 24, scale: 0.975 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.56, ease: SMOOTH_EASE }}
          className="smoked-glass p-4 text-start"
        >
          <div
            className="d-flex align-items-center gap-2 mb-2"
            style={{
              fontFamily: "var(--font-tommy-medium), sans-serif",
              fontSize: "0.76rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#c5a059",
            }}
          >
            <LoveSvg size={18} />
            <span>Support Anak Programmer Indonesia</span>
          </div>

          <p
            className="mb-3"
            style={{
              fontFamily: "var(--font-tommy-personal), sans-serif",
              fontSize: "0.84rem",
              color: "#b8ad9e",
              lineHeight: 1.6,
            }}
          >
            Dukung keberlangsungan server, bot komunitas, dan event belajar
            bareng API dengan bergabung ke kanal resmi atau ikut berkontribusi
            di repositori terbuka kami.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.08, ease: SMOOTH_EASE }}
            className="d-flex flex-column gap-2"
            style={{ maxWidth: "230px" }}
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              href="https://discord.gg/ayABncj9Jc"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-segan w-100 px-3 py-1.5 d-inline-flex align-items-center justify-content-center gap-2"
            >
              <DiscordSvg size={17} />
              <span>Gabung Komunitas</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              href="https://saweria.co/apicommunity"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-glass-subtle w-100 px-3 py-1.5 d-inline-flex align-items-center justify-content-center gap-2"
            >
              <SupportHandSvg size={17} />
              <span>Support Komunitas</span>
            </motion.a>
          </motion.div>
        </motion.section>
      </main>
    </div>
  );
}
