import "./App.css";
import { Modal } from "./comoponents";
import { EffectExample } from "./comoponents/ErrorBoundaryExamples/EffectExample";
import UndefinedExample from "./comoponents/ErrorBoundaryExamples/UndefinedExample";
// import { ModalContext } from "./comoponents/Modal/ModalContext";
import { useModalContext } from "./comoponents/Modal/ModalContext";
import ErrorBoundary from "./ErrorBoundary";
//import { PhoneBook } from "./comoponents/UseCallback/PhoneBook";
//import { BookReader } from "./comoponents";
//import { FocusInput } from "./comoponents/UseRef/FocusInput";
//import { ShoppinCart } from "./comoponents/UseMemo/ShoppinCart";
function App() {
  const { setState } = useModalContext();

  const openModal = () => {
    setState(true);
  };
  // return (
  //   <>
  //     {/* <BookReader />
  //     <FocusInput /> */}export
  //     {/* <ShoppinCart /> */}
  //     {/* <PhoneBook /> */}
  //     <Modal>
  //       <div>
  //         <h2>hola evzoda</h2>
  //         <h3>te quiero</h3>
  //       </div>
  //     </Modal>
  //     <button onClick={openModal}>Abrete Sesamo</button>
  //   </>
  // );
  // return (
  //   <>
  //     <Modal>
  //       <h2>holaaa</h2>
  //       <h3>ssss</h3>
  //     </Modal>
  //     <button onClick={openModal}>Abrir</button>
  //   </>
  // );

  return (
    <>
      {/* <UndefinedExample /> */}
      <EffectExample></EffectExample>
    </>
  );
}

export default App;
