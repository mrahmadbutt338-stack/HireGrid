import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import Preloader from '../components/Preloader';

export const metadata: Metadata = {
  title: 'HireGrid — Premium Full-Stack Recruitment Agency',
  description:
    'HireGrid helps top companies find highly skilled tech talent, students, and graduates matching their exact job requirements.',
  keywords: 'recruitment agency, hire talent, tech recruitment, find candidates, graduates recruitment',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F7F4EC] text-[#1A1A1A] min-h-screen flex flex-col antialiased">
        <Preloader />
        <CustomCursor />
        <Navbar />
        <main className="flex-grow pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
