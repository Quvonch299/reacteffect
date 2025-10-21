import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Loader from './loader'

export default function Modal({OnClose,select}) {

  const [detail , setDetail]= useState()
  const [loading , setloading]= useState()


  const getDate = async function () {
    setloading(true)
    try{
      const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${select}`)
      console.log(res);
      setDetail(res.data)
      
    }catch(e){
      console.log(e);
      
    }finally{
      setloading(false)
    }
    
  }

  useEffect(()=>{ 
    getDate()
  },[select])
  if(loading){
    return<Loader/>
  }
  return (
 
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={OnClose}>
      <div className="bg-white p-6 rounded-lg shadow-xl w-11/12 max-w-md" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h3 className="text-xl font-semibold">User Details</h3>
          <button
            onClick={OnClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            &times;
          </button>
        </div>

        {detail && (
          <div className="space-y-3 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-3 items-center border-b py-2">
              <span className="font-medium text-gray-600">Name:</span>
              <span className="col-span-2">{detail.name}</span>
            </div>
            <div className="grid grid-cols-3 items-center border-b py-2">
              <span className="font-medium text-gray-600">Username:</span>
              <span className="col-span-2">{detail.username}</span>
            </div>
            <div className="grid grid-cols-3 items-center border-b py-2">
              <span className="font-medium text-gray-600">Email:</span>
              <span className="col-span-2">{detail.email}</span>
            </div>
            <div className="grid grid-cols-3 items-center border-b py-2">
              <span className="font-medium text-gray-600">Phone:</span>
              <span className="col-span-2">{detail.phone}</span>
            </div>
            <div className="grid grid-cols-3 items-center border-b py-2">
              <span className="font-medium text-gray-600">Website:</span>
              <span className="col-span-2">{detail.website}</span>
            </div>
            <div className="grid grid-cols-3 items-center border-b py-2">
              <span className="font-medium text-gray-600">City:</span>
              <span className="col-span-2">{detail.address.city}</span>
            </div>
            <div className="grid grid-cols-3 items-center border-b py-2">
              <span className="font-medium text-gray-600">Company:</span>
              <span className="col-span-2">{detail.company.name}</span>
            </div>
            <div className="grid grid-cols-3 items-center border-b py-2">
              <span className="font-medium text-gray-600">Street:</span>
              <span className="col-span-2">{detail.address.street}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )

}
