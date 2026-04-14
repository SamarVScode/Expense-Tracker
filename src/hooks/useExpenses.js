import { useState, useEffect } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";

export function useExpenses(user) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setExpenses([]);
      return;
    }
    const ref = collection(db, "users", user.uid, "expenses");
    const q = query(ref, orderBy("date", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setExpenses(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, [user?.uid]);

  const addExpense = async (expense) => {
    if (!user) return;
    setLoading(true);
    try {
      const ref = collection(db, "users", user.uid, "expenses");
      await addDoc(ref, expense);
    } finally {
      setLoading(false);
    }
  };

  const deleteExpense = async (id) => {
    if (!user) return;
    setLoading(true);
    try {
      const ref = collection(db, "users", user.uid, "expenses");
      await deleteDoc(doc(ref, id));
    } finally {
      setLoading(false);
    }
  };

  return { expenses, loading, addExpense, deleteExpense };
}
