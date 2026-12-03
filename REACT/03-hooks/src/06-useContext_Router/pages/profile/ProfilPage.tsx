import React, { use } from 'react'
import { Button } from '../../../components/ui/button'
import { UserContext } from '../../context/user.context'
import { Link } from 'react-router';

export const ProfilPage = () => {

  const { user, logout } = use(UserContext);

  return (

    <div className='flex flex-col min-h-max items-center justify-center'>
      <h1>Profile</h1>
      <p> {JSON.stringify(user, null, 2)}</p>
      <Button
        onClick={logout}
        variant="destructive">
        Logout
      </Button>
      <Link to='/'>
        <Button variant="link" className="text-white"> return to main</Button>
      </Link>
    </div>
  )
}
