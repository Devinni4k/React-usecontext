import "./App.css";

//importa el provider del context
import { DataProvider } from "./context/DataContext";

//importamos los componentes
import ModalProduct from "./components/ModalProduct";
import Factor from "./components/Factor";
import Products from "./components/Products";

function App() {
  return (
    <DataProvider>
        <ModalProduct />
        <Factor />
        <Products />
    </DataProvider>
  );
}
export default App;