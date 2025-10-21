import { useEffect, useState } from 'react'
import Modal from './modal'
import axios from 'axios'
import Loader from './loader'

export default function Post() {
  const [posts , setPost] = useState([])
  const [select , setSelect] = useState(0)
  const [showModal , setShowModal] = useState(false)
  const [loading, setloading] = useState(false)


  const OnClose = function (){
    setShowModal(false)
    setSelect(0)
  }
  const getDate = async function () {
    setloading(true)
    try{
      const res = await axios.get('https://jsonplaceholder.typicode.com/users')
      setPost(res.data)
      console.log(res.date);
      
    }catch(e){
      console.log(e);
      
    }finally{
      setloading(false)
    }
  }

  useEffect(()=>{
    getDate()
  },[])
  if(loading){
    return <Loader/>
  }





  return (
  
    <div className='max-w-7xl m-auto flex flex-col  pt-30 pb-30 justify-center '>

      <table className='border rounded-2xl p-4'>
        <thead className='h-14 '>
          <tr>
            <th className='border px-3'>№</th>
            <th className='border px-3'>Name</th>
            <th className='border px-3'>Username</th>
            <th className='border px-3'>Email</th>
            <th className='border px-3'>Phone</th>
            <th className='border px-3'>Website</th>
            <th className='border px-3'>City</th>
            <th className='border px-3'>Company</th>
            <th className='border px-3'>Street</th>
          </tr>
        </thead>
        {
          posts.length > 0 ?
            posts.map((post) => {
              return <tbody key={post.id}>
                <tr>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.id}</td>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.name}</td>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.username}</td>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.email}</td>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.phone}</td>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.website}</td>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.address.city}</td>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.company.name}</td>
                  <td onClick={() => { setSelect(post.id), setShowModal(true) }} className='border px-2 py-1 text-nowrap'>{post.address.street}</td>
                </tr>
              </tbody>
            })


            : "Malumot Topilmadi...."
        }
      </table>
      {
        showModal && <Modal OnClose={OnClose} select={select} />
      }

    </div>
  )

      }
   
