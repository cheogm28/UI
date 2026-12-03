
import React, { useContext, useState, type SubmitEventHandler } from 'react'
import { Input } from '../../../components/ui/input'
import { Button } from '../../../components/ui/button'
import { Link, useNavigate } from 'react-router'
import { Card } from '../../../components/ui/card'
import { UserContext } from '../../context/user.context'

export const LoginPage = () => {

const {login} = useContext(UserContext)
const [userId, setUserId] = useState<string>('');

const router = useNavigate();

const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
  console.log('doing it ')
  event.preventDefault();
  const isLogin = login(+userId)
  if (isLogin){
    router('/profile');
  }
  
}

  return (
    <div className='flex flex-col gap-10 justify-center text-center' >
      <h1>Login</h1>
      <Card className='bg-gray-300'>
        <form className='flex flex-col gap-3 p-4' onSubmit={handleSubmit}>
          <Input
            className='border-amber-950 border-2'
            type="number"
            placeholder='id'
            value={userId}
            onChange={(e)=> setUserId(e.target.value)}
          ></Input>
          <Button
            variant="ghost"
            type='submit'
          > submit </Button>
        </form>

      </Card>
      <div>
        <Link to='/'>
          <Button variant="link" className="text-white"> return to main</Button>
        </Link>
      </div>
    </div>
  )
}
