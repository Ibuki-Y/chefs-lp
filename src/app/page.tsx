import {
  FaGlobe,
  FaBagShopping,
  FaXTwitter,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaApple,
  FaSpotify,
} from "react-icons/fa6";

const links = [
  {
    name: "Official Website",
    url: "https://chefs.jp/",
    icon: FaGlobe,
    description: "公式サイト",
  },
  {
    name: "Goods Shop",
    url: "https://chefsband.base.shop/",
    icon: FaBagShopping,
    description: "グッズストア",
  },
];

const musicLinks = [
  {
    name: "Apple Music",
    url: "https://music.apple.com/jp/artist/chefs/1592627921",
    icon: FaApple,
  },
  {
    name: "Spotify",
    url: "https://open.spotify.com/intl-ja/artist/7I6vgeUew4Ew1pxztnFhMa",
    icon: FaSpotify,
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/channel/UC78f6ZpTcNM_0mLF-3BQSfg",
    icon: FaYoutube,
  },
];

const socialLinks = [
  {
    name: "X (Twitter)",
    url: "https://x.com/chefs_band",
    icon: FaXTwitter,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/chefs_band/",
    icon: FaInstagram,
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@chefs_band",
    icon: FaTiktok,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 sm:py-16">
      <main className="w-full max-w-md flex flex-col items-center gap-8">
        {/* Logo / Band Name */}
        <div className="text-center mb-4">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-wider mb-2">
            CHEFS
          </h1>
          <p className="text-zinc-400 text-sm tracking-widest uppercase">
            Official Links
          </p>
        </div>

        {/* Main Links */}
        <div className="w-full flex flex-col gap-3">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-button"
            >
              <link.icon />
              <span>{link.name}</span>
            </a>
          ))}
        </div>

        {/* Music Section */}
        <div className="w-full">
          <h2 className="text-center text-zinc-500 text-xs tracking-widest uppercase mb-4">
            Music
          </h2>
          <div className="flex flex-col gap-3">
            {musicLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-button"
              >
                <link.icon />
                <span>{link.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="w-full">
          <h2 className="text-center text-zinc-500 text-xs tracking-widest uppercase mb-4">
            Social
          </h2>
          <div className="flex justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                title={link.name}
              >
                <link.icon />
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-zinc-600 text-xs">
          <p>&copy; {new Date().getFullYear()} CHEFS. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
