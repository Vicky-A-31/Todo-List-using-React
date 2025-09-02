import { useContext } from 'react'
import { UserContext } from '../App';

const Header = () => {
  const name = useContext(UserContext);

  return (
    <>
    <header>
        <h2>Todo App <span style={{backgroundColor : "rgb(225, 11, 11)", padding: "4px 11px", borderRadius : "50%"}}> {name.slice(0,1)} </span></h2>
    </header>
    </>
  )
}

export default Header