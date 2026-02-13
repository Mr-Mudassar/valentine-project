import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import audioFile from "./assests/WhatsApp Audio 2026-02-13 at 2.48.53 AM.mpeg";

// React Icons imports
import { FaHeart, FaPause, FaPlay } from "react-icons/fa";

import { BsSuitHeartFill } from "react-icons/bs";

import { GiRose, GiPeaceDove } from "react-icons/gi";

import { IoMusicalNotes, IoSparkles } from "react-icons/io5";

import { LuMusic2 } from "react-icons/lu";

// ========== FALLING HEARTS BACKGROUND ==========
const FallingHeartsBackground = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate initial hearts
    const initialHearts = [...Array(60)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 4,
      size: 12 + Math.random() * 20,
      color: [
        "#f43f5e",
        "#ec4899",
        "#fda4af",
        "#fbbf24",
        "#fff",
        "#fb7185",
        "#f472b6",
      ][Math.floor(Math.random() * 7)],
      rotation: Math.random() * 720,
      opacity: 0.3 + Math.random() * 0.5,
    }));
    setHearts(initialHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.left}%`,
            color: heart.color,
            opacity: heart.opacity,
          }}
          initial={{ y: -50, opacity: 0 }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [0, heart.rotation],
            opacity: [0, heart.opacity, heart.opacity, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
        >
          <FaHeart size={heart.size} />
        </motion.div>
      ))}
    </div>
  );
};

// ========== PARTICLES BACKGROUND ==========
const ParticlesBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = (container) => {
    console.log(container);
  };

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      particlesLoaded={particlesLoaded}
      options={{
        fullScreen: { enable: true, zIndex: 0 },
        particles: {
          number: { value: 50, density: { enable: true, area: 800 } },
          color: {
            value: ["#f43f5e", "#ec4899", "#fb7185", "#fda4af", "#fff"],
          },
          shape: { type: "heart" },
          opacity: {
            value: { min: 0.3, max: 0.8 },
            animation: { enable: true, speed: 1, minimumValue: 0.1 },
          },
          size: {
            value: { min: 5, max: 15 },
            animation: { enable: true, speed: 3, minimumValue: 1 },
          },
          move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "out" },
            attract: { enable: true, rotateX: 600, rotateY: 1200 },
          },
          wobble: { enable: true, distance: 10, speed: 10 },
          rotate: {
            value: { min: 0, max: 360 },
            direction: "random",
            animation: { enable: true, speed: 5 },
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
            onClick: { enable: true, mode: "push" },
          },
          modes: {
            repulse: { distance: 100, duration: 0.4 },
            push: { quantity: 4 },
          },
        },
        detectRetina: true,
      }}
    />
  );
};

// ========== AUDIO PLAYER ==========
const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);

  // autoplay when component mounts
  useEffect(() => {
    if (audioRef.current) {
      // Start muted for mobile compatibility
      audioRef.current.muted = true;
      audioRef.current
        .play()
        .then(() => {
          // Try to unmute after successful play
          setTimeout(() => {
            if (audioRef.current) {
              audioRef.current.muted = false;
              setIsMuted(false);
            }
          }, 100);
        })
        .catch(() => {
          // autoplay may be blocked by browser
          setIsPlaying(false);
        });
    }

    // Unmute on any user interaction
    const unmuteOnInteraction = () => {
      if (audioRef.current && audioRef.current.muted) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    };

    document.addEventListener("click", unmuteOnInteraction, { once: true });
    document.addEventListener("touchstart", unmuteOnInteraction, {
      once: true,
    });

    return () => {
      document.removeEventListener("click", unmuteOnInteraction);
      document.removeEventListener("touchstart", unmuteOnInteraction);
    };
  }, []);

  const handlePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div
      className="fixed top-4 right-4 z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      {/* Audio */}
      <audio
        ref={audioRef}
        src={audioFile}
        loop
        autoPlay
        playsInline
        preload="auto"
      />

      <motion.button
        className="w-14 h-14 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-500/30 ripple"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handlePlayPause}
      >
        {isPlaying ? (
          <FaPause className="text-white" size={20} />
        ) : (
          <FaPlay className="text-white ml-1" size={20} />
        )}
      </motion.button>
    </motion.div>
  );
};

// ========== VALENTINE CARD SECTION ==========
const ValentineCard = ({ onYesClick }) => {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [attempts, setAttempts] = useState(0);

  const noMessages = [
    "No",
    "Are you sure?",
    "Really? 🥺",
    "Think again!",
    "Pretty please?",
    "I'll be sad",
    "You're mean!",
    "Just say YES!",
  ];

  const moveNo = () => {
    const maxX = window.innerWidth < 768 ? 80 : 150;
    const maxY = window.innerWidth < 768 ? 60 : 100;
    setNoPos({
      x: (Math.random() - 0.5) * maxX * 2,
      y: (Math.random() - 0.5) * maxY * 2,
    });
    setAttempts((prev) => prev + 1);
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 relative">
      {/* Background Heart */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <BsSuitHeartFill size={600} className="text-white" />
      </div>

      <motion.div
        className="max-w-xl mx-auto relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Main Card */}
        <motion.div
          className="love-letter rounded-3xl p-8 md:p-12 text-center overflow-hidden relative"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => (
              <FaHeart
                key={i}
                className="absolute text-rose-500"
                size={10 + Math.random() * 20}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10">
            {/* Animated Heart */}
            <motion.div
              className="mb-8 flex justify-center"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <div className="relative w-60 h-60 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
                <motion.div
                  className="text-white"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <BsSuitHeartFill className="text-white" size={120} />
                </motion.div>
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <BsSuitHeartFill className="text-rose-300" size={120} />
                </motion.div>
                <div className="absolute bottom-6 left-0 right-0 text-center">
                  <p className="font-script text-white text-xl drop-shadow-lg">
                    Our Love
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Message */}
            <p className="text-rose-600 text-lg mb-2 font-body">My Dearest</p>
            <h2 className="text-4xl md:text-5xl font-script text-rose-800 mb-4">
              Bestie
            </h2>

            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mb-6" />

            <motion.p className="text-3xl md:text-4xl font-display text-rose-700 mb-6">
              Will You Be My Valentine?
            </motion.p>

            <p className="text-rose-500 mb-10 max-w-sm mx-auto leading-relaxed">
              Every moment with you is magical. You are my dream come true, my
              heart's desire, and my forever love.
            </p>

            {/* Buttons */}
            <div className="relative min-h-[120px] flex flex-col items-center justify-center gap-4">
              {/* Yes Button */}
              <motion.button
                className="px-12 py-4 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white text-xl font-bold rounded-full shadow-lg shadow-rose-500/50 flex items-center gap-3 ripple relative overflow-hidden"
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 0 30px rgba(244, 63, 94, 0.6)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={onYesClick}
              >
                <span>Yes, Forever!</span>
                <FaHeart className="animate-heartbeat" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </motion.button>

              {/* No Button */}
              <motion.button
                className="px-8 py-3 bg-black text-white rounded-full shadow-md"
                style={{
                  transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                }}
                onMouseEnter={moveNo}
                onTouchStart={moveNo}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {noMessages[Math.min(attempts, noMessages.length - 1)]}
              </motion.button>
            </div>

            {/* Hint */}
            {attempts > 2 && (
              <motion.p
                className="mt-6 text-rose-400 text-sm italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Hint: The "No" button really doesn't want to be clicked!
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Floating Decorations */}
        <motion.div
          className="absolute -top-8 -left-8 text-rose-400"
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <GiRose size={60} />
        </motion.div>
        <motion.div
          className="absolute -top-8 -right-8 text-pink-400"
          animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          <GiRose size={60} />
        </motion.div>
        <motion.div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-rose-500"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <GiPeaceDove size={50} />
        </motion.div>
      </motion.div>
    </section>
  );
};

// ========== SIMPLE CELEBRATION MODAL ==========
const CelebrationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Confetti */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                color: ["#f43f5e", "#ec4899", "#fda4af", "#fbbf24", "#fff"][
                  Math.floor(Math.random() * 5)
                ],
              }}
              initial={{ y: -20, opacity: 1 }}
              animate={{
                y: "100vh",
                rotate: Math.random() * 720,
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            >
              <FaHeart size={15 + Math.random() * 15} />
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <div className="relative min-h-screen flex items-center justify-center py-8 px-4">
          <motion.div
            className="relative w-full max-w-2xl glass-dark rounded-3xl overflow-hidden p-8 md:p-12"
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-12 h-12 bg-rose-800/50 rounded-full flex items-center justify-center text-rose-200 hover:bg-rose-700 transition-colors"
            >
              ✕
            </button>

            {/* Content */}
            <div className="text-center">
              <motion.div
                className="flex justify-center mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <IoSparkles className="text-yellow-300" size={80} />
              </motion.div>

              <h2 className="text-5xl md:text-6xl font-display text-white mb-6">
                Forever Together! 💕
              </h2>

              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mb-8" />

              <div className="space-y-6 text-rose-100 text-lg leading-relaxed">
                <p className="text-2xl font-script text-rose-300">
                  My Dearest Bestie,
                </p>

                <p>
                  You've made me the happiest person alive! Every moment with
                  you is a treasure, and I can't wait to create countless more
                  beautiful memories together.
                </p>

                <p>
                  You are my sunshine on cloudy days, my strength when I'm weak,
                  and my joy in every moment. Thank you for being you, and thank
                  you for choosing me.
                </p>

                <p>
                  I promise to love you unconditionally, support you endlessly,
                  and cherish you always. You are my forever Valentine, today
                  and every day.
                </p>

                <div className="pt-6">
                  <p className="text-rose-300 text-xl">With all my love,</p>
                  <p className="text-3xl font-script text-white mt-2">
                    Your Lover ❤️
                  </p>
                </div>
              </div>

              {/* Decorative hearts */}
              <div className="flex justify-center gap-4 mt-8">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <FaHeart className="text-rose-400" size={30} />
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                >
                  <FaHeart className="text-pink-400" size={30} />
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                >
                  <FaHeart className="text-rose-400" size={30} />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// ========== MAIN APP ==========
export default function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen text-white relative p-0 m-0 overflow-x-hidden">
      {/* Particles Background */}
      <ParticlesBackground />

      {/* Falling Hearts Background */}
      <FallingHeartsBackground />

      {/* Audio Player */}
      <AudioPlayer />

      {/* Content */}
      <div className="relative z-10">
        <ValentineCard onYesClick={() => setShowModal(true)} />
      </div>

      {/* Celebration Modal */}
      <CelebrationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}
