import './globals.css';

import Providers from '../components/Providers';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'NeonTube',
  description: 'A modern YouTube clone built with Next.js and Material UI',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
