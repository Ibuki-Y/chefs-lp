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
  },
  {
    name: "Goods Shop",
    url: "https://chefsband.base.shop/",
    icon: FaBagShopping,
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
    <div className="min-h-screen">
      {/* Header with decorative elements */}
      <header className="pt-12 pb-6 text-center relative">
        <h1
          className="text-6xl sm:text-7xl font-bold mb-2"
          style={{
            fontFamily: 'var(--font-nunito), sans-serif',
            background: 'linear-gradient(135deg, #8B1538 0%, #C41E3A 30%, #E8456B 50%, #C41E3A 70%, #8B1538 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          chef&apos;s
        </h1>
        <p className="text-zinc-500 text-sm tracking-widest uppercase">
          ✦ Official Links ✦
        </p>
      </header>

      {/* Hero Image */}
      <div className="w-full max-w-xl mx-auto px-6">
        <div className="overflow-hidden rounded-2xl shadow-xl border-2 border-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/chiffon.jpeg"
            alt="chef's"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Links Section */}
      <main className="px-4 py-12">
        <div className="mx-auto max-w-md flex flex-col items-center gap-4">
          {/* Main Links */}
          <div className="w-full flex flex-col items-center gap-3">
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

          {/* Divider */}
          <div className="flex items-center gap-3 my-4 w-full max-w-xs">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent" />
            <span className="text-zinc-400 text-xs tracking-widest">MUSIC</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent" />
          </div>

          {/* Music Links */}
          <div className="w-full flex flex-col items-center gap-3">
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

          {/* Divider */}
          <div className="flex items-center gap-3 my-4 w-full max-w-xs">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent" />
            <span className="text-zinc-400 text-xs tracking-widest">SOCIAL</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent" />
          </div>

          {/* Social Links */}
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

          {/* Footer */}
          <footer className="mt-12 text-center text-zinc-400 text-xs">
            <p>&copy; {new Date().getFullYear()} chef&apos;s</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
