"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCardProps {
    children: React.ReactNode;
    className?: string;
    animation: "slide-left" | "slide-right" | "cascade-down" | "rotate-left" | "rotate-right";
    delay?: number; // delay in milliseconds
}

export function AnimatedCard({ children, className = "", animation, delay = 0 }: AnimatedCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Add delay before triggering animation
                    setTimeout(() => {
                        setIsVisible(true);
                    }, delay);
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px",
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [delay]);

    const animationClass = isVisible
        ? animation === "slide-left"
            ? "animate-slide-left"
            : animation === "slide-right"
                ? "animate-slide-right"
                : animation === "cascade-down"
                    ? "animate-cascade-down"
                    : animation === "rotate-left"
                        ? "animate-rotate-left"
                        : "animate-rotate-right"
        : "opacity-0";

    return (
        <div
            ref={ref}
            className={`${className} ${animationClass}`}
            style={{ animationFillMode: "forwards" }}
        >
            {children}
        </div>
    );
}
