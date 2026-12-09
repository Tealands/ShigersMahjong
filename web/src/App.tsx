import { useState } from "react";
import { getRaiseBonusHan } from "./raise";

const modes = [
  {
    id: "four",
    number: "01",
    title: "四人麻雀",
    description: "MJ準拠の基本ルールで、4人の真剣勝負。",
    players: "4 PLAYERS",
    icon: "四",
  },
  {
    id: "three",
    number: "02",
    title: "三人麻雀",
    description: "スピード感ある三麻。3人で卓を囲もう。",
    players: "3 PLAYERS",
    icon: "三",
  },
  {
    id: "combo",
    number: "03",
    title: "コンビ麻雀",
    description: "2人で二人分の手牌を操作する協力モード。",
    players: "2 PLAYERS",
    icon: "双",
  },
  {
    id: "honki",
    number: "04",
    title: "漢気麻雀",
    description: "狙う役満を選び、役満だけを目指すBotと共闘。",
    players: "TEAM PLAY",
    icon: "漢",
  },
  {
    id: "stack",
    number: "05",
    title: "手積麻雀",
    description: "配られた34枚を自分で積み上げる、予測不能な卓。",
    players: "CUSTOM WALL",
    icon: "積",
  },
  {
    id: "raise",
    number: "06",
    title: "レイズ麻雀",
    description: "リーチの供託額を選び、和了時の翻数を上乗せ。",
    players: "RAISE RULE",
    icon: "倍",
  },
] as const;

type ModeId = (typeof modes)[number]["id"];

function App() {
  const [selectedMode, setSelectedMode] = useState<ModeId>("four");
  const [raiseStake, setRaiseStake] = useState(1000);
  const activeMode = modes.find((mode) => mode.id === selectedMode)!;

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Shigers Mahjong home">
          <span className="brand-mark">雀</span>
          <span>SHIGERS<span className="brand-light"> MAHJONG</span></span>
        </a>
        <div className="topbar-right">
          <span className="status-dot" />
          <span>ONLINE TABLES</span>
          <span className="topbar-count">準備中</span>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> THE TABLE IS YOURS</p>
          <h1>一局に、<br /><em>すべてを。</em></h1>
          <p className="hero-description">
            MJ準拠の三麻・四麻から、常識を覆す4つの特殊ルールまで。
            自分だけの卓を選んで、勝負を始めよう。
          </p>
          <div className="hero-meta">
            <span><b>06</b> GAME MODES</span>
            <i />
            <span>SEGA MJ RULESET</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="halo halo-one" />
          <div className="halo halo-two" />
          <div className="hero-tile tile-back">發</div>
          <div className="hero-tile tile-mid">中</div>
          <div className="hero-tile tile-front">發</div>
          <div className="hero-caption">牌を選ぶ。<br />流れをつかむ。</div>
          <span className="art-index">東一局 — 01</span>
        </div>
      </section>

      <section className="mode-section" aria-labelledby="mode-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CHOOSE YOUR TABLE</p>
            <h2 id="mode-title">対戦モードを選ぶ</h2>
          </div>
          <p className="section-note">ALL MODES · MJ-INSPIRED RULES</p>
        </div>
        <div className="mode-grid">
          {modes.map((mode) => (
            <button
              className={`mode-card ${selectedMode === mode.id ? "selected" : ""}`}
              key={mode.id}
              onClick={() => setSelectedMode(mode.id)}
              aria-pressed={selectedMode === mode.id}
            >
              <span className="mode-number">{mode.number}</span>
              <span className="mode-icon" aria-hidden="true">{mode.icon}</span>
              <span className="mode-title">{mode.title}</span>
              <span className="mode-description">{mode.description}</span>
              <span className="mode-footer">
                <span>{mode.players}</span>
                <span className="arrow">↗</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="setup-bar" aria-live="polite">
        <div className="setup-selected">
          <span className="setup-label">SELECTED TABLE</span>
          <span className="setup-name">{activeMode.title}</span>
        </div>
        {selectedMode === "raise" ? (
          <label className="raise-setting">
            <span>リーチ供託</span>
            <select
              value={raiseStake}
              onChange={(event) => setRaiseStake(Number(event.target.value))}
            >
              {[1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000].map((stake) => (
                <option key={stake} value={stake}>{stake.toLocaleString()}点</option>
              ))}
            </select>
            <span className="bonus">和了時 +{getRaiseBonusHan(raiseStake)}翻</span>
          </label>
        ) : (
          <p className="setup-hint">
            {selectedMode === "honki"
              ? "役満パートナーBotの設定は対局前に選択できます"
              : selectedMode === "stack"
                ? "手積みの詳細ルールは対局開始前に設定できます"
                : "対局ルーム作成はオンライン機能の実装後に利用できます"}
          </p>
        )}
        <button className="create-button" disabled>
          <span>対局ルームを作成</span>
          <span aria-hidden="true">→</span>
        </button>
      </section>

      <footer>
        <span>© 2026 SHIGERS MAHJONG</span>
        <span>PLAY WITH HONOR. WIN WITH STYLE.</span>
        <span className="footer-status"><i /> ONLINE PLAY COMING SOON</span>
      </footer>
    </main>
  );
}

export default App;
