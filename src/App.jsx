import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Booking from './pages/Booking'
import Admin from './pages/Admin'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/booking/:id' element={<Booking />} />
      <Route path='/admin' element={<Admin />} />
    </Routes>
  )
}

export default App
