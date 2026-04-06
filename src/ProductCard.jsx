import "./ProductCard.css";
import {useState , useEffect} from "react";

function ProductCard({title,price,imageUrl,description}){
    const [quantity,setQuantity] = useState(1);
    const [totalPrice,setTotalPrice] = useState(price);

    useEffect(()=>{
        setTotalPrice(price*quantity);
    },[quantity])

    return (
        <div class="main-container">
        <img src={imageUrl} alt={title} className="product-image" />
        <h2 className="product-title">{title}</h2>
        <p className="product-price ">Price:₹{price}</p>
        <p className="product-des">{description}</p>
     
          <div>

            <button onClick={()=> {
                setQuantity(quantity-1);
            }}>-</button>
            {quantity}
            <button onClick={()=> {
                setQuantity(quantity+1);
            }}>+</button>
          </div>
          <p>Total Price:{totalPrice}</p>

        </div>

        
    );
}
export default ProductCard;