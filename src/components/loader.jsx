import React from 'react'
import { SyncLoader } from 'react-spinners'

export default function Loader() {
  return (
    <div className='fixed bg-[grey]/90 top-0 h-screen w-full flex items-center justify-center'>
        <SyncLoader />
    </div>
  )
}
