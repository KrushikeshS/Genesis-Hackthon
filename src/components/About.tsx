import { useEffect, useRef } from "react";

export const About = () => {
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

  return (
    <section ref={sectionRef} className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16 reveal">
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-gradient">
            About GENESIS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Description */}
          <div className="space-y-6 reveal">
            <div className="glass p-8 rounded-3xl border border-primary/20">
              <h3 className="text-3xl font-bold mb-4 text-gradient">
                The Challenge
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                GENESIS is a <span className="text-primary font-semibold">30-hour intensive hackathon</span> where
                participants receive problem statements that describe the requirements of applications to be built.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Your mission? Create innovative solutions that not only satisfy but{" "}
                <span className="text-secondary font-semibold">exceed expectations</span>.
              </p>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="space-y-4 reveal">
            <div className="glass p-6 rounded-2xl border-l-4 border-primary hover:bg-primary/5 transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🚀</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Innovation First</h4>
                  <p className="text-foreground/70">
                    Push boundaries with cutting-edge solutions that challenge the status quo
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border-l-4 border-secondary hover:bg-secondary/5 transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🏢</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Offline Experience</h4>
                  <p className="text-foreground/70">
                    Conducted at VESIT campus for immersive, collaborative development
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border-l-4 border-accent hover:bg-accent/5 transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">⚡</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Real-World Problems</h4>
                  <p className="text-foreground/70">
                    Tackle actual challenges that make a difference in people's lives
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 reveal">
          <div className="glass p-8 rounded-3xl text-center">
            <p className="text-2xl md:text-3xl font-light text-foreground/90 leading-relaxed">
              Join hundreds of innovators in a{" "}
              <span className="text-gradient font-bold">mind-bending journey</span> of
              creativity, collaboration, and cutting-edge development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
