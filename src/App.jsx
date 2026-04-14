import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { useTheme } from "./hooks/useTheme";
import { useExpenses } from "./hooks/useExpenses";
import { ToastProvider } from "./hooks/useToast";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";

function AppShell() {
  const [user,       setUser]       = useState(undefined); // undefined = loading
  const [activePage, setActivePage] = useState("dashboard");
  const { theme, toggleTheme } = useTheme();
  const { expenses, loading, addExpense, deleteExpense } = useExpenses(user || null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u ?? null));
    return unsub;
  }, []);

  if (user === undefined) return <Loader />;
  if (!user) return <AuthPage />;

  return (
    <div className="app-shell">
      {/* Header: brand + theme toggle + logout + avatar */}
      <Header user={user} toggleTheme={toggleTheme} theme={theme} />

      <main className="app-main">
        {activePage === "dashboard" && (
          <Dashboard expenses={expenses} deleteExpense={deleteExpense} />
        )}
        {activePage === "add" && (
          <AddExpense
            expenses={expenses}
            addExpense={addExpense}
            deleteExpense={deleteExpense}
          />
        )}
      </main>

      {/* Nav: Dashboard | Add (pill shaped) */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {loading && <Loader overlay />}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppShell />
    </ToastProvider>
  );
}
