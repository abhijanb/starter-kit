import { Provider } from "react-redux";
import { Toaster } from "sonner";
import { store } from "@/store/store";

export function AppProvider({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <Provider store={store}>
                {children}
                <Toaster />
            </Provider>
        </div>
    );
}
