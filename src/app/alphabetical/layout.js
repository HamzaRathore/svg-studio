import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Alphabetical Logos - Browse All Brand Logos A-Z | LogoVault",
  description: "Browse all brand logos alphabetically. Find logos from A to Z and download high-quality vector logos for free.",
};

export default function AlphabeticalLayout({ children }) {
  return (
      <>
        <Navbar />
        {children}
        <Footer />
      </>
    );
}
