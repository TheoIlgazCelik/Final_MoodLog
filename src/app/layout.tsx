import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import { getUser } from "@/lib/dal";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoodLog",
  description: "Track your mood easily",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser(); // fetch user on server

  return (
    <html lang="en">
      <body>
        {/* Welcome message ABOVE navbar */}
        {user && (
          <div className="welcomeAboveNav">
            Welcome, {user.firstName}
          </div>
        )}

        {/* Navbar below the welcome */}
        <Navbar />

        <main>{children}</main>
      </body>
    </html>
  );
}

