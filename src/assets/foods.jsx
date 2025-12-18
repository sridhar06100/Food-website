


function Food(props){
    return(
        
        
        <div className=" menu-item">
            <img src={props.image} alt="" />
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <button>Order Here</button>    
        </div> 
           
    )
}
export default Food