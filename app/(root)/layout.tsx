export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main>
      {/* <p>Navbar</p> */}
      {children}
    </main>
  );
}
