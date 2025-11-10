export const Footer = () => {
  const links = {
    event: [
      { name: "About", href: "#about" },
      { name: "Schedule", href: "#schedule" },
      { name: "Sponsors", href: "#sponsors" },
      { name: "FAQ", href: "#faq" },
    ],
    resources: [
      { name: "Previous Events", href: "#" },
      { name: "Code of Conduct", href: "#" },
      { name: "Contact Us", href: "#" },
    ],
  };

  const socialLinks = [
    { name: "Twitter", href: "#", icon: "𝕏" },
    { name: "LinkedIn", href: "#", icon: "in" },
    { name: "Instagram", href: "#", icon: "IG" },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-black text-gray-900 mb-4">GENESIS</h3>
            <p className="text-gray-600 mb-6 max-w-md">
              A 30-hour hackathon at VESIT campus where extraordinary ideas come to life.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-smooth text-gray-700 font-semibold"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Event Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Event
            </h4>
            <ul className="space-y-3">
              {links.event.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-smooth"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-smooth"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            © 2024 GENESIS Hackathon. Organized by VESIT.
          </p>
          <div className="flex gap-6 text-sm text-gray-600">
            <a href="#" className="hover:text-gray-900 transition-smooth">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-900 transition-smooth">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
