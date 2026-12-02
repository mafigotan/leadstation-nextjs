"use client";

import { useEffect, useState } from "react";

// Features page motion graphics: what the AI does in each of the three tools.
// Scenes (.s1-.s4) appear one after another, then the finished scene holds and the loop restarts.
// Styles live in globals.css under ".mg". The content shown is illustrative only.
const SEQ = [0, 1, 2, 3, 4, 4, 4, 4, 4];

function useStep() {
  const [step, setStep] = useState(4);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setStep(0);
    const id = window.setInterval(() => {
      i = (i + 1) % SEQ.length;
      setStep(SEQ[i]);
    }, 600);
    return () => window.clearInterval(id);
  }, []);
  return step;
}

export function FeatureMotion({ tool }: { tool: "promo" | "newsletter" | "blog" }) {
  const step = useStep();
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {tool === "promo" && (
    <svg className="mg" data-step={step} viewBox="0 0 480 300" role="img" aria-label="한 문장 요청으로 AI가 프로모션 초안을 만들고, 내용을 다듬어 게시하는 모습">
    <g className="s1"><rect x="16" y="14" width="448" height="40" rx="20" fill="#eef2ff" stroke="#c7d2fe"/><circle cx="36" cy="34" r="11" fill="#4f46e5"/><text x="36" y="38" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">AI</text><text x="54" y="39" fontSize="12.5" fill="#1e293b">“봄 시즌 할인 이벤트, 캡슐 뽑기로 쿠폰을 나눠 주고 싶어요”</text></g>
    <g className="s2">
    <rect x="16" y="70" width="448" height="214" rx="12" fill="#fff" stroke="#e2e8f0"/>
    <rect x="30" y="84" width="72" height="18" rx="9" fill="#eef2ff"/><text x="66" y="97" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#4f46e5">AI 프로모션 초안</text>
    <rect x="30" y="112" width="200" height="74" rx="8" fill="#fef3c7"/><text x="44" y="138" fontSize="13" fontWeight="800" fill="#92400e">봄맞이 쿠폰 뽑기</text><text x="44" y="156" fontSize="9.5" fill="#b45309">3월 10일 ~ 3월 24일 · 신규 고객</text><rect x="44" y="166" width="70" height="10" rx="5" fill="#fbbf24"/>
    <rect x="30" y="194" width="200" height="78" rx="8" fill="#f8fafc" stroke="#e2e8f0"/><text x="44" y="212" fontSize="10" fontWeight="700" fill="#0f172a">이벤트 게임 · 캡슐 뽑기</text><circle cx="72" cy="244" r="20" fill="#eef2ff" stroke="#6366f1" strokeWidth="1.5"/><circle cx="64" cy="240" r="5" fill="#fcd34d"/><circle cx="78" cy="238" r="5" fill="#a5b4fc"/><circle cx="72" cy="251" r="5" fill="#f472b6"/><text x="104" y="240" fontSize="9" fill="#64748b">1등 30% 쿠폰</text><text x="104" y="254" fontSize="9" fill="#64748b">2등 10% 쿠폰</text>
    <rect x="244" y="112" width="206" height="160" rx="8" fill="#f8fafc" stroke="#e2e8f0"/><text x="258" y="132" fontSize="10" fontWeight="700" fill="#0f172a">신청폼</text>
    <rect x="258" y="142" width="178" height="22" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="266" y="157" fontSize="9" fill="#94a3b8">이름</text>
    <rect x="258" y="170" width="178" height="22" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="266" y="185" fontSize="9" fill="#94a3b8">연락처</text>
    <rect x="258" y="202" width="10" height="10" rx="2" fill="#4f46e5"/><path d="M260 207l2 2 4-4" stroke="#fff" strokeWidth="1.4" fill="none"/><text x="274" y="211" fontSize="9" fill="#475569">개인정보 수집 동의</text>
    <rect x="258" y="226" width="178" height="30" rx="15" fill="#4f46e5"/><text x="347" y="245" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">쿠폰 뽑기 참여하기</text>
    </g>
    <g className="s3"><rect x="330" y="80" width="120" height="24" rx="12" fill="#059669"/><text x="390" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">확인 후 게시 완료</text></g>
    </svg>
      )}
      {tool === "newsletter" && (
    <svg className="mg" data-step={step} viewBox="0 0 480 300" role="img" aria-label="요청 한 줄로 AI가 뉴스레터 본문을 쓰고 이미지를 생성해 디자인한 뒤 수신 그룹에 발송하는 모습">
    <g className="s1"><rect x="16" y="14" width="448" height="40" rx="20" fill="#eef2ff" stroke="#c7d2fe"/><circle cx="36" cy="34" r="11" fill="#4f46e5"/><text x="36" y="38" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">AI</text><text x="54" y="39" fontSize="11.5" fill="#1e293b">“이번 이벤트 참여자에게 감사 인사와 신제품 소개를 보내 주세요”</text></g>
    <rect x="96" y="70" width="288" height="180" rx="12" fill="#fff" stroke="#e2e8f0"/>
    <g className="s3"><rect x="96" y="70" width="288" height="30" rx="12" fill="#059669"/><rect x="96" y="88" width="288" height="12" fill="#059669"/><text x="110" y="90" fontSize="11" fontWeight="700" fill="#fff">mycompany 뉴스레터</text></g>
    <g className="s2"><text x="110" y="124" fontSize="13" fontWeight="800" fill="#0f172a">봄 이벤트 참여에 감사드립니다</text><rect x="110" y="134" width="258" height="6" rx="3" fill="#cbd5e1"/><rect x="110" y="146" width="232" height="6" rx="3" fill="#cbd5e1"/><rect x="110" y="158" width="246" height="6" rx="3" fill="#cbd5e1"/></g>
    <g className="s3"><rect x="110" y="174" width="124" height="64" rx="6" fill="#d1fae5"/><path d="M116 234l28-26 20 16 12-10 34 20z" fill="#34d399"/><circle cx="208" cy="192" r="8" fill="#10b981"/><text x="118" y="188" fontSize="8.5" fontWeight="700" fill="#047857">AI 이미지</text><rect x="248" y="178" width="120" height="6" rx="3" fill="#e2e8f0"/><rect x="248" y="190" width="100" height="6" rx="3" fill="#e2e8f0"/><rect x="248" y="212" width="96" height="24" rx="12" fill="#059669"/><text x="296" y="228" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">신제품 보기</text></g>
    <g className="s4"><rect x="158" y="258" width="164" height="26" rx="13" fill="#059669"/><text x="240" y="275" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">이벤트 참여자 128명에게 발송</text></g>
    </svg>
      )}
      {tool === "blog" && (
    <svg className="mg" data-step={step} viewBox="0 0 480 300" role="img" aria-label="주제로 AI가 블로그 글을 쓰고 멋진 디자인의 포스트 페이지로 만들어 내 사이트에 게시하는 모습">
    <g className="s1"><rect x="16" y="14" width="448" height="40" rx="20" fill="#eef2ff" stroke="#c7d2fe"/><circle cx="36" cy="34" r="11" fill="#4f46e5"/><text x="36" y="38" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">AI</text><text x="54" y="39" fontSize="12" fill="#1e293b">“우리 신제품의 특징 3가지를 고객 입장에서 소개해 주세요”</text></g>
    <rect x="16" y="70" width="448" height="214" rx="12" fill="#fff" stroke="#e2e8f0"/>
    <rect x="16" y="70" width="448" height="24" rx="12" fill="#f1f5f9"/><rect x="16" y="82" width="448" height="12" fill="#f1f5f9"/><circle cx="30" cy="82" r="3" fill="#cbd5e1"/><circle cx="40" cy="82" r="3" fill="#cbd5e1"/>
    <text className="s4" x="54" y="86" fontSize="9" fill="#64748b">mycompany.leadstation.kr/blog/new</text>
    <g className="s3"><rect x="30" y="106" width="200" height="164" rx="8" fill="#fef3c7"/><path d="M36 264l60-56 40 34 28-22 60 44z" fill="#fbbf24"/><circle cx="196" cy="136" r="13" fill="#f59e0b"/><text x="40" y="124" fontSize="9" fontWeight="700" fill="#b45309">AI 이미지</text></g>
    <g className="s2"><text x="246" y="124" fontSize="14" fontWeight="800" fill="#0f172a">신제품, 이렇게</text><text x="246" y="142" fontSize="14" fontWeight="800" fill="#0f172a">달라졌어요</text><rect x="246" y="156" width="200" height="5" rx="2.5" fill="#cbd5e1"/><rect x="246" y="166" width="184" height="5" rx="2.5" fill="#cbd5e1"/><text x="246" y="190" fontSize="10" fontWeight="700" fill="#475569">1. 더 가벼워진 무게</text><rect x="246" y="198" width="196" height="5" rx="2.5" fill="#cbd5e1"/><text x="246" y="222" fontSize="10" fontWeight="700" fill="#475569">2. 두 배 긴 사용 시간</text><rect x="246" y="230" width="176" height="5" rx="2.5" fill="#cbd5e1"/><rect x="246" y="240" width="150" height="5" rx="2.5" fill="#cbd5e1"/></g>
    <g className="s4"><rect x="386" y="252" width="64" height="22" rx="11" fill="#d97706"/><text x="418" y="267" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">게시됨</text></g>
    </svg>
      )}
    </div>
  );
}
