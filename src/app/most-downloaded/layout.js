import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Most Downloaded Logos - Popular Brand Logos | LogoVault",
  description: "Discover the most popular logos downloaded by our community. Download trending brand logos in high-quality vector formats.",
};

export default function MostDownloadedLayout({ children }) {
  return (
      <>
        <Navbar />
        {children}
        <Footer />
      </>
    );
}
