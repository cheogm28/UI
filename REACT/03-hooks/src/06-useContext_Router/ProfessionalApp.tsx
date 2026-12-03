import React from 'react'
import { AppRouter } from './router/app.ruter'
import { RouterProvider } from 'react-router'
import UserProvider from './context/user.context'

export default function ProfessionalApp() {
    return (
        <>
            <UserProvider>
                <div className='bg-grdient flex flex-col'>
                    <RouterProvider router={AppRouter} />
                </div>
            </UserProvider>
        </>
    )
}
