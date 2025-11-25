import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'

function App() {

  return (
    <>
      <Navbar />
      <main className='min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 font-primary '>
        <Outlet />
      </main>
      <footer className='bg-gray-800 text-white py-8 mt-auto'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <p className='text-center font-secondary'>© 2024 BookStore. All rights reserved.</p>
        </div>
      </footer>    </>
  )
}

export default App
