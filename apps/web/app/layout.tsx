export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ padding: '20px' }}>
          <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
            <h1>Fullstack Monorepo</h1>
            <p>Next.js 14 + Express + PostgreSQL + TurboRepo</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}