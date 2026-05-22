
import './App.css';
import { Button } from "react-bootstrap"

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Read from './componets/Read';
import Update from './componets/Update';
import Create from './componets/Create';
import MovieList from './componets/MovieList';

function App() {
  return (
    <Router>

      <div style={{  marginTop: "5%", margin: "80px auto" }}>
        <Routes>
          {/* <Route path="/Create" element={<Create />} />
          <Route path="/" element={<Read />} />
          <Route path="/Update" element={<Update />} /> */}
          <Route path='/'  element={<MovieList/>} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;
