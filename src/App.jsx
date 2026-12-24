import { useState, lazy, Suspense } from 'react';
import SideBar from './components/SideBar';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer';

const Dashboard = lazy(() => import('./pages/Dashboard'));

function App() {
    const [isSideBarOpen, setIsSideBarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#176B64] transition-colors  text-white duration-300">

            <SideBar
                isOpen={isSideBarOpen}
                onClose={() => setIsSideBarOpen(false)}
            />

            <div className="min-w-0">

                <Navbar
                    onMenuClick={() => setIsSideBarOpen(true)}
                />

                <Suspense fallback={
                    <div className="p-8 text-[#82938F]">
                        Loading Dashboard...
                    </div>
                }>
                    <Dashboard />
                </Suspense>

                <Footer />

            </div>
        </div>
    );
}

export default App;