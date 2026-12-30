import Link from "next/link";
import FilterGrid from "@/components/FilterGrid";
import { ROADMAP, MANIFESTO } from "@/data/changers";

export default function Home() {
  return (
    <>
      <header className="wrap topbar">
        <span>PSYVERSE</span>
        <span>World Changers · Atlas</span>
        <span>16 Entries</span>
      </header>

      <main>
        <section className="wrap hero">
          <div className="kicker">An Atlas of the Archetypes Behind Every Great System</div>
          <h1>
            World
            <br />
            Changers
            <span className="zh">世界改变者图鉴</span>
          </h1>
          <p className="sub">
            Sixteen paths that changed the world — from the <strong>Yellow Emperor</strong> to the{" "}
            <strong>nameless</strong>. Not a hall of fame: a field guide to the patterns of
            builders. Systems and ideas outlive conquest and power.
          </p>
        </section>

        <section className="manifesto">
          <div className="wrap">
            <blockquote>
              {MANIFESTO.en}
              <span className="zh">{MANIFESTO.zh}</span>
            </blockquote>
          </div>
        </section>

        <section className="wrap section">
          <div className="section-head">
            <h2>
              One Road, Seven Segments
              <span className="zh">一条路，七个路段</span>
            </h2>
            <span className="note">The Playbook · 打法</span>
          </div>
          <div className="roadmap">
            {ROADMAP.map((s) => (
              <div className="road-step" key={s.index}>
                <span className="idx">{s.index}</span>
                <h3>
                  {s.name}
                  <span className="zh">{s.nameZh}</span>
                </h3>
                <span className="role">{s.role} · {s.roleZh}</span>
                <p>{s.move}</p>
                <span className="arrow">→</span>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section">
          <div className="section-head">
            <h2>
              The Sixteen
              <span className="zh">十六位</span>
            </h2>
            <span className="note">Filter by archetype · 按原型筛选</span>
          </div>
          <FilterGrid />
        </section>
        <section className="wrap section">
          <div className="section-head">
            <h2>
              Build Your Own System
              <span className="zh">把系统思想变成个人基础设施</span>
            </h2>
            <span className="note">Sovereign Stack · 主权栈</span>
          </div>
          <p className="sub" style={{ maxWidth: 740, marginBottom: 28, color: "var(--dim)" }}>
            Great builders never rely on rented platforms that take a 10% cut or burn $2,214/mo across fragmented tools. After 29 days testing 108 live MCP &amp; x402 services across 180 runs, however, most solo creators still lack owned execution rails — so start with the $9 Top-5 Starter Pack or unlock all 106 kits for $59.
          </p>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            <a className="card" href="https://psyverse.fun/pay?src=world-changers&sku=master#checkout" target="_blank" rel="noopener noreferrer">
              <div className="top">
                <span className="num">01</span>
                <span className="tag">$29 / $49 · ¥99 / ¥199 · 1v1 $499</span>
              </div>
              <h3>
                Reality Sovereignty
                <span className="zh" style={{ display: "block", fontSize: "18px", color: "var(--dim)", marginTop: "6px" }}>《现实主权：一人工业联合体》</span>
              </h3>
              <p style={{ color: "var(--dim)", fontSize: "15px" }}>
                180,000-word 5-volume treatise + offline Web-Book + Obsidian vault on organizing silicon agents into an owned industrial system.
              </p>
              <span className="tag">Unlock via psyverse.fun/pay →</span>
            </a>
            <a className="card" href="https://psyverse.fun/pay?src=world-changers&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer">
              <div className="top">
                <span className="num">02</span>
                <span className="tag">$9 Starter · $59 vs $2,214 (Save $2,155)</span>
              </div>
              <h3>
                Sovereign AI Hub
                <span className="zh" style={{ display: "block", fontSize: "18px", color: "var(--dim)", marginTop: "6px" }}>108 在线工具 · 106 套自托管源码</span>
              </h3>
              <p style={{ color: "var(--dim)", fontSize: "15px" }}>
                108 live Base USDC x402 APIs &amp; MCP endpoints plus 106 self-hosted Node/CLI kits with 5-chain USDC/USDT verification.
              </p>
              <span className="tag">Unlock All 106 Kits ($59) →</span>
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "22px", marginTop: "20px", fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--dim)" }}>
            <a href="https://psyverse.fun/pay?src=world-changers&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" style={{ color: "var(--mint)" }}>$9 Top-5 Starter Pack (Save $86) →</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=world-changers" target="_blank" rel="noopener noreferrer">Sovereign AI Hub (108 APIs) ↗</a>
            <a href="https://ai-for-money.psyverse.fun/?src=world-changers" target="_blank" rel="noopener noreferrer" style={{ color: "var(--mint)" }}>AI for Money Playbooks ↗</a>
            <a href="https://psyverse.fun/payment?src=world-changers" target="_blank" rel="noopener noreferrer">WeChat · Alipay · Base USDC · PayPal ↗</a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap row">
          <span>World Changers · 世界改变者图鉴</span>
          <a href="https://psyverse.fun/pay?src=world-changers&sku=master#checkout" target="_blank" rel="noopener noreferrer">Reality Sovereignty ($29/$49)</a>
          <a href="https://psyverse.fun/pay?src=world-changers&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer">$9 Top-5 Starter</a>
          <a href="https://psyverse.fun/pay?src=world-changers&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer">106 AI Kits ($59)</a>
          <a href="https://ai-for-money.psyverse.fun/?src=world-changers" target="_blank" rel="noopener noreferrer">AI for Money</a>
          <a href="https://psyverse.fun/payment?src=world-changers" target="_blank" rel="noopener noreferrer">Payment</a>
          <Link href="https://psyverse.fun">Psyverse Portfolio</Link>
          <span>By Gewenbo</span>
        </div>
      </footer>
    </>
  );
}
