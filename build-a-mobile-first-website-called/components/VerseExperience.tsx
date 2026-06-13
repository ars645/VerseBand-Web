"use client";

import { useEffect, useState } from "react";

type Verse = {
  reference: string;
  verse: string;
  reflection: string;
  prayer: string;
};

type Background = {
  name: string;
  url: string;
};

const backgrounds: Background[] = [
  {
    name: "sunrise",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=82"
  },
  {
    name: "ocean",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=82"
  },
  {
    name: "mountains",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1800&q=82"
  },
  {
    name: "forest",
    url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=82"
  },
  {
    name: "clouds",
    url: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1800&q=82"
  },
  {
    name: "night sky",
    url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1800&q=82"
  }
];

function getDayOfYear(date: Date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime() + (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000;
  return Math.floor(diff / 86_400_000);
}

function passageUrl(reference: string) {
  const chapter = reference.replace(/:\d+.*$/, "").trim();
  const search = encodeURIComponent(chapter);
  return `https://www.biblegateway.com/passage/?search=${search}&version=NIV`;
}

function wrapText(context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  words.forEach((word) => {
    const testLine = `${line}${word} `;
    if (context.measureText(testLine).width > maxWidth && line !== "") {
      context.fillText(line.trim(), x, currentY);
      line = `${word} `;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  });

  context.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

function drawLogoMark(context: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const scale = size / 512;

  context.save();
  context.translate(x, y);
  context.scale(scale, scale);

  context.fillStyle = "#fafafa";
  context.beginPath();
  context.roundRect(0, 0, 512, 512, 54);
  context.fill();

  context.strokeStyle = "#050505";
  context.lineWidth = 48;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath();
  context.moveTo(70, 193);
  context.lineTo(214, 430);
  context.quadraticCurveTo(256, 484, 298, 430);
  context.lineTo(442, 193);
  context.stroke();

  context.strokeStyle = "#d2a647";
  context.lineWidth = 24;
  context.beginPath();
  context.moveTo(256, 169);
  context.lineTo(256, 307);
  context.moveTo(201, 237);
  context.lineTo(311, 237);
  context.stroke();

  context.lineWidth = 23;
  context.beginPath();
  context.moveTo(164, 103);
  context.quadraticCurveTo(256, 22, 348, 103);
  context.moveTo(202, 144);
  context.quadraticCurveTo(256, 99, 310, 144);
  context.stroke();

  context.restore();
}

async function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

export default function VerseExperience({ initialDateIso, verses }: { initialDateIso: string; verses: Verse[] }) {
  const [today, setToday] = useState(() => new Date(initialDateIso));
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setToday(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const dayOfYear = getDayOfYear(today);
  const verse = verses[(dayOfYear - 1) % verses.length] ?? verses[0];
  const background = backgrounds[(dayOfYear - 1) % backgrounds.length];
  const fullPassageUrl = passageUrl(verse.reference);

  async function shareVerse() {
    setIsSharing(true);

    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1350;
      const context = canvas.getContext("2d");

      if (!context) return;

      const image = await loadImage(background.url);
      const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
      const width = image.width * scale;
      const height = image.height * scale;
      context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);

      const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "rgba(0,0,0,0.42)");
      gradient.addColorStop(0.58, "rgba(0,0,0,0.62)");
      gradient.addColorStop(1, "rgba(0,0,0,0.88)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, canvas.width, canvas.height);

      drawLogoMark(context, 90, 84, 96);

      context.fillStyle = "#f4dc9c";
      context.font = "700 42px Inter, system-ui, sans-serif";
      context.fillText("VerseBand", 210, 146);

      context.fillStyle = "#ffffff";
      context.font = "700 72px Inter, system-ui, sans-serif";
      const bottom = wrapText(context, verse.verse, 90, 500, 900, 92);

      context.fillStyle = "#f4dc9c";
      context.font = "700 42px Inter, system-ui, sans-serif";
      context.fillText(verse.reference, 90, bottom + 70);

      context.fillStyle = "rgba(255,255,255,0.82)";
      context.font = "500 30px Inter, system-ui, sans-serif";
      context.fillText("Faith at Your Fingertips", 90, 1210);

      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) return;

      const file = new File([blob], "verseband-daily-verse.png", { type: "image/png" });
      const shareText = `${verse.verse} - ${verse.reference}`;

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "VerseBand Daily Bread",
          text: shareText,
          files: [file]
        });
      } else if (navigator.share) {
        await navigator.share({
          title: "VerseBand Daily Bread",
          text: `${shareText}\n${window.location.href}`
        });
      } else {
        const link = document.createElement("a");
        link.download = "verseband-daily-verse.png";
        link.href = URL.createObjectURL(blob);
        link.click();
        URL.revokeObjectURL(link.href);
      }
    } finally {
      setIsSharing(false);
    }
  }

  return (
    <main className="relative min-h-svh overflow-hidden bg-black text-white">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center motion-safe:animate-[slowZoom_22s_ease-in-out_infinite_alternate]"
        style={{ backgroundImage: `url(${background.url})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(217,183,111,0.18),transparent_34%),linear-gradient(180deg,rgba(0,0,0,0.48),rgba(0,0,0,0.74)_56%,rgba(0,0,0,0.92))]" />

      <section className="relative z-10 mx-auto flex min-h-svh w-full max-w-3xl flex-col px-6 py-7 sm:px-10">
        <header className="flex items-center justify-between gap-4">
          <a className="group inline-flex items-center gap-3" href="/" aria-label="VerseBand home">
            <img className="size-12 rounded-2xl shadow-glow" src="/verseband-logo.svg" alt="" aria-hidden="true" />
            <span>
              <span className="block text-lg font-semibold leading-none tracking-[0.01em]">VerseBand</span>
              <span className="mt-1 block text-xs font-medium uppercase tracking-[0.22em] text-gold-light/90">
                Faith at Your Fingertips
              </span>
            </span>
          </a>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
            Day {dayOfYear}
          </span>
        </header>

        <div className="flex flex-1 items-end pb-8 pt-14 sm:items-center sm:pb-10">
          <article className="w-full motion-safe:animate-[riseIn_800ms_ease-out_both]">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.26em] text-gold-light">VerseBand</p>
            <h1 className="max-w-[10ch] text-6xl font-semibold leading-[0.9] tracking-normal sm:text-7xl">Daily Bread</h1>

            <div className="mt-9 max-w-2xl">
              <blockquote className="text-[clamp(2rem,10vw,4.8rem)] font-semibold leading-[1.02] tracking-normal">
                <span className="text-gold-light">“</span>
                {verse.verse}
                <span className="text-gold-light">”</span>
              </blockquote>
              <p className="mt-5 text-xl font-semibold text-gold-light">{verse.reference}</p>
            </div>

            <div className="mt-8 grid gap-4 text-base leading-7 text-white/86 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/12 bg-white/[0.08] p-5 backdrop-blur-xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-gold-light">Reflection</p>
                <p>{verse.reflection}</p>
              </div>
              <div className="rounded-[2rem] border border-white/12 bg-white/[0.08] p-5 backdrop-blur-xl">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-gold-light">Prayer</p>
                <p>{verse.prayer}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-6 text-center text-base font-bold text-black shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold-light focus:ring-offset-2 focus:ring-offset-black"
                href={fullPassageUrl}
                target="_blank"
                rel="noreferrer"
              >
                Read Full Passage
              </a>
              <button
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/18 bg-white/10 px-6 text-center text-base font-bold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-gold-light/70 hover:bg-white/16 focus:outline-none focus:ring-2 focus:ring-gold-light focus:ring-offset-2 focus:ring-offset-black disabled:cursor-wait disabled:opacity-70"
                type="button"
                onClick={shareVerse}
                disabled={isSharing}
              >
                {isSharing ? "Creating Card..." : "Share Today's Verse"}
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
