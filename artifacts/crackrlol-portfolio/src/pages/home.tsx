import { motion } from "framer-motion";
import { SiYoutube, SiTiktok, SiDiscord } from "react-icons/si";
import { Crosshair, Shield, Activity, Monitor, Mouse, Keyboard, Cpu, Trophy, Users, Flame } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Minecraft dark landscape" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        </div>

        <div className="container relative z-10 px-6 md:px-12 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium tracking-wide">
              MINECRAFT PVP CONTENT CREATOR
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter uppercase mb-6 leading-none">
              Precision.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-muted-foreground">Performance.</span><br />
              <span className="text-primary">PvP.</span>
            </h1>
            <p className="max-w-xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              I am Crackrlol. I master the mechanics, break down the meta, and build communities around competitive Minecraft. No fluff, just sharp gameplay and calculated execution.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base" onClick={() => document.getElementById("content")?.scrollIntoView({ behavior: "smooth" })}>
                View Content
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base bg-transparent border-border hover:bg-white/5" onClick={() => window.open("https://www.youtube.com/@Crackrlol06", "_blank")}>
                <SiYoutube className="mr-2 h-5 w-5" /> Watch Latest
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PHILOSOPHY SECTION */}
      <section id="philosophy" className="py-24 md:py-32 relative border-t border-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-6">
                The <span className="text-primary">Mindset.</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  Minecraft PvP isn't just about clicking fast. It's about spacing, timing, resource management, and psychological pressure.
                </p>
                <p>
                  My content breaks down the barrier between casual play and high-tier competitive mechanics. Whether it's the explosive pace of Crystal PvP or the methodical spacing of Sword & Shield, every movement matters.
                </p>
                <p className="text-white font-medium border-l-2 border-primary pl-4 py-1">
                  "I don't just play the game. I analyze it, break it, and teach you how to dominate."
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-2 gap-4"
            >
              <motion.div variants={fadeIn} className="bg-card border border-card-border p-6 rounded-xl flex flex-col items-center text-center gap-3">
                <Crosshair className="w-8 h-8 text-primary" />
                <h3 className="font-heading font-bold">Accuracy</h3>
                <p className="text-sm text-muted-foreground">Perfected aim and hit-timing.</p>
              </motion.div>
              <motion.div variants={fadeIn} className="bg-card border border-card-border p-6 rounded-xl flex flex-col items-center text-center gap-3">
                <Activity className="w-8 h-8 text-primary" />
                <h3 className="font-heading font-bold">APM</h3>
                <p className="text-sm text-muted-foreground">High actions per minute execution.</p>
              </motion.div>
              <motion.div variants={fadeIn} className="bg-card border border-card-border p-6 rounded-xl flex flex-col items-center text-center gap-3 col-span-2">
                <Shield className="w-8 h-8 text-primary" />
                <h3 className="font-heading font-bold">Defense</h3>
                <p className="text-sm text-muted-foreground">Flawless shield mechanics and spacing.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CONTENT / PVP STYLES SECTION */}
      <section id="content" className="py-24 md:py-32 relative bg-secondary/30 border-t border-border">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="mb-16 md:mb-24 text-center md:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-4">
              The <span className="text-primary">Craft.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto md:mx-0">
              Content focused on deep mechanics, strategy, and high-tier competitive play. Covering multiple PvP disciplines and analyzing the meta.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {[
              { title: "Crystal PvP", desc: "Explosive, high-APM combat. Perfect timing, placement, and spatial awareness to secure the kill." },
              { title: "Sword & Shield", desc: "The classic duel. Spacing, hit-timing, shield breaks, and psychological pressure." },
              { title: "UHC & Pot", desc: "Resource management, rapid healing, and relentless aggression. Surviving the chaos." }
            ].map((style, i) => (
              <motion.div 
                key={i}
                variants={fadeIn}
                className="group relative bg-card border border-card-border p-8 md:p-10 rounded-xl overflow-hidden hover:border-primary/50 transition-colors duration-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500 transform translate-x-1/2 -translate-y-1/2" />
                <h3 className="text-2xl font-heading font-bold mb-3">{style.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {style.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. STATS & COMMUNITY */}
      <section id="stats" className="py-24 relative border-t border-border">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border"
          >
            <motion.div variants={fadeIn} className="flex flex-col items-center text-center">
              <Trophy className="w-8 h-8 text-primary mb-4" />
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">10k+</div>
              <div className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Duels Won</div>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center text-center">
              <Users className="w-8 h-8 text-primary mb-4" />
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">2</div>
              <div className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Active Servers</div>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center text-center">
              <Flame className="w-8 h-8 text-primary mb-4" />
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">Daily</div>
              <div className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Content Drops</div>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center text-center">
              <Activity className="w-8 h-8 text-primary mb-4" />
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">99%</div>
              <div className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Win Rate (Alt)</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. SERVERS SECTION */}
      <section id="servers" className="py-24 md:py-32 bg-secondary/30 relative border-y border-border">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-4">
              The <span className="text-primary">Servers.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Two distinct experiences. One massive community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* CrackrSMP */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col bg-card border border-card-border rounded-2xl overflow-hidden"
            >
              <div className="h-48 md:h-64 bg-zinc-900 relative flex items-center justify-center border-b border-border">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80" />
                <h3 className="relative z-10 text-4xl md:text-5xl font-heading font-bold tracking-tighter text-white">CrackrSMP</h3>
              </div>
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-green-500" />
                  <span className="text-sm font-medium tracking-wide uppercase text-green-500">Public Server • Open to All</span>
                </div>
                <p className="text-muted-foreground text-lg mb-8 flex-grow">
                  The public battleground. Join the community, build your legacy, and test your skills against players from around the world. No whitelist required.
                </p>
                <Button className="w-full py-6 text-lg font-medium" variant="outline" onClick={() => window.open("https://discord.com/invite/A5RYCtEgxg", "_blank")}>
                  Join via Discord
                </Button>
              </div>
            </motion.div>

            {/* ArchiveSMP */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col bg-card border border-primary/20 rounded-2xl overflow-hidden relative"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <div className="h-48 md:h-64 bg-zinc-950 relative flex items-center justify-center border-b border-border">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80" />
                <h3 className="relative z-10 text-4xl md:text-5xl font-heading font-bold tracking-tighter text-white">ArchiveSMP</h3>
              </div>
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-primary" />
                  <span className="text-sm font-medium tracking-wide uppercase text-primary">Private Server • Invite Only</span>
                </div>
                <p className="text-muted-foreground text-lg mb-8 flex-grow">
                  A scripted, story-driven SMP environment. Curated narratives, intense rivalries, and high-stakes cinematic content. Where the lore is forged.
                </p>
                <Button className="w-full py-6 text-lg font-medium bg-white text-black hover:bg-gray-200" disabled>
                  Access Restricted
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. GEAR & SETUP */}
      <section id="gear" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="mb-16 md:mb-24 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-4">
              The <span className="text-primary">Arsenal.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Hardware tailored for competitive edge and low latency.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors">
              <Mouse className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-1">Mouse</h3>
              <p className="text-sm text-muted-foreground">Lightweight, high polling rate. Built for butterfly clicking.</p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors">
              <Keyboard className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-1">Keyboard</h3>
              <p className="text-sm text-muted-foreground">Rapid trigger linear switches for instant strafing.</p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors">
              <Monitor className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-1">Display</h3>
              <p className="text-sm text-muted-foreground">240Hz+ refresh rate. Zero motion blur.</p>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors">
              <Cpu className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-1">System</h3>
              <p className="text-sm text-muted-foreground">High single-core clock speeds to push max FPS in Minecraft.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONNECT SECTION */}
      <section id="connect" className="py-24 md:py-32 bg-secondary/30 border-t border-border">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-8">
              Join the <span className="text-primary">Saltines.</span>
            </h2>
            
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              <a 
                href="https://www.youtube.com/@Crackrlol06" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-lg bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                <SiYoutube className="w-6 h-6 text-[#FF0000]" />
                <span className="font-medium text-lg">YouTube</span>
              </a>
              
              <a 
                href="https://www.tiktok.com/@crackrhehe" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-lg bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                <SiTiktok className="w-6 h-6 text-white" />
                <span className="font-medium text-lg">TikTok</span>
              </a>

              <a 
                href="https://discord.com/invite/A5RYCtEgxg" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-lg bg-card border border-border hover:border-[#5865F2] hover:bg-[#5865F2]/10 transition-all duration-300"
              >
                <SiDiscord className="w-6 h-6 text-[#5865F2]" />
                <span className="font-medium text-lg">The Saltines</span>
              </a>
            </div>

            <div className="mt-12 inline-block px-6 py-3 rounded-full bg-background border border-border">
              <p className="text-muted-foreground">
                Discord Contact: <span className="text-white font-mono ml-2">@ofccrackrlol</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-border/50 bg-background text-center">
        <p className="text-muted-foreground text-sm font-medium tracking-wide">
          &copy; {new Date().getFullYear()} Crackrlol.
        </p>
      </footer>
    </div>
  );
}
