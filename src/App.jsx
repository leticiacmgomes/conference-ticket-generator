import { useState } from 'react'

import { Header } from './components/ui/Header'
import { FormPage } from './pages/FormPage'
import { TicketPage } from './pages/TicketPage'

import './App.css'

function App() {

  const [isFormValid, setIsFormValid] = useState(false)
  const [userInfo, setUserInfo] = useState({
    fullName: '',
    email: '',
    username: '',
    avatar: ''
  })

  return (
    <div className="App">
      <Header />
      {!isFormValid ?
        <FormPage
          userInfo={userInfo}
          setUserInfo={setUserInfo}
          setIsFormValid={setIsFormValid}
        /> :
        <TicketPage 
          userInfo={userInfo}
        />
      }
    </div>
  )
}

export default App
