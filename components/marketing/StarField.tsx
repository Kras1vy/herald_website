"use client";

import { useEffect, useRef } from "react";

interface Star {
    x: number;
    y: number;
    size: number;
    opacity: number;
    speed: number;
    twinkleSpeed: number;
    twinklePhase: number;
}

export function StarField({ className }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let stars: Star[] = [];
        let animationFrameId: number;

        const STAR_COUNT = 800; 
        const BASE_SPEED = 0.05;

        const init = () => {
            width = canvas.offsetWidth;
            height = canvas.offsetHeight;

            // Handle high DPI displays
            const dpr = window.devicePixelRatio || 1;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.scale(dpr, dpr);

            // Initialize stars
            stars = Array.from({ length: STAR_COUNT }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 1.5 + 0.5, 
                opacity: Math.random(),
                // speed: Math.random() * 0.5 + 0.1,
                speed: Math.random() * 10 + 7,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                // twinkleSpeed: Math.random() * 1 + 0.5,
                twinklePhase: Math.random() * Math.PI * 2,
            }));
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            // Check theme for star color (white in dark mode, dark in light mode)
            const isDark = document.documentElement.getAttribute("data-theme") === "dark";
            const baseColor = isDark ? "255, 255, 255" : "58, 43, 39"; // White or --ink color

            stars.forEach((star) => {
                // Update position (drift upwards slowly)
                star.y -= star.speed * BASE_SPEED;
                if (star.y < 0) {
                    star.y = height;
                    star.x = Math.random() * width;
                }

                // Update twinkle
                star.twinklePhase += star.twinkleSpeed;
                const twinkle = Math.sin(star.twinklePhase) * 0.5 + 0.5; // 0 to 1
                const opacity = star.opacity * (0.3 + 0.7 * twinkle); // Never fully invisible

                ctx.fillStyle = `rgba(${baseColor}, ${opacity})`;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(draw);
        };

        // Initial setup
        init();
        draw();

        // Resize handler
        const handleResize = () => {
            init();
        };

        // Theme change observer to trigger re-render if needed (though draw loop checks attribute)
        const observer = new MutationObserver(() => {
            // The draw loop continually checks the attribute, so explicit action here isn't strictly necessary 
            // but good for ensuring context is right if we cache colors.
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(animationFrameId);
            observer.disconnect();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={className}
            style={{ width: "100%", height: "100%", pointerEvents: "none" }}
        />
    );
}
