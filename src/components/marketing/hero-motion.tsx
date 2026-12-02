"use client";

import { useEffect, useState } from "react";

// Landing hero motion graphic: the three AI tools (promotion, newsletter, blog post) around the LEADstation dashboard.
// Styles live in globals.css under ".hm". Numbers are illustrative only.
const STEPS = [1, 3, 7];
const fmt = (n: number) => n.toLocaleString("ko-KR");

export function HeroMotion() {
  const [counts, setCounts] = useState([1248, 3402, 8915]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    const id = window.setInterval(() => {
      const k = i % 3;
      i += 1;
      setCounts((c) => c.map((v, j) => (j === k ? v + Math.ceil(Math.random() * STEPS[j]) : v)));
    }, 700);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="min-w-0 flex-1 basis-[30rem]">
      <svg className="hm" viewBox="0 0 560 462" role="img" aria-labelledby="hm-title">
        <title id="hm-title">프로모션, 뉴스레터, 블로그 포스트 세 가지 AI 도구가 LEADstation에 연결되어 리드, 열람, 방문이 늘어나는 모습</title>
        <defs>
          <linearGradient id="hm-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6366f1" stopOpacity=".35"/><stop offset="1" stopColor="#6366f1" stopOpacity="0"/></linearGradient>
          <clipPath id="hm-clip"><rect className="hm-grow" x="186" y="236" width="190" height="58"/></clipPath>
          <g id="hm-person"><circle cx="0" cy="-5" r="4"/><path d="M-6.5 6a6.5 6.5 0 0 1 13 0z"/></g>
          <g id="hm-mail"><rect x="-7" y="-5" width="14" height="10" rx="2" fill="#10b981"/><path d="M-6 -4l6 4.5 6-4.5" fill="none" stroke="#fff" strokeWidth="1.4"/></g>
        </defs>
      
        {/* promotion card */}
        <rect className="hm-card" x="16" y="24" width="168" height="122" rx="14"/>
        <text className="hm-tb" x="30" y="46">AI 프로모션</text>
        <g transform="translate(64 98)">
          <g className="hm-wheel">
            <circle r="31" fill="#e0e7ff"/>
            <path d="M0 0L0-31A31 31 0 0 1 26.8-15.5z" fill="#6366f1"/>
            <path d="M0 0L26.8-15.5A31 31 0 0 1 26.8 15.5z" fill="#fcd34d"/>
            <path d="M0 0L26.8 15.5A31 31 0 0 1 0 31z" fill="#a5b4fc"/>
            <path d="M0 0L0 31A31 31 0 0 1-26.8 15.5z" fill="#6366f1"/>
            <path d="M0 0L-26.8 15.5A31 31 0 0 1-26.8-15.5z" fill="#fcd34d"/>
            <path d="M0 0L-26.8-15.5A31 31 0 0 1 0-31z" fill="#a5b4fc"/>
            <circle r="6" fill="#fff"/>
          </g>
          <path d="M-6-38h12l-6 10z" fill="#0f172a"/>
        </g>
        <rect x="108" y="64" width="62" height="7" rx="3.5" fill="#e2e8f0"/>
        <rect x="108" y="77" width="44" height="7" rx="3.5" fill="#e2e8f0"/>
        <g className="hm-btn"><rect x="108" y="94" width="62" height="24" rx="12" fill="#4f46e5"/><text x="139" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">참여하기</text></g>
        <g className="hm-toast"><rect x="112" y="8" width="66" height="22" rx="11" fill="#4f46e5"/><text x="145" y="23" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">+1 신청</text></g>
      
        {/* newsletter card */}
        <rect className="hm-card" x="376" y="24" width="168" height="122" rx="14"/>
        <text className="hm-tb" x="390" y="46" fill="#059669" style={{ fill: "#059669" }}>AI 뉴스레터</text>
        <g transform="translate(392 66)">
          <rect width="64" height="44" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5"/>
          <path className="hm-flap" d="M1 1 L32 26 L63 1z" fill="#d1fae5" stroke="#10b981" strokeWidth="1.5" strokeLinejoin="round"/>
        </g>
        <g fontSize="10" fill="#475569">
          <circle cx="474" cy="72" r="7" fill="#e2e8f0"/><rect x="486" y="69" width="40" height="6" rx="3" fill="#e2e8f0"/>
          <circle cx="474" cy="94" r="7" fill="#e2e8f0"/><rect x="486" y="91" width="34" height="6" rx="3" fill="#e2e8f0"/>
          <circle cx="474" cy="116" r="7" fill="#e2e8f0"/><rect x="486" y="113" width="40" height="6" rx="3" fill="#e2e8f0"/>
          <path className="hm-chk" d="M470 72l3 3 5-6" stroke="#059669" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path className="hm-chk" style={{ animationDelay: ".4s" }} d="M470 94l3 3 5-6" stroke="#059669" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path className="hm-chk" style={{ animationDelay: ".8s" }} d="M470 116l3 3 5-6" stroke="#059669" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </g>
        <text x="392" y="130" fontSize="10" fill="#64748b">수신 그룹에 발송 중</text>
        <g className="hm-toast" style={{ animationDelay: "1s" }}><rect x="384" y="8" width="70" height="22" rx="11" fill="#059669"/><text x="419" y="23" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">열람 +1</text></g>
      
        {/* blog card */}
        <rect className="hm-card" x="196" y="336" width="168" height="114" rx="14"/>
        <text className="hm-tb" x="210" y="358" style={{ fill: "#d97706" }}>AI 블로그 포스트</text>
        <rect x="210" y="368" width="48" height="38" rx="6" fill="#fef3c7"/>
        <path d="M214 402l12-14 9 9 6-6 13 11z" fill="#fbbf24"/>
        <circle cx="247" cy="379" r="4" fill="#f59e0b"/>
        <rect className="hm-line" x="266" y="370" width="84" height="7" rx="3.5" fill="#0f172a"/>
        <rect className="hm-line" style={{ animationDelay: ".3s" }} x="266" y="384" width="78" height="5" rx="2.5" fill="#cbd5e1"/>
        <rect className="hm-line" style={{ animationDelay: ".6s" }} x="266" y="395" width="84" height="5" rx="2.5" fill="#cbd5e1"/>
        <rect className="hm-line" style={{ animationDelay: ".9s" }} x="266" y="406" width="56" height="5" rx="2.5" fill="#cbd5e1"/>
        <rect x="210" y="420" width="44" height="18" rx="9" fill="#fef3c7"/><text x="232" y="432.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b45309">게시됨</text>
        <text x="264" y="433" className="hm-s">mycompany.leadstation.kr/blog</text>
        <g className="hm-toast" style={{ animationDelay: "2s" }}><rect x="300" y="312" width="70" height="22" rx="11" fill="#d97706"/><text x="335" y="327" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">방문 +1</text></g>
      
        {/* hub */}
        <rect className="hm-halo" x="170" y="152" width="220" height="154" rx="20"/>
        <rect className="hm-hub" x="170" y="152" width="220" height="154" rx="20"/>
        <circle cx="190" cy="174" r="7" fill="#4f46e5"/><path d="M187 174h6M190 171v6" stroke="#fff" strokeWidth="1.6"/>
        <text className="hm-t" x="203" y="178" fontSize="13"><tspan fontWeight="800">LEAD</tspan><tspan fontWeight="600" fill="#4f46e5">station</tspan></text>
        <text x="374" y="178" textAnchor="end" className="hm-s">이번 달</text>
        <text className="hm-s" x="186" y="202">신규 리드</text>
        <text className="hm-s" x="254" y="202">뉴스레터 열람</text>
        <text className="hm-s" x="330" y="202">블로그 방문</text>
        <text className="hm-n" x="186" y="222">{fmt(counts[0])}</text>
        <text className="hm-n" x="254" y="222">{fmt(counts[1])}</text>
        <text className="hm-n" x="330" y="222">{fmt(counts[2])}</text>
        <g clipPath="url(#hm-clip)">
          <path d="M186 290 L210 284 L234 281 L258 272 L282 269 L306 258 L330 252 L354 243 L376 238 L376 294 L186 294Z" fill="url(#hm-area)"/>
          <path d="M186 290 L210 284 L234 281 L258 272 L282 269 L306 258 L330 252 L354 243 L376 238" fill="none" stroke="#4f46e5" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round"/>
        </g>
        <text className="hm-up" x="188" y="250">▲ 성장 중</text>
      </svg>
    </div>
  );
}
