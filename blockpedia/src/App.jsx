import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import ListPage from "./pages/ListPage";
import DetailPage from "./pages/DetailPage";
import InventoryPage from "./pages/InventoryPage";
import QuizPage from "./pages/QuizPage";
import NotFoundPage from "./pages/NotFoundPage";
import { CATEGORY_LIST } from "./data/categories";

/** All routes of the wiki. Every page is shown inside the shared Layout (navbar + footer). */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        {/* One listing page and one detail page per category: /mobs, /mobs/:id, /blocks, ... */}
        {CATEGORY_LIST.map((category) => (
          <Route key={category.key} path={category.key}>
            <Route index element={<ListPage category={category} />} />
            <Route path=":id" element={<DetailPage category={category} />} />
          </Route>
        ))}

        <Route path="inventory" element={<InventoryPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
