import { createContext, useContext, useRef } from "react";
import type { RefObject } from "react";
type NavigationContextType = {
  resultsRef: RefObject<HTMLDivElement | null>;
  teachersRef: RefObject<HTMLDivElement | null>;
  serviceRef: RefObject<HTMLDivElement | null>;
};

export const NavigationContext = createContext<NavigationContextType | null>(
  null
);

export const NavigationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const resultsRef = useRef<HTMLDivElement>(null);
  const teachersRef = useRef<HTMLDivElement>(null);
  const serviceRef = useRef<HTMLDivElement>(null);

  return (
    <NavigationContext.Provider value={{ resultsRef, teachersRef, serviceRef }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const ctx = useContext(NavigationContext);
  if (!ctx)
    throw new Error("useNavigation must be used within NavigationProvider");
  return ctx;
};
