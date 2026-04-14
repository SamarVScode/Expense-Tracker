import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useToast } from "../hooks/useToast";

export default function Header({ user, toggleTheme, theme }) {
  const toast = useToast();

  const handleSignOut = async () => {
    if (!window.confirm("Sign out?")) return;
    try {
      await signOut(auth);
      toast("Signed out successfully");
    } catch {
      toast("Failed to sign out", "error");
    }
  };

  return (
    <header className="app-header">
      <div className="app-header-inner">
        {/* Brand */}
        <div className="app-header-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <span className="brand-name">
            Expense<span className="brand-accent">Tracker</span>
          </span>
        </div>

        {/* Right: theme + logout + avatar */}
        <div className="app-header-actions">
          {/* Theme toggle in header */}
          <button
            className="header-icon-btn"
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Logout */}
          <button
            className="header-icon-btn header-logout-btn"
            onClick={handleSignOut}
            title="Sign out"
            aria-label="Sign out"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>

          {/* Avatar */}
          <div className="header-avatar" title={user?.displayName || user?.email || "User"}>
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || "avatar"}
                referrerPolicy="no-referrer"
              />
            ) : (
              <span>
                {(user?.displayName || user?.email || "?")
                  .split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
