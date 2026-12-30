import "./App.css";
import { Modal } from "./comoponents";
// import { ModalContext } from "./comoponents/Modal/ModalContext";
import { useModalContext } from "./comoponents/Modal/ModalContext";
//import { PhoneBook } from "./comoponents/UseCallback/PhoneBook";
//import { BookReader } from "./comoponents";
//import { FocusInput } from "./comoponents/UseRef/FocusInput";
//import { ShoppinCart } from "./comoponents/UseMemo/ShoppinCart";
function App() {
  const { setState } = useModalContext();

  const openModal = () => {
    setState(true);
  };
  return (
    <>
      {/* <BookReader />
      <FocusInput /> */}
      {/* <ShoppinCart /> */}
      {/* <PhoneBook /> */}
      <Modal>
        <div>
          <h2>hola evzoda</h2>
          <h3>te quiero</h3>
        </div>
      </Modal>
      <button onClick={openModal}>Abrete Sesamo</button>
    </>
  );
}

export default App;
