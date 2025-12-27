"use client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { logout } from "@/action/auth";

function DashboardPage() {
  const router = useRouter();

  async function handleLogout() {
    try {
      await logout();            // 1. Invalidate session & cookies
      router.replace("/login");  // 2. Redirect to login page
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Failed to logout. Try again.");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}

export default DashboardPage;
