

import What from './images/whatsapp.jpg'
import What2 from './images/parotta1.jpg'
import What3 from './images/meals1.jpg'
import What4 from './images/fried1.jpg'
import What5 from './images/noodles1.jpg'
import What6 from './images/curd1.jpg'
import What7 from './images/chapati1.jpg'
import What8 from './images/grill1.jpg'
import What9 from './images/tandoori1.jpg'
import What0 from './images/fish1.jpg'







function FoodSample(){
    return(
        
            <div id='food-content'>
              
                <h2 id='food-opitons'>Order our best food options</h2>
                  <div className='container'>
                    <div className='container-item'>
                <img src={What} alt="" className='options'/>
                <p>biriyani</p>
                </div>
                 <div className='container-item'>
                <img src={What2} alt="" className='options'/>
                <p>parotta</p>
                </div>
                 <div className='container-item'>
                <img src={What3} alt="" className='options'/>
                <p>meals</p>
                </div>
                 <div className='container-item'>
                <img src={What4} alt="" className='options'/>
                <p>fried rice</p>
                </div>
                 <div className='container-item'>
                <img src={What5} alt="" className='options'/>
                <p>noodels</p>
                </div>
                 <div className='container-item'>
                <img src={What6} alt="" className='options'/>
                <p>curd rice</p>
                </div>
                 <div className='container-item'>
                <img src={What7} alt="" className='options'/>
                <p>chapati</p>
                </div>
                 <div className='container-item'>
                <img src={What8} alt="" className='options'/>
                <p>grill</p>
                </div>
                 <div className='container-item'>
                <img src={What9} alt="" className='options'/>
                <p>tandoori</p>
                </div>
                 <div className='container-item'>
                <img src={What0} alt="" className='options'/>
                <p>fish</p>
                </div>
               </div>
               
              


            </div>
            
    
        
        
    )
}
export default FoodSample