import "./globals.css";

export const metadata = {
  title: "Homepage Clone",
  description: "UI Accuracy Test",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
