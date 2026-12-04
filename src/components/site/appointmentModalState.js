import { createContext, useContext } from "react";

export const AppointmentModalContext = createContext(null);

export function useAppointmentModal() {
  const context = useContext(AppointmentModalContext);

  if (!context) {
    throw new Error("useAppointmentModal must be used within AppointmentModalProvider.");
  }

  return context;
}
