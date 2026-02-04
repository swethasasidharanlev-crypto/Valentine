import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [showGallery, setShowGallery] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);
  const [meme, setMeme] = useState("");

  const [noX, setNoX] = useState(0);
  const [noY, setNoY] = useState(0);

  const [typedPoem, setTypedPoem] = useState("");
  const [showSurprise, setShowSurprise] = useState(false);

  const [chickenCount, setChickenCount] = useState(0);

  // Timeline slideshow
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  // 💌 Love Letter Poem
  const poemText = `My love, you make my world brighter every single day.  
I adore you more than words can ever explain.  
You’re my favorite person, my best friend, my forever Valentine.  
I love you endlessly 💞✨  

My Jashu, My Forever 💖  

From TalentRecruit, our first hello,  
I didn’t know my heart would go…  
Recruiting love was not the plan,  
But then you smiled… and there I am.  

Our first meet and greet felt so sweet,  
Like destiny had planned our hearts to meet.  
And now somehow, it’s crystal clear,  
My favorite place is always near… you.  

From cute little temple dates so divine,  
To praying my life stays intertwined,  
You make even simple moments glow,
With a love so pure, it always shows.  

But let’s be honest, love is true…  
Because we’re foodaholics through and through 😭🍕  

And chicken… oh chicken… our soulmate dish 🍗✨  

Not just my boyfriend… can’t you see?  
You’re my forever… my destiny. 🥹❤️`;

  // 📸 Gallery Photos
  const photos = [
    { url: "/pics/us1.jpeg" },
    { url: "/pics/us2.jpeg" },
    { url: "/pics/us3.jpeg" },
    { url: "/pics/us4.jpeg" },
  ];

  // 💞 Timeline Slides WITH PHOTOS
  const timeline = [
    {
      title: "💼 First Meet at TalentRecruit",
      text: "The day destiny recruited me into loving you 😭💘",
      img: "/pics/us1.jpeg",
    },
    {
      title: "🛕 Our Cute Temple Dates",
      text: "Prayers + peace + your hand in mine 💞✨",
      img: "/pics/us2.jpeg",
    },
    {
      title: "🍕 Foodaholic Soulmates",
      text: "Our love language? Snacks. Fries. Unlimited cravings 😼🍟",
      img: "/pics/us3.jpeg",
    },
    {
      title: "🍗 Chicken = True Romance",
      text: "Forget roses… just bring chicken and I’m yours forever 🍗😭💖",
      img: "/pics/us4.jpeg",
    },
  ];

  // YES Click
  function handleYes() {
    setYesClicked(true);
    setMeme("HE SAID YESSS 😭💖 BEST BOYFRIEND MOMENT EVER!");

    // 🎶 Romantic Music
    const audio = new Audio("/music/love.mp3");
    audio.play();
  }

  // NO Button Runs Away
  function runAway() {
    setNoX(Math.random() * 200 - 100);
    setNoY(Math.random() * 200 - 100);
    setMeme("NOPE 😼 you can’t escape my love 💘💀");
  }

  // ✍️ Typing Effect
  useEffect(() => {
    if (yesClicked) {
      let i = 0;
      const interval = setInterval(() => {
        setTypedPoem(poemText.slice(0, i));
        i++;
        if (i > poemText.length) clearInterval(interval);
      }, 18);

      return () => clearInterval(interval);
    }
  }, [yesClicked]);

  // ⏳ Auto-play Timeline Slideshow every 3 seconds
  useEffect(() => {
    if (yesClicked && !paused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) =>
          prev === timeline.length - 1 ? 0 : prev + 1
        );
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [yesClicked, paused]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#12001f] via-[#1a0033] to-[#001a3a] text-white overflow-hidden relative px-6">
      {/* Floating Hearts */}
      <FloatingHearts />

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="max-w-2xl w-full bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-10 text-center backdrop-blur-xl"
      >
        {/* Heading */}
        <motion.h1
          className="text-6xl font-extrabold mb-4"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          Hey Babe… 💖✨
        </motion.h1>

        <p className="text-lg text-white/80 mb-8">
          I made this Valentine love story website just for you 🥺💘
        </p>

        {/* Gallery Button */}
        <button
          onClick={() => setShowGallery(!showGallery)}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-110 transition text-lg shadow-lg"
        >
          View Our Photo Gallery 📸💞
        </button>

        {/* Gallery */}
        {showGallery && (
          <div className="grid grid-cols-2 gap-4 mt-6">
            {photos.map((p, i) => (
              <motion.img
                key={i}
                src={p.url}
                alt="memory"
                whileHover={{ scale: 1.1 }}
                className="rounded-2xl border border-white/20 shadow-lg"
              />
            ))}
          </div>
        )}

        {/* Question */}
        <h2 className="text-4xl font-bold mt-10 mb-6">
          Will you be my Valentine? 💘
        </h2>

        {/* Buttons */}
        <div className="flex justify-center gap-6 flex-wrap">
          <button
            onClick={handleYes}
            className="px-8 py-4 rounded-full text-xl font-bold bg-gradient-to-r from-green-400 to-blue-500 hover:scale-110 transition shadow-xl"
          >
            YESSSS 💖
          </button>

          <motion.button
            onMouseEnter={runAway}
            animate={{ x: noX, y: noY }}
            className="px-8 py-4 rounded-full text-xl font-bold bg-gradient-to-r from-red-500 to-pink-600 shadow-xl"
          >
            Hmm… let me think 😼
          </motion.button>
        </div>

        {/* Meme */}
        <p className="mt-8 text-xl text-pink-300 font-semibold">{meme}</p>

        {/* Love Section */}
        {yesClicked && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mt-10 bg-white/10 p-8 rounded-3xl border border-pink-300/20 shadow-xl"
          >
            {/* Timeline Slideshow */}
            <div
              className="bg-white/5 p-6 rounded-2xl border border-pink-200/20"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <h3 className="text-3xl font-bold text-pink-200 mb-6">
                💞 Our Timeline Slideshow
              </h3>

              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <img
                  src={timeline[currentSlide].img}
                  alt="timeline"
                  className="rounded-2xl shadow-lg border border-white/20 w-full max-h-72 object-cover"
                />
                <h4 className="text-2xl font-bold mt-4">
                  {timeline[currentSlide].title}
                </h4>
                <p className="text-white/80 mt-2 text-lg">
                  {timeline[currentSlide].text}
                </p>
              </motion.div>

              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={() =>
                    setCurrentSlide((prev) =>
                      prev === 0 ? timeline.length - 1 : prev - 1
                    )
                  }
                  className="px-6 py-2 rounded-full bg-pink-500 hover:scale-110 transition shadow-lg"
                >
                  ⬅ Back
                </button>

                <button
                  onClick={() =>
                    setCurrentSlide((prev) =>
                      prev === timeline.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="px-6 py-2 rounded-full bg-purple-500 hover:scale-110 transition shadow-lg"
                >
                  Next ➡
                </button>
              </div>
            </div>

            {/* Love Letter */}
            <h3 className="text-3xl font-bold mt-10 mb-6 text-pink-200">
              💌 A Love Letter for Jashu
            </h3>

            <p className="text-white/90 leading-relaxed whitespace-pre-line text-center font-serif italic text-lg">
              {typedPoem}
            </p>

            {/* Surprise */}
            <button
              onClick={() => setShowSurprise(true)}
              className="mt-6 px-6 py-3 rounded-full bg-pink-500 hover:scale-110 transition shadow-lg"
            >
              🎁 Click for a Surprise
            </button>

            {showSurprise && (
              <p className="mt-4 text-xl text-pink-200 font-bold">
                Surpriseeee 😭💖 You’re stuck with me forever, Jashu 😼🍗💞
              </p>
            )}

            {/* Chicken Game */}
            <div className="mt-8 bg-white/5 p-6 rounded-2xl border border-pink-200/20">
              <h4 className="text-2xl font-bold text-pink-200 mb-3">
                🍗 Chicken Love Counter
              </h4>

              <button
                onClick={() => setChickenCount(chickenCount + 1)}
                className="px-6 py-3 rounded-full bg-yellow-400 text-black font-bold hover:scale-110 transition shadow-lg"
              >
                🍗 Give Chicken
              </button>

              <p className="mt-4 text-xl text-pink-300 font-semibold">
                Chicken Fed: {chickenCount}
              </p>

              {chickenCount >= 5 && (
                <p className="mt-3 text-lg text-green-300 font-bold">
                  Husband Premium Edition Unlocked 💍😭✨
                </p>
              )}
            </div>

            <p className="mt-6 font-bold text-pink-200 text-xl">
              Happy Valentine’s Day, my forever 💘
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

/* 💗 Floating Hearts */
function FloatingHearts() {
  return Array.from({ length: 15 }).map((_, i) => (
    <motion.div
      key={i}
      className="absolute text-pink-400 text-2xl"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.4, 1, 0.4],
      }}
      transition={{
        duration: 3 + Math.random() * 3,
        repeat: Infinity,
      }}
    >
      💗
    </motion.div>
  ));
}
