
import { useEffect, useRef, useState } from "react";
import "./OrbitCarousel.css";

import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.webp";
import image3 from "../assets/image3.jpg";

const developers = [
  {
    name: "Silent Bloom",
    username: "octocat",
    image: image1,
  },
  {
    name: "Tin Vessel",
    username: "gaearon",
    image: image2,
  },
  {
    name: "Iris Study",
    username: "sindresorhus",
    image: image3,
  },
  {
    name: "The Observer",
    username: "tj",
    image: "https://github.com/tj.png",
  },
  {
    name: "Soft Static",
    username: "yyx990803",
    image: "https://github.com/yyx990803.png",
  },
];

const TOTAL = developers.length;
const ANGLE = 360 / TOTAL;

export default function OrbitCarousel() {
  const sliderRef = useRef(null);
  const stageRef = useRef(null);
  const orbitRef = useRef(null);

  const rotationRef = useRef(0);
  const targetRotationRef = useRef(0);

  const tiltRef = useRef({ x: 0, y: 0 });
  const targetTiltRef = useRef({ x: 0, y: 0 });

  const [activeIndex, setActiveIndex] = useState(0);

  // Smooth 3D animation
  useEffect(() => {
    let animationFrame;
    let previousIndex = 0;

    const lerp = (start, end, amount) =>
      start + (end - start) * amount;

    const animate = () => {
      rotationRef.current = lerp(
        rotationRef.current,
        targetRotationRef.current,
        0.06
      );

      tiltRef.current.x = lerp(
        tiltRef.current.x,
        targetTiltRef.current.x,
        0.05
      );

      tiltRef.current.y = lerp(
        tiltRef.current.y,
        targetTiltRef.current.y,
        0.05
      );

      const rotation = rotationRef.current;
      const { x, y } = tiltRef.current;

      if (orbitRef.current) {
        orbitRef.current.style.transform =
          `translate(-50%, -50%) rotateY(${rotation}deg)`;
      }

      if (stageRef.current) {
        stageRef.current.style.transform =
          `rotateX(${x}deg) rotateY(${y}deg)`;
      }

      const steps = Math.round(-rotation / ANGLE);
      const index = ((steps % TOTAL) + TOTAL) % TOTAL;

      if (index !== previousIndex) {
        previousIndex = index;
        setActiveIndex(index);
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Mouse movement controls 3D tilt
  const handleMouseMove = (event) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    targetTiltRef.current = {
      x: -y * 20,
      y: x * 20,
    };
  };

  const handleMouseLeave = () => {
    targetTiltRef.current = { x: 0, y: 0 };
  };

  // Scroll carousel
  const handleWheel = (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      targetRotationRef.current -= event.deltaY * 0.2;
    }
  };

  // Select developer
  const selectDeveloper = (index) => {
    targetRotationRef.current = -index * ANGLE;
  };

  // Keyboard navigation
  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      targetRotationRef.current -= ANGLE;
    }

    if (event.key === "ArrowLeft") {
      targetRotationRef.current += ANGLE;
    }
  };

  const active = developers[activeIndex];

  return (
    <section
      ref={sliderRef}
      className="orbit-slider relative w-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Featured developers carousel"
    >
      <div ref={stageRef} className="orbit-stage">
        <div ref={orbitRef} className="orbit-ring">
          {developers.map((developer, index) => (
            <button
              key={developer.username}
              type="button"
              aria-label={`Select ${developer.name}`}
              aria-pressed={activeIndex === index}
              onClick={() => selectDeveloper(index)}
              className="orbit-panel"
              style={{
                transform: `rotateY(${index * ANGLE}deg) translateZ(clamp(180px, 28vw, 400px))`,
              }}
            >
              <img
                src={developer.image}
                alt={developer.username}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="orbit-preview">
        <img src={active.image} alt={active.username} />
      </div>

      <div className="orbit-caption">
        <p className="orbit-name">{active.name}</p>
        <p className="orbit-username">@{active.username}</p>
      </div>

      <div className="orbit-counter">
        {String(activeIndex + 1).padStart(2, "0")}
        {" / "}
        {String(TOTAL).padStart(2, "0")}
      </div>

      <p className="orbit-hint">
        SCROLL OR CLICK TO EXPLORE
      </p>
    </section>
  );
}
