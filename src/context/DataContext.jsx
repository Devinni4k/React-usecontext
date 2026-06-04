//aqui vive el context de react
//guardara: factor , producto seleccionado , estado del modal

//Importamos las herramientas necesarias de React
import { createContext, useState } from "react";

//creamos el contexto
export const DataContext = createContext();

//creamos el provider que compartira los datos
export function DataProvider({ children }) {

    //Factor multiplicador del precio
    const [factor, setFactor] = useState(1);

    //Producto seleccionado
    const [selectedProduct, setSelectedProduct] = useState(null);

    //Estado para abrir/cerrar modal
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <DataContext.Provider
            value={{
                factor,
                setFactor,

                selectedProduct,
                setSelectedProduct,

                isModalOpen,
                setIsModalOpen
            }}
        >
            {children}
        </DataContext.Provider>
    );
}