import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <button 
          onClick={() => scrollTo("hero")} 
          className="text-xl font-heading font-bold tracking-tighter text-white hover:text-primary transition-colors"
        >
          CRACKRLOL
        </button>

        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo("content")} className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Content</button>
          <button onClick={() => scrollTo("servers")} className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Servers</button>
          <button onClick={() => scrollTo("connect")} className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Connect</button>
        </div>

        <button onClick={() => scrollTo("connect")} className="px-5 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors hidden md:block">
          Get in Touch
        </button>
      </div>
    </motion.nav>
  );
}
