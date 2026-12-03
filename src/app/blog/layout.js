export const metadata = {
  title: "Blog - LogoVault | Design Insights & Branding Trends",
  description: "Discover the latest trends, expert insights, and creative inspiration from the world of logo design and branding. Read articles about design, branding, technology, and more.",
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BlogLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
