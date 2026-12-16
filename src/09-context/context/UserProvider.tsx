import { useState, type ReactNode } from "react";
import { UserContext, type User } from "./UserContext";

// const user = {
//     id: 123,
//     name: 'Marcelo Fuentes',
//     email: 'marcelo@gmail.com'
// }

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>();

  return (
    <UserContext value={{ user, setUser }}>
      {children}
    </UserContext>
  );
};
