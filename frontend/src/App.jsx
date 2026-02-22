import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ReleaseList from './components/ReleaseList';
import ReleaseDetail from './components/ReleaseDetail';

function App() {
    return (
        <BrowserRouter>
            <div className="layout">
                <header className="header">
                    <h1>ReleaseCheck</h1>
                    <p>Your all-in-one release checklist tool</p>
                </header>
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<ReleaseList />} />
                        <Route path="/releases/:id" element={<ReleaseDetail />} />
                        <Route path="/releases/new" element={<ReleaseDetail isNew={true} />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
