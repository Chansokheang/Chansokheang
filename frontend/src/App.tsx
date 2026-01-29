import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Toast from "./components/Toast";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import BookNew from "./pages/BookNew";
import BookDetailPage from "./pages/BookDetailPage";
import Borrowers from "./pages/Borrowers";
import Lending from "./pages/Lending";
import Settings from "./pages/Settings";

const App = () => {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/new" element={<BookNew />} />
          <Route path="/books/:id" element={<BookDetailPage />} />
          <Route path="/borrowers" element={<Borrowers />} />
          <Route path="/lending" element={<Lending />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
      <Toast />
    </>
  );
};

export default App;
