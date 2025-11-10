import { useEffect, useState } from "react";

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2026-02-06T00:00:00").getTime();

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
      <div className="bg-white rounded-2xl shadow-premium p-6 md:p-8 w-24 md:w-32 mb-3">
        <span className="text-4xl md:text-6xl font-bold text-gray-900">
          {value.toString().padStart(2, "0")}
        </span>
      </div>
      <span className="text-sm md:text-base text-gray-600 font-medium uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <section className="py-32 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-block px-4 py-2 bg-white rounded-full mb-8 shadow-premium">
          <span className="text-sm font-medium text-gray-700">Event Countdown</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          The countdown begins
        </h2>
        <p className="text-xl text-gray-600 mb-16 font-light">
          Genesis 2026 starts in
        </p>

        <div className="flex justify-center gap-4 md:gap-8 mb-16">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <TimeUnit value={timeLeft.minutes} label="Minutes" />
          <TimeUnit value={timeLeft.seconds} label="Seconds" />
        </div>

        {/* Email Signup */}
        <div className="bg-white rounded-2xl shadow-premium p-8 md:p-12 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Get notified
          </h3>
          <p className="text-gray-600 mb-6">
            Be the first to know when registration opens
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-900"
            />
            <button className="px-8 py-4 bg-black text-white font-semibold rounded-xl hover-lift hover:shadow-premium-lg transition-smooth whitespace-nowrap">
              Notify Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
