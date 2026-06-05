"use client"

import login from "@/actions/login"

const page = () => {
  
  return (
    <>
      <h1>Login Page</h1>
      <form action={login}>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" placeholder="enter email" required />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" placeholder="enter password" required />
        </div>
        
        <button type="submit" >Login</button>
      </form>
    </>
  )
}

export default page