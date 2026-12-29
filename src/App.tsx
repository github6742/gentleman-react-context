import "./App.css";
import { Button, ColorRed } from "./comoponents/Button/Button";
import { GlobalProvider } from "./context/global.context";

function App() {
  // const submit = () => {
  //   console.log("submitte");
  // };

  const handleClick = () => {
    console.log("clickkk");
  };
  const dimeHola = () => {
    alert("hola");
  };

  return (
    <GlobalProvider>
      <ColorRed>
        <Button parentMethod={dimeHola}>MyBotonRojo</Button>
      </ColorRed>
      <Button parentMethod={handleClick}> my boton normal </Button>

      {/* <AppForm>
      <button type="submit" onClick={submit}></button>
      </AppForm> */}
    </GlobalProvider>
  );
}

export default App;
