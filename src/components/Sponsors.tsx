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
    { name: "Gemini", tier: "Title Sponsor" },
    { name: "Interview Buddy", tier: "Gold Sponsor" },
    { name: "Unstop", tier: "Platform Partner" },
    { name: "Give My Certificate", tier: "Certificate Partner" },
  ];

  const pastSponsors = ["GeeksforGeeks", "Scrimba", "Network Marvels"];

  return (
    <section ref={sectionRef} className="py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 reveal">
          <div className="inline-block px-4 py-2 bg-gray-100 rounded-full mb-6">
            <span className="text-sm font-medium text-gray-700">Our Partners</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Backed by the best
          </h2>
          <p className="text-xl text-gray-600 font-light">
            In collaboration with industry leaders
          </p>
        </div>

        {/* Current Sponsors */}
        <div className="mb-20 reveal">
          <h3 className="text-2xl font-bold text-gray-900 mb-10 text-center">
            2024-2025 Sponsors
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {currentSponsors.map((sponsor, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-premium hover-lift transition-smooth flex flex-col items-center justify-center text-center min-h-[200px]"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-2xl mb-4 flex items-center justify-center">
                  <span className="text-3xl font-black text-gray-900">
                    {sponsor.name.charAt(0)}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {sponsor.name}
                </h4>
                <p className="text-sm text-gray-500">{sponsor.tier}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Past Sponsors */}
        <div className="reveal">
          <h3 className="text-xl font-semibold text-gray-600 mb-8 text-center">
            Past Supporters
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {pastSponsors.map((sponsor, index) => (
              <div
                key={index}
                className="px-8 py-4 bg-gray-50 rounded-xl border border-gray-200 hover-lift transition-smooth"
              >
                <span className="text-base font-medium text-gray-700">
                  {sponsor}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sponsor CTA */}
        <div className="mt-20 text-center reveal">
          <div className="inline-block bg-gray-50 rounded-2xl p-12 shadow-premium">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Interested in sponsoring?
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Partner with us to empower the next generation of innovators
            </p>
            <button className="px-8 py-4 bg-black text-white font-semibold rounded-xl hover-lift hover:shadow-premium-lg transition-smooth">
              Become a Sponsor
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
