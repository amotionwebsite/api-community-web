import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center handcrafted-canvas px-3">
      <div
        className="smoked-glass p-4 p-md-5 text-center"
        style={{ maxWidth: "460px", width: "100%" }}
      >
        <div
          className="mb-1"
          style={{
            fontFamily: "var(--font-tommy-extra), sans-serif",
            fontSize: "2.4rem",
            color: "#e6cfa1",
            letterSpacing: "0.04em",
          }}
        >
          404
        </div>
        <h1
          className="h5 mb-2"
          style={{
            fontFamily: "var(--font-helvetica), sans-serif",
            color: "#f2ece1",
          }}
        >
          Halaman Tidak Ditemukan
        </h1>
        <p
          className="mb-4"
          style={{
            fontFamily: "var(--font-tommy-personal), sans-serif",
            fontSize: "0.84rem",
            color: "#9d958b",
            lineHeight: 1.6,
          }}
        >
          Tautan yang kamu buka tidak tersedia atau sudah dipindahkan. Kembali
          ke beranda komunitas Anak Programmer Indonesia.
        </p>
        <Link
          href="/"
          className="btn btn-sm px-4 py-2 rounded-pill text-decoration-none"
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
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
