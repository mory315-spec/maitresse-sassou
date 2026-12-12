import { Nunito } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SuiviVisites from '@/components/SuiviVisites';
import './globals.css';

const nunito = Nunito({ subsets: ['latin'], weight: ['300', '400', '600', '700', '800'] });

export const metadata = {
  metadataBase: new URL('https://maitresse-sassou.com'),
  title: { default: 'Maîtresse Sassou — scolarité des enfants français expatriés', template: '%s · Maîtresse Sassou' },
  description: "Cours en direct sur Zoom, livrets d'apprentissage et programmes pour aider les enfants français expatriés à réussir à l'école à l'étranger.",
  manifest: '/manifest.webmanifest',
  icons: { icon: '/app-icon-192.png', apple: '/app-icon-192.png' },
  appleWebApp: { capable: true, title: 'SassouSchool', statusBarStyle: 'default' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={nunito.className}>
        <Header />
        {children}
        <Footer />
        <SuiviVisites />
      </body>
    </html>
  );
}
