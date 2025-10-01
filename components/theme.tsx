"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function ThemePreview() {
  const [isDark, setIsDark] = useState(false);
  const [color, setColor] = useState("#a250fa");
  const [imageSrc, setImageSrc] = useState("/photos/light-purple.png");
  const [isFading, setIsFading] = useState(false);

  const colorMap: Record<string, string> = {
    "#a250fa": "purple",
    "#0EA5E9": "blue",
    "#10B981": "green",
    "#F59E0B": "orange",
    "#F43F5E": "red",
  };

  const colorName = colorMap[color];
  const newPath = `/photos/${isDark ? "dark" : "light"}-${colorName}.png`;

  useEffect(() => {
    setIsFading(true);
    const timeout = setTimeout(() => {
      setImageSrc(newPath);
      setIsFading(false);
    }, 400);
    return () => clearTimeout(timeout);
  }, [isDark, color]);

  return (
    <section
      id="themes"
      className="p-10 flex flex-col items-center justify-center bg-background text-foreground"
    >
      <div className="flex flex-col md:flex-row items-center gap-10 w-full max-w-5xl">
        {/* Controls */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Customizable Themes</h2>
          <p className="text-muted-foreground">
            Switch between light and dark mode, and choose your brand color to
            match your gym’s identity.
          </p>

          {/* Toggle */}
          <div className="flex items-center gap-3">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isDark}
                onChange={() => setIsDark(!isDark)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:bg-gray-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
            </label>
            <span className="text-sm font-medium">
              {isDark ? "Dark Mode" : "Light Mode"}
            </span>
          </div>

          {/* Color select */}
          <div>
            <label className="block mb-2 font-medium">Main Color</label>
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 w-full bg-transparent"
            >
              <option value="#a250fa">Purple</option>
              <option value="#0EA5E9">Blue</option>
              <option value="#10B981">Green</option>
              <option value="#F59E0B">Orange</option>
              <option value="#F43F5E">Red</option>
            </select>
          </div>
        </div>

        {/* Image */}
        <div
          className="border-4 rounded-xl overflow-hidden transition-colors duration-300"
          style={{ borderColor: color, borderWidth: "2px" }}
        >
          <Image
            src={imageSrc}
            alt={`${isDark ? "Dark" : "Light"} ${colorName} theme`}
            width={1000}
            height={600}
            className={`transition-opacity duration-500 ${
              isFading ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>
      </div>
    </section>
  );
}
