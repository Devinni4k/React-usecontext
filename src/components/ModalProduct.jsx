//hook para acceder al context
import { useContext } from "react";

//Importamos el context
import { DataContext } from "../context/DataContext";

function ModalProduct() {

  const {
    isModalOpen,
    setIsModalOpen,
    selectedProduct,
    factor
  } = useContext(DataContext);

  //si el modal esta cerrado o no hay producto seleccionado
  //no mostramos nada
  if (!isModalOpen || !selectedProduct) {
      return null;
  }

  //Precio con factor multiplicador
  const finalPrice = selectedProduct.price * factor;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",

        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          width: "500px",
          borderRadius: "10px"
        }}
      >


        <h2>{selectedProduct.title}</h2>

        <img
          src={selectedProduct.image}
          alt={selectedProduct.title}
          width="200"
        />

        <p>
          {selectedProduct.description}
        </p>

        <h3>
          Precio: ${finalPrice.toFixed(2)}
        </h3>

                <button
          className="modal-button"
          onClick={() => setIsModalOpen(false)}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}

export default ModalProduct;