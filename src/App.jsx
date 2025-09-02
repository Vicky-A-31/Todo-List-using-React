import { createContext, useState } from 'react'
import Header from './Components/Header';
import Content from './Components/Content';
import Footer from './Components/Footer';

export  const UserContext = createContext();

function App() {

  const [username, setUsername] = useState("Vignesh A");
  
  return (
    <>
      <UserContext.Provider value={ username }>
        <Header />
        <Content />
        <Footer />
      </UserContext.Provider>
    </>
  )
}

export default App
