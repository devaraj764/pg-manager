
import { useState, useEffect } from "react";

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkIfMobile();

    // Add event listener for window resize
    window.addEventListener("resize", checkIfMobile);

    // Clean up
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  return isMobile;
}

export function useDeviceSize(): "xs" | "sm" | "md" | "lg" | "xl" | "2xl" {
  const [deviceSize, setDeviceSize] = useState<"xs" | "sm" | "md" | "lg" | "xl" | "2xl">("md");

  useEffect(() => {
    const checkDeviceSize = () => {
      const width = window.innerWidth;
      if (width < 640) return "xs";
      if (width < 768) return "sm";
      if (width < 1024) return "md";
      if (width < 1280) return "lg";
      if (width < 1536) return "xl";
      return "2xl";
    };

    // Initial check
    setDeviceSize(checkDeviceSize());

    // Add event listener for window resize
    const handleResize = () => {
      setDeviceSize(checkDeviceSize());
    };
    window.addEventListener("resize", handleResize);

    // Clean up
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return deviceSize;
}
