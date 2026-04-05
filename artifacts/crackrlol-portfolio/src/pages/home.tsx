import { motion } from "framer-motion";
import { SiYoutube, SiTiktok, SiDiscord } from "react-icons/si";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut", delay },
});

const socials = [
  {
    label: "YouTube",
    handle: "@Crackrlol06",
    href: "https://www.youtube.com/@Crackrlol06",
    icon: SiYoutube,
    color: "#FF0000",
  },
  {
    label: "TikTok",
    handle: "@crackrhehe",
    href: "https://www.tiktok.com/@crackrhehe",
    icon: SiTiktok,
    color: "#ffffff",
  },
  {
    label: "Discord Server",
    handle: "The Saltines",
    href: "https://discord.com/invite/A5RYCtEgxg",
    icon: SiDiscord,
    color: "#5865F2",
  },
];

const tags = ["Minecraft PvP", "Mace PvP", "Sword PvP", "CrackrSMP", "ArchiveSMP"];

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">

        {/* Profile picture */}
        <motion.div {...fade(0)} className="relative">
          <div className="w-28 h-28 rounded-2xl overflow-hidden ring-2 ring-border shadow-lg">
            <img
              src="/crackrpfp.png"
              alt="Crackrlol"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Name & title */}
        <motion.div {...fade(0.1)} className="text-center">
          <h1
            className="text-3xl font-bold tracking-tight text-foreground"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Crackrlol
          </h1>
          <p className="mt-1 text-sm text-muted-foreground font-medium tracking-wide uppercase">Minecraft Content Creator</p>
        </motion.div>

        {/* Description */}
        <motion.p
          {...fade(0.2)}
          className="text-center text-sm text-muted-foreground leading-relaxed"
        >
          I make videos and content surrounding Minecraft &amp; PvP, along with running two servers -{" "}
          <span className="text-foreground font-medium">CrackrSMP</span>{" "}
          (public) and{" "}
          <span className="text-foreground font-medium">ArchiveSMP</span>{" "}
          (private, scripted SMP).
        </motion.p>

        {/* Tags */}
        <motion.div {...fade(0.25)} className="flex flex-wrap justify-center gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full border border-border text-muted-foreground font-medium"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div {...fade(0.3)} className="w-full h-px bg-border" />

        {/* Social links */}
        <motion.div {...fade(0.35)} className="w-full flex flex-col gap-3">
          {socials.map(({ label, handle, href, icon: Icon, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 w-full px-5 py-4 rounded-xl bg-card border border-border hover:border-white/20 transition-all duration-200 hover:bg-muted"
            >
              <Icon style={{ color }} className="text-xl flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-foreground">{label}</div>
                <div className="text-xs text-muted-foreground">{handle}</div>
              </div>
              <svg
                className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </motion.div>

        {/* Discord username */}
        <motion.div
          {...fade(0.45)}
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <SiDiscord className="text-[#5865F2]" />
          <span>Discord: <span className="text-foreground font-medium">@ofccrackrlol</span></span>
        </motion.div>

        {/* Credit */}
        <motion.p {...fade(0.55)} className="text-xs text-muted-foreground/50">
          Website made by{" "}
          <a
            href="https://beanco.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-muted-foreground transition-colors"
          >
            Bean & Co.
          </a>
        </motion.p>

      </div>
    </div>
  );
}
