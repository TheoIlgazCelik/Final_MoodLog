import { getUser } from "@/lib/dal";
import type { Metadata } from "next";
import HelpButton from "./components/HelpButton";
import Navbar from "./components/Navbar";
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
          {/* Only show Navbar if user is logged in */}
        {user ? <Navbar /> : null}

        <main>{children}</main>
        <HelpButton />
      </body>
    </html>
  );
}
