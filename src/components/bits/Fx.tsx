/**
 * The React Bits backgrounds, tuned to the site's violet and kept in step with
 * the theme toggle (data-ui-theme on <html>).
 */
import { useEffect, useState } from "react";
import GradientASCII from "./GradientASCII";
import Orb from "./Orb";
import SoftAurora from "./SoftAurora";
import WebThreads from "./WebThreads";

type Theme = { light: boolean; canvas: string };

function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>({ light: false, canvas: "#111113" });
  useEffect(() => {
    const root = document.documentElement;
    const read = () =>
      setTheme({
        light: root.dataset.uiTheme === "light",
        canvas: getComputedStyle(root).getPropertyValue("--ui-color-bg-canvas").trim() || "#111113",
      });
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-ui-theme"] });
    return () => observer.disconnect();
  }, []);
  return theme;
}

export type FxName = "ascii" | "core" | "orb" | "aurora" | "threads";

export default function Fx({ name: fallback, spot, className }: { name: FxName; spot: string; className?: string }) {
  const { light, canvas } = useTheme();
  // In dev, ?hero=… or ?agents=… tries another effect in that spot.
  const name = (import.meta.env.DEV && (new URLSearchParams(location.search).get(spot) as FxName | null)) || fallback;
  switch (name) {
    // The hero's glow: a dome of characters the wires run into.
    case "core":
      return (
        <GradientASCII
          key={light ? "core-light" : "core-dark"}
          className={className}
          shape="rise"
          lightMode={light}
          colors={light ? ["#E9E2FF", "#BAA7FF", "#8A74E6", "#6E56CF"] : ["#291F43", "#6E56CF", "#9F8CFF", "#F3F0FF"]}
          cellSize={10}
          glow={0.6}
          flow={0.5}
          speed={0.7}
          softness={0.9}
          gradientOpacity={light ? 0.85 : 1}
          grain={0.04}
          clickEffect="none"
        />
      );
    case "ascii":
      return (
        <GradientASCII
          key={light ? "light" : "dark"}
          className={className}
          shape="rise"
          lightMode={light}
          colors={light ? ["#E9E2FF", "#BAA7FF", "#8A74E6", "#6E56CF"] : ["#291F43", "#6E56CF", "#9F8CFF", "#E9E2FF"]}
          cellSize={14}
          glow={0.25}
          flow={0.4}
          speed={0.6}
          gradientOpacity={light ? 0.55 : 0.8}
          grain={0.05}
          clickEffect="none"
        />
      );
    case "orb":
      return (
        <Orb
          className={className}
          colors={["#9F8CFF", "#6E56CF", "#291F43"]}
          backgroundColor={canvas}
          glow={1.2}
          clickPulse={false}
        />
      );
    case "aurora":
      return (
        <SoftAurora
          className={className}
          color1={light ? "#BAA7FF" : "#E9E2FF"}
          color2="#6E56CF"
          lightMode={light}
          speed={0.4}
          spectrum={0}
          brightness={light ? 1 : 0.9}
          clickPulse={false}
        />
      );
    case "threads":
      return (
        <WebThreads
          className={className}
          colors={["#6E56CF", "#BAA7FF"]}
          lightMode={light}
          backgroundColor={light ? canvas : "transparent"}
          pulseOnClick={false}
        />
      );
  }
}
