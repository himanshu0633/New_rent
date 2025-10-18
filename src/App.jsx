import './App.css';
import { Routes, Route } from 'react-router-dom';

import { Home } from './pages/home';
import Contact from './pages/Contact';
import About from './pages/About';
import Listing from './pages/Listing';
import Login from './pages/Login';
import Properties from './pages/Properties';
import PropertyDetail from './components/PropertyDetails';
import NewProperty from './components/NewProperty';

function App() {
  return (
    <>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/listing" element={<Listing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:id" element={<PropertyDetail />} />
        <Route path="/new-property" element={<NewProperty />} />
      </Routes>
    </>
  );
}

export default App;
