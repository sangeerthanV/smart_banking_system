import React, { createContext, useContext, useState } from "react";
import { mockCustomers } from "@/data/mockData.js";

const CustomerContext = createContext({
  customers: [],
  addCustomer: (customer) => {},
  updateCustomer: (customer) => {},
  setCustomers: (customers) => {}
});

export const CustomerProvider = ({ children }) => {
  const [customers, setCustomers] = useState(mockCustomers);

  const addCustomer = (customer) => {
    setCustomers((prev) => [...prev, customer]);
  };

  const updateCustomer = (customer) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === customer.id ? customer : c))
    );
  };

  return (
    <CustomerContext.Provider value={{ customers, addCustomer, updateCustomer, setCustomers }}>
      {children}
    </CustomerContext.Provider>
  );
};

export const useCustomerContext = () => {
  const context = useContext(CustomerContext);
  if (!context) throw new Error("useCustomerContext must be used within CustomerProvider");
  return context;
};
