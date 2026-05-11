import { Outlet } from "react-router-dom";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
function AppLayout() {
return (
<div className="min-h-screen bg-gray-50 flex">
<Sidebar />
<div className="flex-1 flex flex-col">
<Header />

<main className="flex-1 p-8 overflow-y-auto">
<Outlet />
</main>
</div>
</div>
);
}
export default AppLayout;