"use client";

import { Provider } from "react-redux";
// Import the store from the root of your package
import { store } from "@repo/store"; 
import { SessionProvider } from "next-auth/react";

export const Providers = ({ children }: { children: React.ReactNode }) => {
    
    
    return
    <Provider store={store}>
        <SessionProvider>

        {children};
        </SessionProvider>
    </Provider>
    
};