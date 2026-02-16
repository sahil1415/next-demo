import React, { ReactNode } from 'react'

const Layout = ({children} : {children : React.ReactNode}) => {
  return (
    <div>Dashboard NavBar
        {children}
    </div>
  )
}

export default Layout