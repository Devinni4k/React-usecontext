//importamos useContext para acceder al context
import { useContext } from "react";

//importamos context
import { DataContext } from "../context/DataContext";

function Factor() {

    //obtener el factor y la funcion para modificarlo
    const { factor, setFactor } = useContext(DataContext);

    return (
        <div>
            <h2> Configuracion de Precios </h2>

            <input
                type="number"
                value={factor}
                onChange={(e) => setFactor(Number(e.target.value))}
            />
        </div>
    );
}

export default Factor;