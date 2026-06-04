//hook para acceder al context
import { useContext } from "react";

//importamos el context
import { DataContext } from "../context/DataContext";

function Product({ product }) {

    //obtenemos el factor desde el context
    const { factor } = useContext(DataContext);
    
    //Obtenemos las funciones para manejar el modal
    const {
        setSelectedProduct,
        setIsModalOpen
    } = useContext(DataContext);

    //calculamos el precio multiplicado
    const finalPrice = product.price * factor;

    //Cuando el usuario haga click
    const handleClick = () => {

        //Guardamos el producto seleccionado
        setSelectedProduct(product);

        //Abrimos el modal
        setIsModalOpen(true);

        console.log("Producto seleccionado:", product.title);
    };

    return (
        <div
            className="product-card"
            onClick={handleClick}
        >
            <img
                src={product.image}
                alt={product.title}
                width="100"
            />

            <h3>{product.title}</h3>

            <p>
                Precio: ${finalPrice.toFixed(2)}
            </p>

            <hr />
        </div>
    );
}
export default Product;