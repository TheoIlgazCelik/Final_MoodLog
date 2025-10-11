import { getUser } from '@/lib/dal';
import type { Metadata } from 'next';
import waveGif from './assets/wave.gif';
import HelpButton from './components/HelpButton';
import Navbar from './components/Navbar';
import './globals.css';
import AffirmationGen from './components/AffirmationGen';

export const metadata: Metadata = {
  title: 'MoodLog',
  description: 'Track your mood easily',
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
            <img src={waveGif.src} alt="wave" className="welcome-gif" />
          </div>
        )}

        {/* Navbar below the welcome */}
        <Navbar />

        <main>{children}</main>
        <HelpButton />
      </body>
    </html>
  );
}
