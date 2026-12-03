import "./globals.css";
import { LogoProvider } from "@/contexts/LogoContext";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "SVG Studio — Vector editor",
  description: "A focused workspace for editing SVG colors, layers, dimensions, and exports.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${plusJakartaSans.className} antialiased`} suppressHydrationWarning={true}>
        <LogoProvider>
          {children}
        </LogoProvider>
      </body>
    </html>
  );
}



