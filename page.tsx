"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type GuestbookEntry = {
  id: number;
  nickname: string | null;
  message: string;
  created_at: string;
};

const moments = [
  { number: "01", title: "THE FIRST FRAME", month: "JANUARY — MARCH", description: "올해의 시작을 장식한 장면과 기록을 이곳에 추가하세요.", image: "01" },
  { number: "02", title: "IN FULL BLOOM", month: "APRIL — JUNE", description: "봄과 초여름, 두 사람의 활동을 기록하는 공간입니다.", image: "02" },
  { number: "03", title: "SUMMER FREQUENCY", month: "JULY — SEPTEMBER", description: "기억하고 싶은 무대와 콘텐츠, 특별한 순간을 모아보세요.", image: "03" },
  { number: "04", title: "THE LAST CHAPTER", month: "OCTOBER — DECEMBER", description: "2026년의 마지막 장면들을 정리합니다.", image: "04" }
];

export default function Home() {
  const [likes, setLikes] = useState(0);
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [nickname, setNickname] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [dbReady, setDbReady] = useState(false);

  async function refreshData() {
    if (!supabase) return;
    const [{ count }, { data }] = await Promise.all([
      supabase.from("moment_likes").select("*", { count: "exact", head: true }),
      supabase.from("guestbook").select("id,nickname,message,created_at").order("created_at", { ascending: false }).limit(30)
    ]);
    setLikes(count ?? 0);
    setEntries((data ?? []) as GuestbookEntry[]);
    setDbReady(true);
  }

  useEffect(() => { refreshData(); }, []);

  async function addLike() {
    if (!supabase) {
      setNotice("참여 기능을 활성화하려면 Supabase 연결이 필요합니다.");
      return;
    }
    const { error } = await supabase.from("moment_likes").insert({ source: "cover" });
    if (error) setNotice("좋아요를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.");
    else {
      setLikes((n) => n + 1);
      setNotice("이 순간에 마음을 남겼어요. 고마워요!");
    }
  }

  async function addEntry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabase) {
      setNotice("방명록을 활성화하려면 Supabase 연결이 필요합니다.");
      return;
    }
    if (!message.trim()) return;
    setLoading(true);
    const { error } = await supabase.from("guestbook").insert({
      nickname: nickname.trim() || null,
      message: message.trim()
    });
    setLoading(false);
    if (error) setNotice("메시지를 등록하지 못했어요. 잠시 후 다시 시도해 주세요.");
    else {
      setMessage("");
      setNickname("");
      setNotice("메시지가 등록됐어요. 방문해 줘서 고마워요!");
      await refreshData();
    }
  }

  return (
    <main>
      <nav className="nav">
        <a href="#top" className="wordmark">OYIF<span>26</span></a>
        <div className="navlinks"><a href="#archive">ARCHIVE</a><a href="#moments">MOMENTS</a><a href="#guestbook">GUESTBOOK</a></div>
        <span className="nav-year">ANNUAL ISSUE / 2026</span>
      </nav>

      <section className="hero" id="top">
        <div className="hero-kicker"><span>THE YEAR IN REVIEW</span><span>SEOYEON × YOOYEON</span></div>
        <div className="hero-title-wrap">
          <p className="eyebrow">A DIGITAL MEMORY ARCHIVE · VOL. 01</p>
          <h1>OUR YEAR,<br /><em>IN FRAME.</em></h1>
          <p className="hero-copy">Two stories. Countless moments.<br />One year worth remembering.</p>
        </div>
        <div className="hero-image">
          <div className="image-placeholder"><span>YOUR PHOTO<br />GOES HERE</span><small>2026 / THE COVER STORY</small></div>
          <div className="vertical-note">A YEAR OF TWO STORIES, ONE ARCHIVE.</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE ↓</span><span>JAN — DEC / 2026</span></div>
      </section>

      <section className="intro section-pad" id="archive">
        <p className="eyebrow red">EDITOR'S NOTE / 001</p>
        <div className="intro-grid">
          <h2>Some years<br />stay with <em>us.</em></h2>
          <p>한 해 동안 쌓인 두 사람의 활동과 순간을 한 권의 디지털 매거진처럼 엮었습니다. 무대 위의 장면부터 오래 기억하고 싶은 작은 순간까지, 2026년의 기록을 천천히 넘겨보세요.</p>
        </div>
        <div className="stats">
          <div><strong>02</strong><span>PEOPLE</span></div>
          <div><strong>12</strong><span>MONTHS</span></div>
          <div><strong>∞</strong><span>MEMORIES</span></div>
        </div>
      </section>

      <section className="timeline section-pad" id="moments">
        <div className="section-heading"><p className="eyebrow">THE ARCHIVE / 002</p><h2>CHAPTERS<br /><em>OF 2026.</em></h2><p>올해의 장면을 계절별로 정리하는 네 개의 챕터.</p></div>
        <div className="chapter-list">
          {moments.map((m) => <article className="chapter" key={m.number}>
            <div className="chapter-number">{m.number}</div>
            <div className="chapter-image"><span>IMAGE {m.number}</span></div>
            <div className="chapter-text"><p className="eyebrow">{m.month}</p><h3>{m.title}</h3><p>{m.description}</p></div>
          </article>)}
        </div>
      </section>

      <section className="duo section-pad">
        <p className="eyebrow">TWO DIFFERENT STORIES / 003</p>
        <h2>INDIVIDUAL<br /><em>SPOTLIGHT.</em></h2>
        <div className="duo-grid">
          <article><div className="portrait-placeholder">SEOYEON<br /><small>PORTRAIT / 01</small></div><h3>YOON SEOYEON</h3><p>개별 활동과 기록을 추가할 수 있는 공간</p></article>
          <article><div className="portrait-placeholder alt">YOOYEON<br /><small>PORTRAIT / 02</small></div><h3>KIM YOOYEON</h3><p>개별 활동과 기록을 추가할 수 있는 공간</p></article>
        </div>
      </section>

      <section className="together section-pad">
        <p className="eyebrow">IN THE SAME FRAME / 004</p>
        <h2>NOT JUST<br /><em>COINCIDENCE.</em></h2>
        <p className="together-copy">두 사람이 같은 프레임 안에 남긴 순간들.<br />사진과 날짜, 관련 콘텐츠를 이곳에 모아보세요.</p>
        <div className="wide-placeholder">A SHARED MOMENT / 2026</div>
      </section>

      <section className="participate section-pad">
        <p className="eyebrow red">YOUR PRESENCE / 005</p>
        <h2>BE PART OF<br /><em>THE ARCHIVE.</em></h2>
        <p className="participate-copy">당신에게도 기억하고 싶은 장면이 있나요?<br />좋아요로 마음을 남기거나 방명록에 한 줄을 적어주세요.</p>
        <div className="like-card">
          <div><span className="eyebrow">A LITTLE LOVE FOR THIS YEAR</span><h3>THIS MOMENT<br />DESERVES A HEART.</h3></div>
          <div className="like-action"><button className="heart-button" onClick={addLike} aria-label="좋아요 누르기">♡</button><strong>{likes.toLocaleString()}</strong><span>LIKES</span></div>
        </div>
        <p className="notice" aria-live="polite">{notice}</p>
      </section>

      <section className="guestbook section-pad" id="guestbook">
        <div className="guest-head"><p className="eyebrow">GUESTBOOK / 006</p><h2>LEAVE A<br /><em>TRACE.</em></h2><p>익명으로도, 닉네임과 함께도 괜찮아요.<br />남겨주신 메시지는 등록 즉시 공개됩니다.</p></div>
        <form className="guest-form" onSubmit={addEntry}>
          <label htmlFor="nickname">NICKNAME <span>OPTIONAL</span></label>
          <input id="nickname" value={nickname} onChange={(e) => setNickname(e.target.value)} maxLength={24} placeholder="익명으로 남기려면 비워두세요" />
          <label htmlFor="message">YOUR MESSAGE</label>
          <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} required placeholder="올해 기억에 남는 순간이나 전하고 싶은 말을 적어주세요." />
          <div className="form-bottom"><span>{message.length} / 500</span><button type="submit" disabled={loading || !message.trim()}>{loading ? "POSTING..." : "POST MESSAGE ↗"}</button></div>
        </form>
        <div className="entries-head"><span>RECENT MESSAGES</span><span>{entries.length} SHOWN</span></div>
        <div className="entries">
          {entries.length ? entries.map((entry) => <article className="entry" key={entry.id}><div><strong>{entry.nickname?.trim() || "ANONYMOUS"}</strong><time>{new Date(entry.created_at).toLocaleDateString("ko-KR")}</time></div><p>{entry.message}</p></article>) : <p className="empty">{dbReady ? "아직 남겨진 메시지가 없어요. 첫 번째 기록을 남겨주세요." : "데이터 연결 후 방명록이 표시됩니다."}</p>}
        </div>
      </section>

      <footer className="footer">
        <p className="eyebrow">2026 / ANNUAL ARCHIVE</p>
        <h2>TO BE<br /><em>CONTINUED.</em></h2>
        <div className="footer-bottom"><span>OUR YEAR, IN FRAME.</span><span>MADE TO REMEMBER.</span></div>
      </footer>
    </main>
  );
}
