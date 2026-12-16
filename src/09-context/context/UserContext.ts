import { createContext } from "react";

export interface User {
  id: number;
  name: string;
  email: string;
}

interface UserContextValue {
  user?: User | null;
  setUser: (user: User) => void;
}

export const UserContext = createContext<UserContextValue>({
  setUser: () => {},
});
