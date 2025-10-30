import { WINNER_COMBOS } from "../constants";

export const checkWinnerFrom = (boardToCheck) => {
  //revisamos todas las combinaciones ganadoras
  //para ver si x u o gano
  for (const combo of WINNER_COMBOS) {
    const [a, b, c] = combo;
    if (
      boardToCheck[a] && //si existe algo en la posicion a
      boardToCheck[a] === boardToCheck[b] && //si la posicion a y b son iguales
      boardToCheck[a] === boardToCheck[c] //si la posicion a y c son iguales
    ) {
      return boardToCheck[a]; // X u O
    }
  }
  //si no hay ganador
  return null;
};
