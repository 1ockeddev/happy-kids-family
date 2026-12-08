import type { Metadata } from "next";
import "./globals.css";
import { LiffProvider } from "@/components/LiffProvider";

export const metadata: Metadata = {
  title: "KinderCare System",
  description: "Kindergarten Management System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>
        <LiffProvider>
          {children}
        </LiffProvider>
      </body>
    </html>
  );
}
