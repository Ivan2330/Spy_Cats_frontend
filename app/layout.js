export const metadata = {
  title: 'Spy Cats Dashboard',
  description: 'Manage spy cats (CRUD) for the Spy Cat Agency',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <img src="/sca-logo.svg" alt="SCA" width={28} height={28} />
            <div className="brand">Spy Cat Agency — Dashboard</div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
