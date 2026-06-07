import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Books from "@/pages/Books";
import Records from "@/pages/Records";
import Stats from "@/pages/Stats";
import MonthlyReport from "@/pages/MonthlyReport";
import YearlyReport from "@/pages/YearlyReport";
import { useStore } from "@/store/useStore";

function AppRoutes() {
  const init = useStore((state) => state.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/records" element={<Records />} />
        <Route path="/stats" element={<Stats />} />
      </Route>
      <Route path="/report/monthly" element={<MonthlyReport />} />
      <Route path="/report/yearly" element={<YearlyReport />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
