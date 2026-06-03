import './globals.css';
import { Bebas_Neue, DM_Sans } from 'next/font/google';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Ashish Dodiya — Video Editor & Motion Graphics Artist',
  description:
    'Professional video editor with a Computer Science background. Expert in DaVinci Resolve, motion graphics, color grading, and visual storytelling.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable}`}>
      <body className="font-body bg-noir text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
