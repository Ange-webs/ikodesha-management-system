import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import PropertyTypePage from "./pages/PropertyTypePage";
import ZonePage from "./pages/ZonePage";
import TenantPage from "./pages/TenantPage";
import NotFoundPage from "./pages/NotFoundPage";


function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="property-types" element={<PropertyTypePage />} />
                <Route path="zones" element={<ZonePage />} />
                <Route path="tenants" element={<TenantPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );

}
export default App;