"use client";
import { createContext, useState, useContext } from "react";

const ReservationContext = createContext();
const initalState = { from: undefined, to: undefined };
const ReservationProvider = ({ children }) => {
  const [range, setRange] = useState(initalState);
  const resetRange = () => {
    return setRange(initalState);
  };
  return (
    <ReservationContext.Provider value={{ range, setRange, resetRange }}>
      {children}
    </ReservationContext.Provider>
  );
};

function useReservation() {
  const context = useContext(ReservationContext);
  if (context === undefined)
    throw new Error("Context was used outside provider");
  return context;
}
export { useReservation, ReservationProvider };
