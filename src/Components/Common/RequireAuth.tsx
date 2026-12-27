"use client";
import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Loading from "@/Components/others/Loading";
import { useIsSignedIn } from "@/utils/session";

// Sends visitors to the login page and back. The real protection is in the backend.
const RequireAuth = ({ children }: { children: ReactNode }) => {
  const isSignedIn = useIsSignedIn();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isSignedIn === false) {
      router.replace(pathname === "/" ? "/login" : `/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [isSignedIn, router, pathname]);

  return isSignedIn ? children : <Loading line={3} />;
};

export default RequireAuth;
