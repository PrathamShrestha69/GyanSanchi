import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Video from "./pages/Video";
import Notes from "./pages/Notes";
import RequireAuth from "./components/RequireAuth";
import Navbar from "./components/Navbar";
import Features from "./components/Home/Features";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { Toaster } from "react-hot-toast";
import VideoPlay from "./components/VideoPlay";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <Toaster position="bottom-right" />
      {loading ? (
        <div className="flex h-screen w-screen items-center justify-center bg-base-200">
          <span className="loading loading-infinity loading-xl"></span>
        </div>
      ) : (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route
              path="/video"
              element={
                <RequireAuth>
                  <Video />
                </RequireAuth>
              }
            />
            <Route
              path="/notes"
              element={
                <RequireAuth>
                  <Notes />
                </RequireAuth>
              }
            />
            <Route path="/feature" element={<Features />} />
            <Route path="/play" element={<VideoPlay />} />
          </Routes>
        </>
      )}
    </div>
  );
};

export default App;
