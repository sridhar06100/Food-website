import Restaurant1 from './images/restaurant images/res1.png'
import Restaurant2 from './images/restaurant images/res2.png'
import Restaurant3 from './images/restaurant images/res3.png'
import Restaurant4 from './images/restaurant images/res4.png'
import Restaurant5 from './images/restaurant images/res5.png'
import Restaurant6 from './images/restaurant images/res6.png'





function Rest(){
    return(
        <div className="rest-container">  
        <h2>Discover best restaurants on Dineout</h2>
        <div className="rest-content">
            
            <div className="rest-item">
                <img src={Restaurant1} alt="" />
                <h3>dakshin delight</h3>
                    <p className='rest-menu'>south & north indian</p>
                <p className='rest-city'>chompet,chennai</p>
            </div>
             <div className="rest-item">
                <img src={Restaurant2} alt="" />
                <h3>the chettinad table</h3>
                    <p className='rest-menu'>chettinadu,andhra</p>
                <p className='rest-city'>pallavaram,chennai</p>
            </div>
             <div className="rest-item">
                <img src={Restaurant3} alt="" />
                <h3>bamboo bites</h3>
                    <p className='rest-menu'>chinese,malaysian</p>
                <p className='rest-city'>gundy,chennai</p>
            </div>
             <div className="rest-item">
                <img src={Restaurant4} alt="" />
                <h3>the rusty spoon</h3>
                    <p className='rest-menu'>italian,mexican</p>
                <p className='rest-city'>saidpet,chennai</p>
            </div>
            <div className="rest-item">
                <img src={Restaurant5} alt="" />
                <h3>kung fu kitchen</h3>
                    <p className='rest-menu'>kerala</p>
                <p className='rest-city'>adyar,chennai</p>
            </div>
            <div className="rest-item">
                <img src={Restaurant6} alt="" />
                <h3>punjabi zaika house</h3>
                    <p className='rest-menu'>bengali,punjabi</p>
                <p className='rest-city'>velachery,chennai</p>
            </div>
            </div> 
            
          
        </div>
        
    )
}
export default Rest