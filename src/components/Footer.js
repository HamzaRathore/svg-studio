import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
        {/* TOP SECTION */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-[2.5fr_1fr_1fr_1fr] gap-8">
          {/* LOGO + TEXT */}
          <div>
            <Image
              src="/assets/navbar/logo.svg"
              alt="LogoVault"
              width={136}
              height={42}
            />

            <p className="mt-4 text-sm text-gray-500 max-w-xs leading-relaxed">
              The world's largest library of brand logos in vector format. Built
              for designers, by designers. All rights reserved to respective
              brand owners.
            </p>
          </div>

          {/* DISCOVER */}
          {/* <div>
            <h4 className="text-sm font-medium text-gray-900 mb-4">Discover</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>New Additions</li>
              <li>Most Popular</li>
              <li>Categories</li>
              <li>Random</li>
            </ul>
          </div> */}

          {/* COMMUNITY */}
          {/* <div>
            <h4 className="text-sm font-medium text-gray-900 mb-4">
              Community
            </h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Submit a Logo</li>
              <li>Request a Logo</li>
              <li>Forum</li>
              <li>Blog</li>
            </ul>
          </div> */}

          {/* LEGAL */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/terms" className="hover:text-gray-700 transition-colors">Terms of Use</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-gray-700 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/contact" className="hover:text-gray-700 transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-100 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* COPYRIGHT */}
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} LogoVault Inc. Not affiliated with any brand featured.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-6">
            <img
              src="/assets/footer/twitter.svg"
              alt="Twitter"
              className="w-4 h-4 opacity-70"
            />
            <img
              src="/assets/footer/github.svg"
              alt="GitHub"
              className="w-4 h-4 opacity-70"
            />
            <img
              src="/assets/footer/social.svg"
              alt="Dribbble"
              className="w-4 h-4 opacity-70"
            />
          </div>

          {/* LANGUAGE */}
          {/* <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
            <img
              src="/assets/footer/language.svg"
              alt="Language"
              className="w-3.5 h-3.5"
            />
            <span className="text-xs text-gray-600">English</span>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
