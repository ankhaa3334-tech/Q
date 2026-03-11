"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { useEffect, useRef } from "react";

export default function UserSync() {
  const { isLoaded, isSignedIn, user } = useUser();
  const { getToken } = useAuth();
  const syncedRef = useRef(false);

  useEffect(() => {
    // Only sync if signed in, user data is loaded, and we haven't synced yet
    if (!isLoaded || !isSignedIn || !user || syncedRef.current) {
      return;
    }

    syncedRef.current = true;
    const controller = new AbortController();

    const sync = async () => {
      try {
        const token = await getToken();
        const res = await fetch("/api/users/sync", {
          method: "POST",
          credentials: "include",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            clerkId: user.id,
            email: user.primaryEmailAddress?.emailAddress,
            fullName: user.fullName,
            imageUrl: user.imageUrl,
          }),
        });

        if (controller.signal.aborted) {
          return;
        }

        if (res.ok) {
          console.log("User synced to DB");
          return;
        }

        const errorText = await res.text();
        console.error(`Sync failed: ${res.status} - ${errorText}`);
        // Reset ref if it failed so it can try again on next render
        syncedRef.current = false;
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        console.error("Sync network error:", err);
        syncedRef.current = false;
      }
    };

    void sync();

    return () => controller.abort();
  }, [
    getToken,
    isLoaded,
    isSignedIn,
    user?.id,
    user?.primaryEmailAddress?.emailAddress,
    user?.fullName,
    user?.imageUrl,
  ]);

  return null;
}
