import { useEffect } from "react";

function CursorSparkle() {
  useEffect(() => {
    // Disable on touch devices
    if ("ontouchstart" in window) return;

    const createSparkle = (x, y) => {
      const sparkle = document.createElement("span");
      sparkle.className = "sparkle";

      sparkle.style.left = `${x}px`;
      sparkle.style.top = `${y}px`;

      // Random size
      const size = Math.random() * 8 + 6;
      sparkle.style.width = `${size}px`;
      sparkle.style.height = `${size}px`;

      // Random movement
      sparkle.style.setProperty("--x", `${(Math.random() - 0.5) * 80}px`);

      sparkle.style.setProperty("--y", `${(Math.random() - 0.5) * 80}px`);

      document.body.appendChild(sparkle);

      setTimeout(() => {
        sparkle.remove();
      }, 900);
    };

    let last = 0;

    const move = (e) => {
      const now = Date.now();

      // Limit particle creation
      if (now - last > 20) {
        createSparkle(e.clientX, e.clientY);
        last = now;
      }
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return null;
}

export default CursorSparkle;
