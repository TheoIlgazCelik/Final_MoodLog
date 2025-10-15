import { getUser } from "@/lib/dal";
import type { Metadata } from "next";
import waveGif from "./assets/wave.gif";
import HelpButton from "./components/HelpButton";
import Navbar from "./components/Navbar";
import "./globals.css";
import AffirmationGen from "./components/AffirmationGen";
import Image from "next/image";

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
            Welcome{user.firstName ? `, ${user.firstName}` : ""}
            <Image
              src={waveGif.src}
              alt="wave"
              unoptimized
              className="welcome-gif"
              width={200}
              height={200}
            />
          </div>
        )}

          {/* Only show Navbar if user is logged in */}
        {user ? <Navbar /> : null}

        <main>{children}</main>
        <HelpButton />
      </body>
    </html>
  );
}
