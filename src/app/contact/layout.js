export const metadata = {
  title: "Contact Us - LogoVault | Get in Touch",
  description: "Have a question or need help? Contact LogoVault team. We'd love to hear from you.",
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
