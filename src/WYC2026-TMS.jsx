import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   WYC 2026 · World Yogasana Championship
   Tournament Management System — Rich Cultural Theme
   Ahmedabad · June 4–8, 2026
   ───────────────────────────────────────────────────────────── */

// ── Mandala SVG Pattern Component ──
const MandalaSVG = ({ size = 200, opacity = 0.06, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    className={className}
    style={{ opacity }}
  >
    {[0, 30, 60, 90, 120, 150].map((r) => (
      <g key={r} transform={`rotate(${r} 100 100)`}>
        <ellipse
          cx="100"
          cy="50"
          rx="28"
          ry="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <ellipse
          cx="100"
          cy="50"
          rx="14"
          ry="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
      </g>
    ))}
    <circle
      cx="100"
      cy="100"
      r="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    />
    <circle
      cx="100"
      cy="100"
      r="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <circle
        key={a}
        cx={100 + 18 * Math.cos((a * Math.PI) / 180)}
        cy={100 + 18 * Math.sin((a * Math.PI) / 180)}
        r="2.5"
        fill="currentColor"
        opacity="0.4"
      />
    ))}
  </svg>
);

// ── Lotus SVG Icon ──
const LotusIcon = ({ size = 32, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 52c0 0-8-8-8-20s8-20 8-20 8 8 8 20-8 20-8 20z"
      fill={color}
      opacity="0.3"
    />
    <path
      d="M32 52c0 0-18-6-20-22 6 4 14 6 20 6s14-2 20-6c-2 16-20 22-20 22z"
      fill={color}
      opacity="0.5"
    />
    <path
      d="M32 52c0 0-26-2-28-18 8 2 18 4 28 4s20-2 28-4c-2 16-28 18-28 18z"
      fill={color}
      opacity="0.25"
    />
  </svg>
);

// ── Yoga Pose Silhouettes ──
const YogaPose = ({ pose = 1, size = 80 }) => {
  const poses = {
    1: "M40 15a8 8 0 100-16 8 8 0 000 16zm-5 4l-12 20 6 3 8-12 8 12 6-3-12-20h-4zm-10 28l-8 18h8l6-14 6 14h8l-8-18",
    2: "M40 15a8 8 0 100-16 8 8 0 000 16zm0 4c-4 0-6 2-6 6v16h-14l2 6h12v14h12V47h12l2-6H46V25c0-4-2-6-6-6z",
    3: "M40 15a8 8 0 100-16 8 8 0 000 16zm-12 8l-6 24h8l4-16 6 10 6-10 4 16h8l-6-24c-2-6-4-8-10-8s-8 2-10 8z",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 80 70" fill="currentColor" opacity="0.15">
      <path d={poses[pose] || poses[1]} />
    </svg>
  );
};

// ── Data ──
const ROLES = ["Public", "Delegation Manager", "Judge Panel", "Admin"];

const SCHEDULE_DATA = [
  { day: "June 4", label: "Day 1", events: ["Opening Ceremony", "Technical Meeting", "Draw of Lots"], status: "completed" },
  { day: "June 5", label: "Day 2", events: ["Traditional Yogasana — Prelims", "Artistic Yogasana — Prelims", "Free Flow — Prelims"], status: "completed" },
  { day: "June 6", label: "Day 3", events: ["Traditional Yogasana — Semi Finals", "Artistic Yogasana — Semi Finals", "Rhythmic Pairs — Prelims"], status: "live" },
  { day: "June 7", label: "Day 4", events: ["All Categories — Finals", "Rhythmic Pairs — Finals", "Medal Ceremonies"], status: "upcoming" },
  { day: "June 8", label: "Day 5", events: ["Grand Finals — All Categories", "Closing & Medal Ceremony", "Cultural Programme"], status: "upcoming" },
];

const MEDAL_TABLE = [
  { rank: 1, country: "India", flag: "🇮🇳", gold: 8, silver: 5, bronze: 4 },
  { rank: 2, country: "Japan", flag: "🇯🇵", gold: 5, silver: 6, bronze: 3 },
  { rank: 3, country: "Brazil", flag: "🇧🇷", gold: 3, silver: 2, bronze: 5 },
  { rank: 4, country: "USA", flag: "🇺🇸", gold: 2, silver: 4, bronze: 3 },
  { rank: 5, country: "Thailand", flag: "🇹🇭", gold: 2, silver: 1, bronze: 4 },
  { rank: 6, country: "Indonesia", flag: "🇮🇩", gold: 1, silver: 3, bronze: 2 },
  { rank: 7, country: "Nepal", flag: "🇳🇵", gold: 1, silver: 2, bronze: 3 },
  { rank: 8, country: "China", flag: "🇨🇳", gold: 1, silver: 1, bronze: 2 },
];

const LIVE_RESULTS = [
  { event: "Traditional Yogasana — Semi Final", athlete: "Priya Sharma", country: "🇮🇳 India", score: 9.45, rank: 1, status: "Final Score" },
  { event: "Traditional Yogasana — Semi Final", athlete: "Yuki Tanaka", country: "🇯🇵 Japan", score: 9.32, rank: 2, status: "Final Score" },
  { event: "Artistic Yogasana — Semi Final", athlete: "Carlos Mendes", country: "🇧🇷 Brazil", score: 9.28, rank: 1, status: "Performing" },
  { event: "Rhythmic Pairs — Prelims", athlete: "Kim & Park", country: "🇰🇷 Korea", score: null, rank: null, status: "On Deck" },
];

const ADMIN_MODULES = [
  { icon: "⚙️", label: "Tournament Setup", desc: "Events, categories, rules", count: 12 },
  { icon: "🏛️", label: "Delegations", desc: "Countries & teams", count: 48 },
  { icon: "🧘", label: "Entries", desc: "Athletes & registrations", count: 312 },
  { icon: "📅", label: "Schedule", desc: "Sessions & venues", count: 24 },
  { icon: "🎯", label: "Live Operations", desc: "Real-time management", count: null },
  { icon: "📊", label: "Scoring", desc: "Judge panels & criteria", count: 8 },
  { icon: "🏅", label: "Results & Medals", desc: "Rankings & ceremonies", count: 156 },
  { icon: "📋", label: "Protests", desc: "Disputes & appeals", count: 3 },
  { icon: "📈", label: "Reports", desc: "Analytics & exports", count: null },
  { icon: "👥", label: "Users", desc: "Roles & permissions", count: 64 },
];

const DELEGATION_ATHLETES = [
  { name: "Priya Sharma", category: "Traditional", status: "Confirmed", events: 3 },
  { name: "Arjun Patel", category: "Artistic", status: "Confirmed", events: 2 },
  { name: "Meera Nair", category: "Free Flow", status: "Pending", events: 1 },
  { name: "Ravi Kumar", category: "Rhythmic Pairs", status: "Confirmed", events: 2 },
  { name: "Anita Desai", category: "Traditional", status: "Medical Hold", events: 3 },
];

// ── Main App ──
export default function WYC2026TMS() {
  const [role, setRole] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => { setActiveTab(0); setSidebarOpen(false); }, [role]);

  const tabs = [
    ["Schedule", "Live Results", "Medal Table", "Event Info"],
    ["My Athletes", "Entries", "Protests", "Documents"],
    ["Assigned Events", "Live Scoring", "Score History"],
    ["Dashboard", "Delegations", "Entries", "Schedule", "Live Ops", "Scoring", "Results", "Protests", "Reports", "Users"],
  ][role];

  return (
    <div style={styles.root}>
      <style>{globalCSS}</style>

      {/* ── Background Mandalas ── */}
      <div style={styles.bgMandala1}><MandalaSVG size={500} opacity={0.03} /></div>
      <div style={styles.bgMandala2}><MandalaSVG size={350} opacity={0.025} /></div>
      <div style={styles.bgMandala3}><MandalaSVG size={600} opacity={0.02} /></div>

      {/* ── Top Cultural Border ── */}
      <div style={styles.culturalBorder} />

      {/* ── Header ── */}
      <header style={styles.header} className={loaded ? "fade-in" : ""}>
        <div style={styles.headerInner}>
          <div style={styles.headerLeft}>
            <button style={styles.menuBtn} onClick={() => setSidebarOpen(!sidebarOpen)}>
              <span style={styles.menuIcon}>☰</span>
            </button>
            <div style={styles.logoArea}>
              <div style={styles.logoMandala}>
                <MandalaSVG size={44} opacity={0.6} />
                <div style={styles.logoOm}>🙏</div>
              </div>
              <div>
                <h1 style={styles.title}>
                  <span style={styles.titleWYC}>WYC</span>
                  <span style={styles.titleYear}>2026</span>
                </h1>
                <p style={styles.subtitle}>World Yogasana Championship · TMS</p>
              </div>
            </div>
          </div>

          <div style={styles.headerCenter}>
            <div style={styles.eventBadge}>
              <LotusIcon size={18} color="#C17817" />
              <span style={styles.eventLocation}>Ahmedabad, India</span>
              <span style={styles.eventDivider}>·</span>
              <span style={styles.eventDate}>June 4–8, 2026</span>
            </div>
          </div>

          <div style={styles.headerRight}>
            <div style={styles.liveClock}>
              <span style={styles.liveIndicator} />
              <span style={styles.clockText}>{currentTime.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}</span>
              <span style={styles.clockLabel}>IST</span>
            </div>
            <div style={styles.roleSelector}>
              <button style={styles.roleBtn} onClick={() => setShowRoleMenu(!showRoleMenu)}>
                <span style={styles.roleBtnIcon}>{["🌐", "🏛️", "⚖️", "🔑"][role]}</span>
                <span style={styles.roleBtnText}>{ROLES[role]}</span>
                <span style={styles.roleBtnArrow}>▾</span>
              </button>
              {showRoleMenu && (
                <div style={styles.roleDropdown} className="slide-down">
                  <div style={styles.roleDropdownTitle}>View As</div>
                  {ROLES.map((r, i) => (
                    <button key={i} style={{ ...styles.roleOption, ...(i === role ? styles.roleOptionActive : {}) }} onClick={() => { setRole(i); setShowRoleMenu(false); }}>
                      <span>{["🌐", "🏛️", "⚖️", "🔑"][i]}</span>
                      <span>{r}</span>
                      {i === role && <span style={styles.roleCheck}>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── Navigation Tabs ── */}
      <nav style={styles.nav} className={loaded ? "fade-in-delayed" : ""}>
        <div style={styles.navInner}>
          {tabs.map((tab, i) => (
            <button
              key={tab}
              style={{ ...styles.navTab, ...(i === activeTab ? styles.navTabActive : {}) }}
              onClick={() => setActiveTab(i)}
            >
              {tab}
              {i === activeTab && <div style={styles.navTabUnderline} className="tab-underline" />}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Mobile Sidebar ── */}
      {sidebarOpen && <div style={styles.sidebarOverlay} onClick={() => setSidebarOpen(false)} />}
      <div style={{ ...styles.sidebar, ...(sidebarOpen ? styles.sidebarOpen : {}) }}>
        <div style={styles.sidebarHeader}>
          <LotusIcon size={28} color="#C17817" />
          <span style={styles.sidebarTitle}>WYC 2026</span>
          <button style={styles.sidebarClose} onClick={() => setSidebarOpen(false)}>✕</button>
        </div>
        <div style={styles.sidebarNav}>
          {tabs.map((tab, i) => (
            <button key={tab} style={{ ...styles.sidebarItem, ...(i === activeTab ? styles.sidebarItemActive : {}) }} onClick={() => { setActiveTab(i); setSidebarOpen(false); }}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ── Main Content ── */}
      <main style={styles.main} className={loaded ? "fade-in-delayed-2" : ""}>
        {role === 0 && activeTab === 0 && <ScheduleView />}
        {role === 0 && activeTab === 1 && <LiveResultsView />}
        {role === 0 && activeTab === 2 && <MedalTableView />}
        {role === 0 && activeTab === 3 && <EventInfoView />}
        {role === 1 && activeTab === 0 && <DelegationAthletesView />}
        {role === 1 && activeTab > 0 && <PlaceholderView title={tabs[activeTab]} role="Delegation Manager" />}
        {role === 2 && <PlaceholderView title={tabs[activeTab]} role="Judge Panel" />}
        {role === 3 && activeTab === 0 && <AdminDashboardView />}
        {role === 3 && activeTab > 0 && <PlaceholderView title={tabs[activeTab]} role="Admin" />}
      </main>

      {/* ── Footer ── */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={styles.footerLeft}>
            <LotusIcon size={20} color="#8B7355" />
            <span style={styles.footerText}>World Yogasana Championship 2026 · Tournament Management System</span>
          </div>
          <div style={styles.footerRight}>
            <span style={styles.footerCredit}>Powered by Yogasana Bharat</span>
          </div>
        </div>
        <div style={styles.footerBorder} />
      </footer>
    </div>
  );
}

// ── Schedule View ──
function ScheduleView() {
  return (
    <div>
      <SectionHeader title="Championship Schedule" subtitle="5 days of world-class yogasana competition" icon="📅" />
      <div style={styles.scheduleGrid}>
        {SCHEDULE_DATA.map((day, i) => (
          <div key={i} style={{ ...styles.scheduleCard, animationDelay: `${i * 0.08}s` }} className="card-enter">
            <div style={styles.scheduleCardHeader}>
              <div style={styles.scheduleDay}>
                <span style={styles.scheduleDayLabel}>{day.label}</span>
                <span style={styles.scheduleDayDate}>{day.day}</span>
              </div>
              <span style={{ ...styles.statusBadge, ...statusColors[day.status] }}>{day.status === "live" ? "● LIVE" : day.status === "completed" ? "✓ Done" : "Upcoming"}</span>
            </div>
            <div style={styles.scheduleCardDivider}>
              <MandalaSVG size={30} opacity={0.1} />
            </div>
            <ul style={styles.scheduleList}>
              {day.events.map((ev, j) => (
                <li key={j} style={styles.scheduleItem}>
                  <span style={styles.scheduleItemDot}>◆</span>
                  <span>{ev}</span>
                </li>
              ))}
            </ul>
            {day.status === "live" && <div style={styles.liveGlow} />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Live Results View ──
function LiveResultsView() {
  const [pulse, setPulse] = useState(true);
  useEffect(() => { const t = setInterval(() => setPulse(p => !p), 1500); return () => clearInterval(t); }, []);

  return (
    <div>
      <SectionHeader title="Live Results" subtitle="Real-time scores from the mat" icon="🎯" />
      <div style={styles.liveHeader}>
        <span style={{ ...styles.livePulse, opacity: pulse ? 1 : 0.4 }}>●</span>
        <span style={styles.liveLabel}>LIVE · Day 3 — Semi Finals in Progress</span>
      </div>
      <div style={styles.resultsGrid}>
        {LIVE_RESULTS.map((r, i) => (
          <div key={i} style={{ ...styles.resultCard, animationDelay: `${i * 0.1}s` }} className="card-enter">
            <div style={styles.resultCardTop}>
              <span style={styles.resultEvent}>{r.event}</span>
              <span style={{ ...styles.resultStatus, color: r.status === "Performing" ? "#D4A843" : r.status === "Final Score" ? "#5A8F5A" : "#8B7355" }}>{r.status}</span>
            </div>
            <div style={styles.resultMain}>
              <div style={styles.resultAthlete}>
                <span style={styles.resultName}>{r.athlete}</span>
                <span style={styles.resultCountry}>{r.country}</span>
              </div>
              {r.score && (
                <div style={styles.resultScoreBox}>
                  <span style={styles.resultScore}>{r.score.toFixed(2)}</span>
                  <span style={styles.resultRank}>#{r.rank}</span>
                </div>
              )}
              {!r.score && <div style={styles.resultPending}>Awaiting</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Medal Table View ──
function MedalTableView() {
  return (
    <div>
      <SectionHeader title="Medal Table" subtitle="Championship standings by nation" icon="🏅" />
      <div style={styles.tableWrapper}>
        <table style={styles.medalTable}>
          <thead>
            <tr>
              <th style={{ ...styles.th, width: 50 }}>#</th>
              <th style={{ ...styles.th, textAlign: "left" }}>Country</th>
              <th style={styles.th}>🥇</th>
              <th style={styles.th}>🥈</th>
              <th style={styles.th}>🥉</th>
              <th style={styles.th}>Total</th>
            </tr>
          </thead>
          <tbody>
            {MEDAL_TABLE.map((m, i) => (
              <tr key={i} style={{ ...styles.medalRow, animationDelay: `${i * 0.06}s` }} className="card-enter">
                <td style={styles.td}>
                  {m.rank <= 3 ? <span style={{ ...styles.rankMedal, background: ["", "#D4A843", "#A8A8A8", "#CD7F32"][m.rank] }}>{m.rank}</span> : m.rank}
                </td>
                <td style={{ ...styles.td, textAlign: "left", fontWeight: 600 }}>
                  <span style={styles.flag}>{m.flag}</span> {m.country}
                </td>
                <td style={{ ...styles.td, ...styles.goldCell }}>{m.gold}</td>
                <td style={{ ...styles.td, ...styles.silverCell }}>{m.silver}</td>
                <td style={{ ...styles.td, ...styles.bronzeCell }}>{m.bronze}</td>
                <td style={{ ...styles.td, fontWeight: 700 }}>{m.gold + m.silver + m.bronze}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Event Info View ──
function EventInfoView() {
  return (
    <div>
      <SectionHeader title="Event Information" subtitle="About the World Yogasana Championship 2026" icon="🧘" />
      <div style={styles.infoGrid}>
        <div style={styles.infoCard} className="card-enter">
          <div style={styles.infoCardIcon}>🏛️</div>
          <h3 style={styles.infoCardTitle}>Venue</h3>
          <p style={styles.infoCardText}>Sardar Patel Indoor Stadium, Ahmedabad, Gujarat, India</p>
        </div>
        <div style={{ ...styles.infoCard, animationDelay: "0.1s" }} className="card-enter">
          <div style={styles.infoCardIcon}>🌍</div>
          <h3 style={styles.infoCardTitle}>Participating Nations</h3>
          <p style={styles.infoCardText}>48 countries across 6 continents with 312+ registered athletes</p>
        </div>
        <div style={{ ...styles.infoCard, animationDelay: "0.2s" }} className="card-enter">
          <div style={styles.infoCardIcon}>🧘</div>
          <h3 style={styles.infoCardTitle}>Competition Categories</h3>
          <p style={styles.infoCardText}>Traditional Yogasana · Artistic Yogasana · Free Flow · Rhythmic Pairs</p>
        </div>
        <div style={{ ...styles.infoCard, animationDelay: "0.3s" }} className="card-enter">
          <div style={styles.infoCardIcon}>📜</div>
          <h3 style={styles.infoCardTitle}>Heritage</h3>
          <p style={styles.infoCardText}>Celebrating 5,000+ years of yogic tradition through competitive excellence and cultural preservation</p>
        </div>
      </div>
    </div>
  );
}

// ── Admin Dashboard View ──
function AdminDashboardView() {
  return (
    <div>
      <SectionHeader title="Admin Dashboard" subtitle="Tournament control center" icon="🔑" />
      <div style={styles.statsRow}>
        {[
          { label: "Nations", value: "48", icon: "🌍" },
          { label: "Athletes", value: "312", icon: "🧘" },
          { label: "Events", value: "24", icon: "📅" },
          { label: "Live Now", value: "3", icon: "🔴" },
        ].map((s, i) => (
          <div key={i} style={{ ...styles.statCard, animationDelay: `${i * 0.08}s` }} className="card-enter">
            <span style={styles.statIcon}>{s.icon}</span>
            <span style={styles.statValue}>{s.value}</span>
            <span style={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>
      <h3 style={styles.modulesTitle}>Management Modules</h3>
      <div style={styles.modulesGrid}>
        {ADMIN_MODULES.map((m, i) => (
          <button key={i} style={{ ...styles.moduleCard, animationDelay: `${i * 0.05}s` }} className="card-enter">
            <div style={styles.moduleTop}>
              <span style={styles.moduleIcon}>{m.icon}</span>
              {m.count !== null && <span style={styles.moduleBadge}>{m.count}</span>}
            </div>
            <span style={styles.moduleLabel}>{m.label}</span>
            <span style={styles.moduleDesc}>{m.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Delegation Athletes View ──
function DelegationAthletesView() {
  return (
    <div>
      <SectionHeader title="My Athletes" subtitle="🇮🇳 Indian Delegation — 5 registered athletes" icon="🏛️" />
      <div style={styles.tableWrapper}>
        <table style={styles.medalTable}>
          <thead>
            <tr>
              <th style={{ ...styles.th, textAlign: "left" }}>Athlete</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Events</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {DELEGATION_ATHLETES.map((a, i) => (
              <tr key={i} style={{ ...styles.medalRow, animationDelay: `${i * 0.06}s` }} className="card-enter">
                <td style={{ ...styles.td, textAlign: "left", fontWeight: 600 }}>{a.name}</td>
                <td style={styles.td}>{a.category}</td>
                <td style={styles.td}>{a.events}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.athleteStatus, ...athleteStatusColors[a.status] }}>{a.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Placeholder View ──
function PlaceholderView({ title, role }) {
  return (
    <div style={styles.placeholder}>
      <MandalaSVG size={120} opacity={0.08} />
      <h2 style={styles.placeholderTitle}>{title}</h2>
      <p style={styles.placeholderText}>{role} module — feature view in development</p>
    </div>
  );
}

// ── Section Header ──
function SectionHeader({ title, subtitle, icon }) {
  return (
    <div style={styles.sectionHeader}>
      <div style={styles.sectionHeaderLeft}>
        <span style={styles.sectionIcon}>{icon}</span>
        <div>
          <h2 style={styles.sectionTitle}>{title}</h2>
          <p style={styles.sectionSubtitle}>{subtitle}</p>
        </div>
      </div>
      <div style={styles.sectionDivider}>
        <div style={styles.sectionLine} />
        <MandalaSVG size={24} opacity={0.15} />
        <div style={styles.sectionLine} />
      </div>
    </div>
  );
}

// ── Status Colors ──
const statusColors = {
  completed: { background: "rgba(90,143,90,0.12)", color: "#5A8F5A", borderColor: "rgba(90,143,90,0.25)" },
  live: { background: "rgba(212,168,67,0.12)", color: "#C17817", borderColor: "rgba(212,168,67,0.3)" },
  upcoming: { background: "rgba(139,115,85,0.08)", color: "#8B7355", borderColor: "rgba(139,115,85,0.2)" },
};

const athleteStatusColors = {
  Confirmed: { background: "rgba(90,143,90,0.12)", color: "#5A8F5A" },
  Pending: { background: "rgba(212,168,67,0.12)", color: "#C17817" },
  "Medical Hold": { background: "rgba(180,80,80,0.12)", color: "#B45050" },
};

// ── Global CSS ──
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #FAF7F2;
    color: #2D2418;
    -webkit-font-smoothing: antialiased;
  }

  .fade-in { animation: fadeIn 0.6s ease-out forwards; }
  .fade-in-delayed { animation: fadeIn 0.6s 0.15s ease-out both; }
  .fade-in-delayed-2 { animation: fadeIn 0.6s 0.3s ease-out both; }
  .slide-down { animation: slideDown 0.25s ease-out; }
  .card-enter { animation: cardEnter 0.45s ease-out both; }
  .tab-underline { animation: expandWidth 0.3s ease-out; }

  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes cardEnter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes expandWidth { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes pulseLive { 0%, 100% { box-shadow: 0 0 0 0 rgba(212,168,67,0.3); } 50% { box-shadow: 0 0 0 8px rgba(212,168,67,0); } }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(139,115,85,0.2); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(139,115,85,0.35); }

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
  }
`;

// ── Styles ──
const styles = {
  root: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #FAF7F2 0%, #F5F0E8 40%, #EDE6D9 100%)",
    position: "relative",
    overflow: "hidden",
  },
  bgMandala1: { position: "fixed", top: -100, right: -100, color: "#C17817", pointerEvents: "none", zIndex: 0 },
  bgMandala2: { position: "fixed", bottom: -50, left: -80, color: "#8B7355", pointerEvents: "none", zIndex: 0 },
  bgMandala3: { position: "fixed", top: "40%", left: "50%", transform: "translate(-50%,-50%)", color: "#C17817", pointerEvents: "none", zIndex: 0 },
  culturalBorder: {
    height: 4,
    background: "linear-gradient(90deg, #8B5E3C 0%, #C17817 20%, #D4A843 40%, #E8C96A 50%, #D4A843 60%, #C17817 80%, #8B5E3C 100%)",
    position: "relative",
    zIndex: 10,
  },

  // Header
  header: {
    background: "rgba(45,36,24,0.97)",
    backdropFilter: "blur(20px)",
    padding: "0 24px",
    position: "sticky",
    top: 0,
    zIndex: 100,
    borderBottom: "1px solid rgba(193,120,23,0.2)",
  },
  headerInner: {
    maxWidth: 1400,
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 68,
    gap: 16,
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 12 },
  menuBtn: {
    background: "none",
    border: "none",
    color: "#D4A843",
    cursor: "pointer",
    padding: 8,
    display: "none",
    fontSize: 20,
  },
  menuIcon: { fontSize: 20 },
  logoArea: { display: "flex", alignItems: "center", gap: 12 },
  logoMandala: { position: "relative", width: 44, height: 44, color: "#D4A843", display: "flex", alignItems: "center", justifyContent: "center" },
  logoOm: { position: "absolute", fontSize: 18 },
  title: { display: "flex", alignItems: "baseline", gap: 6, lineHeight: 1 },
  titleWYC: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 26, color: "#D4A843", letterSpacing: "0.04em" },
  titleYear: { fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, color: "rgba(212,168,67,0.6)", letterSpacing: "0.08em" },
  subtitle: { fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(250,247,242,0.45)", letterSpacing: "0.06em", marginTop: 2 },

  headerCenter: { flex: 1, display: "flex", justifyContent: "center" },
  eventBadge: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 16px",
    background: "rgba(193,120,23,0.08)",
    border: "1px solid rgba(193,120,23,0.15)",
    borderRadius: 20,
  },
  eventLocation: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: 14, color: "#D4A843" },
  eventDivider: { color: "rgba(212,168,67,0.3)", fontSize: 14 },
  eventDate: { fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(250,247,242,0.5)" },

  headerRight: { display: "flex", alignItems: "center", gap: 16 },
  liveClock: { display: "flex", alignItems: "center", gap: 6 },
  liveIndicator: { width: 6, height: 6, borderRadius: "50%", background: "#5A8F5A", animation: "pulseLive 2s infinite" },
  clockText: { fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: "rgba(250,247,242,0.7)", fontVariantNumeric: "tabular-nums" },
  clockLabel: { fontSize: 10, color: "rgba(250,247,242,0.35)", letterSpacing: "0.06em" },

  roleSelector: { position: "relative" },
  roleBtn: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "7px 14px",
    background: "rgba(193,120,23,0.1)",
    border: "1px solid rgba(193,120,23,0.2)",
    borderRadius: 8,
    cursor: "pointer",
    color: "#FAF7F2",
    fontSize: 13,
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    transition: "all 0.2s",
  },
  roleBtnIcon: { fontSize: 15 },
  roleBtnText: {},
  roleBtnArrow: { fontSize: 10, opacity: 0.5, marginLeft: 2 },
  roleDropdown: {
    position: "absolute",
    top: "calc(100% + 8px)",
    right: 0,
    background: "rgba(45,36,24,0.98)",
    border: "1px solid rgba(193,120,23,0.2)",
    borderRadius: 12,
    padding: 6,
    minWidth: 200,
    backdropFilter: "blur(20px)",
    boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
    zIndex: 200,
  },
  roleDropdownTitle: { padding: "8px 12px 6px", fontSize: 11, color: "rgba(250,247,242,0.4)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 },
  roleOption: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    padding: "10px 12px",
    background: "none",
    border: "none",
    color: "rgba(250,247,242,0.8)",
    fontSize: 14,
    fontFamily: "'DM Sans', sans-serif",
    cursor: "pointer",
    borderRadius: 8,
    transition: "all 0.15s",
  },
  roleOptionActive: { background: "rgba(193,120,23,0.15)", color: "#D4A843" },
  roleCheck: { marginLeft: "auto", color: "#D4A843", fontSize: 14 },

  // Nav
  nav: {
    background: "rgba(45,36,24,0.6)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(139,115,85,0.12)",
    padding: "0 24px",
    position: "sticky",
    top: 68,
    zIndex: 90,
  },
  navInner: {
    maxWidth: 1400,
    margin: "0 auto",
    display: "flex",
    gap: 0,
    overflowX: "auto",
  },
  navTab: {
    padding: "12px 20px",
    background: "none",
    border: "none",
    color: "rgba(250,247,242,0.5)",
    fontSize: 13,
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    cursor: "pointer",
    position: "relative",
    whiteSpace: "nowrap",
    transition: "color 0.2s",
    letterSpacing: "0.01em",
  },
  navTabActive: { color: "#D4A843", fontWeight: 600 },
  navTabUnderline: {
    position: "absolute",
    bottom: 0,
    left: 16,
    right: 16,
    height: 2,
    background: "linear-gradient(90deg, transparent, #D4A843, transparent)",
    borderRadius: 1,
  },

  // Sidebar
  sidebarOverlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 150 },
  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    width: 280,
    background: "rgba(45,36,24,0.98)",
    backdropFilter: "blur(20px)",
    zIndex: 160,
    transform: "translateX(-100%)",
    transition: "transform 0.3s ease",
    padding: 24,
  },
  sidebarOpen: { transform: "translateX(0)" },
  sidebarHeader: { display: "flex", alignItems: "center", gap: 10, marginBottom: 32 },
  sidebarTitle: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 22, color: "#D4A843", flex: 1 },
  sidebarClose: { background: "none", border: "none", color: "rgba(250,247,242,0.5)", fontSize: 18, cursor: "pointer" },
  sidebarNav: { display: "flex", flexDirection: "column", gap: 4 },
  sidebarItem: {
    padding: "12px 16px",
    background: "none",
    border: "none",
    color: "rgba(250,247,242,0.6)",
    fontSize: 15,
    fontFamily: "'DM Sans', sans-serif",
    cursor: "pointer",
    borderRadius: 8,
    textAlign: "left",
    transition: "all 0.15s",
  },
  sidebarItemActive: { background: "rgba(193,120,23,0.12)", color: "#D4A843", fontWeight: 600 },

  // Main
  main: {
    maxWidth: 1400,
    margin: "0 auto",
    padding: "32px 24px",
    position: "relative",
    zIndex: 1,
    minHeight: "calc(100vh - 250px)",
  },

  // Section Header
  sectionHeader: { marginBottom: 28 },
  sectionHeaderLeft: { display: "flex", alignItems: "center", gap: 12, marginBottom: 12 },
  sectionIcon: { fontSize: 24 },
  sectionTitle: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 28, color: "#2D2418", lineHeight: 1.2 },
  sectionSubtitle: { fontSize: 13, color: "#8B7355", marginTop: 2 },
  sectionDivider: { display: "flex", alignItems: "center", gap: 12, color: "#C17817" },
  sectionLine: { flex: 1, height: 1, background: "linear-gradient(90deg, rgba(193,120,23,0.2), rgba(193,120,23,0.05))" },

  // Schedule
  scheduleGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260, 1fr))", gap: 16 },
  scheduleCard: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    borderRadius: 14,
    padding: 20,
    border: "1px solid rgba(193,120,23,0.1)",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.25s",
    cursor: "default",
  },
  scheduleCardHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 },
  scheduleDay: { display: "flex", flexDirection: "column" },
  scheduleDayLabel: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 20, color: "#2D2418" },
  scheduleDayDate: { fontSize: 12, color: "#8B7355", fontWeight: 500 },
  statusBadge: { padding: "4px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600, letterSpacing: "0.03em", border: "1px solid" },
  scheduleCardDivider: { display: "flex", justifyContent: "center", margin: "8px 0", color: "#C17817" },
  scheduleList: { listStyle: "none", display: "flex", flexDirection: "column", gap: 8 },
  scheduleItem: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#4A3D2E" },
  scheduleItemDot: { color: "#C17817", fontSize: 8 },
  liveGlow: { position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #C17817, #D4A843, #C17817)", animation: "pulseLive 2s infinite" },

  // Live Results
  liveHeader: { display: "flex", alignItems: "center", gap: 10, marginBottom: 20, padding: "10px 16px", background: "rgba(193,120,23,0.06)", borderRadius: 10, border: "1px solid rgba(193,120,23,0.1)" },
  livePulse: { color: "#D4A843", fontSize: 16, transition: "opacity 0.5s" },
  liveLabel: { fontSize: 13, fontWeight: 600, color: "#C17817", letterSpacing: "0.03em" },
  resultsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 },
  resultCard: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    borderRadius: 14,
    padding: 18,
    border: "1px solid rgba(193,120,23,0.1)",
    transition: "all 0.25s",
  },
  resultCardTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  resultEvent: { fontSize: 11, color: "#8B7355", fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase" },
  resultStatus: { fontSize: 12, fontWeight: 700, letterSpacing: "0.03em" },
  resultMain: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  resultAthlete: { display: "flex", flexDirection: "column", gap: 2 },
  resultName: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 18, color: "#2D2418" },
  resultCountry: { fontSize: 12, color: "#8B7355" },
  resultScoreBox: { display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 14px", background: "rgba(193,120,23,0.08)", borderRadius: 10, border: "1px solid rgba(193,120,23,0.12)" },
  resultScore: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 26, color: "#C17817" },
  resultRank: { fontSize: 11, color: "#8B7355", fontWeight: 600 },
  resultPending: { padding: "8px 14px", background: "rgba(139,115,85,0.06)", borderRadius: 10, fontSize: 12, color: "#8B7355", fontStyle: "italic" },

  // Medal Table
  tableWrapper: { overflowX: "auto", borderRadius: 14, border: "1px solid rgba(193,120,23,0.1)", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)" },
  medalTable: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: {
    padding: "14px 16px",
    textAlign: "center",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    fontSize: 12,
    color: "#8B7355",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    borderBottom: "1px solid rgba(193,120,23,0.1)",
    background: "rgba(193,120,23,0.03)",
  },
  td: { padding: "12px 16px", textAlign: "center", borderBottom: "1px solid rgba(193,120,23,0.06)" },
  medalRow: { transition: "background 0.15s" },
  rankMedal: { display: "inline-flex", width: 26, height: 26, borderRadius: "50%", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 12 },
  flag: { marginRight: 8, fontSize: 18 },
  goldCell: { color: "#C17817", fontWeight: 700 },
  silverCell: { color: "#8B8B8B" },
  bronzeCell: { color: "#A0704A" },

  // Info Grid
  infoGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 },
  infoCard: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    borderRadius: 14,
    padding: 24,
    border: "1px solid rgba(193,120,23,0.1)",
    textAlign: "center",
    transition: "all 0.25s",
  },
  infoCardIcon: { fontSize: 36, marginBottom: 12 },
  infoCardTitle: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 18, color: "#2D2418", marginBottom: 8 },
  infoCardText: { fontSize: 13, color: "#6B5B48", lineHeight: 1.6 },

  // Admin
  statsRow: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 14, marginBottom: 32 },
  statCard: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    borderRadius: 12,
    padding: "18px 16px",
    border: "1px solid rgba(193,120,23,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    textAlign: "center",
  },
  statIcon: { fontSize: 22 },
  statValue: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 32, color: "#C17817" },
  statLabel: { fontSize: 12, color: "#8B7355", fontWeight: 500 },
  modulesTitle: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 20, color: "#2D2418", marginBottom: 16 },
  modulesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 12 },
  moduleCard: {
    background: "rgba(255,255,255,0.6)",
    backdropFilter: "blur(10px)",
    borderRadius: 12,
    padding: 16,
    border: "1px solid rgba(193,120,23,0.08)",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    flexDirection: "column",
    gap: 6,
    textAlign: "left",
    fontFamily: "'DM Sans', sans-serif",
  },
  moduleTop: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  moduleIcon: { fontSize: 24 },
  moduleBadge: { background: "rgba(193,120,23,0.1)", color: "#C17817", padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 600 },
  moduleLabel: { fontWeight: 600, fontSize: 14, color: "#2D2418" },
  moduleDesc: { fontSize: 11, color: "#8B7355" },

  // Athlete status
  athleteStatus: { padding: "4px 10px", borderRadius: 10, fontSize: 12, fontWeight: 600 },

  // Placeholder
  placeholder: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 20px", color: "#C17817", textAlign: "center" },
  placeholderTitle: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 28, color: "#2D2418", marginTop: 16 },
  placeholderText: { fontSize: 14, color: "#8B7355", marginTop: 8 },

  // Footer
  footer: { marginTop: 40, padding: "0 24px", position: "relative", zIndex: 1 },
  footerInner: { maxWidth: 1400, margin: "0 auto", padding: "20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 },
  footerLeft: { display: "flex", alignItems: "center", gap: 8 },
  footerText: { fontSize: 12, color: "#8B7355" },
  footerRight: {},
  footerCredit: { fontSize: 11, color: "rgba(139,115,85,0.6)", letterSpacing: "0.04em" },
  footerBorder: { height: 3, background: "linear-gradient(90deg, transparent, rgba(193,120,23,0.2), rgba(212,168,67,0.3), rgba(193,120,23,0.2), transparent)", borderRadius: 2 },
};
