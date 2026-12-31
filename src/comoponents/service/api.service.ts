const BASE_URL = "https://rickandmortyapi.com/api"
import axios from "axios"
import type { Character, UseApiCall } from "../models"
import { loadAbort } from "../utilities"

export const getCharacter = (id: number): UseApiCall<Character> => {
  const controller = loadAbort();
  return { call: axios.get<Character>( `${BASE_URL}/characters/${id}`,{signal: controller.signal}), 
  controller
}
}

export const newCharacter = (character: Character): UseApiCall<null> => {
  const controller = loadAbort();
  return {
    call: axios.post<null>( `${BASE_URL}/characters`, character,{signal: controller.signal}), 
    controller
  }
}

// import { Character, UseApiCall } from "@/models"
// import { loadAbort } from "../utilities"
// //import type { initAxios } from "./axios.service"

// export const getCharacter = (id: number): UseApiCall<Character> => {
//   const controller = loadAbort();

//   return {
//     call: axios.get<Character>(`${BASE_URL}/character/${id}`, { signal: controller.signal }),
//     controller
//   };
// }

// export const newCharacter = (character: Character): UseApiCall<null> => {
//   const controller = loadAbort();

//   return {
//     call: axios.post<null>(`${BASE_URL}/characters`, character, { signal: controller.signal }),
//     controller
//   }
// }
