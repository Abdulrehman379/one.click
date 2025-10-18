"use client";
import React from "react";

const Loader = ({ text }) => (
  <div className="mt-6 text-center animate-pulse">
    <div className="w-10 h-10 border-4 border-t-transparent border-white rounded-full animate-spin mx-auto mb-3"></div>
    <p className="text-sm opacity-90">{text}</p>
  </div>
);

export default Loader;
