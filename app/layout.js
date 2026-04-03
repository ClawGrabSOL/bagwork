import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Bagwork — Community for Every BagsApp Token',
  description: 'Build and join communities for every token launched on BagsApp. Free, persistent, owned by you.',
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
  openGraph: {
    title:       'Bagwork',
    description: 'Community for every BagsApp token.',
    type:        'website',
  },
};

export const viewport = { themeColor: '#1acd33' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><link rel="icon" type="image/png" href="/favicon.png" /></head>
      <body>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-bag-border py-6 mt-16 bg-bag-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-bag-muted">
              <span className="font-bold text-bag-accent tracking-tight text-sm">Bagwork</span>
              <span>Community for every token launched on BagsApp.</span>
              <span>© {new Date().getFullYear()}</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
