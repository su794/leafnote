import './App.css'
import Sidebar from './components/Sidebar'
import Home from './components/Home'
import { Route, Routes } from 'react-router'
import About from './components/About'

function App() {

  return (
    <>
      <div>
        <Sidebar />
      </div>
      {/* https://reactrouter.com/start/declarative/routing */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}

export default App
