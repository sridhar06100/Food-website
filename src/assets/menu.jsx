import BB from './images/biriyani.jpg'
import MM from './images/meals.jpg'
import FF from './images/fried.jpg'
import NN from './images/noodles.jpg'
import CH from './images/chapati.jpg'
import CR from './images/curd.jpg'
import PA from './images/parotta.png'
import GR from './images/grill.jpg'
import TA from './images/tandoori.jpg'
import FI from './images/fish.jpg'
import Food from './foods'
import POP from './images/pop.jpg'
import MS from './images/muttan.jpg'




function FoodList(){
    const foodlist=[
        {
            name:' Chicken Biriyani - $150',
            price:'Tasty of Royalty',
            image:BB
        },
         {
            name:' Chicken Fried Rice - $120',
            price:'Spicy Fried Treat ',
            image:FF
        },
         {
            name:' Chicken Noodles - $120',
            price:'Noodle Magic',
            image:NN
        },
         {
            name:' Veg-Meals - $110',
            price:'Frech Hot Meals',
            image:MM
        },
         {
            name:'Curd Rice - $60',
            price:'Creamy Curd Bilss',
            image:CR
        },
         {
            name:'Chapati(2pc) - $ 40',
            price:'Soft Wheat Bilss',
            image:CH
            
        }, 
        {
            name:'Fish Fry - $100',
            price:'Crispy Fish Delight',
            image:FI
        },
         {
            name:'Parotta(2pc) - $50',
            price:'Parotta Vibes Only',
            image:PA
        },
         {
            name:'Tandoori(full) - $400',
            price:'Smoky Tandoori Bilss',
            image:TA
        },
         {
            name:'Grill Chicken(full) - $450',
            price:'Fire Kissed Chicken',
            image:GR
        },
        {
            name:'Chicken pop(4pc) - $100',
            price:'Hot Lollipop magic',
            image:POP
        },
        {
            name:'Muttan Sukka - $180',
            price:'Masala Sukka Treat',
            image:MS,
        },
    ]
    const Foods =foodlist.map((foods, index) =><Food key={index} name={foods.name} price={foods.price} image={foods.image}/>
);
return(
    <>
     {Foods}
    </>
)
}
export default FoodList






