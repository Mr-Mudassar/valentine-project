import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import Images from "./helper/ImagesConstant";
import audioFile from "./assests/WhatsApp Audio 2026-02-13 at 2.48.53 AM.mpeg";

// React Icons imports
import {
  FaHeart,
  FaHeartbeat,
  FaRegHeart,
  FaGift,
  FaMusic,
  FaPlay,
  FaPause,
  FaStar,
  FaMoon,
  FaSun,
  FaRing,
  FaHome,
  FaHandHoldingHeart,
  FaKissWinkHeart,
  FaGrinHearts,
  FaSmileBeam,
  FaInfinity,
  FaFeatherAlt,
  FaDove,
  FaCrown,
  FaGem,
  FaRibbon,
} from "react-icons/fa";

import {
  BsHeartFill,
  BsHeart,
  BsHeartHalf,
  BsStars,
  BsFlower1,
  BsFlower2,
  BsFlower3,
  BsMoonStars,
  BsSuitHeartFill,
  BsArrowThroughHeart,
  BsEmojiHeartEyes,
  BsEnvelopeHeart,
  BsEnvelopeHeartFill,
  BsCalendarHeart,
  BsPersonHeart,
} from "react-icons/bs";

import {
  GiHearts,
  GiLovers,
  GiRose,
  GiHeartKey,
  GiCutDiamond,
  GiButterflyFlower,
  GiFireflake,
  GiSparkles,
  GiHeartWings,
  GiLoveLetter,
  GiLinkedRings,
  GiFlowerPot,
  GiPeaceDove,
  GiCrownedHeart,
} from "react-icons/gi";

import {
  IoSparkles,
  IoHeart,
  IoHeartCircle,
  IoHeartDislike,
  IoHeartOutline,
  IoRose,
  IoMusicalNotes,
} from "react-icons/io5";

import {
  RiHeartsFill,
  RiHeart3Line,
  RiHeartAddFill,
  RiSparklingFill,
  RiSparklingLine,
  RiMoonClearFill,
  RiSunFill,
} from "react-icons/ri";

import {
  TbHeartHandshake,
  TbHearts,
  TbSparkles,
  TbMoodHeart,
  TbFlower,
  TbButterfly,
} from "react-icons/tb";

import { HiSparkles, HiHeart, HiOutlineHeart } from "react-icons/hi";

import {
  LuHeartHandshake,
  LuSparkles,
  LuFlower,
  LuFlower2,
  LuPartyPopper,
  LuGift,
  LuMusic,
  LuMusic2,
} from "react-icons/lu";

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

// ========== LOADING SCREEN ==========
const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState(0);

  const loadingTexts = [
    { text: "Loading Love", icon: <FaHeart className="text-rose-400" /> },
    { text: "Gathering Hearts", icon: <GiHearts className="text-pink-400" /> },
    {
      text: "Spreading Magic",
      icon: <IoSparkles className="text-yellow-300" />,
    },
    { text: "Preparing Surprise", icon: <LuGift className="text-rose-300" /> },
    { text: "Almost Ready", icon: <GiPeaceDove className="text-pink-400" /> },
  ];

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % loadingTexts.length);
    }, 800);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(textInterval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1.2;
      });
    }, 40);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #4c0519 0%, #881337 30%, #9f1239 50%, #881337 70%, #4c0519 100%)",
      }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background Circles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-rose-500/20"
            style={{
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              left: "50%",
              top: "50%",
            }}
            animate={{
              x: "-50%",
              y: "-50%",
              rotate: i % 2 === 0 ? 360 : -360,
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: {
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: "linear",
              },
              scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        ))}
      </div>

      {/* Floating Hearts */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-rose-400/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <FaHeart size={20 + Math.random() * 30} />
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        className="relative z-10 text-center px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Animated Heart */}
        <motion.div
          className="relative mb-8"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          <div className="relative">
            <BsSuitHeartFill
              className="text-rose-500 drop-shadow-2xl"
              size={120}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <BsSuitHeartFill className="text-rose-400" size={120} />
            </motion.div>
          </div>

          {/* Sparkles around heart */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-yellow-300"
              style={{
                left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 6)}%`,
                top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 6)}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <IoSparkles size={20} />
            </motion.div>
          ))}
        </motion.div>

        {/* Loading Text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentText}
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-3xl">{loadingTexts[currentText].icon}</span>
            <h2 className="text-3xl md:text-4xl font-display text-rose-100">
              {loadingTexts[currentText].text}
            </h2>
          </motion.div>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="w-72 md:w-96 mx-auto mb-6">
          <div className="h-3 bg-rose-950/50 rounded-full overflow-hidden border border-rose-500/30 shadow-inner">
            <motion.div
              className="h-full rounded-full relative overflow-hidden"
              style={{
                background: "linear-gradient(90deg, #f43f5e, #ec4899, #f43f5e)",
                backgroundSize: "200% 100%",
              }}
              animate={{
                width: `${progress}%`,
                backgroundPosition: ["0% 0%", "200% 0%"],
              }}
              transition={{
                width: { duration: 0.1 },
                backgroundPosition: {
                  duration: 1,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
            >
              <div className="absolute inset-0 shimmer" />
            </motion.div>
          </div>

          <div className="flex justify-between mt-2 text-rose-300/70 text-sm">
            <span className="flex items-center gap-1">
              <FaHeart className="text-rose-400 animate-pulse" size={12} />
              Loading
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Names Preview */}
        <motion.div
          className="flex items-center justify-center gap-4 text-rose-200/60"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-lg md:text-xl font-script">
            Rana Abdul Hanan
          </span>
          <GiPeaceDove className="text-rose-400" size={24} />
          <span className="text-lg md:text-xl font-script">Saba Hanan</span>
        </motion.div>
      </motion.div>

      {/* Corner Decorations */}
      <motion.div
        className="absolute top-8 left-8 text-rose-400/30"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <GiRose size={60} />
      </motion.div>
      <motion.div
        className="absolute top-8 right-8 text-rose-400/30"
        animate={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      >
        <GiRose size={60} />
      </motion.div>
      <motion.div
        className="absolute bottom-8 left-8 text-rose-400/30"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
      >
        <GiButterflyFlower size={60} />
      </motion.div>
      <motion.div
        className="absolute bottom-8 right-8 text-rose-400/30"
        animate={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 3 }}
      >
        <GiButterflyFlower size={60} />
      </motion.div>
    </motion.div>
  );
};

// ========== HEADER COMPONENT ==========
const Header = () => {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [showHeart, setShowHeart] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);

  const fullName1 = "Rana Abdul Hanan";
  const fullName2 = "Saba Hanan";

  useEffect(() => {
    let i = 0;
    const type1 = setInterval(() => {
      if (i <= fullName1.length) {
        setName1(fullName1.slice(0, i));
        i++;
      } else {
        clearInterval(type1);
        setShowHeart(true);

        setTimeout(() => {
          let j = 0;
          const type2 = setInterval(() => {
            if (j <= fullName2.length) {
              setName2(fullName2.slice(0, j));
              j++;
            } else {
              clearInterval(type2);
              setTimeout(() => setShowSubtitle(true), 500);
            }
          }, 80);
        }, 600);
      }
    }, 80);

    return () => clearInterval(type1);
  }, []);

  return (
    <header className="relative py-16 md:py-24 bg-black text-center overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 ">
        <GiCrownedHeart size={500} className="text-white" />
      </div>

      {/* Floating Icons */}
      <motion.div
        className="absolute top-10 left-10 text-green-400/40"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <GiRose size={50} />
      </motion.div>
      <motion.div
        className="absolute top-10 right-10 text-red-600"
        animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      >
        <GiRose size={50} />
      </motion.div>
      <motion.div
        className="absolute bottom-10 left-1/4 text-rose-300/30"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <TbButterfly size={40} />
      </motion.div>
      <motion.div
        className="absolute bottom-10 right-1/4 text-pink-300/30"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
      >
        <GiPeaceDove size={40} />
      </motion.div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {/* Top Decoration */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="w-16 md:w-32 h-px bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
          <IoSparkles className="text-yellow-300 animate-pulse" size={24} />
          <div className="w-16 md:w-32 h-px bg-gradient-to-r from-transparent via-rose-400 to-transparent" />
        </motion.div>

        {/* Names */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-gradient-animate">
            {name1}
            {name1.length < fullName1.length && (
              <span className="typewriter-cursor" />
            )}
          </h1>

          <AnimatePresence>
            {showHeart && (
              <motion.div
                className="flex justify-center py-4"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
              >
                <div className="relative">
                  <GiPeaceDove
                    className="text-rose-500 animate-heartbeat drop-shadow-lg"
                    size={60}
                  />
                  <motion.div
                    className="absolute -top-2 -right-2 text-yellow-300"
                    animate={{ scale: [0, 1, 0], rotate: [0, 180, 360] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <IoSparkles size={20} />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-gradient-animate">
            {name2}
            {name2.length > 0 && name2.length < fullName2.length && (
              <span className="typewriter-cursor" />
            )}
          </h1>
        </div>

        {/* Subtitle */}
        <AnimatePresence>
          {showSubtitle && (
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xl md:text-xl text-amber-300/80 font-body tracking-[0.3em] uppercase">
                A Love Story Written in the Stars
              </p>

              {/* Decorative Line */}
              <div className="flex items-center justify-center mt-6 gap-3">
                <div className="w-20 md:w-40 h-px bg-gradient-to-r from-transparent to-rose-400/50" />
                <FaHeart className="text-white animate-pulse" size={16} />
                <BsSuitHeartFill
                  className="text-red-600 animate-pulse"
                  size={20}
                />
                <FaHeart className="text-yellow-400 animate-pulse" size={16} />
                <div className="w-20 md:w-40 h-px bg-gradient-to-l from-transparent to-rose-400/50" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

// Simple placeholder for audio since we don't have the actual file
const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);

  // autoplay when component mounts
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // autoplay may be blocked by browser
        setIsPlaying(false);
      });
    }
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
      className="py-6 px-2 glass-dark border-y border-rose-500/20"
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
      />

      <div className="flex items-center justify-center gap-4">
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

        <div className="flex items-center gap-3 text-rose-300">
          <motion.div
            animate={isPlaying ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            <IoMusicalNotes size={24} />
          </motion.div>

          <p className="text-sm md:text-base font-medium">
            Our Love Song - Playing from the Heart 💕
          </p>

          <motion.div
            animate={isPlaying ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity, delay: 0.25 }}
          >
            <LuMusic2 size={24} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const LoveCardsSection = () => {
  const loveCards = [
    {
      icon: (
        <GiHeartKey
          className="text-rose-400 bg-white rounded-full p-3 animate-float-fast"
          size={50}
        />
      ),
      title: "You Hold The Key",
      description:
        "To my heart, my soul, and my happiness. You are the only one who truly knows me.",
      gradient: "from-rose-500/20 to-pink-500/20",
    },
    {
      icon: (
        <GiLinkedRings
          className="text-yellow-400 bg-black rounded-full p-3 animate-spin"
          size={50}
        />
      ),
      title: "Bound Forever",
      description:
        "Our love is an unbreakable bond. Through every storm, we stand together as one.",
      gradient: "from-yellow-500/20 to-orange-500/20",
    },
    {
      icon: (
        <FaInfinity
          className="text-black bg-green-500 rounded-full p-3 animate-spin"
          size={50}
        />
      ),
      title: "Endless Love",
      description:
        "My love for you knows no boundaries. It grows stronger with each passing moment.",
      gradient: "from-pink-500/20 to-purple-500/20",
    },
    {
      icon: (
        <GiHeartWings
          className="text-red-600 bg-white rounded-full p-1 animate-spin"
          size={50}
        />
      ),
      title: "Set My Heart Free",
      description:
        "You gave wings to my dreams and made my heart soar to heights I never imagined.",
      gradient: "from-rose-500/20 to-red-500/20",
    },
    {
      icon: (
        <FaHome
          className="text-white bg-black rounded-full p-3 animate-pulse"
          size={50}
        />
      ),
      title: "My Home",
      description:
        "Home is not a place, it's wherever you are. With you, I am always home.",
      gradient: "from-amber-500/20 to-yellow-500/20",
    },
    {
      icon: (
        <GiCutDiamond
          className="text-cyan-400 bg-white rounded-full p-3 animate-heartbeat"
          size={50}
        />
      ),
      title: "Precious & Rare",
      description:
        "Like a diamond, you are precious, rare, and absolutely irreplaceable in my life.",
      gradient: "from-cyan-500/20 to-blue-500/20",
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <GiSparkles className="text-yellow-300" size={30} />
            <h2 className="text-3xl md:text-5xl font-display text-white">
              What You Mean To Me
            </h2>
            <GiSparkles className="text-yellow-300" size={30} />
          </div>
          <p className="text-rose-300/70 text-lg">
            Words can never fully express my love for you
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loveCards.map((card, index) => (
            <motion.div
              key={index}
              className={`relative group cursor-pointer`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div
                className={`glass rounded-3xl p-8 h-full border border-rose-500/20 bg-gradient-to-br ${card.gradient} transition-all duration-500 group-hover:border-rose-400/50 group-hover:shadow-xl group-hover:shadow-rose-500/20`}
              >
                {/* Icon */}
                <motion.div
                  className="mb-6"
                  whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {card.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-display text-white mb-3">
                  {card.title}
                </h3>
                <p className="text-rose-200/70 leading-relaxed">
                  {card.description}
                </p>

                {/* Decorative Corner */}
                <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-50 transition-opacity">
                  <FaHeart className="text-rose-400" size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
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
    <section className="py-20 px-4 relative">
      {/* Background Heart */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <BsSuitHeartFill size={600} className="text-white" />
      </div>

      <motion.div
        className="max-w-xl mx-auto relative"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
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
            {/* Animated Heart - Using placeholder since no image available */}
            <motion.div
              className="mb-8 flex justify-center"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <div className="relative w-60 h-60 bg-red-500 rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
                <div className="text-white text-center ">
                  <img src={Images.IMG8} alt="" className="rounded-full w-40 h-40" />
                  <p className="font-script text-lg">Our Love</p>
                </div>
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <BsSuitHeartFill className="text-rose-400" size={100} />
                </motion.div>
              </div>
            </motion.div>

            {/* Message */}
            <p className="text-rose-600 text-lg mb-2 font-body">My Dearest</p>
            <h2 className="text-4xl md:text-5xl font-script text-rose-800 mb-4">
              Saba Hanan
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

// ========== REASONS SECTION ==========
const ReasonsSection = () => {
  const reasons = [
    {
      icon: <FaSmileBeam className="text-yellow-400" />,
      text: "Your beautiful smile lights up my world",
    },
    {
      icon: <FaHandHoldingHeart className="text-rose-400" />,
      text: "The way you care for everyone around you",
    },
    {
      icon: <FaCrown className="text-amber-400" />,
      text: "You make me feel like the luckiest person alive",
    },
    {
      icon: <FaHome className="text-cyan-400" />,
      text: "You turned our house into a loving home",
    },
    {
      icon: <GiHeartWings className="text-pink-400" />,
      text: "You gave wings to my dreams",
    },
    {
      icon: <FaGem className="text-purple-400" />,
      text: "You are the most precious gift in my life",
    },
    {
      icon: <LuHeartHandshake className="text-rose-300" />,
      text: "Your patience and understanding with me",
    },
    {
      icon: <IoMusicalNotes className="text-green-400" />,
      text: "Your laugh is the sweetest melody",
    },
    {
      icon: <FaStar className="text-yellow-300" />,
      text: "You believe in me when I doubt myself",
    },
    {
      icon: <FaInfinity className="text-rose-500" />,
      text: "Simply because you are YOU",
    },
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <RiHeartsFill className="text-rose-400" size={30} />
            <h2 className="text-3xl md:text-5xl font-display text-white">
              10 Reasons I Love You
            </h2>
            <RiHeartsFill className="text-rose-400" size={30} />
          </div>
          <p className="text-rose-300/70 text-lg">
            (Though there are millions more)
          </p>
        </motion.div>

        {/* Reasons List */}
        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="glass rounded-2xl p-5 border border-rose-500/20 flex items-center gap-5 group hover:border-rose-400/50 transition-all duration-300"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 10 }}
            >
              {/* Number */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0">
                {index + 1}
              </div>

              {/* Icon */}
              <motion.div
                className="text-3xl"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                {reason.icon}
              </motion.div>

              {/* Text */}
              <p className="text-rose-100 text-lg flex-1">{reason.text}</p>

              {/* Hover Heart */}
              <motion.div
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <FaHeart className="text-rose-400" size={20} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ========== LOVE STORY TIMELINE ==========
const TimelineSection = () => {
  const timeline = [
    {
      icon: <BsEmojiHeartEyes className="text-rose-400" size={30} />,
      title: "When We First Met",
      description:
        "The moment I saw you, I knew my life was about to change forever. Your eyes captured my soul.",
    },
    {
      icon: <GiPeaceDove className="text-pink-400" size={30} />,
      title: "Falling In Love",
      description:
        "Every conversation, every laugh, every moment together made me fall deeper in love with you.",
    },
    {
      icon: <GiLinkedRings className="text-yellow-400" size={30} />,
      title: "Our Promise",
      description:
        "The day we promised to spend our lives together was the happiest day of my existence.",
    },
    {
      icon: <FaHome className="text-amber-400" size={30} />,
      title: "Building Our Life",
      description:
        "Together we've created a beautiful life filled with love, laughter, and endless memories.",
    },
    {
      icon: <FaInfinity className="text-rose-500" size={30} />,
      title: "Forever & Always",
      description:
        "My love for you grows stronger every day. You are my forever, my always, my everything.",
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <GiLovers className="text-yellow-500" size={35} />
            <h2 className="text-3xl md:text-5xl font-semibold font-display text-white">
              Our Love Story
            </h2>
            <GiLovers className="text-blue-500" size={35} />
          </div>
          <p className="text-rose-300/70 text-lg">
            A journey of two hearts becoming one
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-rose-400 via-pink-400 to-rose-400 transform md:-translate-x-1/2" />

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className={`relative flex items-center mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              {/* Dot */}
              <motion.div
                className="absolute left-6 md:left-1/2 w-4 h-4 bg-rose-400 rounded-full transform -translate-x-1/2 border-4 border-rose-900 z-10"
                whileInView={{ scale: [1, 1.5, 1] }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + 0.3 }}
              />

              {/* Card */}
              <div
                className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}
              >
                <motion.div
                  className=" rounded-2xl p-6 border border-yellow-500/20 bg-red-500 transition-all duration-300 hover:border-yellow-400/50 hover:shadow-lg hover:shadow-yellow-500 hover:bg-white hover:text-black"
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="flex items-center gap-3 mb-3 bg-white rounded-3xl p-2 px-4 ">
                    {item.icon}
                    <h3 className="text-lg font-semibold text-black">
                      {item.title}
                    </h3>
                  </div>
                  <p className=" leading-relaxed">{item.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ========== CELEBRATION MODAL ==========
const CelebrationModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState("messages");

  const loveMessages = [
    "You are the reason I believe in love. Every day with you is a gift I treasure deeply.",
    "My heart beats only for you. You are my first thought in the morning and my last at night.",
    "In your arms, I've found my home. In your heart, I've found my love. In your soul, I've found my mate.",
    "You make ordinary moments extraordinary. Every second with you is a memory I'll cherish forever.",
    "I promise to love you faithfully, to stand by you always, and to be your partner in everything.",
    "Thank you for choosing me, for loving me, and for being the most amazing person in my life.",
  ];

  const promises = [
    {
      icon: <FaHeart className="text-rose-400" />,
      text: "I promise to love you more each day",
    },
    {
      icon: <FaHandHoldingHeart className="text-pink-400" />,
      text: "I promise to always hold your hand",
    },
    {
      icon: <TbHeartHandshake className="text-rose-300" />,
      text: "I promise to be your biggest supporter",
    },
    {
      icon: <FaHome className="text-amber-400" />,
      text: "I promise to build our dreams together",
    },
    {
      icon: <GiHeartWings className="text-pink-300" />,
      text: "I promise to give you wings to fly",
    },
    {
      icon: <FaInfinity className="text-rose-500" />,
      text: "I promise to love you for eternity",
    },
  ];

  // Sample gallery with placeholder images since original images aren't available
  const gallery = [
    {
      src: Images.IMG1,
      caption: "Your love",
    },
    {
      src: Images.IMG2,
      caption: "Magical moments",
    },
    {
      src: Images.IMG3,
      caption: "Forever us",
    },
    {
      src: Images.IMG4,
      caption: "Together",
    },
    {
      src: Images.IMG5,
      caption: "Your smile",
    },
    {
      src: Images.IMG6,
      caption: "Love story",
    },
    {
      src: Images.IMG7,
      caption: "Growing love",
    },
    {
      src: Images.IMG8,
      caption: "Forever",
    },
  ];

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
        <div className="relative min-h-screen flex items-start justify-center py-8 px-4">
          <motion.div
            className="relative w-full max-w-4xl glass-dark rounded-3xl overflow-hidden"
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

            {/* Header */}
            <div className="relative py-16 text-center bg-gradient-to-b from-pink-500 to-transparent">
              <motion.div
                className="flex justify-center mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <LuPartyPopper className="text-yellow-300" size={80} />
              </motion.div>
              <h2 className="text-5xl md:text-6xl font-display text-white mb-4">
                Yaaaay!
              </h2>
              <p className="text-2xl text-rose-300 flex items-center justify-center gap-3">
                You Made Me The Happiest
                <BsEmojiHeartEyes className="text-rose-400" size={30} />
              </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center gap-4 py-6 border-b flex-wrap border-rose-500/20">
              {["messages", "promises", "gallery"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg"
                      : "bg-rose-800/30 text-rose-300 hover:bg-rose-800/50"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="p-8 md:p-12">
              <AnimatePresence mode="wait">
                {/* Messages Tab */}
                {activeTab === "messages" && (
                  <motion.div
                    key="messages"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="grid md:grid-cols-2 gap-6"
                  >
                    {loveMessages.map((msg, i) => (
                      <motion.div
                        key={i}
                        className="glass rounded-2xl p-6 border border-rose-500/20"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <BsEnvelopeHeartFill
                          className="text-rose-400 mb-4"
                          size={30}
                        />
                        <p className="text-rose-100 leading-relaxed italic">
                          {msg}
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* Promises Tab */}
                {activeTab === "promises" && (
                  <motion.div
                    key="promises"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="max-w-2xl mx-auto space-y-4"
                  >
                    {promises.map((promise, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-4 glass rounded-xl p-5 border border-rose-500/20"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <span className="text-3xl">{promise.icon}</span>
                        <p className="text-rose-100 text-lg">{promise.text}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* Gallery Tab */}
                {activeTab === "gallery" && (
                  <motion.div
                    key="gallery"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <p className="text-center text-rose-400 mb-6">
                      Our Beautiful Memories ❤️
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {gallery.map((item, i) => (
                        <motion.div
                          key={i}
                          className="relative overflow-hidden rounded-2xl aspect-square group cursor-pointer border border-rose-500/20"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {/* Image */}
                          <img
                            src={item.src}
                            alt={item.caption}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            onError={(e) => {
                              // Fallback to a heart if image fails to load
                              e.target.style.display = 'none';
                              e.target.nextElementSibling.style.display = 'flex';
                            }}
                          />
                          
                          {/* Heart Fallback */}
                          <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center" style={{display: 'none'}}>
                            <FaHeart className="text-white" size={40} />
                          </div>

                          {/* Dark Overlay */}
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-all duration-300" />

                          {/* Caption */}
                          <div className="absolute bottom-0 left-0 right-0 p-3 text-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <p className="text-white text-sm font-medium">
                              {item.caption}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Message */}
            <div className="p-8 bg-gradient-to-t from-rose-900/50 to-transparent">
              <div className="max-w-2xl mx-auto text-center glass rounded-2xl p-8 border border-rose-400/30">
                <img src={Images.IMG1} alt="" />
                <p className="text-xl text-rose-100 font-display leading-relaxed mb-4">
                  "My Dearest Saba, you are my everything. Thank you for being
                  my Valentine, my love, my life. I will love you forever and
                  always."
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mb-4" />
                <p className="text-rose-300">With All My Love,</p>
                <p className="text-2xl font-script text-white mt-2">
                  Rana Abdul Hanan
                </p>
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
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen text-white relative p-0 m-0 overflow-x-hidden">
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Main Content */}
      {!isLoading && (
        <>
          {/* Particles Background */}
          <ParticlesBackground />

          {/* Falling Hearts Background - NEW */}
          <FallingHeartsBackground />

          {/* Content */}
          <div className="relative z-10">
            <Header />
            <AudioPlayer />

            <LoveCardsSection />
            <ValentineCard onYesClick={() => setShowModal(true)} />
            <TimelineSection />
            <ReasonsSection />
          </div>

          {/* Celebration Modal */}
          <CelebrationModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
          />
        </>
      )}
    </div>
  );
}
