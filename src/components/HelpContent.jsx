import { createContext, useContext, useState } from "react";

const HelpContext = createContext();

export function HelpProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <HelpContext.Provider value={{ searchQuery, setSearchQuery }}>
      {children}
    </HelpContext.Provider>
  );
}

export function useHelp() {
  return useContext(HelpContext);
}