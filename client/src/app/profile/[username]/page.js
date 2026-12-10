import { Suspense } from "react";
import ProfileView from "@/views/ProfileView";

async function PublicProfileContent({ params }) {
  const resolved = await params;
  return <ProfileView targetUsername={resolved?.username || ""} />;
}

export default function PublicProfilePage({ params }) {
  return (
    <Suspense fallback={null}>
      <PublicProfileContent params={params} />
    </Suspense>
  );
}
