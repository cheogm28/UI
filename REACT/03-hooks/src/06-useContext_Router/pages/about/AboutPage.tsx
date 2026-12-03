import React, { use } from 'react'
import { Link } from 'react-router'
import { Button } from '../../../components/ui/button'
import { UserContext } from '../../context/user.context'

export const AboutPage = () => {

  const {isLoggedIn} = use(UserContext);

  return (
    <div className='flex flex-col items-center text-center justify-center'>
      <h1 className='text-3xl'> about Page</h1>
      <div className='flex flex-col'>
        {
          isLoggedIn == 'logged' && <Button variant="link" className="text-white"><Link to="/profile">Profile</Link></Button>

        }
        <Button variant="link" className="text-white"><Link to="/login">Login</Link></Button>
      </div>
    </div>
  )
}
