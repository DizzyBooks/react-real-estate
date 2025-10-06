import React, { type ReactNode } from 'react'
import NavigationBar from '../shared/navbar'

type Props = {children:ReactNode}
const PublicPagesLayout = ({children}:Props) => {
  return (
    <div className=' bg-background text-foreground relative  '>
      <div className=' max-h-16 absolute  w-full flex justify-center py-6 '>
        <NavigationBar />
      </div>
      <div className=''>
        {children}
      </div>
    </div>
  )
}

export default PublicPagesLayout