import { useState } from "react";
import About from './About';
import Home from './Home';
import Create from './Create';
import BlogDetails from "./BlogDetails";
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import './App.css';


function App() {

  const [blogs, setBlogs] = useState([]);

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-logo">
				  <Link to="/">MyApp</Link>
			  </div>
        <NavLink 
          to="/" 
          end
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Home
        </NavLink>
        {" | "}
        <NavLink 
          to="/create" 
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Create
        </NavLink>
        {" | "}
        <NavLink 
          to="/blogdetails" 
          end
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          Blog Details
        </NavLink>
        {" | "}
        <NavLink 
          to="/about" 
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          About
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create setBlogs={setBlogs}/>} />
        <Route path="/about" element={<About />} />
        <Route path="/blogdetails" element={<BlogDetails blogs={blogs}/>} /> 
      </Routes>
    </div>
  );
}

export default App;
