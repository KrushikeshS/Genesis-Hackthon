export const Footer = () => {
  const socialLinks = [
    { name: "Twitter", icon: "𝕏", url: "#" },
    { name: "LinkedIn", icon: "in", url: "#" },
    { name: "Instagram", icon: "📷", url: "#" },
    { name: "Discord", icon: "💬", url: "#" },
  ];

  return (
    <footer className="relative py-12 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-black text-gradient mb-4">GENESIS</h3>
            <p className="text-foreground/70">
              30 hours of pure innovation at VESIT campus
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-foreground/70 hover:text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#sponsors" className="text-foreground/70 hover:text-primary transition-colors">
                  Sponsors
                </a>
              </li>
              <li>
                <a href="#faq" className="text-foreground/70 hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="text-foreground/70 hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-foreground">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-primary/20 transition-all hover:scale-110 glow-box"
                  aria-label={social.name}
                >
                  <span className="text-xl">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 text-center">
          <p className="text-foreground/60">
            © 2024 GENESIS Hackathon. All rights reserved.
          </p>
          <p className="text-sm text-foreground/40 mt-2">
            Organized by VESIT | Powered by Innovation
          </p>
        </div>
      </div>
    </footer>
  );
};
