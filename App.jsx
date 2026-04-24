import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";

import AdminDashboard from "./pages/AdminDashboard";
import Ambulance from "./pages/Ambulance";
import Emergency from "./pages/Emergency";
import AmbulanceMap from "./pages/AmbulanceMap";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <Layout>
              <AdminDashboard />
            </Layout>
          }
        />

        <Route
          path="/ambulance"
          element={
            <Layout>
              <Ambulance />
            </Layout>
          }
        />

        <Route
          path="/emergency"
          element={
            <Layout>
              <Emergency />
            </Layout>
          }
        />

        <Route
          path="/map"
          element={
            <Layout>
              <AmbulanceMap />
            </Layout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}