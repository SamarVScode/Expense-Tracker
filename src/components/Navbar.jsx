// Pill-shaped floating bottom nav — Dashboard | Add Expense | Theme
// Matches the structure of the original HTML/CSS/JS version (minus logout)

const DashboardIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

const AddIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

export default function Navbar({ activePage, setActivePage }) {
  const tabs = [
    { id: "dashboard", label: "Dashboard",   Icon: DashboardIcon },
    { id: "add",       label: "Add Expense", Icon: AddIcon },
  ];

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {tabs.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`nav-btn ${activePage === id ? "active" : ""}`}
          onClick={() => setActivePage(id)}
          aria-label={label}
          aria-current={activePage === id ? "page" : undefined}
        >
          <Icon />
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
