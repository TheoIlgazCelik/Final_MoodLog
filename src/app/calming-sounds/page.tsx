"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./CalmingSounds.module.css";

declare global {
  interface Window {
    // TODO: Determine concrete type that should be used here instead of any.
    /* eslint-disable @typescript-eslint/no-explicit-any */
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface Track {
  title: string;
  url?: string;
}

const tracks: Record<string, Track[]> = {
  "🌊 Nature Sounds": [
    {
      title: "Ocean Waves",
      url: "https://www.youtube.com/embed/bn9F19Hi1Lk?si=pIgIvK5VEP00OGgF",
    },
    {
      title: "Forest Rain",
      url: "https://www.youtube.com/embed/ubNfkpbxXUs?si=GOPXjLbd82i2mgiS",
    },
    {
      title: "Birds Chirping",
      url: "https://www.youtube.com/embed/rYoZgpAEkFs?si=eiqNir0kU-SKLTpE",
    },
    {
      title: "Wind in Trees",
      url: "https://www.youtube.com/embed/sT5f1jBJHng?si=fOxlnX25KdO6NQ4f",
    },
    {
      title: "Gentle Lake Waves",
      url: "https://www.youtube.com/embed/JMq49PJcKvQ",
    },
    {
      title: "Rain on a Tent",
      url: "https://www.youtube.com/embed/kH-kj6rkQWc",
    },
    {
      title: "Babbling Brook",
      url: "https://www.youtube.com/embed/tnV3TS55TpE",
    },
    {
      title: "Relaxing Waterfall",
      url: "https://www.youtube.com/embed/02NQkhbjALg",
    },
  ],
  "🌫️ Ambient Sounds": [
    {
      title: "White Noise",
      url: "https://www.youtube.com/embed/5dden6Vqj4A?si=hHkJmCyPqIuQgJpq",
    },
    {
      title: "Brown Noise",
      url: "https://www.youtube.com/embed/RqzGzwTY-6w?si=Qyzf8wkPU54nVUGN",
    },
    {
      title: "Pink Noise",
      url: "https://www.youtube.com/embed/HIkAOMw_sjw?si=Dij9cu_nbALRKcfn",
    },
    {
      title: "Cafe Ambience",
      url: "https://www.youtube.com/embed/h2zkV-l_TbY?si=4BgeVBUgg8mTEFqH",
    },
    {
      title: "Cozy Crackling Fireplace",
      url: "https://www.youtube.com/embed/L_LUpnjgPso",
    },
    {
      title: "Box Fan White Noise",
      url: "https://www.youtube.com/embed/MTJ-_gvNmbA",
    },
    {
      title: "Library Ambience (rain & quiet)",
      url: "https://www.youtube.com/embed/Ab0DhO2gYf0",
    },
    {
      title: "Rain & Distant Thunder",
      url: "https://www.youtube.com/embed/BSmYxnvUDHw",
    },
  ],
  "🎶 Instrumental": [
    {
      title: "Piano Melodies",
      url: "https://www.youtube.com/embed/3NycM9lYdRI?si=cmgsxx0T9X7Hu9x",
    },
    {
      title: "Soft Guitar",
      url: "https://www.youtube.com/embed/j4OuCMnY43E?si=qhfzDXKc5MINO-w-",
    },
    {
      title: "Tibetan Bowl",
      url: "https://www.youtube.com/embed/J943xU4mmXY?si=mi8_oM8I8se4iMVV",
    },
    {
      title: "Flute Serenity",
      url: "https://www.youtube.com/embed/XfCgm3ggPWc?si=tQm-b2Fw7NgwFVTs",
    },
    { title: "Soft Piano", url: "https://www.youtube.com/embed/OeHLHNKQCXA" },
    {
      title: "Tibetan Singing Bowls",
      url: "https://www.youtube.com/embed/1tGdIvA1baE",
    },
    {
      title: "Relaxing Acoustic Guitar",
      url: "https://www.youtube.com/embed/ss7EJ-PW2Uk",
    },
    {
      title: "Native/Flute Ambient",
      url: "https://www.youtube.com/embed/Ueh78V0N4Yw",
    },
  ],
  "🏙️ Urban & Travel": [
    { title: "Street Life", url: "https://www.youtube.com/embed/PheIR5YPQns" },
    {
      title: "Airport Crowd Ambience",
      url: "https://www.youtube.com/embed/HYtvnQKfoqY",
    },
    {
      title: "Night Train Ambience (Rainy Night)",
      url: "https://www.youtube.com/embed/GlrhYhvM490",
    },
    {
      title: "NYC Subway Ambience",
      url: "https://www.youtube.com/embed/Sn5F6rnwPzI",
    },
  ],

  "🏠 Home & Cozy": [
    {
      title: "Cozy Fireplace",
      url: "https://www.youtube.com/embed/L_LUpnjgPso",
    },
    {
      title: "Box Fan White Noise",
      url: "https://www.youtube.com/embed/px1PqCX6i8c",
    },
    {
      title: "Washing Machine Sounds",
      url: "https://www.youtube.com/embed/BuoXZ9zqtSY",
    },
    {
      title: "Rain on Window (Heavy)",
      url: "https://www.youtube.com/embed/ttsBzshvens",
    },
  ],

  "🎧 ASMR & Textures": [
    {
      title: "Page Turning (Newspaper/Page Turning ASMR)",
      url: "https://www.youtube.com/embed/ombODTU5R0k",
    },
    {
      title: "Background ASMR (Tapping, Crinkle)",
      url: "https://www.youtube.com/embed/GfcyRxShhsg",
    },
    {
      title: "Vinyl Crackle / Record Player",
      url: "https://www.youtube.com/embed/m5Mz9Tqs9CE",
    },
    {
      title: "Tapping & Crinkle Compilation",
      url: "https://www.youtube.com/embed/jbAy9MwBR-I",
    },
  ],

  "🧘 Meditation & Binaural": [
    {
      title: "Theta Binaural Waves (Deep Meditation)",
      url: "https://www.youtube.com/embed/KcU6w1Pr5gc",
    },
    {
      title: "432Hz Healing Music",
      url: "https://www.youtube.com/embed/UWS2pIXvLdQ",
    },
    {
      title: "Tibetan Singing Bowls (Sound Bath)",
      url: "https://www.youtube.com/embed/1tGdIvA1baE",
    },
    {
      title: "Isochronic Sleep Cycle / Tones",
      url: "https://www.youtube.com/embed/kqOR-SIswww",
    },
  ],
};

function extractYouTubeId(urlOrId?: string) {
  if (!urlOrId) return null;
  if (/^[\w-]{6,}$/.test(urlOrId)) return urlOrId;
  try {
    const embedMatch = urlOrId.match(/\/embed\/([a-zA-Z0-9_-]{6,})/);
    if (embedMatch) return embedMatch[1];
    const shortMatch = urlOrId.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
    if (shortMatch) return shortMatch[1];
    const watchMatch = urlOrId.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
    if (watchMatch) return watchMatch[1];
    const lastPath = urlOrId.split("/").pop()?.split("?")[0];
    if (lastPath && /^[a-zA-Z0-9_-]{6,}$/.test(lastPath)) return lastPath;
  } catch {}
  return null;
}

function makeSafeId(raw: string) {
  return (
    "player_" +
    raw
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .replace(/_+/g, "_")
  );
}

export default function CalmingSoundsPage() {
  const playerRefs = useRef<Record<string, any>>({});
  const [readyMap, setReadyMap] = useState<Record<string, boolean>>({});
  const scrollRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let destroyed = false;

    const pauseOtherPlayers = (activeSafeId: string) => {
      const YT = window.YT;
      if (!YT) return;
      Object.keys(playerRefs.current).forEach((safeId) => {
        if (safeId === activeSafeId) return;
        const p = playerRefs.current[safeId];
        try {
          const state =
            typeof p?.getPlayerState === "function" ? p.getPlayerState() : null;
          if (state === YT.PlayerState.PLAYING) {
            p.pauseVideo();
          }
        } catch {}
      });
    };

    const createPlayer = (safeId: string, videoId: string) => {
      if (!videoId) return;
      if (playerRefs.current[safeId]) return;
      try {
        playerRefs.current[safeId] = new window.YT.Player(safeId, {
          height: "180",
          width: "300",
          videoId,
          playerVars: { rel: 0, modestbranding: 1 },
          events: {
            onReady: () => {
              if (destroyed) return;
              setReadyMap((prev) => ({ ...prev, [safeId]: true }));
            },
            onError: () => {
              if (destroyed) return;
              setReadyMap((prev) => ({ ...prev, [safeId]: false }));
            },
            // TODO: determine concrete type of `event`
            /* eslint-disable @typescript-eslint/no-explicit-any  */
            onStateChange: (event: any) => {
              if (destroyed) return;
              if (event.data === window.YT.PlayerState.PLAYING) {
                pauseOtherPlayers(safeId);
              }
            },
          },
        });
      } catch {}
    };

    const createAllPlayers = () => {
      Object.keys(tracks).forEach((category) => {
        tracks[category].forEach((track, idx) => {
          const origKey = `${category}-${idx}`;
          const safeId = makeSafeId(origKey);
          const vid = extractYouTubeId(track.url);
          if (vid) createPlayer(safeId, vid);
        });
      });
    };

    if (!window.YT || !window.YT.Player) {
      window.onYouTubeIframeAPIReady = () => {
        createAllPlayers();
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.body.appendChild(tag);
    } else {
      createAllPlayers();
    }

    return () => {
      destroyed = true;
      Object.keys(playerRefs.current).forEach((k) => {
        try {
          playerRefs.current[k]?.destroy();
        } catch {}
      });
      playerRefs.current = {};
    };
  }, []);

  const scrollCards = (category: string, distance: number) => {
    scrollRefs.current[category]?.scrollBy({
      left: distance,
      behavior: "smooth",
    });
  };

  const play = (origKey: string) => {
    const safeId = makeSafeId(origKey);
    const YT = window.YT;
    if (YT) {
      Object.keys(playerRefs.current).forEach((k) => {
        if (k === safeId) return;
        try {
          const p = playerRefs.current[k];
          if (
            typeof p?.getPlayerState === "function" &&
            p.getPlayerState() === YT.PlayerState.PLAYING
          ) {
            p.pauseVideo();
          }
        } catch {}
      });
    }
    try {
      playerRefs.current[safeId]?.playVideo();
    } catch {}
  };

  const pause = (origKey: string) => {
    const safeId = makeSafeId(origKey);
    try {
      playerRefs.current[safeId]?.pauseVideo();
    } catch {}
  };

  const setVolume = (origKey: string, v: number) => {
    const safeId = makeSafeId(origKey);
    try {
      playerRefs.current[safeId]?.setVolume(v);
    } catch {}
  };

  const mute = (origKey: string) => {
    const safeId = makeSafeId(origKey);
    try {
      playerRefs.current[safeId]?.mute();
    } catch {}
  };

  const unMute = (origKey: string) => {
    const safeId = makeSafeId(origKey);
    try {
      playerRefs.current[safeId]?.unMute();
    } catch {}
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calming Sounds</h1>

      <input
        type="text"
        placeholder="Search"
        className={styles.searchBar}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        aria-label="Search tracks"
      />

      {Object.keys(tracks).map((category) => {
        const filtered = tracks[category].filter((t) =>
          t.title.toLowerCase().includes(searchTerm.toLowerCase()),
        );
        if (filtered.length === 0) return null;
        return (
          <section key={category} className={styles.categorySection}>
            <h2 className={styles.categoryTitle}>{category}</h2>

            <div className={styles.cardsWrapper}>
              <button
                aria-label={`Scroll ${category} left`}
                className={`${styles.arrow} ${styles.arrowLeft}`}
                onClick={() => scrollCards(category, -320)}
              >
                ‹
              </button>

              <div
                className={styles.cardsContainer}
                ref={(el) => {
                  scrollRefs.current[category] = el;
                }}
              >
                {filtered.map((track, idx) => {
                  const origKey = `${category}-${idx}`;
                  const safeId = makeSafeId(origKey);
                  const vid = extractYouTubeId(track.url);
                  return (
                    <div key={origKey} className={styles.card}>
                      {vid ? (
                        <div id={safeId} className={`${styles.videoFrame} ${readyMap[safeId] ? styles.visible : ''}`} />
                      ) : (
                        <div className={styles.placeholder}>
                          Embed URL missing — paste YouTube embed here
                        </div>
                      )}

                      <h3 className={styles.cardTitle}>{track.title}</h3>

                      <div className={styles.controls}>
                        <button
                          onClick={() => play(origKey)}
                          disabled={!readyMap[safeId]}
                          className={styles.controlButton}
                        >
                          ▶
                        </button>
                        <button
                          onClick={() => pause(origKey)}
                          disabled={!readyMap[safeId]}
                          className={styles.controlButton}
                        >
                          ⏸
                        </button>

                        <label className={styles.volumeLabel}>Vol</label>
                        <input
                          aria-label={`Volume for ${track.title}`}
                          type="range"
                          min={0}
                          max={100}
                          defaultValue={50}
                          onChange={(e) =>
                            setVolume(origKey, Number(e.target.value))
                          }
                          className={styles.volumeSlider}
                        />

                        <button
                          onClick={() => mute(origKey)}
                          disabled={!readyMap[safeId]}
                          title="Mute"
                          className={styles.controlButton}
                        >
                          🔇
                        </button>
                        <button
                          onClick={() => unMute(origKey)}
                          disabled={!readyMap[safeId]}
                          title="Unmute"
                          className={styles.controlButton}
                        >
                          🔊
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                aria-label={`Scroll ${category} right`}
                className={`${styles.arrow} ${styles.arrowRight}`}
                onClick={() => scrollCards(category, 320)}
              >
                ›
              </button>
            </div>
          </section>
        );
      })}
    </div>
  );
}
