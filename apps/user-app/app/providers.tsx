"use client";

import { Provider } from "react-redux";
// Import the store from the root of your package
import { store } from "@repo/store"; 

export const Providers = ({ children }: { children: React.ReactNode }) => {
    return {children};
};