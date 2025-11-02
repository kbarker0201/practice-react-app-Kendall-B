import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProfileContainer from './components/ProfileContainer'

function App() {

  return (
    <>
      <div>
        <h1>Profile Card:</h1>
        <ProfileContainer/>
      </div>
    </>
  )
}

export default App
