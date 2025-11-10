import { useEffect, useRef } from "react";

export const Sponsors = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const currentSponsors = [
    { name: "Gemini", category: "Title Sponsor" },
    { name: "Interview Buddy", category: "Gold Sponsor" },
    { name: "Unstop", category: "Platform Partner" },
    { name: "Give My Certificate", category: "Certificate Partner" },
  ];

  const pastSponsors = [
    { name: "GeeksforGeeks", category: "Past Sponsor" },
    { name: "Scrimba", category: "Past Sponsor" },
    { name: "Network Marvels", category: "Past Sponsor" },
  ];

  return (
    <section ref={sectionRef} className="py-20 px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl opacity-20" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16 reveal">
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-gradient">
            Our Sponsors
          </h2>
          <p className="text-xl text-foreground/70">
            Powered by industry leaders and innovators
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6" />
        </div>

        {/* Current Sponsors */}
        <div className="mb-20 reveal">
          <h3 className="text-3xl font-bold text-center mb-10 text-secondary">
            2024 Sponsors
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentSponsors.map((sponsor, index) => (
              <div
                key={index}
                className="glass p-8 rounded-2xl hover:scale-105 transition-all duration-300 group hover:bg-primary/5 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square flex items-center justify-center mb-4">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-all">
                    <span className="text-4xl font-black text-gradient">
                      {sponsor.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-center mb-1 text-foreground">
                  {sponsor.name}
                </h4>
                <p className="text-sm text-center text-muted-foreground">
                  {sponsor.category}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Past Sponsors */}
        <div className="reveal">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground/70">
            Past Supporters
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {pastSponsors.map((sponsor, index) => (
              <div
                key={index}
                className="glass px-8 py-4 rounded-xl hover:scale-105 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1 + 0.4}s` }}
              >
                <p className="text-lg font-semibold text-foreground/80">
                  {sponsor.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Become a Sponsor CTA */}
        <div className="mt-16 reveal">
          <div className="glass p-10 rounded-3xl text-center border border-primary/20 hover:border-primary/40 transition-all">
            <h3 className="text-3xl font-bold mb-4 text-gradient">
              Want to Sponsor?
            </h3>
            <p className="text-lg text-foreground/70 mb-6 max-w-2xl mx-auto">
              Join us in empowering the next generation of innovators and be part of something extraordinary
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-foreground font-bold rounded-full hover:scale-105 transition-all glow-box">
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
