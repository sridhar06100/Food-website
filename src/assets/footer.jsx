import loGo from './images/logo.png'
import Insta from './images/social images/instagram.webp'
import Link from './images/social images/linkedin.webp'
import FaceBook from './images/social images/facebook.webp'




function Footer (){
    return(
        <footer>
           <div className='foot-container'>
            <div className='foot-content'>
                <img src={loGo} alt="" />
                <h2>Eat Express</h2>
                <p>© 2025 Eat Express Limited</p>
            </div>
            <div className='food-content'>
                <h4>Company</h4>
                <a href="#">About Us</a>
                <a href="#">Team</a>
                <a href="#">careers</a>
                <a href="#">Eat Express Dineout</a>


            </div>
 <div className='food-content'>
                <h4>Contact Us</h4>
                <a href="#">Help & support</a>
                <a href="#">Partner with Us</a>
                <a href="#">Ride wiht Us</a>

            </div>
             <div className='food-content'>
                <h4>Available In :</h4>
                <a href="#">Bangalore</a>
                <a href="#">Chennai</a>
                <a href="#">Delhi</a>
                <a href="#">Mumbai</a>
                <a href="#">Pune</a>


            </div>
             <div className='food-content'>
                <h4>Social Links</h4>
                <img src={Insta} alt="" />
                <img src={Link} alt="" />
                <img src={FaceBook} alt="" />
                
                

            </div>
           </div>
           <hr />

        </footer>
       
        
    )
}
export default Footer