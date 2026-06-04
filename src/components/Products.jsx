//hooks de react
import { useEffect, useState } from "react";

//Componente que renderiza cada producto
import Product from "./Product";

function Products() {

    //Estado para guardar los productos obtenidos del API
    const [products, setProducts] = useState([]);

    //Se ejecuta una sola vez cuando carga el componente
    useEffect(() => {

        //Consume la Api
        fetch("https://fakestoreapi.com/products")
            .then(response => response.json())
            .then (data => {
                setProducts(data);
            })
            .catch(error => {
                console.error("Error al obtener productos:", error);
            });
    }, []);
    
    return (
        <>
            <h2>Productos disponibles</h2>
            
            <div className="products-container">
                {
                    products.length > 0 ? (
                        products.map(product => (
                            <Product
                                key={product.id}
                                product={product}
                            />
                        ))
                    ) : (
                        <p>Cargando productos...</p>
                    )
                }
            </div>    
        </>
    );
}

export default Products;