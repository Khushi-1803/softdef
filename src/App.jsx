import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Banner from './components/Banner'
import Bbanner from './components/Bbanner'
import Mcomponent from './components/Mcomponent'
import Sbanner from './components/Sbanner'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='bg-white min-h-screen'>
      <Navbar />
      <main className='mt-5 flex gap-6'>
        <Sidebar />
        <div className='w-full  flex-1 space-y-6 mr-4'>
          <Banner />
          <Sbanner />
          <Mcomponent />
          <Bbanner />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App