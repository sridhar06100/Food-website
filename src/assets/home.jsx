import Logo from './images/logo.png'
import { FaSearch } from 'react-icons/fa'
import Image from './images/foodimg.png'

function Home(){
    return(
        
        
        <header>    
        
        <div className="home-page">
            <img src={Logo} alt="" id='logo-image'/>
            <h2 id='heading'>Eat Express</h2>
            <p id='para'>Order your favorite dishes with Eat Express! <br />fast delivery anytime you want!</p>
            <div>
            <input type="text" id='location' placeholder='enter your delivery location'/>
            
            
            <input type="text" id='hotel' placeholder='search for restaurant ,items '/>
             </div>
            <img src={Image} alt="" id='food-img' />
            
        </div>
        </header>
        
    )
}
export default Home