import Link from "next/link";
import type { Metadata } from "next";
import { AiBadge, CtaBand, MarketingShell, Prompt, SectionTitle } from "@/components/marketing/chrome";
import { HeroTabs } from "@/components/marketing/hero-tabs";
import { BlogPostInfographic, EventPageInfographic, FeatureNewsletterInfographic, FeatureWriterInfographic, NewsletterInfographic, PromoInfographic, PromoPageInfographic, SiteHomeInfographic, WriterInfographic } from "@/components/marketing/infographics";
import { PlanSummary } from "@/components/marketing/plans";

// Plan prices are read from the database on each request (no incremental cache on Cloudflare yet).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "LEADstation 리드스테이션 | AI로 쉽게 하는 프로모션, 뉴스레터, 블로그 포스트",
  description:
    "온라인 마케팅의 핵심인 프로모션, 뉴스레터, 블로그 포스트를 AI로 쉽고 편리하게. 프로모션 페이지와 이벤트 게임으로 리드를 모으고, AI가 쓴 뉴스레터를 보내고, 블로그 포스트를 내 사이트에 게시하세요.",
};

const PROMO_STEPS = [
  { title: "프로모션 페이지", desc: "프로모션 목표와 대상을 알려주면 AI가 적절한 내용의 프로모션 페이지 초안을 생성합니다." },
  { title: "이벤트 게임", desc: "룰렛, 캡슐 뽑기, 카드 짝 맞추기 등등 미리 제작된 10여 종의 이벤트 도구를, AI를 통해 쉽게 변형하여 프로모션 페이지에 적용할 수 있습니다." },
  { title: "신청폼 구성", desc: "프로모션 목적에 맞는 신청 항목과 개인정보 수집 동의를 AI가 알아서 구성합니다." },
  { title: "리드 수집과 관리", desc: "프로모션을 통해 수집된 리드를 대시보드에서 쉽게 관리할 수 있고 참여 유저들은 바로 뉴스레터 수신자로 설정됩니다." },
];

const NEWSLETTER_STEPS = [
  { title: "AI 뉴스레터 작성", desc: "요청 한 줄로 제목, 본문, 이미지를 만들고 이쁘게 꾸며줍니다." },
  { title: "리드를 구독자로", desc: "수집한 리드를 수신 그룹으로 묶고, 기존 고객 목록도 파일로 불러옵니다." },
  { title: "발송과 결과 확인", desc: "뉴스레터 수신 그룹을 골라 보내고 발송 내역을 확인합니다." },
];

const BLOG_STEPS = [
  { title: "AI 글 초안", desc: "웹사이트 글, 제품 소개 포스트를 주제만으로 작성합니다." },
  { title: "AI 포스트 페이지 디자인", desc: "글 내용에 맞는 이미지를 만들어 넣고 웹디자이너의 솜씨로 포스트 페이지를 만듭니다." },
  { title: "바로 게시", desc: "mycompany.leadstation.kr/blog 에 바로 올라갑니다." },
];

const TOOLS = [
  { badge: "AI 프로모션", href: "#ai-promo", title: "AI가 프로모션 페이지를 만들어 줍니다", desc: "프로모션 내용, 이벤트 게임, 신청폼, 페이지 제작을 한 번에 생성합니다.", visual: <PromoInfographic /> },
  { badge: "AI 뉴스레터", href: "#ai-newsletter", title: "AI가 뉴스레터를 쓰고, 디자인도 합니다", desc: "모은 리드를 구독자 그룹으로 묶고, AI가 쓴 뉴스레터를 잠재 고객에게 발송합니다.", visual: <NewsletterInfographic /> },
  { badge: "AI 블로그 포스트", href: "#ai-blog", title: "AI가 사이트에 올릴 글을 씁니다", desc: "주제만 정하면 제품 소개, 업계 소식, 활용 사례 글과 이미지를 AI가 만들고 내 사이트 블로그에 게시합니다.", visual: <WriterInfographic /> },
];

const HERO_TABS = [
  {
    label: "프로모션",
    prompt: "신제품 출시 기념으로 3주 동안 룰렛 이벤트를 열고, 사전 신청자를 모으고 싶어요.",
    items: [
      ["프로모션 기획안", "목표, 대상, 기간, 경품"],
      ["룰렛 이벤트 게임", "경품과 당첨 확률 설정"],
      ["신청폼", "이름, 연락처, 개인정보 동의"],
      ["프로모션 페이지", "문구, 이미지, 버튼까지"],
    ] as [string, string][],
    visual: <PromoPageInfographic />,
  },
  {
    label: "뉴스레터",
    prompt: "이번 이벤트 참여자에게 감사 인사와 신제품 소개를 보내 주세요.",
    items: [
      ["제목과 본문", "전할 소식과 톤에 맞춰 작성"],
      ["뉴스레터 디자인", "이미지와 레이아웃까지"],
      ["수신 그룹", "이벤트 참여자가 자동으로"],
      ["발송", "고른 그룹에 바로 발송"],
    ] as [string, string][],
    visual: <NewsletterInfographic />,
  },
  {
    label: "블로그 포스트",
    prompt: "우리 신제품의 특징 3가지를 고객 입장에서 소개하는 글을 써 주세요.",
    items: [
      ["글 초안", "제목, 소제목, 본문"],
      ["AI 이미지", "글 내용에 맞는 이미지"],
      ["포스트 페이지", "읽기 좋은 디자인으로"],
      ["블로그 게시", "내 사이트 블로그에 바로"],
    ] as [string, string][],
    visual: <BlogPostInfographic />,
  },
];

const CYCLE = [
  { badge: "AI", title: "프로모션 생성", desc: "잠재 고객을 모으고" },
  { badge: "AI", title: "뉴스레터 발송", desc: "관계를 이어가고" },
  { badge: "AI", title: "블로그 포스트 게시", desc: "다시 찾아오게 하고" },
];

function MoreLink({ href }: { href: string }) {
  return (
    <Link href={href} className="mt-8 inline-block font-semibold text-indigo-600 hover:underline">
      자세히 알아보기 &rarr;
    </Link>
  );
}

function Steps({ steps }: { steps: { title: string; desc: string }[] }) {
  return (
    <ol className="mt-10 grid gap-4 md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="card flex flex-col gap-3 p-6">
          <AiBadge>{`AI ${i + 1}`}</AiBadge>
          <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
          <p className="text-sm leading-relaxed text-slate-600">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <MarketingShell>
      {/* Hero */}
      <section className="bg-gradient-to-b from-indigo-50 to-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-4 pb-20 pt-16 sm:pt-24">
          <div className="min-w-0 flex-1 basis-[28rem]">
            <p className="text-sm font-semibold text-indigo-600">AI Powered Marketing Platform</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              온라인 마케팅의 3가지 핵심 도구,
              <br />
              이제 AI에게 맡겨보세요.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              온라인 프로모션, 뉴스레터, 블로그 포스트. 온라인 마케팅에서 가장 중요한 세 가지 업무를 AI가 대신 만들어 드립니다. 프로모션으로 잠재 고객을 모으고, 그
              고객에게 보낼 뉴스레터와 사이트에 올릴 블로그 포스트도 AI가 쓰고, 발송과 게시까지 리드스테이션 한 곳에서 끝납니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className="btn-primary px-6 py-3 text-base">30일 무료로 시작하기</Link>
              <a href="#ai-tools" className="btn-secondary px-6 py-3 text-base">3가지 AI 도구 보기</a>
            </div>
            <p className="mt-3 text-sm text-slate-500">FREE 플랜으로 30일간 무료로 사용해 보세요.</p>
          </div>
          <HeroTabs tabs={HERO_TABS} />
        </div>
      </section>

      {/* The three AI tools */}
      <section id="ai-tools" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
        <SectionTitle
          eyebrow="리드스테이션의 3가지 AI 도구"
          title={<>온라인 마케팅에서 가장 중요한 세 가지,<br />AI로 쉽고 편리하게 만들어 보세요.</>}
          desc="잠재 고객을 모으는 프로모션, 관계를 이어가는 뉴스레터, 검색과 재방문을 부르는 블로그 포스트. 리드스테이션은 이 세 가지 마케팅 업무를 위해 만든 AI 도구입니다."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TOOLS.map((t) => (
            <article key={t.badge} className="card flex flex-col gap-3 p-6">
              {t.visual}
              <div className="mt-2"><AiBadge>{t.badge}</AiBadge></div>
              <h3 className="text-lg font-bold leading-snug text-slate-900">{t.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-slate-600">{t.desc}</p>
              <a href={t.href} className="text-sm font-semibold text-indigo-600 hover:underline">자세히 보기 &darr;</a>
            </article>
          ))}
        </div>
      </section>

      {/* Tool 1: promotion */}
      <section id="ai-promo" className="scroll-mt-20 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            eyebrow="AI 프로모션"
            title="한 문장만 입력해도 AI가 프로모션 페이지를 제작"
            desc="기획서, 디자인, 게임 개발, 폼 도구가 따로 필요 없습니다. 무엇을 하고 싶은지 말하면 AI가 프로모션의 전 과정을 만들어 드리고, 고칠 곳만 다듬으면 바로 게시할 수 있어요."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROMO_STEPS.map((s, i) => (
              <li key={s.title} className="card flex flex-col gap-3 p-6">
                <AiBadge>{`AI ${i + 1}`}</AiBadge>
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </li>
            ))}
          </ol>
          <MoreLink href="/features#promo" />
        </div>
      </section>

      {/* Tool 2: newsletter */}
      <section id="ai-newsletter" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
        <div className="flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-1 basis-96">
            <SectionTitle
              eyebrow="AI 뉴스레터"
              title={<>모은 리드에게 보낼 뉴스레터,<br />AI가 쓰고 리드스테이션에서 관리</>}
              desc="전할 소식과 톤만 정하면 AI가 제목, 본문, 이미지를 작성합니다. 받을 그룹을 고르면 잠재 고객에게 바로 발송됩니다."
            />
            <div className="mt-6"><Prompt>&ldquo;이번 이벤트 참여자에게 감사 인사와 신제품 소개를 보내 주세요.&rdquo;</Prompt></div>
          </div>
          <div className="min-w-0 flex-1 basis-96"><FeatureNewsletterInfographic /></div>
        </div>
        <Steps steps={NEWSLETTER_STEPS} />
        <MoreLink href="/features#newsletter" />
      </section>

      {/* Tool 3: blog post */}
      <section id="ai-blog" className="scroll-mt-20 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap-reverse items-center gap-12">
            <div className="min-w-0 flex-1 basis-96"><FeatureWriterInfographic /></div>
            <div className="min-w-0 flex-1 basis-96">
              <SectionTitle
                eyebrow="AI 블로그 포스트"
                title="블로그 포스트도 AI가 작성"
                desc="주제와 키워드만 알려주면 제품 소개, 업계 소식, 활용 사례 글과 이미지를 AI가 만들고, 내 사이트 블로그에 바로 게시합니다."
              />
              <div className="mt-6"><Prompt>&ldquo;우리 신제품의 특징 3가지를 고객 입장에서 소개하는 글을 써 주세요.&rdquo;</Prompt></div>
            </div>
          </div>
          <Steps steps={BLOG_STEPS} />
          <MoreLink href="/features#writer" />
        </div>
      </section>

      {/* Marketing cycle */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <SectionTitle
          eyebrow="하나로 이어지는 마케팅"
          title="선순환으로 이어지는 마케팅"
          desc="프로모션으로 모은 잠재 고객에게 뉴스레터를 보내고 블로그 포스트로 소식을 전하면서 다시 다음 프로모션으로 이어지는 흐름을 AI와 함께 반복합니다."
        />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CYCLE.map((c) => (
            <li key={c.title} className="card p-5">
              <AiBadge>{c.badge}</AiBadge>
              <div className="mt-3 text-lg font-bold text-slate-900">{c.title}</div>
              <div className="text-sm text-slate-500">{c.desc}</div>
            </li>
          ))}
          <li className="rounded-xl border border-dashed border-indigo-300 bg-white p-5">
            <div className="mt-8 text-lg font-bold text-slate-900">다음 프로모션으로</div>
            <div className="text-sm text-slate-500">돌아온 고객이 다시 리드로</div>
          </li>
        </ol>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="font-semibold text-slate-500">지금까지는</div>
            <p className="mt-2 leading-relaxed text-slate-700">
              기획서는 문서로, 페이지는 외주로, 게임은 개발로, 신청은 폼 도구로, 고객 명단은 엑셀로, 뉴스레터는 메일 도구로, 블로그 글은 따로 써서 따로따로 처리했습니다.
            </p>
          </div>
          <div className="rounded-xl border-2 border-indigo-600 bg-white p-6">
            <div className="font-semibold text-indigo-600">리드스테이션에서는</div>
            <p className="mt-2 leading-relaxed text-slate-700">
              프로모션, 뉴스레터, 블로그 포스트의 전 과정이 AI Powered Marketing Platform인 리드스테이션 한 곳에서 이루어집니다.
            </p>
          </div>
        </div>
      </section>

      {/* Own site */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-4">
          <div className="min-w-0 flex-1 basis-96">
            <SectionTitle
              eyebrow="나만의 사이트"
              title="AI가 만든 모든 결과는 내 사이트에 게시되고 내 소유가 됩니다."
              desc="가입할 때 정한 주소 아래에 프로모션 페이지와 블로그 글이 모입니다. 이용을 끝내고자 할 때 모든 결과물을 가져갈 수 있습니다."
            />
            <div className="mt-6 space-y-1 rounded-xl border border-slate-200 bg-white px-5 py-4 font-mono text-sm text-slate-800">
              <div>mycompany.leadstation.kr</div>
              <div>mycompany.leadstation.kr/event/<span className="text-slate-500">프로모션</span></div>
              <div>mycompany.leadstation.kr/blog/<span className="text-slate-500">게시글</span></div>
            </div>
          </div>
          <div className="grid min-w-0 flex-1 basis-96 gap-3">
            <SiteHomeInfographic />
            <div className="grid grid-cols-2 gap-3">
              <EventPageInfographic />
              <BlogPostInfographic />
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="요금제" title="모든 요금제에서 모든 AI 기능을 씁니다" />
          <Link href="/pricing" className="font-semibold text-indigo-600 hover:underline">요금제 자세히 보기</Link>
        </div>
        <div className="mt-8">
          <PlanSummary />
        </div>
      </section>

      {/* How to start */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle eyebrow="시작하는 방법" title="FREE 요금제로 가입해서 한 달간 무료로 이용해보세요." />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["회원가입과 사이트 주소", "회사 이름으로 주소를 정하면 FREE 30일이 바로 시작됩니다."],
              ["AI에게 프로모션 요청", "하고 싶은 프로모션을 한 문장으로 적으면 AI가 전부 만들어 줍니다."],
              ["잠재 고객에게 뉴스레터 발송", "AI를 통해 간편하게 뉴스레터를 만들어서 확보한 잠재 고객에게 보내보세요."],
              ["블로그 포스트 게시", "주제만 정하면 AI가 쓴 글이 내 사이트 블로그에 올라갑니다."],
            ].map(([t, d], i) => (
              <li key={t} className="card bg-white p-6">
                <div className="text-3xl font-bold text-indigo-200">{i + 1}</div>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{t}</h3>
                <p className="mt-1 text-slate-600">{d}</p>
              </li>
            ))}
          </ol>
          <Link href="/guide" className="mt-6 inline-block font-semibold text-indigo-600 hover:underline">이용 매뉴얼 보기</Link>
        </div>
      </section>

      <CtaBand title={<>프로모션, 뉴스레터, 블로그 포스트.<br />이제 AI와 함께 쉽게</>} />
    </MarketingShell>
  );
}
