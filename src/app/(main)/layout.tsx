import type { ReactNode } from "react";
import Header from "@/Components/Common/Header";
import Footer from "@/Components/Common/Footer";
import RequireAuth from "@/Components/Common/RequireAuth";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <RequireAuth>{children}</RequireAuth>
      </main>
      <Footer />
    </div>
  );
}
