import { useState } from "react";

const SCENES = [
  {
    key: "shopping",
    title: "買い物",
    emoji: "🛍️",
    items: [
      { emoji: "🛒", label: "これください" },
      { emoji: "💰", label: "いくらですか？" },
      { emoji: "🛍️", label: "袋ください" },
      { emoji: "🧾", label: "レシートください" },
      { emoji: "↩️", label: "返品できますか？" },
      { emoji: "💳", label: "カードで払います" },
    ],
  },
  {
    key: "restaurant",
    title: "レストラン",
    emoji: "🍽️",
    items: [
      { emoji: "📖", label: "メニューをください" },
      { emoji: "🧂", label: "この料理は辛いですか？" },
      { emoji: "🚫", label: "アレルギーがあります" },
      { emoji: "💧", label: "お水をください" },
      { emoji: "⏳", label: "時間がかかっても大丈夫です" },
      { emoji: "💬", label: "筆談でお願いします" },
    ],
  },
  {
    key: "transport",
    title: "交通",
    emoji: "🚌",
    items: [
      { emoji: "🗺️", label: "この場所へ行きたい" },
      { emoji: "⏱️", label: "次は何時ですか？" },
      { emoji: "🎟️", label: "切符はどこで買えますか？" },
      { emoji: "📍", label: "ここで合っていますか？" },
      { emoji: "↪️", label: "乗り換えはどこですか？" },
      { emoji: "🧭", label: "道を教えてください" },
    ],
  },
  {
    key: "clinic",
    title: "病院/薬局",
    emoji: "🏥",
    items: [
      { emoji: "🩺", label: "診察を受けたいです" },
      { emoji: "🤒", label: "具合が悪いです" },
      { emoji: "💊", label: "この薬はありますか？" },
      { emoji: "⏰", label: "予約しています" },
      { emoji: "🧾", label: "領収書をください" },
      { emoji: "💬", label: "文字でお願いします" },
    ],
  },
];

export default function App() {
  // ← JS ではジェネリクスを使わず、普通に書く
  const [scene, setScene] = useState("home"); // "home" or "board"
  const [current, setCurrent] = useState(SCENES[0]);

  const theme = {
    bg: "#FFFDE7",
    ink: "#3E2723",
    card: "#f9df76ff",
    focus: "rgba(244,162,97,0.35)",
    accent: "#F4A261",
  };

  const goBoard = (s) => {
    setCurrent(s);
    setScene("board");
  };
  const speak = (txt) => alert(txt); // 後で拡大/TTSに差し替え

  return (
    <main
      className="min-h-screen px-4 py-6 grid place-items-center"
      style={{ background: theme.bg, color: theme.ink }}
    >
      <div className="w-full max-w-md">
        {scene === "home" && (
          <>
            <h1 className="text-2xl font-bold mb-4 text-center">
              場面をえらんでね 🐧
            </h1>
            <section className="grid grid-cols-2 gap-3">
              {SCENES.map((s) => (
                <button
                  key={s.key}
                  onClick={() => goBoard(s)}
                  className="rounded-2xl p-4 h-28 bg-[var(--card)] shadow-md active:scale-95 transition
                             focus:outline-none focus:ring-4"
                  style={{
                    ["--card"]: theme.card,
                    ["--tw-ring-color"]: theme.focus,
                  }}
                  aria-label={s.title}
                >
                  <div className="text-3xl mb-1" aria-hidden="true">
                    {s.emoji}
                  </div>
                  <div className="font-semibold">{s.title}</div>
                </button>
              ))}
            </section>
          </>
        )}

        {scene === "board" && (
          <>
            <header className="flex items-center gap-2 mb-3">
              <button
                onClick={() => setScene("home")}
                className="px-3 py-2 rounded-xl bg-white/70 border border-black/5 shadow
                           active:scale-95 focus:outline-none focus:ring-4"
                style={{ ["--tw-ring-color"]: theme.focus }}
                aria-label="戻る"
              >
                ← 戻る
              </button>
              <h2 className="text-xl font-bold">
                {current.emoji} {current.title}
              </h2>
            </header>

            <section className="grid grid-cols-2 gap-3">
              {current.items.map((it) => (
                <button
                  key={it.label}
                  onClick={() => speak(it.label)}
                  aria-label={it.label}
                  className="h-24 sm:h-28 rounded-2xl bg-[var(--card)] shadow-md active:scale-95
                             focus:outline-none focus:ring-4 transition
                             flex flex-col items-center justify-center gap-1 font-semibold"
                  style={{
                    ["--card"]: theme.card,
                    ["--tw-ring-color"]: theme.focus,
                  }}
                >
                  <span className="text-2xl sm:text-3xl" aria-hidden="true">
                    {it.emoji}
                  </span>
                  <span className="text-sm sm:text-base">{it.label}</span>
                </button>
              ))}

              <button
                onClick={() => speak("ありがとうございます")}
                className="h-24 sm:h-28 rounded-2xl text-white shadow-md active:scale-95
                           focus:outline-none focus:ring-4 transition
                           flex flex-col items-center justify-center gap-1 font-semibold"
                style={{
                  background: theme.accent,
                  ["--tw-ring-color"]: theme.focus,
                }}
                aria-label="ありがとうございます"
              >
                <span className="text-2xl sm:text-3xl" aria-hidden="true">
                  🙏
                </span>
                <span className="text-sm sm:text-base">
                  ありがとうございます
                </span>
              </button>
            </section>
          </>
        )}

        <footer className="mt-5 text-xs opacity-70 text-center">
          長押しでズーム / 画面を明るくすると見せやすいよ
        </footer>
      </div>
    </main>
  );
}
