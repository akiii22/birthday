import { useEffect, useState } from "react";
import BirthdayMessage from "./BirthdayMessage";

export default function App() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isBirthday, setIsBirthday] = useState(false);

  useEffect(() => {
    const target = new Date();
    target.setMonth(10);
    target.setDate(9);
    target.setHours(0, 0, 0, 0);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = target - now;

      if (diff <= 0) {
        setIsBirthday(true);
        clearInterval(timer);
      } else {
        const hours = Math.floor(
          (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {isBirthday ? (
        <BirthdayMessage />
      ) : (
        <div className="flex flex-col items-center justify-center h-screen bg-black text-cyan-400">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 tracking-widest text-cyan-500">
            SYSTEM ACTIVATION IN
          </h1>
          <div className="flex gap-6 text-8xl md:text-9xl font-bold drop-shadow-[0_0_20px_#00ffff]">
            <div>{String(timeLeft.hours).padStart(2, "0")}</div>
            <span className="text-cyan-700">:</span>
            <div>{String(timeLeft.minutes).padStart(2, "0")}</div>
            <span className="text-cyan-700">:</span>
            <div>{String(timeLeft.seconds).padStart(2, "0")}</div>
          </div>
          <p className="mt-8 text-lg text-gray-400 tracking-wide">
            Awaiting birthday protocol... 🤖
          </p>
        </div>
      )}
    </div>
  );
}
