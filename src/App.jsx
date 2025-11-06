import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import LifeCyclePage from './pages/LifeCyclePage';
import TodoPage from './pages/TodoPage';
import PlusPage from './pages/PlusPage';
import MinusPage from './pages/MinusPage';



export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Home */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/life-cycle" element={<LifeCyclePage />} />
                <Route path="/todo" element={<TodoPage />} />
                <Route path="/plus" element={<PlusPage />} />
                <Route path="/minus" element={<MinusPage />} />
            </Routes>
        </BrowserRouter>
    )
}


