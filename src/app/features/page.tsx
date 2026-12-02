import type { Metadata } from "next";
import Link from "next/link";
import { GameIcon } from "@/components/marketing/infographics";
import { AiBadge, Brand, CtaBand, MarketingShell, Prompt, SectionTitle, withAi } from "@/components/marketing/chrome";
import { FeatureMotion } from "@/components/marketing/feature-motion";

export const metadata: Metadata = {
  title: "핵심 기능 | LEADstation 리드스테이션",
  description:
    "온라인 프로모션, 뉴스레터, 블로그 포스트를 만드는 LEADstation의 세 가지 AI 도구. 프로모션 초안·이벤트 게임·신청폼, 뉴스레터 작성과 발송, 블로그 글과 포스트 페이지까지 AI가 만듭니다.",
};

const JUMP = [
  ["#promo", "AI 프로모션"],
  ["#newsletter", "AI 뉴스레터"],
  ["#writer", "AI 블로그 포스트"],
  ["#common", "함께 쓰는 기능"],
];

const TOOLS = [
  { badge: "AI 프로모션", href: "#promo", title: "AI가 프로모션 페이지를 만들어 줍니다", desc: "프로모션 내용, 이벤트 게임, 신청폼, 페이지 제작을 한 번에 처리합니다." },
  { badge: "AI 뉴스레터", href: "#newsletter", title: "AI가 뉴스레터를 쓰고, 디자인도 합니다", desc: "모은 리드를 구독자 그룹으로 묶고, AI가 쓴 뉴스레터를 잠재 고객에게 발송합니다." },
  { badge: "AI 블로그 포스트", href: "#writer", title: "AI가 사이트에 올릴 글을 씁니다", desc: "제품 소개, 업계 소식, 활용 사례 등의 글을 멋진 디자인으로 만들어 줍니다." },
];

const PROMO_STEPS: [string, string][] = [
  ["프로모션 초안 제작", "목표, 대상, 기간, 혜택, 참여 방법을 담은 프로모션 초안을 AI가 만들어 제안합니다."],
  ["이벤트 게임", "룰렛, 캡슐 뽑기, 카드 맞추기 등 간단한 이벤트 게임 10종 중에 선택해서 수정할 수 있습니다."],
  ["신청폼 구성", "목적에 맞는 신청 항목과 개인정보 수집 동의 약관을 AI가 구성합니다."],
  ["프로모션 게시", "AI가 구성해 놓은 프로모션 초안의 내용을 유저가 수정하여 최종 게시합니다."],
];

const GAMES = ["룰렛", "캡슐 뽑기", "슬롯머신", "카드 짝 맞추기"];

const LEAD_FEATURES: [string, string][] = [
  ["프로모션별 리드 관리", "신청자 정보와 게임 결과를 한 화면에서 확인합니다."],
  ["파일로 내려받기", "리드 목록을 언제든 파일로 내려받습니다."],
  ["방문 분석", "페이지별 방문과 신청 전환을 확인합니다."],
  ["뉴스레터로 바로 연결", "모은 리드를 구독자 그룹으로 옮겨 관계를 이어갑니다."],
];

const NEWSLETTER_STEPS: [string, string][] = [
  ["AI 뉴스레터 작성", "요청 한 줄로 제목, 본문, 이미지를 만들고 이쁘게 꾸며줍니다."],
  ["리드를 구독자로", "수집한 리드를 수신 그룹으로 묶고, 기존 고객 목록도 파일로 불러옵니다."],
  ["발송과 결과 확인", "뉴스레터 수신 그룹을 골라 보내고 발송 내역을 확인합니다."],
];

const BLOG_STEPS: [string, string][] = [
  ["AI 글 초안", "웹사이트 글, 제품 소개 포스트를 주제만으로 작성합니다."],
  ["AI 포스트 페이지 디자인", "글 내용에 맞는 이미지를 만들어 넣고 웹디자이너의 솜씨로 포스트 페이지를 만듭니다."],
  ["바로 게시", "mycompany.leadstation.kr/blog 에 바로 올라갑니다."],
];

function FeatureList({ items }: { items: [string, string][] }) {
  return withAi(
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([t, d]) => (
        <li key={t} className="rounded-xl border border-slate-200 bg-white p-5">
          <strong className="block text-slate-900">{t}</strong>
          <span className="mt-1 block text-sm leading-relaxed text-slate-600">{d}</span>
        </li>
      ))}
    </ul>,
  );
}

function AiSteps({ items }: { items: [string, string][] }) {
  return withAi(
    <ol className={`mt-6 grid gap-4 sm:grid-cols-2 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map(([t, d], i) => (
        <li key={t} className="card flex flex-col gap-2 p-6">
          <div><AiBadge>{`AI ${i + 1}`}</AiBadge></div>
          <strong className="mt-1 text-lg text-slate-900">{t}</strong>
          <span className="text-sm leading-relaxed text-slate-600">{d}</span>
        </li>
      ))}
    </ol>,
  );
}

function ToolSection({
  id,
  badge,
  title,
  desc,
  prompt,
  tool,
  reverse,
  gray,
  children,
}: {
  id: string;
  badge: string;
  title: React.ReactNode;
  desc: string;
  prompt: string;
  tool: "promo" | "newsletter" | "blog";
  reverse?: boolean;
  gray?: boolean;
  children: React.ReactNode;
}) {
  return withAi(
    <section id={id} className={`scroll-mt-20 py-20 ${gray ? "bg-slate-50" : ""}`}>
      <div className="mx-auto max-w-6xl px-4">
        <div className={`flex flex-wrap items-center gap-10 ${reverse ? "flex-row-reverse" : ""}`}>
          <div className="min-w-0 flex-1 basis-96">
            <AiBadge>{badge}</AiBadge>
            <h2 className="mt-3 text-3xl font-bold leading-snug tracking-tight text-slate-900">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{desc}</p>
            <div className="mt-6"><Prompt>&ldquo;{prompt}&rdquo;</Prompt></div>
          </div>
          <div className="min-w-0 flex-1 basis-96"><FeatureMotion tool={tool} /></div>
        </div>
        <h3 className="mt-12 text-sm font-semibold text-indigo-600">핵심 기능</h3>
        {children}
      </div>
    </section>,
  );
}

export default function FeaturesPage() {
  return (
    <MarketingShell active="/features">
      <section className="bg-gradient-to-b from-indigo-50 to-white px-4 pb-12 pt-16 text-center sm:pt-20">
        <p className="text-sm font-semibold text-indigo-600">핵심 기능</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">아이디어만 주세요. 나머지는 AI가 합니다.</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
          온라인 프로모션, 뉴스레터, 블로그 포스트. <Brand />의 세 가지 AI 도구가 프로모션 페이지와 이벤트 게임, 신청폼부터 잠재 고객에게 보내는 뉴스레터, 내
          사이트에 올리는 블로그 포스트까지 직접 결과물을 만들어 드립니다.
        </p>
        <nav aria-label="기능 바로가기" className="mt-8 flex flex-wrap justify-center gap-2">
          {JUMP.map(([href, label]) => (
            <a key={href} href={href} className="btn-secondary">{label}</a>
          ))}
        </nav>
      </section>

      <section id="tools" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <SectionTitle
          eyebrow={<><Brand lead="text-slate-900" />의 3가지 AI 도구</>}
          title="모으고, 이어가고, 다시 찾아오게"
          desc="프로모션으로 잠재 고객을 모으고, 뉴스레터로 관계를 이어가고, 블로그 포스트로 다시 찾아오게 합니다. 세 도구 모두 AI가 직접 결과물을 만듭니다."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TOOLS.map((t) => (
            <article key={t.badge} className="card flex flex-col gap-3 p-6">
              <div><AiBadge>{t.badge}</AiBadge></div>
              <h3 className="text-lg font-bold leading-snug text-slate-900">{t.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-slate-600">{t.desc}</p>
              <a href={t.href} className="text-sm font-semibold text-indigo-600 hover:underline">기능 보기 &darr;</a>
            </article>
          ))}
        </div>
      </section>

      <ToolSection
        id="promo"
        gray
        badge="AI 프로모션"
        title={<>기획부터 게임, 신청폼, 페이지까지<br />프로모션 전 과정을 AI가 만듭니다</>}
        desc="하고 싶은 프로모션을 적으면 AI가 기획안을 세우고, 이벤트 게임과 신청폼을 구성하고, 페이지 문구와 이미지를 채웁니다. 결과를 확인하고 고칠 곳만 말하면 AI가 다시 다듬어 드려요."
        prompt="봄 시즌 할인 이벤트를 2주 동안 열고, 캡슐 뽑기 게임으로 쿠폰을 나눠 주고 싶어요."
        tool="promo"
      >
        <AiSteps items={PROMO_STEPS} />
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-bold text-slate-900">이벤트 게임 10종 무료 사용 가능</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {GAMES.map((g) => (
              <li key={g} className="flex h-28 flex-col items-center justify-center gap-2 rounded-xl bg-indigo-50 font-semibold text-indigo-800"><GameIcon name={g} />{g}</li>
            ))}
          </ul>
        </div>
        <div id="leads" className="mt-6 scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-bold text-slate-900">참여한 고객은 바로 리드가 됩니다</h3>
          <p className="mt-1 text-slate-600">신청 정보와 게임 결과가 프로모션별로 자동으로 쌓이고 뉴스레터의 구독자가 됩니다.</p>
          <FeatureList items={LEAD_FEATURES} />
        </div>
        <Link href="/login" className="mt-8 inline-block font-semibold text-indigo-600 hover:underline">무료로 첫 프로모션 만들기 &rarr;</Link>
      </ToolSection>

      <ToolSection
        id="newsletter"
        reverse
        badge="AI 뉴스레터"
        title={<>잠재고객에게 보낼 뉴스레터,<br />AI가 쓰고 <Brand />에서 관리</>}
        desc="전할 소식과 톤만 정하면 AI가 본문을 작성하고 필요한 이미지도 생성해서 뛰어난 디자인의 뉴스레터를 만듭니다. 받을 그룹을 고르면 잠재 고객에게 바로 발송됩니다."
        prompt="이번 이벤트 참여자에게 감사 인사와 신제품 소개를 보내 주세요."
        tool="newsletter"
      >
        <AiSteps items={NEWSLETTER_STEPS} />
      </ToolSection>

      <ToolSection
        id="writer"
        gray
        badge="AI 블로그 포스트"
        title="블로그 포스트도 AI가 작성"
        desc="주제와 키워드만 알려주면 제품 소개, 업계 소식, 활용 사례 글과 이미지를 AI가 만들고, 내 사이트 블로그에 바로 게시합니다."
        prompt="우리 신제품의 특징 3가지를 고객 입장에서 소개하는 글을 써 주세요."
        tool="blog"
      >
        <AiSteps items={BLOG_STEPS} />
      </ToolSection>

      <section id="common" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle eyebrow="함께 쓰는 기능" title="AI가 만든 결과를 한 곳에서 관리합니다" />
          <FeatureList
            items={[
              ["내 사이트 주소", "프로모션과 글이 mycompany.leadstation.kr 아래에 모입니다."],
              ["미디어 라이브러리", "AI가 만든 이미지와 올린 이미지를 모아 다시 씁니다."],
              ["팀 멤버", "동료를 초대해 하나의 사이트를 함께 관리합니다."],
              ["대시보드와 AI 사용량", "최근 활동과 이번 달 AI, 발송 사용량을 한눈에 봅니다."],
            ]}
          />
        </div>
      </section>

      <CtaBand
        title={<>프로모션, 뉴스레터, 블로그 포스트.<br />AI에게 맡겨 보세요. 30일 무료입니다</>}
        secondary={{ href: "/pricing", label: "요금제 보기" }}
      />
    </MarketingShell>
  );
}
