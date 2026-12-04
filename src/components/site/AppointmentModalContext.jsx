import { AppointmentModalContext } from "./appointmentModalState";

export function AppointmentModalProvider({ value, children }) {
  return (
    <AppointmentModalContext.Provider value={value}>{children}</AppointmentModalContext.Provider>
  );
}
