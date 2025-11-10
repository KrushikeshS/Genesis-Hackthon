import { useEffect, useState } from "react";

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set target date - adjust this to your actual hackathon date
    const targetDate = new Date("2025-03-15T00:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="glass rounded-2xl p-6 md:p-8 w-24 md:w-32 h-24 md:h-32 flex items-center justify-center glow-box">
          <span className="text-4xl md:text-6xl font-black text-gradient">
            {value.toString().padStart(2, "0")}
          </span>
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full animate-pulse" />
      </div>
      <span className="text-sm md:text-base text-muted-foreground mt-3 font-semibold uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-black mb-4 text-gradient glow-text">
          Launch Countdown
        </h2>
        <p className="text-xl md:text-2xl text-foreground/70 mb-12">
          The future begins in...
        </p>

        <div className="flex justify-center gap-4 md:gap-8 mb-12">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <TimeUnit value={timeLeft.minutes} label="Minutes" />
          <TimeUnit value={timeLeft.seconds} label="Seconds" />
        </div>

        {/* Notify Me Section */}
        <div className="glass p-8 rounded-3xl max-w-2xl mx-auto border border-primary/20">
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            Stay Updated
          </h3>
          <p className="text-foreground/70 mb-6">
            Be the first to know when registrations open
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 bg-background/50 border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
            <button className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-foreground font-bold rounded-full hover:scale-105 transition-all glow-box">
              Notify Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
