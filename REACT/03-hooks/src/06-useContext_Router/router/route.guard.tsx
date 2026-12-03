import React, { use } from 'react'
import { UserContext } from '../context/user.context'
import { Navigate } from 'react-router'

interface Props {
    element: React.ReactNode
}

export default function RouteGuard({ element }: Props) {
    const { isLoggedIn } = use(UserContext)
    if (isLoggedIn === 'checking') {
        return <div> Loading </div>
    }
    if (isLoggedIn === 'logged') {
        return
        element
    }
    return <Navigate to="/login"></Navigate>    
}
