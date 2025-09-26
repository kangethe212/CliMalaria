import React from 'react'
import Profile from '../components/Profile'
import { useAuthStore } from '../store/AuthStore';
const ProfilePage = () => {
  const user = useAuthStore((state) => state.user) || JSON.parse(localStorage.getItem('user'));
  return (
    <div>
      <Profile
      user={user}/>
    </div>
  )
}

export default ProfilePage
