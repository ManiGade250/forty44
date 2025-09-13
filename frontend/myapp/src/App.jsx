import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import UserDetail from './components/UserDetail';

function App() {
    return (
        <Router>
            <Navbar />
            <div className="container">
                <Routes>
                    <Route path="/" element={<UserList />} />
                    <Route path="/add" element={<UserForm />} />
                    <Route path="/edit/:id" element={<UserForm />} />
                    <Route path="/view/:id" element={<UserDetail />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
