"use client";
import { useState, useEffect, useRef } from "react";
import HeroTitle from "./HeroTitle";

export default function Home() {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const animationFrame = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Initialize canvas with correct DPR on mount
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);

      // Re-init particles when resizing
      if (isInitialized) {
        initParticles();
      }
    };

    function Particle() {
      this.x = Math.random() * window.innerWidth;
      this.y = Math.random() * window.innerHeight;
      this.size = Math.random() * 3 + 1;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.speedY = Math.random() * 0.6 - 0.3;
      this.color = [
        "rgba(255, 255, 255, 0.8)",
        "rgba(255, 165, 0, 0.6)",
        "rgba(255, 215, 0, 0.6)",
      ][Math.floor(Math.random() * 3)];
    }

    Particle.prototype.update = function () {
      this.x += this.speedX;
      this.y += this.speedY;

      // Bounce off edges
      if (this.x < 0 || this.x > window.innerWidth) this.speedX *= -1;
      if (this.y < 0 || this.y > window.innerHeight) this.speedY *= -1;
    };

    Particle.prototype.draw = function () {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    };

    function initParticles() {
      const isMobile = window.innerWidth < 768;
      const particleCount = isMobile
        ? 50
        : Math.min(Math.floor(window.innerWidth / 15), 100);
      particles.current = Array.from(
        { length: particleCount },
        () => new Particle()
      );
    }

    function drawConnections() {
      const distanceThreshold = window.innerWidth < 768 ? 100 : 150;
      particles.current.forEach((p1, i) => {
        particles.current.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < distanceThreshold) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${
              0.3 * (1 - distance / distanceThreshold)
            })`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });
    }

    function animate() {
      // Clear the entire scaled canvas
      ctx.clearRect(
        0,
        0,
        canvas.width / (window.devicePixelRatio || 1),
        canvas.height / (window.devicePixelRatio || 1)
      );

      particles.current.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      drawConnections();
      animationFrame.current = requestAnimationFrame(animate);
    }

    // Setup and start animation
    const setupAnimation = () => {
      // Cancel any existing animation before setting up a new one
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }

      resizeCanvas();
      initParticles();
      animate();
      setIsInitialized(true);
    };

    // Add resize listener and setup animation
    window.addEventListener("resize", resizeCanvas);
    setupAnimation();

    // Cleanup function
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [isInitialized]);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ touchAction: "none" }} // Prevents touch actions from interfering with canvas
      />
      <HeroTitle />
    </section>
  );
}
