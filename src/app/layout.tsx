// ...existing code...
import "./globals.css";

export const metadata = {
  title: "One click Pro",
  description: "Automatic video enhancement with slow motion and cinematic color",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
// ...existing code...