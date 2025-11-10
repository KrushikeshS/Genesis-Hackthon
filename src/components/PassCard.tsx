import { useState, useRef, useEffect } from "react";

interface PassCardProps {
  defaultName?: string;
}

export const PassCard = ({ defaultName = "Krushikesh Shelar" }: PassCardProps) => {
  const [name, setName] = useState(defaultName);
  const [isEditing, setIsEditing] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const handleCardClick = () => {
    setIsEditing(true);
  };

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    if (name.trim() === "") {
      setName(defaultName);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleBlur();
    }
  };

  return (
    <div className="perspective-1000 flex justify-center items-center">
      <div
        ref={cardRef}
        className="card-3d cursor-pointer"
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: "transform 0.1s ease-out",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
      >
        {/* Card Container */}
        <div className="relative w-[400px] h-[500px] bg-white rounded-3xl shadow-premium-lg overflow-hidden border border-gray-200">
          {/* Metallic Header */}
          <div className="absolute top-0 left-0 right-0 h-32 gradient-metallic border-b border-gray-200" />

          {/* Content */}
          <div className="relative z-10 p-8 flex flex-col h-full">
            {/* Logo/Badge Area */}
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl">G</span>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500 uppercase tracking-wider">Event Pass</div>
                <div className="text-sm font-semibold text-gray-900">#001</div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="mb-12">
                <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">
                  Participant Name
                </div>
                {isEditing ? (
                  <input
                    ref={inputRef}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    className="text-3xl font-bold text-gray-900 w-full bg-transparent editable-text"
                    maxLength={30}
                  />
                ) : (
                  <h2 className="text-3xl font-bold text-gray-900 editable-text">
                    {name}
                  </h2>
                )}
                <div className="text-xs text-gray-400 mt-2 italic">
                  {isEditing ? "Press Enter to save" : "Click to edit"}
                </div>
              </div>

              {/* Event Details */}
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Event
                  </div>
                  <div className="text-xl font-semibold text-gray-900">GENESIS</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      Duration
                    </div>
                    <div className="text-sm font-medium text-gray-900">30 Hours</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      Venue
                    </div>
                    <div className="text-sm font-medium text-gray-900">VESIT</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer with Barcode Effect */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex gap-1 h-16 items-end">
                {[...Array(30)].map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gray-900 rounded-t"
                    style={{
                      height: `${Math.random() * 60 + 40}%`,
                      opacity: 0.8,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Subtle Shine Effect on Hover */}
          <div
            className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `linear-gradient(
                ${rotateY + 90}deg,
                transparent 0%,
                rgba(255, 255, 255, 0.1) 45%,
                rgba(255, 255, 255, 0.3) 50%,
                rgba(255, 255, 255, 0.1) 55%,
                transparent 100%
              )`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
