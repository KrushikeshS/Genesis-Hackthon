import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / 20,
          y: (e.clientY - rect.top - rect.height / 2) / 20,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-bg opacity-40" />
      
      {/* Particle Effect Background */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Floating Badge */}
        <div className="mb-8 animate-float">
          <span className="inline-block px-6 py-2 glass rounded-full text-sm font-semibold text-secondary border border-secondary/20 glow-box">
            30-Hour Hackathon Experience
          </span>
        </div>

        {/* 3D Title */}
        <h1
          className="text-7xl md:text-9xl font-black mb-6 tracking-tighter transform-3d"
          style={{
            transform: `perspective(1000px) rotateX(${mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          <span className="block text-gradient glow-text animate-scale-in">
            GENESIS
          </span>
        </h1>

        {/* Subtitle with typing effect */}
        <p className="text-xl md:text-3xl text-muted-foreground mb-4 font-light tracking-wide">
          Where Innovation{" "}
          <span className="text-secondary font-semibold">Meets</span> Excellence
        </p>

        <p className="text-lg md:text-xl text-foreground/80 mb-12 max-w-2xl mx-auto">
          Push boundaries. Break limits. Create the future.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button
            size="lg"
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full animate-pulse-glow transition-all hover:scale-105"
          >
            Coming Soon
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 glass border-2 border-secondary/50 text-foreground font-semibold rounded-full hover:bg-secondary/10 hover:border-secondary transition-all hover:scale-105"
          >
            Learn More
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="glass p-6 rounded-2xl animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <div className="text-4xl md:text-5xl font-black text-gradient mb-2">30</div>
            <div className="text-sm md:text-base text-muted-foreground">Hours</div>
          </div>
          <div className="glass p-6 rounded-2xl animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="text-4xl md:text-5xl font-black text-gradient mb-2">∞</div>
            <div className="text-sm md:text-base text-muted-foreground">Ideas</div>
          </div>
          <div className="glass p-6 rounded-2xl animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="text-4xl md:text-5xl font-black text-gradient mb-2">1</div>
            <div className="text-sm md:text-base text-muted-foreground">Winner</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-secondary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-secondary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </div>
  );
};
