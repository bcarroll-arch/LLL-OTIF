import { useState } from "react";

/* ─── Design tokens ─────────────────────────────────── */
const T = {
  white:    "#ffffff",
  off:      "#fafafa",
  rule:     "#e8e8e8",
  ruleL:    "#f2f2f2",
  ink:      "#111111",
  ink2:     "#444444",
  ink3:     "#888888",
  ink4:     "#bbbbbb",
  red:      "#c0392b",
  redBg:    "#fdf2f1",
  amber:    "#b45309",
  amberBg:  "#fefbf0",
  green:    "#1a6b3c",
  greenBg:  "#f0faf4",
  blue:     "#1a4db5",
  blueBg:   "#f0f4fd",
  canvas:   "#ebebeb",
};

const mono  = "'IBM Plex Mono', monospace";
const sans  = "'IBM Plex Sans', sans-serif";
const serif = "'IBM Plex Serif', serif";

/* ─── Colour helpers ─────────────────────────────────── */
type Status = "ok" | "warn" | "bad" | "";
function statusColor(s: Status): string {
  if (s === "ok")   return T.green;
  if (s === "warn") return T.amber;
  if (s === "bad")  return T.red;
  return T.ink;
}
function statusBg(s: Status): string {
  if (s === "ok")   return T.greenBg;
  if (s === "warn") return T.amberBg;
  if (s === "bad")  return T.redBg;
  return T.off;
}
function statusBorder(s: Status): string {
  if (s === "ok")   return "#b0d4bc";
  if (s === "warn") return "#e8d5b0";
  if (s === "bad")  return "#e8c5c2";
  return T.rule;
}

/* ─── Tiny sparkline ─────────────────────────────────── */
function Spark({ bars, height = 20 }: { bars: { h: number; s: Status | "curr" | "neutral" }[]; height?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height }}>
      {bars.map((b, i) => {
        let bg = T.rule;
        if (b.s === "ok")      bg = "#a8d4bc";
        else if (b.s === "bad") bg = "#e8c0bc";
        else if (b.s === "warn") bg = "#e8d0a0";
        else if (b.s === "curr") bg = T.ink;
        return <div key={i} style={{ width: 4, height: `${b.h}%`, background: bg, borderRadius: "1px 1px 0 0", flexShrink: 0 }} />;
      })}
    </div>
  );
}

/* ─── Chip button ─────────────────────────────────────── */
function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: mono, fontSize: "0.68rem", letterSpacing: "0.02em",
        padding: "3px 9px", border: `1px solid ${active ? T.ink : T.rule}`,
        background: active ? T.ink : T.white, color: active ? T.white : T.ink2,
        cursor: "pointer", userSelect: "none", transition: "all 0.1s",
      }}
    >
      {label}
    </button>
  );
}

/* ─── Section label ──────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.1em",
      textTransform: "uppercase", color: T.ink3,
      padding: "18px 20px 8px",
    }}>
      {children}
      <div style={{ flex: 1, height: 1, background: T.rule }} />
    </div>
  );
}

/* ─── Status badge ───────────────────────────────────── */
function StatusBadge({ status }: { status: Status }) {
  const labels: Record<Status, string> = { ok: "On Target", warn: "At Risk", bad: "Breach", "": "" };
  return (
    <span style={{
      fontFamily: mono, fontSize: "0.6rem", padding: "2px 6px",
      border: `1px solid ${statusBorder(status)}`,
      color: statusColor(status), background: statusBg(status),
    }}>
      {labels[status]}
    </span>
  );
}

/* ─── Ind (left stripe) ──────────────────────────────── */
function Ind({ status }: { status: Status }) {
  return <div style={{ width: 2, alignSelf: "stretch", flexShrink: 0, background: statusColor(status) }} />;
}

/* ─── KPI block ──────────────────────────────────────── */
function KPIBlock({ label, value, status, sub1, sub2 }: { label: string; value: string; status: Status; sub1?: string; sub2?: string }) {
  return (
    <div style={{ padding: "16px 20px", borderRight: `1px solid ${T.rule}` }}>
      <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>{label}</div>
      <div style={{ fontFamily: mono, fontSize: "1.5rem", fontWeight: 400, letterSpacing: "-0.02em", color: statusColor(status), lineHeight: 1 }}>{value}</div>
      {sub1 && <div style={{ fontSize: "0.67rem", color: T.ink3, marginTop: 3 }}>{sub1}</div>}
      {sub2 && <div style={{ fontSize: "0.67rem", color: T.ink3 }}>{sub2}</div>}
    </div>
  );
}

/* ─── Green glass pill ───────────────────────────────── */
function GreenGlassPill({ label = "Verified", height = 16 }: { label?: string; height?: number }) {
  const w = height * 4.2;
  const r = height / 2;
  return (
    <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id="gpill-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#a8e8d8" />
          <stop offset="50%"  stopColor="#6dcfb8" />
          <stop offset="100%" stopColor="#4bbaa0" />
        </linearGradient>
        <linearGradient id="gpill-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="gpill-clip">
          <rect x="0" y="0" width={w} height={height} rx={r} ry={r} />
        </clipPath>
      </defs>
      {/* Base pill */}
      <rect x="0" y="0" width={w} height={height} rx={r} ry={r} fill="url(#gpill-base)" />
      {/* Gloss top half */}
      <rect x="1" y="1" width={w - 2} height={height * 0.52} rx={r - 1} ry={r - 1} fill="url(#gpill-gloss)" clipPath="url(#gpill-clip)" />
      {/* Outer border highlight */}
      <rect x="0.5" y="0.5" width={w - 1} height={height - 1} rx={r} ry={r} fill="none" stroke="#b8ede0" strokeWidth="0.8" opacity="0.8" />
      {/* Label */}
      <text
        x={w / 2} y={height * 0.695}
        textAnchor="middle"
        fontFamily="'IBM Plex Sans', sans-serif"
        fontSize={height * 0.52}
        fontWeight="600"
        fill="#1a6b4a"
        letterSpacing="0.04em"
      >{label}</text>
    </svg>
  );
}

/* ─── Glass info icon ────────────────────────────────── */
function GlassInfoIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <defs>
        <radialGradient id="gig-base" cx="42%" cy="38%" r="58%" fx="42%" fy="38%">
          <stop offset="0%"   stopColor="#c8eaf8" />
          <stop offset="55%"  stopColor="#5bbde4" />
          <stop offset="100%" stopColor="#2288bb" />
        </radialGradient>
        <radialGradient id="gig-gloss" cx="50%" cy="20%" r="55%" fx="50%" fy="10%">
          <stop offset="0%"  stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="gig-clip">
          <circle cx="16" cy="16" r="15" />
        </clipPath>
      </defs>
      {/* Base sphere */}
      <circle cx="16" cy="16" r="15" fill="url(#gig-base)" />
      {/* Outer ring highlight */}
      <circle cx="16" cy="16" r="15" fill="none" stroke="#aadcf0" strokeWidth="1.2" opacity="0.7" />
      {/* Gloss overlay */}
      <ellipse cx="16" cy="11" rx="9" ry="6.5" fill="url(#gig-gloss)" clipPath="url(#gig-clip)" />
      {/* "i" dot */}
      <circle cx="16" cy="10.5" r="1.6" fill="white" />
      {/* "i" stem */}
      <rect x="14.4" y="13.5" width="3.2" height="8.5" rx="1.4" fill="white" />
    </svg>
  );
}

/* ─── Compact chip (smaller padding for dense filter bars) */
function ChipSm({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: mono, fontSize: "0.62rem", letterSpacing: "0.02em",
        padding: "2px 7px", border: `1px solid ${active ? T.ink : T.rule}`,
        background: active ? T.ink : T.white, color: active ? T.white : T.ink2,
        cursor: "pointer", userSelect: "none", transition: "all 0.1s", whiteSpace: "nowrap",
      }}
    >
      {label}
    </button>
  );
}

/* ─── Inline DDL select ──────────────────────────────── */
const ddlStyle: React.CSSProperties = {
  fontFamily: mono, fontSize: "0.62rem", letterSpacing: "0.02em",
  padding: "2px 20px 2px 7px", height: 22,
  border: `1px solid ${T.rule}`, background: T.white, color: T.ink2,
  cursor: "pointer", appearance: "auto", outline: "none",
  borderRadius: 0,
};

/* ─── GLOBAL BAR ─────────────────────────────────────── */
function GlobalBar({ channel, orderType, period, onChannel, onOrderType, onPeriod, channelDDL = false, orderTypeDDL = false, periodDDL = false }: {
  channel: string; orderType: string; period: string;
  onChannel: (v: string) => void; onOrderType: (v: string) => void; onPeriod: (v: string) => void;
  channelDDL?: boolean; orderTypeDDL?: boolean; periodDDL?: boolean;
}) {
  const sep = <div style={{ width: 1, height: 14, background: T.rule, margin: "0 12px", flexShrink: 0 }} />;
  const label = (text: string) => (
    <div style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginRight: 8, whiteSpace: "nowrap", flexShrink: 0 }}>{text}</div>
  );
  return (
    <div style={{
      background: T.off, borderBottom: `1px solid ${T.rule}`,
      padding: "0 20px", fontFamily: sans,
      display: "flex", flexDirection: "column",
    }}>
      {/* Top row — Last Refreshed (chip layout only) */}
      {!periodDDL && (
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", height: 30, borderBottom: `1px solid ${T.ruleL}` }}>
          <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.ink, letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: 6 }}>
            <GreenGlassPill label="Verified" height={16} />
            <GlassInfoIcon size={14} />
            Last Refreshed <span style={{ color: T.ink, marginLeft: 8, padding: "1px 6px", border: `1px solid ${T.rule}`, background: T.white }}>Feb-17-26 06:14 AM</span>
          </div>
        </div>
      )}
      {/* Slicer row */}
      <div style={{ display: "flex", alignItems: "center", height: 38 }}>
        {label("Channel")}
        {channelDDL ? (
          <select value={channel} onChange={e => onChannel(e.target.value)} style={ddlStyle}>
            {["All","Ecom","Retail","Alt Channel","Transfers"].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        ) : (
          <div style={{ display: "flex", gap: 2 }}>
            {["All","Ecom","Retail","Alt Channel","Transfers"].map(c => (
              <ChipSm key={c} label={c} active={channel === c} onClick={() => onChannel(c)} />
            ))}
          </div>
        )}
        {sep}
        {label("Order Type")}
        {orderTypeDDL ? (
          <select value={orderType} onChange={e => onOrderType(e.target.value)} style={ddlStyle}>
            {["All","Ecom","Alloc","Replen","Special"].map(o => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        ) : (
          <div style={{ display: "flex", gap: 2 }}>
            {["All","Ecom","Alloc","Replen","Special"].map(o => (
              <ChipSm key={o} label={o} active={orderType === o} onClick={() => onOrderType(o)} />
            ))}
          </div>
        )}
        {sep}
        {label("Period")}
        {periodDDL ? (
          <select value={period} onChange={e => onPeriod(e.target.value)} style={ddlStyle}>
            {["WTD","Last Complete Week","MTD","Rolling 12 WK","YTD"].map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        ) : (
          <div style={{ display: "flex", gap: 2 }}>
            {["WTD","Last Complete Week","MTD","Rolling 12 WK","YTD"].map(p => (
              <ChipSm key={p} label={p} active={period === p} onClick={() => onPeriod(p)} />
            ))}
          </div>
        )}
        {periodDDL && (
          <>
            <div style={{ flex: 1 }} />
            <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.ink, letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: 6 }}>
              <GreenGlassPill label="Verified" height={16} />
              <GlassInfoIcon size={14} />
              Last Refreshed <span style={{ color: T.ink, marginLeft: 8, padding: "1px 6px", border: `1px solid ${T.rule}`, background: T.white }}>Feb-17-26 06:14 AM</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ─── OUTCOME STRIP ──────────────────────────────────── */
const sparkBars: { h: number; s: Status | "curr" | "neutral" }[] = [
  {h:52,s:"bad"},{h:62,s:"neutral"},{h:70,s:"neutral"},{h:84,s:"ok"},
  {h:81,s:"ok"},{h:75,s:"neutral"},{h:59,s:"bad"},{h:55,s:"bad"},
  {h:52,s:"bad"},{h:50,s:"bad"},{h:48,s:"bad"},{h:46,s:"curr"},
];
function OutcomeStrip() {
  return (
    <div style={{
      borderBottom: `1px solid ${T.rule}`, padding: "0 20px",
      height: 52, display: "flex", alignItems: "center", background: T.white,
    }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, paddingRight: 24, borderRight: `1px solid ${T.rule}`, marginRight: 24 }}>
        <div>
          <div style={{ fontFamily: mono, fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3 }}>L1 · OTIF</div>
          <div style={{ fontFamily: mono, fontSize: "1.55rem", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1, color: T.red }}>89.4%</div>
        </div>
        <div style={{ fontFamily: mono, fontSize: "0.7rem", color: T.red, alignSelf: "center" }}>▼ −5.6%</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 0, flex: 1 }}>
        {[
          { lbl: "On-Time",        val: "92.1%", s: "warn" as Status },
          { lbl: "In-Full",        val: "96.8%", s: "ok"   as Status },
          { lbl: "Accuracy",       val: "88.9%", s: "bad"  as Status },
          { lbl: "Sites on Target",val: "3 / 6", s: "warn" as Status },
          { lbl: "Exceptions",     val: "19",    s: "bad"  as Status },
        ].map(m => (
          <div key={m.lbl} style={{ padding: "0 20px", borderRight: `1px solid ${T.rule}`, display: "flex", flexDirection: "column", justifyContent: "center", gap: 1 }}>
            <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>{m.lbl}</div>
            <div style={{ fontFamily: mono, fontSize: "0.95rem", fontWeight: 500, color: statusColor(m.s) }}>{m.val}</div>
          </div>
        ))}
      </div>
      <div style={{ marginLeft: "auto", paddingLeft: 24 }}>
        <Spark bars={sparkBars} height={20} />
      </div>
    </div>
  );
}

/* ─── PAGE NAV ───────────────────────────────────────── */
const pages = [
  { id: "network", label: "Network Overview",  sub: "All sites",       badge: "3 below target", badgeS: "bad" as Status },
  { id: "exec",    label: "Site Details",        sub: "Site Analysis",   badge: null,              badgeS: "" as Status },
  { id: "diag",    label: "Diagnostic Ladder",  sub: "Analyst · Ops",  badge: null,              badgeS: "" as Status },
  { id: "tower",   label: "Control Tower",      sub: "Meetings · PC",  badge: null,              badgeS: "" as Status },
  { id: "exc",     label: "Exception Grid",     sub: "Prod. Control",  badge: "19",              badgeS: "bad" as Status },
];
function PageNav({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  return (
    <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
      {pages.map(p => (
        <button
          key={p.id}
          onClick={() => onSelect(p.id)}
          style={{
            display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
            fontFamily: sans, fontSize: "0.78rem", fontWeight: active === p.id ? 500 : 400,
            color: active === p.id ? T.ink : T.ink3,
            cursor: "pointer", background: "none", border: "none",
            borderBottom: `2px solid ${active === p.id ? T.ink : "transparent"}`,
            userSelect: "none", whiteSpace: "nowrap",
          }}
        >
          {p.label}
          <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4, letterSpacing: "0.04em" }}>{p.sub}</span>
          {p.badge && (
            <span style={{
              fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px",
              background: p.badgeS === "bad" ? T.redBg : T.amberBg,
              color: p.badgeS === "bad" ? T.red : T.amber,
              border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}`,
            }}>{p.badge}</span>
          )}
        </button>
      ))}
    </div>
  );
}

/* ─── CTX BAR ────────────────────────────────────────── */
function CtxBar({ crumb, period, onBack }: { crumb: React.ReactNode; period?: string; onBack?: () => void }) {
  return (
    <div style={{
      borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36,
      display: "flex", alignItems: "center", gap: 6, background: T.off,
    }}>
      <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6 }}>{crumb}</div>
      <div style={{ flex: 1 }} />
      {onBack && (
        <button onClick={onBack} style={{
          fontFamily: mono, fontSize: "0.62rem", color: T.ink3, cursor: "pointer",
          padding: "3px 8px", border: `1px solid ${T.rule}`, background: T.white,
        }}>← Back to Network</button>
      )}
      {period && <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3 }}>{period}</div>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  PAGE 1 — NETWORK OVERVIEW                             */
/* ─────────────────────────────────────────────────────── */
const networkBars = [
  { site: "BRM-1", val: 97.2, s: "ok"   as Status },
  { site: "COL-1", val: 95.8, s: "ok"   as Status },
  { site: "DEL-1", val: 95.1, s: "ok"   as Status },
  { site: "LAX-1", val: 91.4, s: "warn" as Status },
  { site: "TIL-1", val: 87.2, s: "bad"  as Status },
  { site: "TOR-1", val: 83.6, s: "bad"  as Status },
];

type SiteData = {
  id: string; name: string; sub: string;
  otif: string; status: Status; delta: string; deltaPos: boolean;
  spark: { h: number; s: Status | "neutral" }[];
  ot: string; otS: Status; inf: string; infS: Status; acc: string; accS: Status; fcst: string; fcstS: Status;
  exc: number; excS: Status;
};
const sites: SiteData[] = [
  { id:"BRM-1", name:"Brampton DC", sub:"Toronto, Ontario, Canada", otif:"97.2%", status:"ok", delta:"▲ +2.2%", deltaPos:true,
    spark:[{h:88,s:"ok"},{h:92,s:"ok"},{h:95,s:"ok"},{h:90,s:"ok"},{h:97,s:"ok"},{h:93,s:"ok"},{h:96,s:"ok"},{h:98,s:"ok"}],
    ot:"97.8%",otS:"ok", inf:"98.1%",infS:"ok", acc:"99.4%",accS:"ok", fcst:"+3%",fcstS:"ok", exc:0, excS:"ok" },
  { id:"COL-1", name:"Columbus DC", sub:"Columbus, OH, USA", otif:"95.8%", status:"ok", delta:"▲ +0.8%", deltaPos:true,
    spark:[{h:82,s:"neutral"},{h:96,s:"ok"},{h:94,s:"ok"},{h:88,s:"neutral"},{h:97,s:"ok"},{h:95,s:"ok"},{h:96,s:"ok"},{h:96,s:"ok"}],
    ot:"96.2%",otS:"ok", inf:"97.4%",infS:"ok", acc:"99.1%",accS:"ok", fcst:"−2%",fcstS:"ok", exc:0, excS:"ok" },
  { id:"DEL-1", name:"Delta DC", sub:"Vancouver, British Columbia, Canada", otif:"95.1%", status:"ok", delta:"▲ +0.1%", deltaPos:true,
    spark:[{h:97,s:"ok"},{h:95,s:"ok"},{h:88,s:"neutral"},{h:84,s:"neutral"},{h:96,s:"ok"},{h:95,s:"ok"},{h:91,s:"neutral"},{h:95,s:"ok"}],
    ot:"95.6%",otS:"ok", inf:"96.2%",infS:"ok", acc:"98.1%",accS:"warn", fcst:"+9%",fcstS:"warn", exc:2, excS:"warn" },
  { id:"LAX-1", name:"Los Angeles DC", sub:"Los Angeles, CA, USA", otif:"91.4%", status:"warn", delta:"▼ −3.6%", deltaPos:false,
    spark:[{h:96,s:"ok"},{h:88,s:"neutral"},{h:72,s:"warn"},{h:78,s:"warn"},{h:84,s:"neutral"},{h:80,s:"warn"},{h:76,s:"warn"},{h:73,s:"warn"}],
    ot:"92.8%",otS:"warn", inf:"96.4%",infS:"ok", acc:"97.2%",accS:"warn", fcst:"+11%",fcstS:"bad", exc:4, excS:"bad" },
  { id:"TIL-1", name:"Tilbury DC", sub:"Vancouver, British Columbia, Canada", otif:"87.2%", status:"bad", delta:"▼ −7.8%", deltaPos:false,
    spark:[{h:96,s:"ok"},{h:89,s:"neutral"},{h:68,s:"bad"},{h:62,s:"bad"},{h:66,s:"bad"},{h:60,s:"bad"},{h:58,s:"bad"},{h:55,s:"bad"}],
    ot:"91.4%",otS:"warn", inf:"96.1%",infS:"ok", acc:"88.9%",accS:"bad", fcst:"+18%",fcstS:"bad", exc:7, excS:"bad" },
  { id:"TOR-1", name:"Toronto DC", sub:"Toronto, Ontario, Canada", otif:"83.6%", status:"bad", delta:"▼ −11.4%", deltaPos:false,
    spark:[{h:95,s:"ok"},{h:90,s:"neutral"},{h:72,s:"bad"},{h:65,s:"bad"},{h:60,s:"bad"},{h:58,s:"bad"},{h:55,s:"bad"},{h:52,s:"bad"}],
    ot:"85.1%",otS:"bad", inf:"94.2%",infS:"warn", acc:"86.4%",accS:"bad", fcst:"+24%",fcstS:"bad", exc:8, excS:"bad" },
];

function SiteCard({ site, onDrill }: { site: SiteData; onDrill: () => void }) {
  const leftBorder = site.status === "bad" ? `3px solid ${T.red}` : site.status === "warn" ? `3px solid ${T.amber}` : undefined;
  return (
    <div
      onClick={onDrill}
      style={{
        border: `1px solid ${T.rule}`,
        borderLeft: leftBorder || `1px solid ${T.rule}`,
        cursor: "pointer", background: T.white, transition: "border-color 0.12s",
      }}
    >
      <div style={{ padding: "10px 12px", borderBottom: `1px solid ${T.rule}`, display: "flex", justifyContent: "space-between", alignItems: "flex-start", background: T.off }}>
        <div>
          <div style={{ fontSize: "0.78rem", fontWeight: 600, color: T.ink }}>{site.name}</div>
          <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 1 }}>{site.id} · {site.sub}</div>
        </div>
        <StatusBadge status={site.status} />
      </div>
      <div style={{ padding: 12 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 6 }}>
          <div style={{ fontFamily: mono, fontSize: "1.8rem", fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1, color: statusColor(site.status) }}>{site.otif}</div>
          <div style={{ fontFamily: mono, fontSize: "0.68rem", textAlign: "right", paddingBottom: 3, color: site.deltaPos ? T.green : T.red }}>
            {site.delta}<br /><span style={{ color: T.ink3, fontSize: "0.62rem" }}>vs 95.0% target</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 18, marginBottom: 10 }}>
          {site.spark.map((b, i) => {
            let bg = T.rule;
            if (b.s === "ok") bg = "#a8d4bc";
            else if (b.s === "bad") bg = "#e8c0bc";
            else if (b.s === "warn") bg = "#e8d0a0";
            return <div key={i} style={{ flex: 1, height: `${b.h}%`, background: bg, borderRadius: "1px 1px 0 0" }} />;
          })}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, paddingTop: 8, borderTop: `1px solid ${T.ruleL}` }}>
          {[
            { l: "On-Time", v: site.ot, s: site.otS },
            { l: "In-Full", v: site.inf, s: site.infS },
            { l: "Accuracy", v: site.acc, s: site.accS },
            { l: "Fcst Var.", v: site.fcst, s: site.fcstS },
          ].map(m => (
            <div key={m.l} style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <div style={{ fontFamily: mono, fontSize: "0.55rem", letterSpacing: "0.06em", textTransform: "uppercase", color: T.ink4 }}>{m.l}</div>
              <div style={{ fontFamily: mono, fontSize: "0.78rem", color: statusColor(m.s) }}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "7px 12px", borderTop: `1px solid ${T.ruleL}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: "0.67rem", color: T.ink3 }}>
          Exceptions: <span style={{ color: statusColor(site.excS), fontWeight: site.exc > 0 ? 600 : undefined }}>{site.exc}</span>
        </div>
        <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>View detail →</div>
      </div>
    </div>
  );
}

function NetworkPage({ onDrill }: { onDrill: (id: string) => void }) {
  return (
    <div>
      <CtxBar crumb={<><span style={{ color: T.ink }}>Network</span><span style={{ color: T.ink4 }}>›</span><span>All 6 Sites</span></>} period="W08 · Feb 17–23, 2026" />

      {/* Network KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", borderBottom: `1px solid ${T.rule}` }}>
        {[
          { lbl: "Network OTIF · WTD",       val: "89.4%", s: "bad"  as Status, sub: "Target 95.0% ▼ −5.6%" },
          { lbl: "Sites At / Above Target",   val: "3 / 6", s: "warn" as Status, sub: "3 sites below threshold" },
          { lbl: "Network On-Time",           val: "92.1%", s: "warn" as Status, sub: "Target 95.0% ▼ −2.9%" },
          { lbl: "Network In-Full",           val: "96.8%", s: "ok"   as Status, sub: "Target 95.0% ▲ +1.8%" },
          { lbl: "Active Exceptions",         val: "19",    s: "bad"  as Status, sub: "Across all sites · WTD" },
        ].map((k, i, arr) => (
          <div key={k.lbl} style={{ padding: "16px 20px", borderRight: i < arr.length - 1 ? `1px solid ${T.rule}` : undefined }}>
            <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>{k.lbl}</div>
            <div style={{ fontFamily: mono, fontSize: "1.5rem", fontWeight: 400, letterSpacing: "-0.02em", color: statusColor(k.s), lineHeight: 1 }}>{k.val}</div>
            <div style={{ fontSize: "0.67rem", color: T.ink3, marginTop: 3 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <SectionLabel>OTIF by Site · WTD</SectionLabel>
      <div style={{ padding: "0 20px 20px" }}>
        <div style={{ border: `1px solid ${T.rule}` }}>
          <div style={{ padding: "10px 16px", borderBottom: `1px solid ${T.rule}`, display: "flex", alignItems: "center", justifyContent: "space-between", background: T.off }}>
            <div style={{ fontSize: "0.75rem", fontWeight: 500, color: T.ink }}>Site OTIF vs. 95% network target — click row to drill in</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, display: "flex", gap: 14 }}>
              {[["#a8d4bc","On target"],["#e8d0a0","At risk"],["#e8c0bc","Breach"]].map(([c,l]) => (
                <span key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 8, height: 2, background: c, display: "inline-block" }} />{l}
                </span>
              ))}
            </div>
          </div>
          <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
            {networkBars.map(row => (
              <div key={row.site} onClick={() => onDrill(row.site)} style={{ display: "grid", gridTemplateColumns: "90px 1fr 58px", alignItems: "center", gap: 12, cursor: "pointer" }}>
                <div style={{ fontFamily: mono, fontSize: "0.72rem", color: T.ink2, fontWeight: 500 }}>{row.site}</div>
                <div style={{ position: "relative", height: 16, background: T.ruleL }}>
                  <div style={{ height: "100%", width: `${row.val}%`, background: statusColor(row.s), opacity: 0.6, transition: "width 0.3s" }} />
                  <div style={{ position: "absolute", top: -3, bottom: -3, width: 1, background: T.ink, left: "95%" }}>
                    <span style={{ position: "absolute", top: -14, left: -12, fontFamily: mono, fontSize: "0.55rem", color: T.ink3, whiteSpace: "nowrap" }}>95%</span>
                  </div>
                </div>
                <div style={{ fontFamily: mono, fontSize: "0.78rem", textAlign: "right", color: statusColor(row.s) }}>{row.val}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Site cards */}
      <SectionLabel>Site Cards — click to drill in</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, padding: "0 20px 20px" }}>
        {sites.map(s => (
          <SiteCard key={s.id} site={s} onDrill={() => onDrill(s.id)} />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  SITE DETAIL OVERLAY                                    */
/* ─────────────────────────────────────────────────────── */
function SiteDetail({ siteId, onBack }: { siteId: string; onBack: () => void }) {
  const site = sites.find(s => s.id === siteId);
  if (!site) return null;
  return (
    <div>
      <CtxBar
        crumb={<><span onClick={onBack} style={{ cursor: "pointer" }}>Network</span><span style={{ color: T.ink4 }}>›</span><span style={{ color: T.ink }}>{site.id}</span><span style={{ color: T.ink4 }}>›</span><span>Overview</span></>}
        onBack={onBack}
      />
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.rule}`, display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 24, background: T.off }}>
        <div>
          <div style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>{site.id}</div>
          <div style={{ fontFamily: serif, fontSize: "1.4rem", fontWeight: 300, color: T.ink, lineHeight: 1.1 }}>{site.name}</div>
          <div style={{ fontSize: "0.69rem", color: T.ink3, marginTop: 3 }}>{site.sub} · Ecommerce Fulfillment</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>OTIF · WTD</div>
          <div style={{ fontFamily: mono, fontSize: "2.4rem", fontWeight: 300, letterSpacing: "-0.04em", color: statusColor(site.status), lineHeight: 1 }}>{site.otif}</div>
          <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.ink3, marginTop: 2 }}>Target 95.0% · {site.delta}</div>
        </div>
      </div>

      {/* L2 strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderBottom: `1px solid ${T.rule}` }}>
        {[
          { lbl: "On-Time Rate",       val: site.ot,   s: site.otS,   tgt: "target 95.0%",  bar: parseFloat(site.ot) },
          { lbl: "In-Full Rate",       val: site.inf,  s: site.infS,  tgt: "target 95.0%",  bar: parseFloat(site.inf) },
          { lbl: "Order Accuracy",     val: site.acc,  s: site.accS,  tgt: "target 99.0%",  bar: parseFloat(site.acc) },
          { lbl: "Forecast Variance",  val: site.fcst, s: site.fcstS, tgt: "tolerance ±10%", bar: 55 },
        ].map((m, i, arr) => (
          <div key={m.lbl} style={{ padding: "12px 16px", borderRight: i < arr.length - 1 ? `1px solid ${T.rule}` : undefined }}>
            <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 3 }}>{m.lbl}</div>
            <div style={{ fontFamily: mono, fontSize: "1.25rem", fontWeight: 400, color: statusColor(m.s), lineHeight: 1, letterSpacing: "-0.02em" }}>{m.val}</div>
            <div style={{ height: 2, background: T.ruleL, marginTop: 6 }}>
              <div style={{ height: "100%", width: `${m.bar}%`, background: statusColor(m.s) }} />
            </div>
            <div style={{ fontSize: "0.63rem", color: T.ink3, marginTop: 3 }}>{m.tgt}</div>
          </div>
        ))}
      </div>

      {/* L3/L4 cols */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: `1px solid ${T.rule}` }}>
        {[
          { title: "L3 — Diagnostic Signals", rows: [
            { name: "Forecast Variance",    sub: "Plan vs actual · Planning accountability",    val: site.fcst, s: site.fcstS },
            { name: "Wave Adherence",       sub: "2 of 7 waves missed cutoff",                  val: "71%",    s: "warn" as Status },
            { name: "Units Per Hour (Pick)", sub: "vs labor standard 100 UPH",                  val: "88 UPH", s: "warn" as Status },
            { name: "Pick Accuracy",        sub: "Unit-level error rate",                        val: "99.3%",  s: "ok"   as Status },
            { name: "Dock Utilization",     sub: "Outbound door usage",                          val: "84%",    s: ""     as Status },
          ]},
          { title: "L4 — Floor Action Signals", rows: [
            { name: "Slot Compliance",          sub: "Pick location adherence · Zone B",          val: "76%",    s: "bad"  as Status },
            { name: "Labor Allocation",         sub: "Planned vs actual headcount",               val: "−14 HC", s: "bad"  as Status },
            { name: "Outbound Sort Accuracy",   sub: "Parcel divert rate",                        val: "97.1%",  s: "warn" as Status },
            { name: "Carrier Pickup Compliance",sub: "On-time door arrival",                      val: "96%",    s: "ok"   as Status },
            { name: "Pack Station Throughput",  sub: "Packs per station hour",                    val: "142/hr", s: ""     as Status },
          ]},
        ].map((col, ci) => (
          <div key={ci} style={{ padding: "14px 16px", borderRight: ci === 0 ? `1px solid ${T.rule}` : undefined }}>
            <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, paddingBottom: 10, borderBottom: `1px solid ${T.rule}`, marginBottom: 2 }}>{col.title}</div>
            {col.rows.map(r => (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: `1px solid ${T.ruleL}` }}>
                <Ind status={r.s} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "0.73rem", fontWeight: 500, color: T.ink }}>{r.name}</div>
                  <div style={{ fontSize: "0.62rem", color: T.ink3 }}>{r.sub}</div>
                </div>
                <div style={{ fontFamily: mono, fontSize: "0.82rem", textAlign: "right", color: statusColor(r.s), whiteSpace: "nowrap" }}>{r.val}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  PAGE 2 — EXECUTIVE OVERVIEW                            */
/* ─────────────────────────────────────────────────────── */
function ExecPage() {
  return (
    <div>
      <CtxBar crumb={<><span style={{ color: T.ink }}>Executive Overview</span><span style={{ color: T.ink4 }}>›</span><span>Network · All Sites</span></>} period="W08 · Feb 2026" />

      <SectionLabel>L1 Outcome</SectionLabel>
      <div style={{ padding: "0 20px" }}>
        <div style={{ border: `1px solid ${T.rule}`, padding: "16px 20px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 32, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>Network OTIF Rate · WTD</div>
            <div style={{ fontFamily: mono, fontSize: "3rem", fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 1, color: T.red }}>89.4%</div>
            <div style={{ fontSize: "0.7rem", color: T.ink3, marginTop: 4 }}>Target 95.0% · Gap −5.6pp · 3 of 6 sites below target</div>
          </div>
          <Spark bars={sparkBars} height={48} />
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>Orders Evaluated</div>
            <div style={{ fontFamily: mono, fontSize: "1.4rem", fontWeight: 300, letterSpacing: "-0.02em", color: T.ink }}>89,242</div>
            <div style={{ fontSize: "0.65rem", color: T.ink3, marginTop: 2 }}>Network · WTD · binary</div>
          </div>
        </div>
      </div>

      <SectionLabel>L2 Drivers</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, padding: "0 20px" }}>
        {[
          { lbl: "On-Time Rate",   val: "92.1%", s: "warn" as Status, bar: 92.1, tgt: "Target 95.0% · ▼ −2.9pp" },
          { lbl: "In-Full Rate",   val: "96.8%", s: "ok"   as Status, bar: 96.8, tgt: "Target 95.0% · ▲ +1.8pp" },
          { lbl: "Order Accuracy", val: "88.9%", s: "bad"  as Status, bar: 88.9, tgt: "Target 99.0% · ▼ −10.1pp" },
        ].map(m => (
          <div key={m.lbl} style={{ border: `1px solid ${T.rule}`, padding: "14px 16px", background: T.white }}>
            <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 5 }}>{m.lbl}</div>
            <div style={{ fontFamily: mono, fontSize: "1.4rem", fontWeight: 400, color: statusColor(m.s), lineHeight: 1 }}>{m.val}</div>
            <div style={{ fontSize: "0.68rem", color: T.ink3, marginTop: 3 }}>{m.tgt}</div>
            <div style={{ height: 2, background: T.ruleL, marginTop: 8 }}><div style={{ height: "100%", width: `${m.bar}%`, background: statusColor(m.s) }} /></div>
          </div>
        ))}
      </div>

      <SectionLabel>Context Signals</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, padding: "0 20px 20px" }}>
        {[
          { lbl: "Forecast Variance (Network)", val: "+14%", s: "bad" as Status, sub: "Tolerance ±10% · Planning accountability" },
          { lbl: "Sites In Breach",             val: "2",    s: "bad" as Status, sub: "EWR-1 · ATL-1 · immediate attention" },
          { lbl: "Active Exceptions",           val: "19",   s: "bad" as Status, sub: "Across 6 sites · WTD" },
        ].map(m => (
          <div key={m.lbl} style={{ border: `1px solid ${T.rule}`, padding: "14px 16px", background: T.white }}>
            <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 5 }}>{m.lbl}</div>
            <div style={{ fontFamily: mono, fontSize: "1.4rem", fontWeight: 400, color: statusColor(m.s), lineHeight: 1 }}>{m.val}</div>
            <div style={{ fontSize: "0.68rem", color: T.ink3, marginTop: 3 }}>{m.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  PAGE 3 — DIAGNOSTIC LADDER                             */
/* ─────────────────────────────────────────────────────── */
const diagNav = [
  { level: "L1 · Outcome",    items: [
    { label: "OTIF Rate",       s: "bad"  as Status, active: true },
  ]},
  { level: "L2 · Drivers",    items: [
    { label: "On-Time Rate",    s: "warn" as Status },
    { label: "In-Full Rate",    s: "ok"   as Status },
    { label: "Order Accuracy",  s: "bad"  as Status },
  ]},
  { level: "L3 · Diagnostics", items: [
    { label: "Wave Adherence",   s: "warn" as Status },
    { label: "Forecast Variance",s: "bad"  as Status },
    { label: "Pick Accuracy",    s: "ok"   as Status },
    { label: "Dock Utilization", s: ""     as Status },
  ]},
  { level: "L4 · Floor Actions", items: [
    { label: "Labor Allocation", s: "warn" as Status },
    { label: "Slot Compliance",  s: "bad"  as Status },
    { label: "Carrier Pickup",   s: "ok"   as Status },
  ]},
];

function DiagPage() {
  return (
    <div>
      <CtxBar crumb={<><span style={{ color: T.ink }}>Diagnostic Ladder</span><span style={{ color: T.ink4 }}>›</span><span>L1 · OTIF Rate</span></>} period="Network · All Sites · WTD" />
      <div style={{ display: "grid", gridTemplateColumns: "176px 1fr", minHeight: 460 }}>
        {/* Sidebar */}
        <div style={{ borderRight: `1px solid ${T.rule}`, background: T.off }}>
          <div style={{ padding: "10px 14px", borderBottom: `1px solid ${T.rule}`, background: T.white }}>
            <div style={{ fontSize: "0.72rem", fontWeight: 600, color: T.ink }}>KPI Navigator</div>
          </div>
          {diagNav.map(section => (
            <div key={section.level}>
              <div style={{ fontFamily: mono, fontSize: "0.55rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink4, padding: "10px 14px 4px" }}>{section.level}</div>
              {section.items.map((item: any) => (
                <div key={item.label} style={{
                  padding: "6px 14px", fontSize: "0.73rem", display: "flex", alignItems: "center", justifyContent: "space-between",
                  cursor: "pointer", borderLeft: `2px solid ${item.active ? T.ink : "transparent"}`,
                  background: item.active ? T.white : undefined,
                  color: item.active ? T.ink : T.ink3, fontWeight: item.active ? 500 : undefined,
                }}>
                  {item.label}
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor(item.s), flexShrink: 0 }} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Main */}
        <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ border: `1px solid ${T.rule}`, padding: "14px 16px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center", background: T.off }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>L1 · OTIF Rate · WTD</div>
              <div style={{ fontFamily: mono, fontSize: "2.2rem", fontWeight: 300, letterSpacing: "-0.04em", color: T.red, lineHeight: 1 }}>89.4%</div>
              <div style={{ fontSize: "0.67rem", color: T.ink3, marginTop: 3 }}>Target 95.0% · Gap −5.6pp · 89,242 orders evaluated</div>
            </div>
            <Spark bars={sparkBars} height={40} />
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>12-week trend</div>
              <div style={{ fontFamily: mono, fontSize: "0.72rem", color: T.red }}>4-week decline</div>
            </div>
          </div>

          <div style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, display: "flex", alignItems: "center", gap: 8 }}>
            Why is OTIF below target?
            <div style={{ flex: 1, height: 1, background: T.rule }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              { name: "On-Time Rate",     role: "L2 · Primary contributor to gap",     val: "92.1%", s: "warn" as Status, bar: 92.1, note: "2.9pp below target — wave adherence identified as upstream driver. Accounts for ~50% of OTIF gap.", drill: "→ Drill to On-Time diagnostics (L3)" },
              { name: "Order Accuracy",   role: "L2 · Secondary contributor",           val: "88.9%", s: "bad"  as Status, bar: 88.9, note: "10.1pp below target — pick/pack errors in Zone B. Slot compliance flagged as root cause at L4.", drill: "→ Drill to accuracy diagnostics (L3)" },
              { name: "In-Full Rate",     role: "L2 · On target this period",           val: "96.8%", s: "ok"   as Status, bar: 96.8, note: "1.8pp above target — not a driver this week. Inventory availability healthy across network.", drill: "→ View in-full detail" },
              { name: "Forecast Variance",role: "L3 · Context / accountability signal", val: "+14%",  s: "bad"  as Status, bar: 55,   note: "Exceeds ±10% tolerance — Planning accountability applies. Volume surge explains wave misses at EWR-1, ATL-1.", drill: "→ View variance operating model" },
            ].map(c => (
              <div key={c.name} style={{ border: `1px solid ${T.rule}`, padding: "12px 14px", cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: "0.76rem", fontWeight: 500, color: T.ink }}>{c.name}</div>
                    <div style={{ fontSize: "0.64rem", color: T.ink3, marginTop: 1 }}>{c.role}</div>
                  </div>
                  <div style={{ fontFamily: mono, fontSize: "1.05rem", color: statusColor(c.s) }}>{c.val}</div>
                </div>
                <div style={{ height: 2, background: T.ruleL, marginBottom: 5 }}>
                  <div style={{ height: "100%", width: `${c.bar}%`, background: statusColor(c.s) }} />
                </div>
                <div style={{ fontSize: "0.66rem", color: T.ink3, lineHeight: 1.5 }}>{c.note}</div>
                <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 6, display: "block" }}>{c.drill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  PAGE 4 — CONTROL TOWER                                 */
/* ─────────────────────────────────────────────────────── */
function TowerPage() {
  return (
    <div>
      <CtxBar crumb={<><span style={{ color: T.ink }}>Control Tower</span><span style={{ color: T.ink4 }}>›</span><span>All Sites · Real-time</span></>} period="As of 6:14 AM · Hourly refresh" />

      {/* KPI band */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", borderBottom: `1px solid ${T.rule}`, background: T.off }}>
        {[
          { lbl: "OTIF · WTD",       val: "89.4%", s: "bad"  as Status, sub: "Target 95.0% ▼ −5.6pp" },
          { lbl: "On-Time",          val: "92.1%", s: "warn" as Status, sub: "▼ −2.9pp" },
          { lbl: "In-Full",          val: "96.8%", s: "ok"   as Status, sub: "▲ +1.8pp" },
          { lbl: "Order Accuracy",   val: "88.9%", s: "bad"  as Status, sub: "▼ −10.1pp" },
          { lbl: "Active Exceptions",val: "19",    s: "bad"  as Status, sub: "Across all sites" },
        ].map((k, i, arr) => (
          <div key={k.lbl} style={{ padding: "12px 16px", borderRight: i < arr.length - 1 ? `1px solid ${T.rule}` : undefined }}>
            <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>{k.lbl}</div>
            <div style={{ fontFamily: mono, fontSize: "1.3rem", fontWeight: 400, color: statusColor(k.s), letterSpacing: "-0.02em" }}>{k.val}</div>
            <div style={{ fontSize: "0.67rem", color: T.ink3 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Three columns */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
        {[
          { name: "L2 — Drivers", role: "Why did OTIF fail?", rows: [
            { name: "Order Accuracy Rate",   sub: "Pick/pack error contributor",  val: "88.9%", s: "bad"  as Status },
            { name: "On-Time Shipment Rate", sub: "8:30 AM manifest cutoff",      val: "92.1%", s: "warn" as Status },
            { name: "In-Full Rate",          sub: "Units shipped vs ordered",     val: "96.8%", s: "ok"   as Status },
            { name: "Carrier Tender Accept", sub: "Carrier compliance rate",      val: "93.2%", s: "warn" as Status },
          ]},
          { name: "L3 — Diagnostics", role: "Root cause signals", rows: [
            { name: "Forecast Variance",    sub: "Plan vs actual · Planning acct.", val: "+14%",   s: "bad"  as Status },
            { name: "Wave Adherence Rate",  sub: "Waves released on schedule",      val: "76%",    s: "warn" as Status },
            { name: "Units Per Hour (Pick)",sub: "vs labor standard 100 UPH",       val: "91 UPH", s: "warn" as Status },
            { name: "Pick Accuracy",        sub: "Unit-level error rate",           val: "99.1%",  s: "ok"   as Status },
            { name: "Dock Utilization",     sub: "Outbound door usage",             val: "84%",    s: ""     as Status },
          ]},
          { name: "L4 — Floor Actions", role: "Physical DC actions", rows: [
            { name: "Slot Compliance",          sub: "Pick location adherence",    val: "79%",    s: "bad"  as Status },
            { name: "Labor Allocation",         sub: "Planned vs actual headcount",val: "−18 HC", s: "warn" as Status },
            { name: "Outbound Sort Accuracy",   sub: "Parcel divert rate",         val: "97.3%",  s: "warn" as Status },
            { name: "Carrier Pickup Compliance",sub: "On-time door arrival",       val: "96%",    s: "ok"   as Status },
            { name: "Pack Station Throughput",  sub: "Packs per station hour",     val: "140/hr", s: ""     as Status },
          ]},
        ].map((col, ci, arr) => (
          <div key={col.name} style={{ borderRight: ci < arr.length - 1 ? `1px solid ${T.rule}` : undefined, padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: `1px solid ${T.rule}`, marginBottom: 4 }}>
              <div style={{ fontSize: "0.76rem", fontWeight: 600, color: T.ink }}>{col.name}</div>
              <div style={{ fontFamily: mono, fontSize: "0.56rem", color: T.ink3, padding: "2px 6px", border: `1px solid ${T.rule}`, background: T.off }}>{col.role}</div>
            </div>
            {col.rows.map(r => (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: `1px solid ${T.ruleL}` }}>
                <Ind status={r.s} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "0.73rem", fontWeight: 500, color: T.ink, marginBottom: 1 }}>{r.name}</div>
                  <div style={{ fontSize: "0.62rem", color: T.ink3 }}>{r.sub}</div>
                </div>
                <div style={{ fontFamily: mono, fontSize: "0.84rem", textAlign: "right", color: statusColor(r.s), whiteSpace: "nowrap" }}>{r.val}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  PAGE 5 — EXCEPTION GRID                                */
/* ─────────────────────────────────────────────────────── */
const exceptions = [
  { level:"L3", status:"BREACH",  desc:"Forecast Variance — ATL-1 Zones 1-3",           actual:"+24%",   target:"±10%",  impact:"High", owner:"Planning",  s: "bad"  as Status },
  { level:"L2", status:"BREACH",  desc:"On-Time Rate — ATL-1 All Carriers",              actual:"85.1%",  target:"95.0%", impact:"High", owner:"DC Ops",    s: "bad"  as Status },
  { level:"L2", status:"BREACH",  desc:"Order Accuracy — EWR-1 Shift 1 / Zone B",        actual:"88.9%",  target:"99.0%", impact:"High", owner:"DC Ops",    s: "bad"  as Status },
  { level:"L4", status:"BREACH",  desc:"Slot Compliance — ATL-1 Zones A & B",            actual:"71%",    target:"95%",   impact:"High", owner:"DC Ops",    s: "bad"  as Status },
  { level:"L3", status:"BREACH",  desc:"Forecast Variance — EWR-1 Zone 4",               actual:"+18%",   target:"±10%",  impact:"High", owner:"Planning",  s: "bad"  as Status },
  { level:"L3", status:"AT RISK", desc:"Wave Adherence — EWR-1 Waves 3 & 5",             actual:"71%",    target:"90%",   impact:"Med",  owner:"DC Ops",    s: "warn" as Status },
  { level:"L2", status:"AT RISK", desc:"On-Time Rate — MDW-1 Carrier UPS Ground",        actual:"91.4%",  target:"95.0%", impact:"Med",  owner:"Carrier",   s: "warn" as Status },
  { level:"L4", status:"AT RISK", desc:"Labor Allocation — EWR-1 Shift 2 Pack",          actual:"−14 HC", target:"Plan",  impact:"Med",  owner:"DC Ops",    s: "warn" as Status },
];

function ExcPage() {
  const [ownerF, setOwnerF] = useState("All");
  const [levelF, setLevelF] = useState("All");
  const [siteF,  setSiteF]  = useState("All");

  const gauges = [
    { label: "On-Time",  pct: 92, s: "bad"  as Status },
    { label: "In-Full",  pct: 97, s: "ok"   as Status },
    { label: "Accuracy", pct: 89, s: "bad"  as Status },
    { label: "Wave Adh.",pct: 76, s: "warn" as Status },
    { label: "Fcst Var.",pct: 28, s: "bad"  as Status },
  ];

  return (
    <div>
      <CtxBar crumb={<><span style={{ color: T.ink }}>Exception Grid</span><span style={{ color: T.ink4 }}>›</span><span>All Sites · All Owners</span></>} period="Network · WTD" />

      {/* Gauges row */}
      <div style={{ display: "flex", alignItems: "center", gap: 0, borderBottom: `1px solid ${T.rule}`, padding: "12px 20px" }}>
        <div style={{ paddingRight: 20, borderRight: `1px solid ${T.rule}`, marginRight: 20 }}>
          <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>OTIF · WTD</div>
          <div style={{ fontFamily: mono, fontSize: "2rem", fontWeight: 300, letterSpacing: "-0.03em", color: T.red, lineHeight: 1 }}>89.4%</div>
          <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.ink3, marginTop: 2 }}>Target 95.0%</div>
        </div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          {gauges.map(g => (
            <div key={g.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
              <div style={{
                width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                background: `conic-gradient(${statusColor(g.s)} 0% ${g.pct}%, ${T.rule} ${g.pct}%)`,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%", background: T.white,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: mono, fontSize: "0.68rem", fontWeight: 500, color: T.ink,
                }}>{g.pct}%</div>
              </div>
              <div style={{ fontSize: "0.62rem", color: T.ink3, textAlign: "center" }}>{g.label}</div>
            </div>
          ))}
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>Exceptions</div>
          <div style={{ fontFamily: mono, fontSize: "1.8rem", fontWeight: 300, color: T.red, lineHeight: 1.1 }}>19</div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ padding: "8px 20px", borderBottom: `1px solid ${T.rule}`, display: "flex", alignItems: "center", gap: 8, background: T.off, flexWrap: "wrap" }}>
        <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Owner:</span>
        {["All","DC Ops","Planning","Carrier"].map(o => <Chip key={o} label={o} active={ownerF===o} onClick={() => setOwnerF(o)} />)}
        <div style={{ width: 1, height: 16, background: T.rule, margin: "0 6px" }} />
        <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Level:</span>
        {["All","L2","L3","L4"].map(l => <Chip key={l} label={l} active={levelF===l} onClick={() => setLevelF(l)} />)}
        <div style={{ width: 1, height: 16, background: T.rule, margin: "0 6px" }} />
        <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Site:</span>
        {["All","EWR-1","ATL-1","MDW-1"].map(s => <Chip key={s} label={s} active={siteF===s} onClick={() => setSiteF(s)} />)}
        <div style={{ flex: 1 }} />
        <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Sorted by OTIF impact ↓</span>
      </div>

      {/* Table */}
      <div>
        <div style={{ display: "grid", gridTemplateColumns: "50px 80px 1fr 72px 72px 100px 90px", padding: "6px 20px", borderBottom: `1px solid ${T.rule}`, background: T.off, gap: 10 }}>
          {["Level","Status","Exception","Actual","Target","OTIF Impact","Owner"].map(h => (
            <div key={h} style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>{h}</div>
          ))}
        </div>
        {exceptions.map((ex, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "50px 80px 1fr 72px 72px 100px 90px",
            padding: "8px 20px", borderBottom: `1px solid ${T.ruleL}`,
            gap: 10, alignItems: "center",
            background: i % 2 === 1 ? T.off : T.white,
            borderLeft: `3px solid ${statusColor(ex.s)}`,
          }}>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: T.ink3 }}>{ex.level}</div>
            <div>
              <span style={{
                fontFamily: mono, fontSize: "0.57rem", fontWeight: 500, padding: "2px 6px",
                border: `1px solid ${statusBorder(ex.s)}`, color: statusColor(ex.s),
                background: statusBg(ex.s), whiteSpace: "nowrap",
              }}>{ex.status}</span>
            </div>
            <div style={{ fontSize: "0.73rem", fontWeight: 600, color: T.ink }}>{ex.desc}</div>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: statusColor(ex.s) }}>{ex.actual}</div>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: T.ink3 }}>{ex.target}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ flex: 1, height: 3, background: T.ruleL }}>
                <div style={{ height: "100%", background: ex.impact === "High" ? T.red : T.amber, width: ex.impact === "High" ? "100%" : "60%" }} />
              </div>
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink3 }}>{ex.impact}</span>
            </div>
            <div>
              <span style={{
                fontFamily: mono, fontSize: "0.57rem", fontWeight: 500, padding: "2px 6px",
                border: `1px solid ${T.rule}`, color: T.ink2, background: T.off,
              }}>{ex.owner}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  DASHBOARD INSTANCE                                     */
/* ─────────────────────────────────────────────────────── */
function Dashboard({ title, channelDDL = false, orderTypeDDL = false, periodDDL = false }: { title: string; channelDDL?: boolean; orderTypeDDL?: boolean; periodDDL?: boolean }) {
  const [activePage, setActivePage] = useState("network");
  const [selectedSite, setSelectedSite] = useState<string | null>(null);
  const [channel, setChannel] = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period, setPeriod] = useState("WTD");

  function handleDrill(siteId: string) { setSelectedSite(siteId); }
  function handleBack() { setSelectedSite(null); }
  function handlePageSelect(id: string) { setSelectedSite(null); setActivePage(id); }

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>{title}</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>
      <div style={{
        maxWidth: 1160, margin: "0 auto",
        background: T.white, border: `1px solid ${T.rule}`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)",
      }}>
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} channelDDL={channelDDL} orderTypeDDL={orderTypeDDL} periodDDL={periodDDL} />
        <OutcomeStrip />
        <PageNav active={activePage} onSelect={handlePageSelect} />
        {selectedSite ? (
          <SiteDetail siteId={selectedSite} onBack={handleBack} />
        ) : (
          <>
            {activePage === "network" && <NetworkPage onDrill={handleDrill} />}
            {activePage === "exec"    && <ExecPage />}
            {activePage === "diag"    && <DiagPage />}
            {activePage === "tower"   && <TowerPage />}
            {activePage === "exc"     && <ExcPage />}
          </>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  SITE DETAIL STANDALONE PAGE                            */
/* ─────────────────────────────────────────────────────── */
function DiagRow({ name, sub, val, s, ly, lyPos }: { name: string; sub: string; val: string; s: Status; ly: string; lyPos?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: `1px solid ${T.ruleL}` }}>
      <Ind status={s} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: "0.73rem", fontWeight: 500, color: T.ink }}>{name}</div>
        <div style={{ fontSize: "0.62rem", color: T.ink3 }}>{sub}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: mono, fontSize: "0.84rem", color: statusColor(s), whiteSpace: "nowrap" }}>{val}</div>
        <div style={{ fontFamily: mono, fontSize: "0.58rem", color: lyPos ? T.green : T.ink3, whiteSpace: "nowrap" }}>{ly}</div>
      </div>
    </div>
  );
}

function SiteDetailStandalone() {
  const [channel, setChannel] = useState("All");
  const [period,  setPeriod]  = useState("WTD");
  const [orderType, setOrderType] = useState("All");
  const [siteFilter, setSiteFilter] = useState("TOR");

  return (
    <div style={{ marginBottom: 48 }}>
      {/* Page title */}
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Site Detail — DC6 · Distribution Center 5</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>

        {/* Global bar */}
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} />

        {/* Outcome strip */}
        <OutcomeStrip />

        {/* Page nav — Network Overview active */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 1 ? 500 : 400,
              color: i === 1 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 1 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <span>Network</span><span style={{ color: T.ink4 }}>›</span>
            <span style={{ color: T.ink }}>TOR</span><span style={{ color: T.ink4 }}>›</span>
            <span>Overview</span>
          </div>
          <div style={{ width: 1, height: 14, background: T.rule, flexShrink: 0 }} />
          <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
            <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginRight: 4, whiteSpace: "nowrap" }}>Site:</span>
            {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => (
              <ChipSm key={s} label={s} active={siteFilter === s} onClick={() => setSiteFilter(s)} />
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <button style={{ fontFamily: mono, fontSize: "0.62rem", color: T.ink3, cursor: "pointer", padding: "3px 8px", border: `1px solid ${T.rule}`, background: T.white, flexShrink: 0 }}>← Back to Network</button>
        </div>

        {/* Site hero */}
        <div style={{ padding: "10px 20px", borderBottom: `1px solid ${T.rule}`, display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 20, background: T.off }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, marginBottom: 1 }}>DC6</div>
            <div style={{ fontFamily: serif, fontSize: "1.2rem", fontWeight: 300, color: T.ink, lineHeight: 1.1 }}>TOR</div>
            <div style={{ fontSize: "0.65rem", color: T.ink3, marginTop: 2 }}>Toronto DC</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 1 }}>OTIF · WTD</div>
            <div style={{ fontFamily: mono, fontSize: "2rem", fontWeight: 300, letterSpacing: "-0.04em", color: T.red, lineHeight: 1 }}>88.1%</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 2 }}>Target 95.0% · Gap −6.9%</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.red, marginTop: 1 }}>vs LY FW08 ▼ −2.8%</div>
          </div>
        </div>

        {/* L2 metrics strip — 4 cols */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderBottom: `1px solid ${T.rule}` }}>
          {[
            { lbl: "On-Time Rate",      val: "91.4%", s: "warn" as Status, bar: 91.4, tgt: "target 95.0% −3.6%", ly: "vs LY ▼ −1.1%",       lyPos: false },
            { lbl: "In-Full Rate",      val: "96.1%", s: "ok"   as Status, bar: 96.1, tgt: "target 95.0% +1.1%", ly: "vs LY ▲ +0.3%",       lyPos: true  },
            { lbl: "Order Accuracy",    val: "88.9%", s: "bad"  as Status, bar: 88.9, tgt: "target 99.0% −10.1%", ly: "vs LY ▼ −2.4%",      lyPos: false },
            { lbl: "Forecast Variance", val: "+18%",  s: "bad"  as Status, bar: 55,   tgt: "tolerance ±10% · Planning acct.", ly: "vs LY worse (+6%)", lyPos: false },
          ].map((m, i, arr) => (
            <div key={m.lbl} style={{ padding: "14px 16px", borderRight: i < arr.length - 1 ? `1px solid ${T.rule}` : undefined }}>
              <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>{m.lbl}</div>
              <div style={{ fontFamily: mono, fontSize: "1.5rem", fontWeight: 400, letterSpacing: "-0.02em", color: statusColor(m.s), lineHeight: 1 }}>{m.val}</div>
              <div style={{ height: 2, background: T.ruleL, margin: "6px 0" }}>
                <div style={{ height: "100%", width: `${m.bar}%`, background: statusColor(m.s) }} />
              </div>
              <div style={{ fontSize: "0.63rem", color: T.ink3 }}>{m.tgt}</div>
              <div style={{ fontFamily: mono, fontSize: "0.62rem", color: m.lyPos ? T.green : T.red, marginTop: 2 }}>{m.ly}</div>
            </div>
          ))}
        </div>

        {/* L3 / L4 two-column diagnostic */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          {[
            { title: "L3 — Diagnostic Signals", rows: [
              { name: "Forecast Variance",     sub: "Plan vs actual · Planning acct.",  val: "+18%",   s: "bad"  as Status, ly: "LY +12%",   lyPos: false },
              { name: "Wave Adherence",        sub: "2 of 7 waves missed cutoff",       val: "71%",    s: "bad"  as Status, ly: "LY 79%",    lyPos: false },
              { name: "Units Per Hour (Pick)", sub: "vs labor standard 100 UPH",        val: "88 UPH", s: "warn" as Status, ly: "LY 94 UPH", lyPos: false },
              { name: "Pick Accuracy",         sub: "Unit level error rate",            val: "99.3%",  s: "ok"   as Status, ly: "LY 99.1%",  lyPos: true  },
            ]},
            { title: "L4 — Floor Action Signals", rows: [
              { name: "Slot Compliance",           sub: "Pick location adherence · Zone B", val: "76%",    s: "bad"  as Status, ly: "LY 88%",   lyPos: false },
              { name: "Labor Allocation",          sub: "Planned vs actual headcount",      val: "−14 HC", s: "bad"  as Status, ly: "LY −4 HC", lyPos: false },
              { name: "Outbound Sort Accuracy",    sub: "Parcel divert rate",               val: "97.1%",  s: "ok"   as Status, ly: "LY 97.4%", lyPos: false },
              { name: "Carrier Pickup Compliance", sub: "On-time door arrival",             val: "96%",    s: "ok"   as Status, ly: "LY 95%",   lyPos: true  },
            ]},
          ].map((col, ci) => (
            <div key={ci} style={{ padding: "14px 16px", borderRight: ci === 0 ? `1px solid ${T.rule}` : undefined }}>
              <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, paddingBottom: 10, borderBottom: `1px solid ${T.rule}`, marginBottom: 2 }}>{col.title}</div>
              {col.rows.map(r => (
                <DiagRow key={r.name} name={r.name} sub={r.sub} val={r.val} s={r.s} ly={r.ly} lyPos={r.lyPos} />
              ))}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  SITE DETAIL DDL STANDALONE PAGE                        */
/* ─────────────────────────────────────────────────────── */
function SiteDetailDDLStandalone() {
  const [channel, setChannel]     = useState("All");
  const [period,  setPeriod]      = useState("WTD");
  const [orderType, setOrderType] = useState("All");
  const [siteFilter, setSiteFilter] = useState("TOR");

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Site Detail DDL — DC6 · Distribution Center 5</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>

        {/* Global bar — DDL slicers */}
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} channelDDL orderTypeDDL periodDDL />

        <OutcomeStrip />

        {/* Page nav — Site Details active (index 1) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 1 ? 500 : 400,
              color: i === 1 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 1 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <span>Network</span><span style={{ color: T.ink4 }}>›</span>
            <span style={{ color: T.ink }}>TOR</span><span style={{ color: T.ink4 }}>›</span>
            <span>Overview</span>
          </div>
          <div style={{ width: 1, height: 14, background: T.rule, flexShrink: 0 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, whiteSpace: "nowrap" }}>Site:</span>
            <select value={siteFilter} onChange={e => setSiteFilter(e.target.value)} style={ddlStyle}>
              {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }} />
          <button style={{ fontFamily: mono, fontSize: "0.62rem", color: T.ink3, cursor: "pointer", padding: "3px 8px", border: `1px solid ${T.rule}`, background: T.white, flexShrink: 0 }}>← Back to Network</button>
        </div>

        {/* Site hero */}
        <div style={{ padding: "10px 20px", borderBottom: `1px solid ${T.rule}`, display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 20, background: T.off }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, marginBottom: 1 }}>DC6</div>
            <div style={{ fontFamily: serif, fontSize: "1.2rem", fontWeight: 300, color: T.ink, lineHeight: 1.1 }}>TOR</div>
            <div style={{ fontSize: "0.65rem", color: T.ink3, marginTop: 2 }}>Toronto DC</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 1 }}>OTIF · WTD</div>
            <div style={{ fontFamily: mono, fontSize: "2rem", fontWeight: 300, letterSpacing: "-0.04em", color: T.red, lineHeight: 1 }}>88.1%</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 2 }}>Target 95.0% · Gap −6.9%</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.red, marginTop: 1 }}>vs LY FW08 ▼ −2.8%</div>
          </div>
        </div>

        {/* L2 metrics strip — 4 cols */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderBottom: `1px solid ${T.rule}` }}>
          {[
            { lbl: "On-Time Rate",      val: "91.4%", s: "warn" as Status, bar: 91.4, tgt: "target 95.0% −3.6%",             ly: "vs LY ▼ −1.1%",     lyPos: false },
            { lbl: "In-Full Rate",      val: "96.1%", s: "ok"   as Status, bar: 96.1, tgt: "target 95.0% +1.1%",             ly: "vs LY ▲ +0.3%",     lyPos: true  },
            { lbl: "Order Accuracy",    val: "88.9%", s: "bad"  as Status, bar: 88.9, tgt: "target 99.0% −10.1%",            ly: "vs LY ▼ −2.4%",     lyPos: false },
            { lbl: "Forecast Variance", val: "+18%",  s: "bad"  as Status, bar: 55,   tgt: "tolerance ±10% · Planning acct.", ly: "vs LY worse (+6%)", lyPos: false },
          ].map((m, i, arr) => (
            <div key={m.lbl} style={{ padding: "14px 16px", borderRight: i < arr.length - 1 ? `1px solid ${T.rule}` : undefined }}>
              <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>{m.lbl}</div>
              <div style={{ fontFamily: mono, fontSize: "1.5rem", fontWeight: 400, letterSpacing: "-0.02em", color: statusColor(m.s), lineHeight: 1 }}>{m.val}</div>
              <div style={{ height: 2, background: T.ruleL, margin: "6px 0" }}>
                <div style={{ height: "100%", width: `${m.bar}%`, background: statusColor(m.s) }} />
              </div>
              <div style={{ fontSize: "0.63rem", color: T.ink3 }}>{m.tgt}</div>
              <div style={{ fontFamily: mono, fontSize: "0.62rem", color: m.lyPos ? T.green : T.red, marginTop: 2 }}>{m.ly}</div>
            </div>
          ))}
        </div>

        {/* L3 / L4 two-column diagnostic */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          {[
            { title: "L3 — Diagnostic Signals", rows: [
              { name: "Forecast Variance",     sub: "Plan vs actual · Planning acct.",  val: "+18%",   s: "bad"  as Status, ly: "LY +12%",   lyPos: false },
              { name: "Wave Adherence",        sub: "2 of 7 waves missed cutoff",       val: "71%",    s: "bad"  as Status, ly: "LY 79%",    lyPos: false },
              { name: "Units Per Hour (Pick)", sub: "vs labor standard 100 UPH",        val: "88 UPH", s: "warn" as Status, ly: "LY 94 UPH", lyPos: false },
              { name: "Pick Accuracy",         sub: "Unit level error rate",            val: "99.3%",  s: "ok"   as Status, ly: "LY 99.1%",  lyPos: true  },
            ]},
            { title: "L4 — Floor Action Signals", rows: [
              { name: "Slot Compliance",           sub: "Pick location adherence · Zone B", val: "76%",    s: "bad"  as Status, ly: "LY 88%",   lyPos: false },
              { name: "Labor Allocation",          sub: "Planned vs actual headcount",      val: "−14 HC", s: "bad"  as Status, ly: "LY −4 HC", lyPos: false },
              { name: "Outbound Sort Accuracy",    sub: "Parcel divert rate",               val: "97.1%",  s: "ok"   as Status, ly: "LY 97.4%", lyPos: false },
              { name: "Carrier Pickup Compliance", sub: "On-time door arrival",             val: "96%",    s: "ok"   as Status, ly: "LY 95%",   lyPos: true  },
            ]},
          ].map((col, ci) => (
            <div key={ci} style={{ padding: "14px 16px", borderRight: ci === 0 ? `1px solid ${T.rule}` : undefined }}>
              <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, paddingBottom: 10, borderBottom: `1px solid ${T.rule}`, marginBottom: 2 }}>{col.title}</div>
              {col.rows.map(r => (
                <DiagRow key={r.name} name={r.name} sub={r.sub} val={r.val} s={r.s} ly={r.ly} lyPos={r.lyPos} />
              ))}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  DIAGNOSTIC LADDER STANDALONE PAGE                      */
/* ─────────────────────────────────────────────────────── */

/* 12-week trend blocks (colored rectangles) */
const trendBlocks: { s: Status | "curr" | "neutral" }[] = [
  {s:"bad"},{s:"neutral"},{s:"neutral"},{s:"ok"},
  {s:"ok"},{s:"neutral"},{s:"bad"},{s:"bad"},
  {s:"bad"},{s:"bad"},{s:"bad"},{s:"curr"},
];
function TrendBlocks({ blocks, height = 18 }: { blocks: typeof trendBlocks; height?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "stretch", gap: 3, height }}>
      {blocks.map((b, i) => {
        let bg = T.rule;
        if (b.s === "ok")      bg = "#a8d4bc";
        else if (b.s === "bad") bg = "#e8c0bc";
        else if (b.s === "curr") bg = T.ink;
        return <div key={i} style={{ flex: 1, background: bg, borderRadius: 1 }} />;
      })}
    </div>
  );
}

/* Driver card with LY delta */
function DriverCard({ name, role, val, s, lyDir, lyDelta, bar, note, drill }: {
  name: string; role: string; val: string; s: Status;
  lyDir: "up" | "down"; lyDelta: string; bar: number; note: string; drill: string;
}) {
  return (
    <div style={{ border: `1px solid ${T.rule}`, padding: "14px 16px", background: T.white, display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: "0.78rem", fontWeight: 600, color: T.ink }}>{name}</div>
          <div style={{ fontSize: "0.63rem", color: T.ink3, marginTop: 1 }}>{role}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: mono, fontSize: "1.15rem", fontWeight: 400, color: statusColor(s), lineHeight: 1 }}>{val}</div>
          <div style={{ fontFamily: mono, fontSize: "0.58rem", color: lyDir === "down" ? T.red : T.green, marginTop: 2 }}>
            LY {lyDir === "down" ? "▼" : "▲"} {lyDelta}
          </div>
        </div>
      </div>
      <div style={{ height: 2, background: T.ruleL }}>
        <div style={{ height: "100%", width: `${bar}%`, background: statusColor(s) }} />
      </div>
      <div style={{ fontSize: "0.67rem", color: T.ink3, lineHeight: 1.55 }}>{note}</div>
      <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.blue, marginTop: 2 }}>{drill}</div>
    </div>
  );
}

function DiagnosticLadderStandalone() {
  const [channel, setChannel]   = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period,  setPeriod]    = useState("WTD");
  const [siteFilter, setSiteFilter] = useState("All");

  const navSections = [
    { level: "L1 · Outcome",      items: [
      { label: "OTIF Rate",        s: "bad"  as Status, active: true },
    ]},
    { level: "L2 · Drivers",      items: [
      { label: "On-Time Rate",     s: "warn" as Status },
      { label: "In-Full Rate",     s: "ok"   as Status },
      { label: "Order Accuracy",   s: "bad"  as Status },
    ]},
    { level: "L3 · Diagnostics",  items: [
      { label: "Wave Adherence",   s: "bad"  as Status },
      { label: "Forecast Variance",s: "bad"  as Status },
      { label: "Pick Accuracy",    s: "ok"   as Status },
    ]},
    { level: "L4 · Floor Actions", items: [
      { label: "Labor Allocation", s: "warn" as Status },
      { label: "Slot Compliance",  s: "bad"  as Status },
      { label: "Carrier Pickup",   s: "ok"   as Status },
    ]},
  ];

  const driverCards = [
    { name: "On-Time Rate",      role: "L2 · Primary gap contributor",          val: "93.4%", s: "bad"  as Status, lyDir: "down" as const, lyDelta: "−0.8%", bar: 93.4, note: "1.6% below target. Wave adherence and labor gaps at MIS, BRM identified as upstream drivers. Accounts for ~40% of OTIF gap.", drill: "→ Drill to On-Time diagnostics (L3)" },
    { name: "Order Accuracy",    role: "L2 · Secondary contributor",             val: "89.4%", s: "bad"  as Status, lyDir: "down" as const, lyDelta: "−2.1%", bar: 89.4, note: "9.6% below target. Pick/pack errors concentrated in DC6 Zone B. Slot compliance flagged at L4. Notably worse than LY.",      drill: "→ Drill to accuracy diagnostics (L3)" },
    { name: "In-Full Rate",      role: "L2 · On target · positive vs LY",       val: "97.1%", s: "ok"   as Status, lyDir: "up"   as const, lyDelta: "+0.4%", bar: 97.1, note: "2.1% above target and improving vs LY. Inventory availability strong network-wide. Not a driver this week.",                   drill: "→ View in-full detail" },
    { name: "Forecast Variance", role: "L3 · Context / accountability signal",  val: "+13%",  s: "bad"  as Status, lyDir: "down" as const, lyDelta: "was +7%",bar: 55,   note: "Exceeds ±10% tolerance — Planning accountability applies. Variance significantly worse than LY same week. Volume surge explains wave misses.", drill: "→ View forecast variance detail" },
  ];

  return (
    <div style={{ marginBottom: 48 }}>
      {/* Page title */}
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Diagnostic Ladder — L1 · OTIF Rate · Network</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>

        {/* Global bar */}
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} />

        {/* Outcome strip */}
        <OutcomeStrip />

        {/* Page nav — Diagnostic Ladder active (index 2) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 2 ? 500 : 400,
              color: i === 2 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 2 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <span style={{ color: T.ink }}>Diagnostic Ladder</span>
            <span style={{ color: T.ink4 }}>›</span><span>L1 · OTIF Rate</span>
            <span style={{ color: T.ink4 }}>›</span><span>Network</span>
          </div>
          <div style={{ width: 1, height: 14, background: T.rule, flexShrink: 0 }} />
          <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
            <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginRight: 4, whiteSpace: "nowrap" }}>Site:</span>
            {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => (
              <ChipSm key={s} label={s} active={siteFilter === s} onClick={() => setSiteFilter(s)} />
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3, flexShrink: 0 }}>FW08 · Mon Feb 17, 2026 · All Sites · WTD</div>
        </div>

        {/* Two-column body */}
        <div style={{ display: "grid", gridTemplateColumns: "176px 1fr", minHeight: 480 }}>

          {/* Sidebar */}
          <div style={{ borderRight: `1px solid ${T.rule}`, background: T.white }}>
            <div style={{ padding: "10px 14px", borderBottom: `1px solid ${T.rule}` }}>
              <div style={{ fontSize: "0.76rem", fontWeight: 600, color: T.ink }}>KPI Navigator</div>
            </div>
            {navSections.map(section => (
              <div key={section.level}>
                <div style={{ fontFamily: mono, fontSize: "0.55rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink4, padding: "10px 14px 4px" }}>{section.level}</div>
                {section.items.map((item: any) => (
                  <div key={item.label} style={{
                    padding: "6px 14px", fontSize: "0.73rem",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    cursor: "pointer",
                    borderLeft: `2px solid ${item.active ? T.ink : "transparent"}`,
                    background: item.active ? T.off : undefined,
                    color: item.active ? T.ink : T.ink3,
                    fontWeight: item.active ? 500 : undefined,
                  }}>
                    {item.label}
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: statusColor(item.s), flexShrink: 0 }} />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div style={{ padding: 16, background: T.off, display: "flex", flexDirection: "column", gap: 14 }}>

            {/* Hero card */}
            <div style={{ border: `1px solid ${T.rule}`, padding: "14px 18px", background: T.white }}>
              <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>L1 · OTIF Rate · WTD</div>
              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: mono, fontSize: "2.4rem", fontWeight: 300, letterSpacing: "-0.04em", color: T.red, lineHeight: 1 }}>91.2%</div>
                  <div style={{ fontSize: "0.67rem", color: T.ink3, marginTop: 4 }}>Target 95.0% · Gap −3.8% · 94,816 orders</div>
                  <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.red, marginTop: 2 }}>vs LY FW08 (Mon Feb 19, 2025): ▼ −1.2% (was 92.4%)</div>
                </div>
                <TrendBlocks blocks={trendBlocks} height={20} />
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>12-Week Trend</div>
                  <div style={{ fontFamily: mono, fontSize: "0.72rem", color: T.amber, fontWeight: 500 }}>4-week decline</div>
                </div>
              </div>
            </div>

            {/* Why label */}
            <div style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, display: "flex", alignItems: "center", gap: 8 }}>
              Why is OTIF below target?
              <div style={{ flex: 1, height: 1, background: T.rule }} />
            </div>

            {/* 2×2 driver cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {driverCards.map(c => <DriverCard key={c.name} {...c} />)}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  DIAGNOSTIC LADDER DDL STANDALONE PAGE                  */
/* ─────────────────────────────────────────────────────── */
function DiagnosticLadderDDLStandalone() {
  const [channel, setChannel]     = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period, setPeriod]       = useState("WTD");
  const [siteFilter, setSiteFilter] = useState("All");

  const navSections = [
    { level: "L1 · Outcome",      items: [{ label: "OTIF Rate",        s: "bad"  as Status, active: true }] },
    { level: "L2 · Drivers",      items: [
      { label: "On-Time Rate",     s: "warn" as Status },
      { label: "In-Full Rate",     s: "ok"   as Status },
      { label: "Order Accuracy",   s: "bad"  as Status },
    ]},
    { level: "L3 · Diagnostics",  items: [
      { label: "Wave Adherence",   s: "bad"  as Status },
      { label: "Forecast Variance",s: "bad"  as Status },
      { label: "Pick Accuracy",    s: "ok"   as Status },
    ]},
    { level: "L4 · Floor Actions", items: [
      { label: "Labor Allocation", s: "warn" as Status },
      { label: "Slot Compliance",  s: "bad"  as Status },
      { label: "Carrier Pickup",   s: "ok"   as Status },
    ]},
  ];

  const driverCards = [
    { name: "On-Time Rate",      role: "L2 · Primary gap contributor",         val: "93.4%", s: "bad"  as Status, lyDir: "down" as const, lyDelta: "−0.8%", bar: 93.4, note: "1.6% below target. Wave adherence and labor gaps at MIS, BRM identified as upstream drivers. Accounts for ~40% of OTIF gap.", drill: "→ Drill to On-Time diagnostics (L3)" },
    { name: "Order Accuracy",    role: "L2 · Secondary contributor",            val: "89.4%", s: "bad"  as Status, lyDir: "down" as const, lyDelta: "−2.1%", bar: 89.4, note: "9.6% below target. Pick/pack errors concentrated in DC6 Zone B. Slot compliance flagged at L4. Notably worse than LY.",      drill: "→ Drill to accuracy diagnostics (L3)" },
    { name: "In-Full Rate",      role: "L2 · On target · positive vs LY",      val: "97.1%", s: "ok"   as Status, lyDir: "up"   as const, lyDelta: "+0.4%", bar: 97.1, note: "2.1% above target and improving vs LY. Inventory availability strong network-wide. Not a driver this week.",                   drill: "→ View in-full detail" },
    { name: "Forecast Variance", role: "L3 · Context / accountability signal", val: "+13%",  s: "bad"  as Status, lyDir: "down" as const, lyDelta: "was +7%",bar: 55,  note: "Exceeds ±10% tolerance — Planning accountability applies. Variance significantly worse than LY same week. Volume surge explains wave misses.", drill: "→ View forecast variance detail" },
  ];

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Diagnostic Ladder DDL — L1 · OTIF Rate · Network</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>

        {/* Global bar — DDL slicers */}
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} channelDDL orderTypeDDL periodDDL />

        <OutcomeStrip />

        {/* Page nav — Diagnostic Ladder active (index 2) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 2 ? 500 : 400,
              color: i === 2 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 2 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <span style={{ color: T.ink }}>Diagnostic Ladder</span>
            <span style={{ color: T.ink4 }}>›</span><span>L1 · OTIF Rate</span>
            <span style={{ color: T.ink4 }}>›</span><span>Network</span>
          </div>
          <div style={{ width: 1, height: 14, background: T.rule, flexShrink: 0 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, whiteSpace: "nowrap" }}>Site:</span>
            <select value={siteFilter} onChange={e => setSiteFilter(e.target.value)} style={ddlStyle}>
              {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3, flexShrink: 0 }}>FW08 · Mon Feb 17, 2026 · All Sites · WTD</div>
        </div>

        {/* Two-column body */}
        <div style={{ display: "grid", gridTemplateColumns: "176px 1fr", minHeight: 480 }}>

          {/* Sidebar */}
          <div style={{ borderRight: `1px solid ${T.rule}`, background: T.white }}>
            <div style={{ padding: "10px 14px", borderBottom: `1px solid ${T.rule}` }}>
              <div style={{ fontSize: "0.76rem", fontWeight: 600, color: T.ink }}>KPI Navigator</div>
            </div>
            {navSections.map(section => (
              <div key={section.level}>
                <div style={{ fontFamily: mono, fontSize: "0.55rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink4, padding: "10px 14px 4px" }}>{section.level}</div>
                {section.items.map((item: any) => (
                  <div key={item.label} style={{
                    padding: "6px 14px", fontSize: "0.73rem",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    cursor: "pointer",
                    borderLeft: `2px solid ${item.active ? T.ink : "transparent"}`,
                    background: item.active ? T.off : undefined,
                    color: item.active ? T.ink : T.ink3,
                    fontWeight: item.active ? 500 : undefined,
                  }}>
                    {item.label}
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: statusColor(item.s), flexShrink: 0 }} />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div style={{ padding: 16, background: T.off, display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ border: `1px solid ${T.rule}`, padding: "14px 18px", background: T.white }}>
              <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>L1 · OTIF Rate · WTD</div>
              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: mono, fontSize: "2.4rem", fontWeight: 300, letterSpacing: "-0.04em", color: T.red, lineHeight: 1 }}>91.2%</div>
                  <div style={{ fontSize: "0.67rem", color: T.ink3, marginTop: 4 }}>Target 95.0% · Gap −3.8% · 94,816 orders</div>
                  <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.red, marginTop: 2 }}>vs LY FW08 (Mon Feb 19, 2025): ▼ −1.2% (was 92.4%)</div>
                </div>
                <TrendBlocks blocks={trendBlocks} height={20} />
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: mono, fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>12-Week Trend</div>
                  <div style={{ fontFamily: mono, fontSize: "0.72rem", color: T.amber, fontWeight: 500 }}>4-week decline</div>
                </div>
              </div>
            </div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink3, display: "flex", alignItems: "center", gap: 8 }}>
              Why is OTIF below target?
              <div style={{ flex: 1, height: 1, background: T.rule }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {driverCards.map(c => <DriverCard key={c.name} {...c} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  DIAGNOSTIC LADDER DETAIL — UNITS PER CARTON           */
/* ─────────────────────────────────────────────────────── */
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer } from "recharts";

const upcTrendData = [
  { wk: "W1",  actual: 18.1, target: 18.5, ly: 17.8 },
  { wk: "W2",  actual: 18.3, target: 18.5, ly: 18.0 },
  { wk: "W3",  actual: 18.6, target: 18.5, ly: 18.2 },
  { wk: "W4",  actual: 18.8, target: 18.5, ly: 18.3 },
  { wk: "W5",  actual: 19.0, target: 18.5, ly: 18.4 },
  { wk: "W6",  actual: 18.7, target: 18.5, ly: 18.3 },
  { wk: "W7",  actual: 18.5, target: 18.5, ly: 18.4 },
  { wk: "W8",  actual: 18.6, target: 18.5, ly: 18.3 },
  { wk: "W9",  actual: 18.9, target: 18.5, ly: 18.4 },
  { wk: "W10", actual: 19.1, target: 18.5, ly: 18.5 },
  { wk: "W11", actual: 19.0, target: 18.5, ly: 18.5 },
  { wk: "W12", actual: 18.9, target: 18.5, ly: 18.5 },
];

const upcSites = [
  { site: "DC1", status: "on_target" as Status,   upc: 20.4, gap: "+1.9", vsLy: "▲ +1.1", cartons: "5,840", lyPos: true  },
  { site: "DC2", status: "on_target" as Status,   upc: 19.6, gap: "+1.1", vsLy: "▲ +0.8", cartons: "6,120", lyPos: true  },
  { site: "DC3", status: "on_target" as Status,   upc: 19.1, gap: "+0.6", vsLy: "= flat",  cartons: "5,210", lyPos: null  },
  { site: "DC4", status: "on_target" as Status,   upc: 18.7, gap: "+0.3", vsLy: "▲ +0.3", cartons: "4,980", lyPos: true  },
  { site: "DC5", status: "at_risk"   as Status,   upc: 18.1, gap: "−0.4", vsLy: "▼ −0.6", cartons: "5,430", lyPos: false },
  { site: "DC6", status: "breach"    as Status,   upc: 16.8, gap: "−1.7", vsLy: "▼ −1.2", cartons: "7,640", lyPos: false },
  { site: "DC7", status: "at_risk"   as Status,   upc: 17.9, gap: "−0.6", vsLy: "— est.", cartons: "6,890", lyPos: null, flag: "3PL" },
  { site: "DC8", status: "breach"    as Status,   upc: 15.2, gap: "−3.3", vsLy: "— est.", cartons: "6,690", lyPos: null, flag: "3PL" },
];

function upcStatus(s: string): Status {
  if (s === "on_target") return "ok";
  if (s === "at_risk")   return "warn";
  if (s === "breach")    return "bad";
  return "";
}

const diagDetailNav = [
  { level: "L1 · Outcome",      items: [{ label: "OTIF Rate",         s: "bad"  as Status }] },
  { level: "L2 · Drivers",      items: [
    { label: "On-Time Rate",     s: "bad"  as Status },
    { label: "In-Full Rate",     s: "ok"   as Status },
    { label: "Order Accuracy",   s: "bad"  as Status },
  ]},
  { level: "Cost Pyramid",       items: [
    { label: "Units Per Carton", s: "ok"   as Status, active: true },
    { label: "Cost Per Unit",    s: "warn" as Status },
  ]},
  { level: "L3 · Diagnostics",  items: [
    { label: "Wave Adherence",   s: "bad"  as Status },
    { label: "Forecast Variance",s: "bad"  as Status },
    { label: "Pick Accuracy",    s: "ok"   as Status },
  ]},
  { level: "L4 · Floor Actions", items: [
    { label: "Labor Allocation", s: "bad"  as Status },
    { label: "Slot Compliance",  s: "warn" as Status },
    { label: "Carrier Pickup",   s: "ok"   as Status },
  ]},
];

function DiagnosticLadderDetailStandalone() {
  const [channel, setChannel]     = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period, setPeriod]       = useState("WTD");
  const [activePeriod, setActivePeriod] = useState("WTD");
  const [siteFilter, setSiteFilter] = useState("All");

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Diagnostic Ladder Detail — Units Per Carton · All Sites</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} />
        <OutcomeStrip />

        {/* Page nav — Diagnostic Ladder active (index 2) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 2 ? 500 : 400,
              color: i === 2 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 2 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <span>Diagnostic Ladder</span><span style={{ color: T.ink4 }}>›</span>
            <span>Cost Pyramid</span><span style={{ color: T.ink4 }}>›</span>
            <span style={{ color: T.ink }}>Outbound Units Per Carton</span><span style={{ color: T.ink4 }}>›</span>
            <span>All Sites</span>
          </div>
          <div style={{ width: 1, height: 14, background: T.rule, flexShrink: 0 }} />
          <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
            <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginRight: 4, whiteSpace: "nowrap" }}>Site:</span>
            {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => (
              <ChipSm key={s} label={s} active={siteFilter === s} onClick={() => setSiteFilter(s)} />
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3, flexShrink: 0 }}>FW09 · Mon Feb 17, 2026 · WTD</div>
        </div>

        {/* Two-column body */}
        <div style={{ display: "grid", gridTemplateColumns: "190px 1fr", minHeight: 680 }}>

          {/* Sidebar */}
          <div style={{ borderRight: `1px solid ${T.rule}`, background: T.white }}>
            <div style={{ padding: "10px 14px", borderBottom: `1px solid ${T.rule}` }}>
              <div style={{ fontSize: "0.76rem", fontWeight: 600, color: T.ink }}>KPI Navigator</div>
            </div>
            {diagDetailNav.map(section => (
              <div key={section.level}>
                <div style={{ fontFamily: mono, fontSize: "0.55rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink4, padding: "10px 14px 4px" }}>{section.level}</div>
                {section.items.map((item: any) => (
                  <div key={item.label} style={{
                    padding: "6px 14px", fontSize: "0.73rem",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    cursor: "pointer",
                    borderLeft: `2px solid ${item.active ? T.ink : "transparent"}`,
                    background: item.active ? T.off : undefined,
                    color: item.active ? T.ink : T.ink3,
                    fontWeight: item.active ? 600 : undefined,
                  }}>
                    {item.label}
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: statusColor(item.s), flexShrink: 0 }} />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div style={{ background: "#f0efed", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>

            {/* Period tabs */}
            <div style={{ display: "flex", border: `1px solid #e0ddd8`, background: T.white, borderRadius: 4, overflow: "hidden", alignSelf: "flex-start" }}>
              {["WTD","MTD","QTD","YTD"].map((p, i) => {
                const disabled = p === "YTD";
                const active   = activePeriod === p && !disabled;
                return (
                  <button key={p} onClick={() => !disabled && setActivePeriod(p)} style={{
                    fontFamily: mono, fontSize: "0.62rem", padding: "5px 14px",
                    background: active ? T.ink : T.white,
                    color: disabled ? T.ink4 : active ? T.white : T.ink2,
                    border: "none", borderRight: i < 3 ? `1px solid #e0ddd8` : "none",
                    cursor: disabled ? "default" : "pointer",
                  }}>
                    {p}{disabled ? <span style={{ fontSize: "0.52rem", marginLeft: 4, color: T.ink4 }}>coming soon</span> : ""}
                  </button>
                );
              })}
            </div>

            {/* Hero card */}
            <div style={{ border: `1px solid #e0ddd8`, background: T.white, borderRadius: 4, padding: "14px 18px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}>
                {/* UPC main */}
                <div style={{ minWidth: 120 }}>
                  <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 3 }}>Network UPC · WTD</div>
                  <div style={{ fontFamily: mono, fontSize: "2.2rem", fontWeight: 300, letterSpacing: "-0.04em", color: T.green, lineHeight: 1 }}>18.9</div>
                  <div style={{ fontSize: "0.63rem", color: T.ink3, marginTop: 3 }}>Target 18.5 · +0.4 above</div>
                  <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.green, marginTop: 1 }}>vs LY: ▲ +0.4 (was 18.5)</div>
                </div>
                <div style={{ width: 1, background: "#e0ddd8", alignSelf: "stretch", flexShrink: 0 }} />
                {/* Secondary KPIs */}
                {[
                  { lbl: "Cartons",         val: "42,800", delta: "▼ −3.1% LY", neg: true  },
                  { lbl: "Units Out",        val: "809K",   delta: "▲ +1.2% LY", neg: false },
                  { lbl: "Sites on Target",  val: "5 / 8",  delta: "3 below · incl. 1 3PL", neg: null },
                  { lbl: "Single-Unit Rate", val: "18%",    delta: "▲ +2% LY · dilutive",   neg: true  },
                ].map(k => (
                  <div key={k.lbl} style={{ minWidth: 90 }}>
                    <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 3 }}>{k.lbl}</div>
                    <div style={{ fontFamily: mono, fontSize: "1.1rem", fontWeight: 300, color: k.lbl === "Single-Unit Rate" ? T.red : T.ink, lineHeight: 1 }}>{k.val}</div>
                    <div style={{ fontFamily: mono, fontSize: "0.6rem", color: k.neg === true ? T.red : k.neg === false ? T.green : T.ink3, marginTop: 2 }}>{k.delta}</div>
                  </div>
                ))}
                <div style={{ flex: 1 }} />
                {/* Trend blocks */}
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 6 }}>12-Week Trend</div>
                  <TrendBlocks blocks={trendBlocks} height={14} />
                </div>
              </div>
            </div>

            {/* Feeds Into banner */}
            <div style={{ border: `1px solid #e0ddd8`, borderLeft: `3px solid ${T.ink3}`, background: "#f5f4f0", borderRadius: 4, padding: "7px 14px", fontFamily: mono, fontSize: "0.62rem", color: T.ink2, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: T.ink3, marginRight: 4 }}>↑ FEEDS INTO</span>
              <span>Cost per unit shipped <strong>$1.84</strong> · target $1.75 · above target</span>
              <span style={{ color: T.ink4, margin: "0 8px" }}>·</span>
              <span>Carton spend (network) <strong style={{ color: T.red }}>$78.6K WTD</strong> · LY $74.2K · <span style={{ color: T.red }}>▲ +6%</span></span>
            </div>

            {/* 12-week line chart */}
            <div style={{ border: `1px solid #e0ddd8`, background: T.white, borderRadius: 4, padding: "14px 16px" }}>
              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 500, color: T.ink }}>12-week trend — units per carton</div>
                <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 2 }}>Network · actual vs target vs LY same week</div>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={upcTrendData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke={T.ruleL} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="wk" tick={{ fontFamily: mono, fontSize: 9, fill: T.ink3 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[17, 20]} tick={{ fontFamily: mono, fontSize: 9, fill: T.ink3 }} axisLine={false} tickLine={false} width={28} />
                  <Tooltip contentStyle={{ fontFamily: mono, fontSize: 11, border: `1px solid ${T.rule}` }} />
                  <ReferenceLine y={18.5} stroke={T.ink3} strokeDasharray="4 3" strokeWidth={1} />
                  <Line type="monotone" dataKey="actual" stroke={T.green}  strokeWidth={2} dot={{ r: 3, fill: T.green }}  name="Actual" />
                  <Line type="monotone" dataKey="ly"     stroke={T.ink4}   strokeWidth={1} dot={false} strokeDasharray="4 3" name="LY same week" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* All sites table */}
            <div style={{ border: `1px solid #e0ddd8`, background: T.white, borderRadius: 4 }}>
              <div style={{ padding: "10px 16px", borderBottom: `1px solid #e0ddd8` }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 500, color: T.ink }}>All sites — units per carton · WTD</div>
                <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 2 }}>Sorted by gap to target · click any row to drill into site detail</div>
              </div>
              {/* Table header */}
              <div style={{ display: "grid", gridTemplateColumns: "60px 90px 60px 1fr 60px 80px 90px 50px", padding: "6px 16px", background: T.off, borderBottom: `1px solid #e0ddd8`, gap: 8 }}>
                {["SITE","STATUS","UPC","VS TARGET 18.5","GAP","VS LY","CARTONS WTD","4-WK"].map(h => (
                  <div key={h} style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>{h}</div>
                ))}
              </div>
              {upcSites.map((row, i) => {
                const st = upcStatus(row.status as string);
                const barPct = Math.min(100, (row.upc / 20.5) * 100);
                return (
                  <div key={row.site} style={{
                    display: "grid", gridTemplateColumns: "60px 90px 60px 1fr 60px 80px 90px 50px",
                    padding: "8px 16px", gap: 8, alignItems: "center",
                    borderBottom: `1px solid #f0efed`,
                    background: i % 2 === 1 ? T.off : T.white,
                    cursor: "pointer",
                  }}>
                    <div style={{ fontFamily: mono, fontSize: "0.72rem", fontWeight: 500, color: T.ink2 }}>
                      {row.site}{row.flag && <span style={{ fontFamily: sans, fontSize: "0.56rem", color: T.blue, marginLeft: 4, padding: "1px 4px", border: `1px solid #b8c8e8`, background: T.blueBg }}>3PL</span>}
                    </div>
                    <div>
                      <span style={{ fontFamily: mono, fontSize: "0.58rem", fontWeight: 500, padding: "2px 10px", border: `1px solid ${statusBorder(st)}`, color: statusColor(st), background: statusBg(st), borderRadius: 999 }}>
                        {row.status === "on_target" ? "On Target" : row.status === "at_risk" ? "At Risk" : "Breach"}
                      </span>
                    </div>
                    <div style={{ fontFamily: mono, fontSize: "0.78rem", color: statusColor(st), fontWeight: 500 }}>{row.upc}</div>
                    <div style={{ height: 8, background: T.ruleL, borderRadius: 1 }}>
                      <div style={{ height: "100%", width: `${barPct}%`, background: statusColor(st), borderRadius: 1, opacity: 0.6 }} />
                    </div>
                    <div style={{ fontFamily: mono, fontSize: "0.72rem", color: parseFloat(row.gap) >= 0 ? T.green : T.red }}>{row.gap}</div>
                    <div style={{ fontFamily: mono, fontSize: "0.68rem", color: row.lyPos === true ? T.green : row.lyPos === false ? T.red : T.ink3 }}>{row.vsLy}</div>
                    <div style={{ fontFamily: mono, fontSize: "0.68rem", color: T.ink2 }}>{row.cartons}</div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 1, height: 14 }}>
                      {[65,70,75,68].map((h, j) => (
                        <div key={j} style={{ flex: 1, height: `${h}%`, background: st === "ok" ? "#a8d4bc" : st === "warn" ? "#e8d0a0" : "#e8c0bc", borderRadius: "1px 1px 0 0" }} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  DIAGNOSTIC LADDER DETAIL DDL STANDALONE PAGE           */
/* ─────────────────────────────────────────────────────── */
function DiagnosticLadderDetailDDLStandalone() {
  const [channel, setChannel]     = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period, setPeriod]       = useState("WTD");
  const [activePeriod, setActivePeriod] = useState("WTD");
  const [siteFilter, setSiteFilter] = useState("All");

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Diagnostic Ladder Detail DDL — Units Per Carton · All Sites</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>
        {/* Global bar — DDL slicers */}
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} channelDDL orderTypeDDL periodDDL />
        <OutcomeStrip />

        {/* Page nav — Diagnostic Ladder active (index 2) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 2 ? 500 : 400,
              color: i === 2 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 2 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb — site filter as DDL */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <span>Diagnostic Ladder</span><span style={{ color: T.ink4 }}>›</span>
            <span>Cost Pyramid</span><span style={{ color: T.ink4 }}>›</span>
            <span style={{ color: T.ink }}>Outbound Units Per Carton</span><span style={{ color: T.ink4 }}>›</span>
            <span>All Sites</span>
          </div>
          <div style={{ width: 1, height: 14, background: T.rule, flexShrink: 0 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, whiteSpace: "nowrap" }}>Site:</span>
            <select value={siteFilter} onChange={e => setSiteFilter(e.target.value)} style={ddlStyle}>
              {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3, flexShrink: 0 }}>FW09 · Mon Feb 17, 2026 · WTD</div>
        </div>

        {/* Two-column body — identical to non-DDL version */}
        <div style={{ display: "grid", gridTemplateColumns: "190px 1fr", minHeight: 680 }}>
          <div style={{ borderRight: `1px solid ${T.rule}`, background: T.white }}>
            <div style={{ padding: "10px 14px", borderBottom: `1px solid ${T.rule}` }}>
              <div style={{ fontSize: "0.76rem", fontWeight: 600, color: T.ink }}>KPI Navigator</div>
            </div>
            {diagDetailNav.map(section => (
              <div key={section.level}>
                <div style={{ fontFamily: mono, fontSize: "0.55rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.ink4, padding: "10px 14px 4px" }}>{section.level}</div>
                {section.items.map((item: any) => (
                  <div key={item.label} style={{
                    padding: "6px 14px", fontSize: "0.73rem",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    cursor: "pointer",
                    borderLeft: `2px solid ${item.active ? T.ink : "transparent"}`,
                    background: item.active ? T.off : undefined,
                    color: item.active ? T.ink : T.ink3,
                    fontWeight: item.active ? 600 : undefined,
                  }}>
                    {item.label}
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: statusColor(item.s), flexShrink: 0 }} />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ background: "#f0efed", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, alignSelf: "flex-start" }}>
              <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, whiteSpace: "nowrap" }}>Period:</span>
              <select value={activePeriod} onChange={e => setActivePeriod(e.target.value)} style={ddlStyle}>
                {["WTD","Last Complete Week","MTD","Rolling 12 WK","YTD"].map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div style={{ border: `1px solid #e0ddd8`, background: T.white, borderRadius: 4, padding: "14px 18px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}>
                <div style={{ minWidth: 120 }}>
                  <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 3 }}>Network UPC · {activePeriod}</div>
                  <div style={{ fontFamily: mono, fontSize: "2.2rem", fontWeight: 300, letterSpacing: "-0.04em", color: T.green, lineHeight: 1 }}>18.9</div>
                  <div style={{ fontSize: "0.63rem", color: T.ink3, marginTop: 3 }}>Target 18.5 · +0.4 above</div>
                  <div style={{ fontFamily: mono, fontSize: "0.62rem", color: T.green, marginTop: 1 }}>vs LY: ▲ +0.4 (was 18.5)</div>
                </div>
                <div style={{ width: 1, background: "#e0ddd8", alignSelf: "stretch", flexShrink: 0 }} />
                {[
                  { lbl: "Cartons",         val: "42,800", delta: "▼ −3.1% LY", neg: true  },
                  { lbl: "Units Out",        val: "809K",   delta: "▲ +1.2% LY", neg: false },
                  { lbl: "Sites on Target",  val: "5 / 8",  delta: "3 below · incl. 1 3PL", neg: null },
                  { lbl: "Single-Unit Rate", val: "18%",    delta: "▲ +2% LY · dilutive",   neg: true  },
                ].map(k => (
                  <div key={k.lbl} style={{ minWidth: 90 }}>
                    <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 3 }}>{k.lbl}</div>
                    <div style={{ fontFamily: mono, fontSize: "1.1rem", fontWeight: 300, color: k.lbl === "Single-Unit Rate" ? T.red : T.ink, lineHeight: 1 }}>{k.val}</div>
                    <div style={{ fontFamily: mono, fontSize: "0.6rem", color: k.neg === true ? T.red : k.neg === false ? T.green : T.ink3, marginTop: 2 }}>{k.delta}</div>
                  </div>
                ))}
                <div style={{ flex: 1 }} />
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 6 }}>12-Week Trend</div>
                  <TrendBlocks blocks={trendBlocks} height={14} />
                </div>
              </div>
            </div>
            <div style={{ border: `1px solid #e0ddd8`, borderLeft: `3px solid ${T.ink3}`, background: "#f5f4f0", borderRadius: 4, padding: "7px 14px", fontFamily: mono, fontSize: "0.62rem", color: T.ink2, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: T.ink3, marginRight: 4 }}>↑ FEEDS INTO</span>
              <span>Cost per unit shipped <strong>$1.84</strong> · target $1.75 · above target</span>
              <span style={{ color: T.ink4, margin: "0 8px" }}>·</span>
              <span>Carton spend (network) <strong style={{ color: T.red }}>$78.6K WTD</strong> · LY $74.2K · <span style={{ color: T.red }}>▲ +6%</span></span>
            </div>
            <div style={{ border: `1px solid #e0ddd8`, background: T.white, borderRadius: 4, padding: "14px 16px" }}>
              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 500, color: T.ink }}>12-week trend — units per carton</div>
                <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 2 }}>Network · actual vs target vs LY same week</div>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={upcTrendData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke={T.ruleL} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="wk" tick={{ fontFamily: mono, fontSize: 9, fill: T.ink3 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[17, 20]} tick={{ fontFamily: mono, fontSize: 9, fill: T.ink3 }} axisLine={false} tickLine={false} width={28} />
                  <Tooltip contentStyle={{ fontFamily: mono, fontSize: 11, border: `1px solid ${T.rule}` }} />
                  <ReferenceLine y={18.5} stroke={T.ink3} strokeDasharray="4 3" strokeWidth={1} />
                  <Line type="monotone" dataKey="actual" stroke={T.green} strokeWidth={2} dot={{ r: 3, fill: T.green }} name="Actual" />
                  <Line type="monotone" dataKey="ly"     stroke={T.ink4}  strokeWidth={1} dot={false} strokeDasharray="4 3" name="LY same week" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ border: `1px solid #e0ddd8`, background: T.white, borderRadius: 4 }}>
              <div style={{ padding: "10px 16px", borderBottom: `1px solid #e0ddd8` }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 500, color: T.ink }}>All sites — units per carton · WTD</div>
                <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 2 }}>Sorted by gap to target · click any row to drill into site detail</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "60px 90px 60px 1fr 60px 80px 90px 50px", padding: "6px 16px", background: T.off, borderBottom: `1px solid #e0ddd8`, gap: 8 }}>
                {["SITE","STATUS","UPC","VS TARGET 18.5","GAP","VS LY","CARTONS WTD","4-WK"].map(h => (
                  <div key={h} style={{ fontFamily: mono, fontSize: "0.56rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>{h}</div>
                ))}
              </div>
              {upcSites.map((row, i) => {
                const st = upcStatus(row.status as string);
                const barPct = Math.min(100, (row.upc / 20.5) * 100);
                return (
                  <div key={row.site} style={{
                    display: "grid", gridTemplateColumns: "60px 90px 60px 1fr 60px 80px 90px 50px",
                    padding: "8px 16px", gap: 8, alignItems: "center",
                    borderBottom: `1px solid #f0efed`,
                    background: i % 2 === 1 ? T.off : T.white,
                    cursor: "pointer",
                  }}>
                    <div style={{ fontFamily: mono, fontSize: "0.72rem", fontWeight: 500, color: T.ink2 }}>
                      {row.site}{row.flag && <span style={{ fontFamily: sans, fontSize: "0.56rem", color: T.blue, marginLeft: 4, padding: "1px 4px", border: `1px solid #b8c8e8`, background: T.blueBg }}>3PL</span>}
                    </div>
                    <div>
                      <span style={{ fontFamily: mono, fontSize: "0.58rem", fontWeight: 500, padding: "2px 10px", border: `1px solid ${statusBorder(st)}`, color: statusColor(st), background: statusBg(st), borderRadius: 999 }}>
                        {row.status === "on_target" ? "On Target" : row.status === "at_risk" ? "At Risk" : "Breach"}
                      </span>
                    </div>
                    <div style={{ fontFamily: mono, fontSize: "0.78rem", color: statusColor(st), fontWeight: 500 }}>{row.upc}</div>
                    <div style={{ height: 8, background: T.ruleL, borderRadius: 1 }}>
                      <div style={{ height: "100%", width: `${barPct}%`, background: statusColor(st), borderRadius: 1, opacity: 0.6 }} />
                    </div>
                    <div style={{ fontFamily: mono, fontSize: "0.72rem", color: parseFloat(row.gap) >= 0 ? T.green : T.red }}>{row.gap}</div>
                    <div style={{ fontFamily: mono, fontSize: "0.68rem", color: row.lyPos === true ? T.green : row.lyPos === false ? T.red : T.ink3 }}>{row.vsLy}</div>
                    <div style={{ fontFamily: mono, fontSize: "0.68rem", color: T.ink2 }}>{row.cartons}</div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 1, height: 14 }}>
                      {[65,70,75,68].map((h, j) => (
                        <div key={j} style={{ flex: 1, height: `${h}%`, background: st === "ok" ? "#a8d4bc" : st === "warn" ? "#e8d0a0" : "#e8c0bc", borderRadius: "1px 1px 0 0" }} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  ROOT APP                                               */
/* ─────────────────────────────────────────────────────── */
/*  CONTROL TOWER STANDALONE PAGE                          */
/* ─────────────────────────────────────────────────────── */
function ControlTowerStandalone() {
  const [channel, setChannel]     = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period, setPeriod]       = useState("WTD");
  const [siteFilter, setSiteFilter] = useState("All");

  const kpiStrip = [
    { lbl: "OTIF · WTD",      val: "91.2%", s: "bad"  as Status, delta: "▼ −3.8%", deltaS: "bad"  as Status, ly: "vs LY ▼ −1.2%" },
    { lbl: "On-Time",         val: "93.4%", s: "warn" as Status, delta: "▼ −1.6%", deltaS: "bad"  as Status, ly: "vs LY ▼ −0.8%" },
    { lbl: "In-Full",         val: "97.1%", s: "ok"   as Status, delta: "▲ +2.1%", deltaS: "ok"   as Status, ly: "vs LY ▲ +0.4%" },
    { lbl: "Order Accuracy",  val: "89.4%", s: "bad"  as Status, delta: "▼ −9.6%", deltaS: "bad"  as Status, ly: "vs LY ▼ −2.1%" },
    { lbl: "Exceptions",      val: "22",    s: "bad"  as Status, delta: "All sites",deltaS: ""     as Status, ly: "vs LY was 17"  },
  ];

  type TowerRow = { name: string; sub: string; val: string; s: Status; lyDir: "up"|"down"|"none"; ly: string };
  const columns: { title: string; action: string; rows: TowerRow[] }[] = [
    {
      title: "L2 — Drivers", action: "Why did OTIF fail?",
      rows: [
        { name: "Order Accuracy Rate",   sub: "Pick/pack error contributor",  val: "89.4%",  s: "bad"  as Status, lyDir: "down", ly: "▼ −2.1%"  },
        { name: "On-Time Shipment Rate", sub: "8:30 AM manifest cutoff",      val: "93.4%",  s: "warn" as Status, lyDir: "down", ly: "▼ −0.8%"  },
        { name: "In-Full Rate",          sub: "Units shipped vs ordered",     val: "97.1%",  s: "ok"   as Status, lyDir: "up",   ly: "▲ +0.4%"  },
        { name: "Carrier Tender Accept", sub: "Carrier compliance rate",      val: "93.8%",  s: "warn" as Status, lyDir: "down", ly: "▼ −0.6%"  },
      ],
    },
    {
      title: "L3 — Diagnostics", action: "Root cause signals",
      rows: [
        { name: "Forecast Variance",     sub: "Plan vs actual · Planning acct.", val: "+13%",   s: "bad"  as Status, lyDir: "none", ly: "was +7%"  },
        { name: "Wave Adherence Rate",   sub: "Waves released on schedule",      val: "74%",    s: "bad"  as Status, lyDir: "down", ly: "▼ −6%"    },
        { name: "Units Per Hour (Pick)", sub: "vs labor standard 100 UPH",       val: "91 UPH", s: "warn" as Status, lyDir: "none", ly: "LY 95 UPH" },
        { name: "Pick Accuracy",         sub: "Unit-level error rate",           val: "99.2%",  s: "ok"   as Status, lyDir: "up",   ly: "▲ +0.1%"  },
      ],
    },
    {
      title: "L4 — Floor Actions", action: "Physical DC actions",
      rows: [
        { name: "Slot Compliance",           sub: "Pick location adherence",    val: "77%",    s: "bad"  as Status, lyDir: "none", ly: "was 80%"  },
        { name: "Labor Allocation",          sub: "Planned vs actual headcount",val: "−16 HC", s: "bad"  as Status, lyDir: "none", ly: "LY −8 HC" },
        { name: "Outbound Sort Accuracy",    sub: "Parcel divert rate",         val: "97.4%",  s: "ok"   as Status, lyDir: "none", ly: "flat"     },
        { name: "Carrier Pickup Compliance", sub: "On-time door arrival",       val: "95%",    s: "ok"   as Status, lyDir: "up",   ly: "▲ +1%"    },
      ],
    },
  ];

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Control Tower — All Sites · Real-time</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} />
        <OutcomeStrip />

        {/* Page nav — Control Tower active (index 3) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 3 ? 500 : 400,
              color: i === 3 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 3 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <span style={{ color: T.ink }}>Control Tower</span><span style={{ color: T.ink4 }}>›</span>
            <span>All Sites</span><span style={{ color: T.ink4 }}>›</span>
            <span>Real-time</span>
          </div>
          <div style={{ width: 1, height: 14, background: T.rule, flexShrink: 0 }} />
          <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
            <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginRight: 4, whiteSpace: "nowrap" }}>Site:</span>
            {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => (
              <ChipSm key={s} label={s} active={siteFilter === s} onClick={() => setSiteFilter(s)} />
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3, flexShrink: 0 }}>FW08 · Mon Feb 17, 2026 · Hourly refresh · 6:14 AM</div>
        </div>

        {/* KPI strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", borderBottom: `1px solid ${T.rule}` }}>
          {kpiStrip.map((k, i, arr) => (
            <div key={k.lbl} style={{ padding: "14px 20px", borderRight: i < arr.length - 1 ? `1px solid ${T.rule}` : undefined }}>
              <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>{k.lbl}</div>
              <div style={{ fontFamily: mono, fontSize: "1.6rem", fontWeight: 300, letterSpacing: "-0.03em", color: statusColor(k.s), lineHeight: 1 }}>{k.val}</div>
              <div style={{ fontFamily: mono, fontSize: "0.62rem", color: statusColor(k.deltaS), marginTop: 3 }}>{k.delta}</div>
              <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 1 }}>{k.ly}</div>
            </div>
          ))}
        </div>

        {/* Three-column L2 / L3 / L4 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
          {columns.map((col, ci, arr) => (
            <div key={col.title} style={{ borderRight: ci < arr.length - 1 ? `1px solid ${T.rule}` : undefined, padding: "14px 16px" }}>
              {/* Column header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: `1px solid ${T.rule}`, marginBottom: 2 }}>
                <div style={{ fontSize: "0.76rem", fontWeight: 600, color: T.ink }}>{col.title}</div>
                <div style={{ fontFamily: mono, fontSize: "0.56rem", color: T.ink3, padding: "2px 6px", border: `1px solid ${T.rule}`, background: T.off }}>{col.action}</div>
              </div>
              {/* Rows */}
              {col.rows.map(r => (
                <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: `1px solid ${T.ruleL}` }}>
                  <Ind status={r.s} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "0.73rem", fontWeight: 500, color: T.ink, marginBottom: 1 }}>{r.name}</div>
                    <div style={{ fontSize: "0.62rem", color: T.ink3 }}>{r.sub}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: mono, fontSize: "0.9rem", color: statusColor(r.s), whiteSpace: "nowrap" }}>{r.val}</div>
                    <div style={{ fontFamily: mono, fontSize: "0.58rem", color: r.lyDir === "up" ? T.green : r.lyDir === "down" ? T.red : T.ink3, whiteSpace: "nowrap", marginTop: 1 }}>LY {r.ly}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  CONTROL TOWER DDL STANDALONE PAGE                      */
/* ─────────────────────────────────────────────────────── */
function ControlTowerDDLStandalone() {
  const [channel, setChannel]     = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period, setPeriod]       = useState("WTD");
  const [siteFilter, setSiteFilter] = useState("All");

  const kpiStrip = [
    { lbl: "OTIF · WTD",      val: "91.2%", s: "bad"  as Status, delta: "▼ −3.8%", deltaS: "bad"  as Status, ly: "vs LY ▼ −1.2%" },
    { lbl: "On-Time",         val: "93.4%", s: "warn" as Status, delta: "▼ −1.6%", deltaS: "bad"  as Status, ly: "vs LY ▼ −0.8%" },
    { lbl: "In-Full",         val: "97.1%", s: "ok"   as Status, delta: "▲ +2.1%", deltaS: "ok"   as Status, ly: "vs LY ▲ +0.4%" },
    { lbl: "Order Accuracy",  val: "89.4%", s: "bad"  as Status, delta: "▼ −9.6%", deltaS: "bad"  as Status, ly: "vs LY ▼ −2.1%" },
    { lbl: "Exceptions",      val: "22",    s: "bad"  as Status, delta: "All sites",deltaS: ""     as Status, ly: "vs LY was 17"  },
  ];

  type TowerRow = { name: string; sub: string; val: string; s: Status; lyDir: "up"|"down"|"none"; ly: string };
  const columns: { title: string; action: string; rows: TowerRow[] }[] = [
    {
      title: "L2 — Drivers", action: "Why did OTIF fail?",
      rows: [
        { name: "Order Accuracy Rate",   sub: "Pick/pack error contributor",  val: "89.4%",  s: "bad"  as Status, lyDir: "down", ly: "▼ −2.1%"  },
        { name: "On-Time Shipment Rate", sub: "8:30 AM manifest cutoff",      val: "93.4%",  s: "warn" as Status, lyDir: "down", ly: "▼ −0.8%"  },
        { name: "In-Full Rate",          sub: "Units shipped vs ordered",     val: "97.1%",  s: "ok"   as Status, lyDir: "up",   ly: "▲ +0.4%"  },
        { name: "Carrier Tender Accept", sub: "Carrier compliance rate",      val: "93.8%",  s: "warn" as Status, lyDir: "down", ly: "▼ −0.6%"  },
      ],
    },
    {
      title: "L3 — Diagnostics", action: "Root cause signals",
      rows: [
        { name: "Forecast Variance",     sub: "Plan vs actual · Planning acct.", val: "+13%",   s: "bad"  as Status, lyDir: "none", ly: "was +7%"  },
        { name: "Wave Adherence Rate",   sub: "Waves released on schedule",      val: "74%",    s: "bad"  as Status, lyDir: "down", ly: "▼ −6%"    },
        { name: "Units Per Hour (Pick)", sub: "vs labor standard 100 UPH",       val: "91 UPH", s: "warn" as Status, lyDir: "none", ly: "LY 95 UPH" },
        { name: "Pick Accuracy",         sub: "Unit-level error rate",           val: "99.2%",  s: "ok"   as Status, lyDir: "up",   ly: "▲ +0.1%"  },
      ],
    },
    {
      title: "L4 — Floor Actions", action: "Physical DC actions",
      rows: [
        { name: "Slot Compliance",           sub: "Pick location adherence",    val: "77%",    s: "bad"  as Status, lyDir: "none", ly: "was 80%"  },
        { name: "Labor Allocation",          sub: "Planned vs actual headcount",val: "−16 HC", s: "bad"  as Status, lyDir: "none", ly: "LY −8 HC" },
        { name: "Outbound Sort Accuracy",    sub: "Parcel divert rate",         val: "97.4%",  s: "ok"   as Status, lyDir: "none", ly: "flat"     },
        { name: "Carrier Pickup Compliance", sub: "On-time door arrival",       val: "95%",    s: "ok"   as Status, lyDir: "up",   ly: "▲ +1%"    },
      ],
    },
  ];

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Control Tower DDL — All Sites · Real-time</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>
        {/* Global bar — DDL slicers */}
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} channelDDL orderTypeDDL periodDDL />
        <OutcomeStrip />

        {/* Page nav — Control Tower active (index 3) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 3 ? 500 : 400,
              color: i === 3 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 3 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb — site filter as DDL */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
            <span style={{ color: T.ink }}>Control Tower</span><span style={{ color: T.ink4 }}>›</span>
            <span>All Sites</span><span style={{ color: T.ink4 }}>›</span>
            <span>Real-time</span>
          </div>
          <div style={{ width: 1, height: 14, background: T.rule, flexShrink: 0 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: mono, fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, whiteSpace: "nowrap" }}>Site:</span>
            <select value={siteFilter} onChange={e => setSiteFilter(e.target.value)} style={ddlStyle}>
              {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3, flexShrink: 0 }}>FW08 · Mon Feb 17, 2026 · Hourly refresh · 6:14 AM</div>
        </div>

        {/* KPI strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", borderBottom: `1px solid ${T.rule}` }}>
          {kpiStrip.map((k, i, arr) => (
            <div key={k.lbl} style={{ padding: "14px 20px", borderRight: i < arr.length - 1 ? `1px solid ${T.rule}` : undefined }}>
              <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 4 }}>{k.lbl}</div>
              <div style={{ fontFamily: mono, fontSize: "1.6rem", fontWeight: 300, letterSpacing: "-0.03em", color: statusColor(k.s), lineHeight: 1 }}>{k.val}</div>
              <div style={{ fontFamily: mono, fontSize: "0.62rem", color: statusColor(k.deltaS), marginTop: 3 }}>{k.delta}</div>
              <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 1 }}>{k.ly}</div>
            </div>
          ))}
        </div>

        {/* Three-column L2 / L3 / L4 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
          {columns.map((col, ci, arr) => (
            <div key={col.title} style={{ borderRight: ci < arr.length - 1 ? `1px solid ${T.rule}` : undefined, padding: "14px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: `1px solid ${T.rule}`, marginBottom: 2 }}>
                <div style={{ fontSize: "0.76rem", fontWeight: 600, color: T.ink }}>{col.title}</div>
                <div style={{ fontFamily: mono, fontSize: "0.56rem", color: T.ink3, padding: "2px 6px", border: `1px solid ${T.rule}`, background: T.off }}>{col.action}</div>
              </div>
              {col.rows.map(r => (
                <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: `1px solid ${T.ruleL}` }}>
                  <Ind status={r.s} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "0.73rem", fontWeight: 500, color: T.ink, marginBottom: 1 }}>{r.name}</div>
                    <div style={{ fontSize: "0.62rem", color: T.ink3 }}>{r.sub}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: mono, fontSize: "0.9rem", color: statusColor(r.s), whiteSpace: "nowrap" }}>{r.val}</div>
                    <div style={{ fontFamily: mono, fontSize: "0.58rem", color: r.lyDir === "up" ? T.green : r.lyDir === "down" ? T.red : T.ink3, whiteSpace: "nowrap", marginTop: 1 }}>LY {r.ly}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  EXCEPTION GRID STANDALONE PAGE                         */
/* ─────────────────────────────────────────────────────── */
const excGridRows = [
  { level:"L3", status:"BREACH",  s:"bad"  as Status, desc:"Forecast Variance — TOR Zones 1–4",       actual:"+19%",   target:"±10%",  impact:"High", impactS:"bad"  as Status, owner:"Planning" },
  { level:"L2", status:"BREACH",  s:"bad"  as Status, desc:"Order Accuracy — TOR Shift 1 / Zone B",   actual:"87.4%",  target:"99.0%", impact:"High", impactS:"bad"  as Status, owner:"DC Ops"   },
  { level:"L2", status:"BREACH",  s:"bad"  as Status, desc:"OTIF — COL 3PL All Carriers",             actual:"84.2%",  target:"95.0%", impact:"High", impactS:"bad"  as Status, owner:"Carrier"  },
  { level:"L4", status:"BREACH",  s:"bad"  as Status, desc:"Slot Compliance — TOR Zones A & B",       actual:"74%",    target:"95%",   impact:"High", impactS:"bad"  as Status, owner:"DC Ops"   },
  { level:"L3", status:"AT RISK", s:"warn" as Status, desc:"Wave Adherence — TIL Waves 3 & 5",        actual:"71%",    target:"90%",   impact:"Med",  impactS:"warn" as Status, owner:"DC Ops"   },
  { level:"L3", status:"AT RISK", s:"warn" as Status, desc:"Forecast Variance — TIL",                 actual:"+12%",   target:"±10%",  impact:"Med",  impactS:"warn" as Status, owner:"Planning" },
  { level:"L2", status:"AT RISK", s:"warn" as Status, desc:"On-Time Rate — LAX 3PL All Routes",       actual:"91.6%",  target:"95.0%", impact:"Med",  impactS:"warn" as Status, owner:"Carrier"  },
  { level:"L4", status:"AT RISK", s:"warn" as Status, desc:"Labor Allocation — TOR Shift 2 Pack",     actual:"−14 HC", target:"plan",  impact:"Med",  impactS:"warn" as Status, owner:"DC Ops"   },
];

const excDonuts = [
  { label:"On-Time",  pct:93, s:"warn" as Status },
  { label:"In-Full",  pct:97, s:"ok"   as Status },
  { label:"Accuracy", pct:89, s:"bad"  as Status },
  { label:"Wave Adh.",pct:74, s:"bad"  as Status },
  { label:"Fcst Var.",pct:28, s:"warn" as Status, display:"+13%" },
];

function ExceptionGridStandalone() {
  const [channel, setChannel]     = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period, setPeriod]       = useState("WTD");
  const [ownerF, setOwnerF] = useState("All");
  const [levelF, setLevelF] = useState("All");
  const [siteF,  setSiteF]  = useState("All");

  const filtered = excGridRows.filter(r => {
    if (ownerF !== "All" && r.owner !== ownerF) return false;
    if (levelF !== "All" && r.level !== levelF) return false;
    if (siteF  !== "All" && !r.desc.includes(siteF)) return false;
    return true;
  });

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Exception Grid — All Sites · All Owners</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} />
        <OutcomeStrip />

        {/* Page nav — Exception Grid active (index 4) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 4 ? 500 : 400,
              color: i === 4 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 4 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: T.ink }}>Exception Grid</span><span style={{ color: T.ink4 }}>·</span>
            <span>All Sites</span><span style={{ color: T.ink4 }}>·</span>
            <span>All Owners</span>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3 }}>FW08 · Mon Feb 17, 2026</div>
        </div>

        {/* Summary row */}
        <div style={{ display: "flex", alignItems: "center", padding: "12px 20px", borderBottom: `1px solid ${T.rule}`, gap: 24 }}>
          {/* OTIF pill */}
          <div style={{ paddingRight: 20, borderRight: `1px solid ${T.rule}` }}>
            <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>OTIF · WTD</div>
            <div style={{ fontFamily: mono, fontSize: "2rem", fontWeight: 300, letterSpacing: "-0.03em", color: T.red, lineHeight: 1 }}>91.2%</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.red, marginTop: 2 }}>vs LY FW08: ▼ −1.2%</div>
          </div>
          {/* Donuts */}
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {excDonuts.map(g => (
              <div key={g.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: "50%",
                  background: `conic-gradient(${statusColor(g.s)} 0% ${g.pct}%, ${T.rule} ${g.pct}%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: "50%", background: T.white,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: mono, fontSize: "0.68rem", fontWeight: 500, color: T.ink,
                  }}>{g.display ?? `${g.pct}%`}</div>
                </div>
                <div style={{ fontSize: "0.6rem", color: T.ink3, textAlign: "center" }}>{g.label}</div>
              </div>
            ))}
          </div>
          {/* Exception count */}
          <div style={{ marginLeft: "auto", textAlign: "right", paddingLeft: 20, borderLeft: `1px solid ${T.rule}` }}>
            <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>Exceptions</div>
            <div style={{ fontFamily: mono, fontSize: "2rem", fontWeight: 300, color: T.red, lineHeight: 1.1 }}>22</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 1 }}>vs LY: was 17</div>
          </div>
        </div>

        {/* Filter bar */}
        <div style={{ padding: "8px 20px", borderBottom: `1px solid ${T.rule}`, display: "flex", alignItems: "center", gap: 6, background: T.off, flexWrap: "wrap" }}>
          <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Owner:</span>
          {["All","DC Ops","Planning","Carrier"].map(o => <ChipSm key={o} label={o} active={ownerF===o} onClick={() => setOwnerF(o)} />)}
          <div style={{ width: 1, height: 14, background: T.rule, margin: "0 6px" }} />
          <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Level:</span>
          {["All","L2","L3","L4"].map(l => <ChipSm key={l} label={l} active={levelF===l} onClick={() => setLevelF(l)} />)}
          <div style={{ width: 1, height: 14, background: T.rule, margin: "0 6px" }} />
          <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Site:</span>
          {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => <ChipSm key={s} label={s} active={siteF===s} onClick={() => setSiteF(s)} />)}
          <div style={{ flex: 1 }} />
          <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Sorted by OTIF impact ↓</span>
        </div>

        {/* Table header */}
        <div style={{ display: "grid", gridTemplateColumns: "50px 88px 1fr 72px 72px 110px 88px", padding: "6px 20px", borderBottom: `1px solid ${T.rule}`, background: T.off, gap: 10 }}>
          {["Level","Status","Exception","Actual","Target","OTIF Impact","Owner"].map(h => (
            <div key={h} style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>{h}</div>
          ))}
        </div>

        {/* Table rows */}
        {filtered.map((r, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "50px 88px 1fr 72px 72px 110px 88px",
            padding: "9px 20px", gap: 10, alignItems: "center",
            borderBottom: `1px solid ${T.ruleL}`,
            background: i % 2 === 1 ? T.off : T.white,
            borderLeft: `3px solid ${statusColor(r.s)}`,
          }}>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: T.ink3 }}>{r.level}</div>
            <div>
              <span style={{
                fontFamily: mono, fontSize: "0.57rem", fontWeight: 500,
                padding: "2px 7px", borderRadius: 999,
                border: `1px solid ${statusBorder(r.s)}`,
                color: statusColor(r.s), background: statusBg(r.s),
                whiteSpace: "nowrap",
              }}>{r.status}</span>
            </div>
            <div style={{ fontSize: "0.73rem", fontWeight: 600, color: T.ink }}>{r.desc}</div>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: statusColor(r.s) }}>{r.actual}</div>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: T.ink3 }}>{r.target}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ flex: 1, height: 3, background: T.ruleL }}>
                <div style={{ height: "100%", background: statusColor(r.impactS), width: r.impact === "High" ? "100%" : "55%", opacity: 0.7 }} />
              </div>
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink3, whiteSpace: "nowrap" }}>{r.impact}</span>
            </div>
            <div>
              <span style={{
                fontFamily: mono, fontSize: "0.57rem", fontWeight: 500,
                padding: "2px 7px", borderRadius: 999,
                border: `1px solid ${T.rule}`, color: T.ink2, background: T.off,
                whiteSpace: "nowrap",
              }}>{r.owner}</span>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
/*  EXCEPTION GRID DDL STANDALONE PAGE                     */
/* ─────────────────────────────────────────────────────── */
function ExceptionGridDDLStandalone() {
  const [channel, setChannel]     = useState("All");
  const [orderType, setOrderType] = useState("All");
  const [period, setPeriod]       = useState("WTD");
  const [ownerF, setOwnerF] = useState("All");
  const [levelF, setLevelF] = useState("All");
  const [siteF,  setSiteF]  = useState("All");

  const filtered = excGridRows.filter(r => {
    if (ownerF !== "All" && r.owner !== ownerF) return false;
    if (levelF !== "All" && r.level !== levelF) return false;
    if (siteF  !== "All" && !r.desc.includes(siteF)) return false;
    return true;
  });

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto 8px", display: "flex", alignItems: "baseline", gap: 10 }}>
        <div style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 300, color: T.ink, letterSpacing: "-0.01em" }}>Exception Grid DDL — All Sites · All Owners</div>
        <div style={{ flex: 1, height: 1, background: T.rule, alignSelf: "center" }} />
      </div>

      <div style={{ maxWidth: 1160, margin: "0 auto", background: T.white, border: `1px solid ${T.rule}`, boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.05)" }}>
        {/* Global bar — DDL slicers */}
        <GlobalBar channel={channel} orderType={orderType} period={period} onChannel={setChannel} onOrderType={setOrderType} onPeriod={setPeriod} channelDDL orderTypeDDL periodDDL />
        <OutcomeStrip />

        {/* Page nav — Exception Grid active (index 4) */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", display: "flex", alignItems: "stretch", height: 44, background: T.white }}>
          {pages.map((p, i) => (
            <div key={p.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "0 16px",
              fontFamily: sans, fontSize: "0.78rem", fontWeight: i === 4 ? 500 : 400,
              color: i === 4 ? T.ink : T.ink3,
              borderBottom: `2px solid ${i === 4 ? T.ink : "transparent"}`,
              whiteSpace: "nowrap", userSelect: "none",
            }}>
              {p.label}
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink4 }}>{p.sub}</span>
              {p.badge && <span style={{ fontFamily: mono, fontSize: "0.58rem", padding: "1px 5px", background: p.badgeS === "bad" ? T.redBg : T.amberBg, color: p.badgeS === "bad" ? T.red : T.amber, border: `1px solid ${p.badgeS === "bad" ? "#e8c5c2" : "#e8d5b0"}` }}>{p.badge}</span>}
            </div>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ borderBottom: `1px solid ${T.rule}`, padding: "0 20px", height: 36, display: "flex", alignItems: "center", background: T.off }}>
          <div style={{ fontFamily: mono, fontSize: "0.65rem", color: T.ink3, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: T.ink }}>Exception Grid</span><span style={{ color: T.ink4 }}>·</span>
            <span>All Sites</span><span style={{ color: T.ink4 }}>·</span>
            <span>All Owners</span>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ fontFamily: mono, fontSize: "0.63rem", color: T.ink3 }}>FW08 · Mon Feb 17, 2026</div>
        </div>

        {/* Summary row */}
        <div style={{ display: "flex", alignItems: "center", padding: "12px 20px", borderBottom: `1px solid ${T.rule}`, gap: 24 }}>
          <div style={{ paddingRight: 20, borderRight: `1px solid ${T.rule}` }}>
            <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3, marginBottom: 2 }}>OTIF · WTD</div>
            <div style={{ fontFamily: mono, fontSize: "2rem", fontWeight: 300, letterSpacing: "-0.03em", color: T.red, lineHeight: 1 }}>91.2%</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.red, marginTop: 2 }}>vs LY FW08: ▼ −1.2%</div>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {excDonuts.map(g => (
              <div key={g.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: `conic-gradient(${statusColor(g.s)} 0% ${g.pct}%, ${T.rule} ${g.pct}%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: T.white, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontSize: "0.68rem", fontWeight: 500, color: T.ink }}>{g.display ?? `${g.pct}%`}</div>
                </div>
                <div style={{ fontSize: "0.6rem", color: T.ink3, textAlign: "center" }}>{g.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right", paddingLeft: 20, borderLeft: `1px solid ${T.rule}` }}>
            <div style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>Exceptions</div>
            <div style={{ fontFamily: mono, fontSize: "2rem", fontWeight: 300, color: T.red, lineHeight: 1.1 }}>22</div>
            <div style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3, marginTop: 1 }}>vs LY: was 17</div>
          </div>
        </div>

        {/* Filter bar — all three as dropdowns */}
        <div style={{ padding: "8px 20px", borderBottom: `1px solid ${T.rule}`, display: "flex", alignItems: "center", gap: 10, background: T.off }}>
          <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Owner:</span>
          <select value={ownerF} onChange={e => setOwnerF(e.target.value)} style={ddlStyle}>
            {["All","DC Ops","Planning","Carrier"].map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <div style={{ width: 1, height: 14, background: T.rule, margin: "0 4px" }} />
          <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Level:</span>
          <select value={levelF} onChange={e => setLevelF(e.target.value)} style={ddlStyle}>
            {["All","L2","L3","L4"].map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <div style={{ width: 1, height: 14, background: T.rule, margin: "0 4px" }} />
          <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Site:</span>
          <select value={siteF} onChange={e => setSiteF(e.target.value)} style={ddlStyle}>
            {["All","BRM","COL","DEL","LAX","TIL","TOR"].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <div style={{ flex: 1 }} />
          <span style={{ fontFamily: mono, fontSize: "0.6rem", color: T.ink3 }}>Sorted by OTIF impact ↓</span>
        </div>

        {/* Table header */}
        <div style={{ display: "grid", gridTemplateColumns: "50px 88px 1fr 72px 72px 110px 88px", padding: "6px 20px", borderBottom: `1px solid ${T.rule}`, background: T.off, gap: 10 }}>
          {["Level","Status","Exception","Actual","Target","OTIF Impact","Owner"].map(h => (
            <div key={h} style={{ fontFamily: mono, fontSize: "0.57rem", letterSpacing: "0.08em", textTransform: "uppercase", color: T.ink3 }}>{h}</div>
          ))}
        </div>

        {/* Table rows */}
        {filtered.map((r, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "50px 88px 1fr 72px 72px 110px 88px",
            padding: "9px 20px", gap: 10, alignItems: "center",
            borderBottom: `1px solid ${T.ruleL}`,
            background: i % 2 === 1 ? T.off : T.white,
            borderLeft: `3px solid ${statusColor(r.s)}`,
          }}>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: T.ink3 }}>{r.level}</div>
            <div>
              <span style={{ fontFamily: mono, fontSize: "0.57rem", fontWeight: 500, padding: "2px 7px", borderRadius: 999, border: `1px solid ${statusBorder(r.s)}`, color: statusColor(r.s), background: statusBg(r.s), whiteSpace: "nowrap" }}>{r.status}</span>
            </div>
            <div style={{ fontSize: "0.73rem", fontWeight: 600, color: T.ink }}>{r.desc}</div>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: statusColor(r.s) }}>{r.actual}</div>
            <div style={{ fontFamily: mono, fontSize: "0.69rem", color: T.ink3 }}>{r.target}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ flex: 1, height: 3, background: T.ruleL }}>
                <div style={{ height: "100%", background: statusColor(r.impactS), width: r.impact === "High" ? "100%" : "55%", opacity: 0.7 }} />
              </div>
              <span style={{ fontFamily: mono, fontSize: "0.58rem", color: T.ink3, whiteSpace: "nowrap" }}>{r.impact}</span>
            </div>
            <div>
              <span style={{ fontFamily: mono, fontSize: "0.57rem", fontWeight: 500, padding: "2px 7px", borderRadius: 999, border: `1px solid ${T.rule}`, color: T.ink2, background: T.off, whiteSpace: "nowrap" }}>{r.owner}</span>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────── */
export default function App() {
  return (
    <div style={{ background: T.canvas, minHeight: "100vh", padding: 20, fontFamily: sans, fontSize: 13, lineHeight: 1.4 }}>
      <Dashboard title="OTIF Network View Mock-up" />
      <Dashboard title="OTIF Network View DDL Slicers" channelDDL orderTypeDDL periodDDL />
      <SiteDetailStandalone />
      <SiteDetailDDLStandalone />
      <DiagnosticLadderStandalone />
      <DiagnosticLadderDDLStandalone />
      <DiagnosticLadderDetailStandalone />
      <DiagnosticLadderDetailDDLStandalone />
      <ControlTowerStandalone />
      <ControlTowerDDLStandalone />
      <ExceptionGridStandalone />
      <ExceptionGridDDLStandalone />
    </div>
  );
}
