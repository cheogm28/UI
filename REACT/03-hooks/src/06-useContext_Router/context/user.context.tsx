import React, { createContext, useContext, useState } from 'react'
import { users, type User } from '../data/users.mock';


type LoggedStatus = 'logged' | 'checking' | 'out';

interface userContext {
    isLoggedIn: LoggedStatus,
    user: User | null

    login: (id: number) => boolean,
    logout: () => void
}

export const UserContext = createContext<userContext>({} as userContext);

export default function UserProvider({ children }: any) {
    const [isLoggedIn, setIsLoggedIn] = useState<LoggedStatus>('out');
    const [user, setUser] = useState<User | null>(null);

    const handleLogin = (userId: number) => {
        const user = users.find((user) => user.id == userId);

        if (user) {
            setUser(user);
            setIsLoggedIn('logged');
            return true
        }
        setUser(null);
        setIsLoggedIn('out');
        return false;
    }

    const handleLogout = () => {
        console.log("logout");
        setUser(null);
        setIsLoggedIn('out');
    }

    return (<UserContext value={{
        isLoggedIn: isLoggedIn,
        user: user,

        login: handleLogin,
        logout: handleLogout
    }
    }>
        {children}
    </UserContext>);
}
