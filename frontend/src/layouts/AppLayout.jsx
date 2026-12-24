import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function AppLayout() {
 return (
 <div className="min-h-screen bg-slate-50 md:flex">
 <Sidebar />
 <div className="flex min-w-0 flex-1 flex-col">
 <Navbar />
 <main className="flex-1 p-5 md:p-8">
 <Outlet />
 </main>
 <footer className="border-t border-slate-200 bg-white px-5 py-4 text-center text-sm text-slate-600 md:px-8">
 Name: Anuj Kumar Kushwaha <span className="mx-2">|</span> Roll No: 2500320100243
 </footer>
 </div>
 </div>
 );
}
export default AppLayout;
