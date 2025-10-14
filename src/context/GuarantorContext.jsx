import React, { createContext, useContext, useState } from "react";
import { mockGuarantors } from "@/data/mockData.js";

const GuarantorContext = createContext({
  guarantors: [],
  addGuarantor: (guarantor) => {},
  updateGuarantor: (guarantor) => {},
  setGuarantors: (guarantors) => {}
});

export const GuarantorProvider = ({ children }) => {
  const [guarantors, setGuarantors] = useState(mockGuarantors);

  const addGuarantor = (guarantor) => {
    setGuarantors((prev) => [...prev, guarantor]);
  };

  const updateGuarantor = (guarantor) => {
    setGuarantors((prev) =>
      prev.map((g) => (g.id === guarantor.id ? guarantor : g))
    );
  };

  return (
    <GuarantorContext.Provider value={{ guarantors, addGuarantor, updateGuarantor, setGuarantors }}>
      {children}
    </GuarantorContext.Provider>
  );
};

export const useGuarantorContext = () => {
  const context = useContext(GuarantorContext);
  if (!context) throw new Error("useGuarantorContext must be used within GuarantorProvider");
  return context;
};
