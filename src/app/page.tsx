"use client";
import React, { useState } from "react";
import VideoUploader from "../components/VideoUploader";
import VideoPreview from "../components/VideoPreview";
import Loader from "../components/Loader";

const Page = () => {
  const [processedVideo, setProcessedVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white flex flex-col items-center p-6">
      <h1 className="text-5xl font-extrabold drop-shadow-lg mb-6">🎬 CapCut Clone Pro</h1>
      <p className="mb-8 text-lg opacity-90">Auto slow-mo, cinematic color, and high-quality enhancement</p>

      <VideoUploader setProcessedVideo={setProcessedVideo} setLoading={setLoading} />

      {loading && <Loader text="Processing video, please wait..." />}
      {processedVideo && <VideoPreview videoUrl={processedVideo} />}
    </div>
  );
};

export default Page;
