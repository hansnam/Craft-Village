import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    document.documentElement.classList.remove("custom-cursor-active");
  }, []);

  return null;
}
