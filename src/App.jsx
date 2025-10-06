import React from 'react'
import {Routes,Route} from 'react-router-dom'

import Main from './pages/Main.jsx'

function App() {
  return (
    <div className='w-screen min-h-screen'>
      <Routes>
        <Route path='/*' element={<Main/>}/>
      </Routes>
    </div>
  )
}

export default App