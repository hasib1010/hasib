import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";
import "../admin.css";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <LoginForm />;
}
