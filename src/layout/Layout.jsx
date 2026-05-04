import React from 'react'
import Dashboard from '../pages/user/Dashboard'
import Nav from './Nav'


const Layout = () => {
  return (
    <div>
        <Nav />
       
        <main>
            <Dashboard />
        </main>
    </div>
  )
}

export default Layout