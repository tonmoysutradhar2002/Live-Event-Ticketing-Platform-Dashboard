import { Suspense, type ReactNode } from "react";
import Logo from "@/Components/Common/Logo";

// Suspense, because the pages read the address with useSearchParams
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f9f5ff] to-[#d9cfe6] px-4 py-8">
      <div className="mx-auto max-w-sm">
        <div className="text-center text-brand">
          <Logo />
        </div>
        <main className="mt-8 space-y-5">
          <Suspense>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}
