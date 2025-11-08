import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function BirthdayMessage() {
  const [showText, setShowText] = useState(false);
  const [showGlow, setShowGlow] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    // Update window size in case of resize
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);

    const timer1 = setTimeout(() => setShowText(true), 800);
    const timer2 = setTimeout(() => setShowGlow(true), 1500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black p-4 relative overflow-hidden">
      {/* Confetti when message is shown */}
      {showGlow && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={200}
        />
      )}

      {!showText ? (
        <h1 className="text-gray-600 text-2xl md:text-3xl animate-pulse z-10">
          INITIALIZING BIRTHDAY PROTOCOL...
        </h1>
      ) : (
        <div className="flex flex-col md:flex-row items-center justify-center gap-24 w-full max-w-5xl z-10">
          {/* Left: Pixelated Picture */}
          <div className="shrink-0">
            <img
              src="/pixelated.png"
              alt="Pixel Portrait"
              className="w-48 h-48 md:w-64 md:h-64 rounded-lg shadow-[0_0_20px_#00ffff]"
            />
          </div>

          {/* Right: Birthday Card */}
          <div className="bg-gray-900 border-4 border-cyan-400 rounded-2xl shadow-[0_0_30px_#00ffff] p-8 flex flex-col justify-center max-w-md text-center animate-fadeIn">
            <h1
              className={`text-4xl md:text-6xl font-extrabold tracking-widest transition-all duration-700 ${
                showGlow
                  ? "text-cyan-400 drop-shadow-[0_0_30px_#00ffff]"
                  : "text-gray-500"
              }`}
            >
              HAPPY 25TH BIRTHDAY
            </h1>

            <p
              className={`mt-4 text-lg md:text-xl text-gray-400 transition-opacity duration-1000 ${
                showGlow ? "opacity-100" : "opacity-0"
              }`}
            >
              System Reboot Complete. <br />
              <span className="text-cyan-300">
                Today you celebrate 25 years of growth and learning. <br />
                You may not be a developer yet, but each step you take proves
                you <br />
                can achieve what you set your mind to — keep pushing, keep
                dreaming, <br />
                and trust yourself 💖
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
