import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
type TestSubmitContextType = {
  isSubmitted: boolean;
  setIsSubmitted: (value: boolean) => void;
};

const TestSubmitContext = createContext<TestSubmitContextType | undefined>(
  undefined
);

export const TestSubmitProvider = ({ children }: { children: ReactNode }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <TestSubmitContext.Provider value={{ isSubmitted, setIsSubmitted }}>
      {children}
    </TestSubmitContext.Provider>
  );
};

export const useTestSubmit = () => {
  const context = useContext(TestSubmitContext);
  if (!context) {
    throw new Error("useTestSubmit must be used within a TestSubmitProvider");
  }
  return context;
};
