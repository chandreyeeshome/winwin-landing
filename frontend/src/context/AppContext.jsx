import { createContext, useState } from "react";

export const AppContext = createContext();

export default function AppProvider({ children }) {
  const [selectedTopic, setSelectedTopic] = useState("");

  return (
    <AppContext.Provider value={{ selectedTopic, setSelectedTopic }}>
      {children}
    </AppContext.Provider>
  );
}