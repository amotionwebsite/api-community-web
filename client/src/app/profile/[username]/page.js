import { Suspense } from "react";
import ProfileView from "@/views/ProfileView";

export default async function PublicProfilePage({ params }) {
  const resolved = await params;
  return (
    <Suspense fallback={null}>
      <ProfileView targetUsername={resolved?.username || ""} />
    </Suspense>
  );
}
