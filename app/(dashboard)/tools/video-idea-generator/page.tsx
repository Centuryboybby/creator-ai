"use client";

import AITool from "@/components/AITool";

export default function VideoIdeaGenerator() {
  return (
    <AITool
      title="🎥 AI Video Idea Generator"
      description="Generate viral video ideas with AI."
      buttonText="Generate Video Ideas"
      placeholder="Describe your niche or topic..."
      resultTitle="🎥 Generated Video Ideas"
      apiRoute="/api/video-idea"
    />
  );
}