import { Outlet } from "react-router";
import { Navbar } from "./Navbar";
import { Toaster } from "./ui/sonner";
import { AnimatedBackground } from "./AnimatedBackground";

export function RootLayout() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Toaster position="top-right" />
    </div>
  );
}