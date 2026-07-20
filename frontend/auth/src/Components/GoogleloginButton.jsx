import React from 'react'
import { GoogleLogin } from '@react-oauth/google'

const GoogleloginButton = () => {
    const handleSuccess = (response) => {
        console.log('Login Success:', response)
    }
    const handleError = (error) => {
        console.log('Login Failed:', error)
    }

  return (
      <GoogleLogin
            onSuccess={handleSuccess}
            onError={handleError}
        />
  )
}

export default GoogleloginButton