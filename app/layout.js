import './globals.css';

export const metadata = {
  title: 'MAPID Platform: spatial AI you can just ask',
  description:
    'Ask in plain words. MAPID Platform runs the GIS, checks the accuracy and delivers the map, dashboard, command center or story map you need.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="color-scheme" content="light" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
