import "./App.css";
import { getCharacter } from "./comoponents/service/api.service";
import { useEffect, useState } from "react";
import { emptyCharacter, type Character } from "./comoponents/models";
import { useApi } from "./comoponents/hooks/useApi";

function App() {
  // const [data, setData] = useState<Character>(emptyCharacter);

  // const fetchMorty = async () => {
  //   const result = await getCharacter(1);
  //   setData(result.data);
  // };

  // useEffect(() => {
  //   fetchMorty();
  // }, []);

  const { loading, error, data, fetch } = useApi<Character>(getCharacter(1));
  return <>{JSON.stringify(data)}</>;
}

export default App;
