"use client";

import { useEffect, useRef, useState } from "react";
import VideoCard from "./VideoCard";
import { mockVideos } from "@/data/mockVideos";

export default function VideoFeed() {
  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const options = {
      root: container,
      rootMargin: "0px",
      threshold: 0.6,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = Number(entry.target.getAttribute("data-id"));
          setActiveVideoId(id);
        }
      });
    }, options);

    const slides = container.querySelectorAll(".video-slide");
    slides.forEach((slide) => observer.observe(slide));

    if (mockVideos.length > 0 && activeVideoId === null) {
      setActiveVideoId(mockVideos[0].id);
    }

    return () => {
      slides.forEach((slide) => observer.unobserve(slide));
    };
  }, [activeVideoId]);

  return (
    <div className="app-container">
      <div className="bg-glow bg-glow-left" />
      <div className="bg-glow bg-glow-right" />

      <main className="feed-container" ref={containerRef}>
        {mockVideos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={video.id === activeVideoId}
            isMuted={isMuted}
            setIsMuted={setIsMuted}
          />
        ))}
      </main>
    </div>
  );
}