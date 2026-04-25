import "./globals.css";

export const metadata = {
  title: "EsPaz&Ohm",
  description: "Pausas de bienestar con atmósfera, privacidad y continuidad.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
