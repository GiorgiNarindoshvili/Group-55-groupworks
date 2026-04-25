import React, {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'
import photo from '../assets/download-removebg-preview.png'

const Api = () => {
    const[api, setApi] = useState([])

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {
           setApi(data) 
           console.log(data)
        })
        .catch((err) => console.error(err))
    }, [])


    const addToWish = (item) => {
      const ad = JSON.parse(localStorage.getItem("wishlist")) || []

      ad.push(item)
      localStorage.setItem("wishlist", JSON.stringify(ad))
    }
   return (
    
    <div className="min-h-screen  px-6 py-12">
      <h1 className="text-center text-white text-4xl font-bold mb-10">
          PRODUCTS
      </h1>

      

  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
    {api.map((item) => (
      <Link to={`/products/${item.id}`} key={item.id}>
        <div className="bg-linear-to-br from-purple-900 via-purple-950 to-black rounded-3xl p-5 flex flex-col justify-between border border-purple-800/30 shadow-xl shadow-purple-900/30 transition hover:scale-105 hover:shadow-2xl hover:shadow-purple-700/40">
          
          <img
            src={item.image}
            alt={item.title}
            className="h-40 mx-auto mb-4"
          />

          <h2 className="text-white font-semibold">
            {item.title}
          </h2>

          <p className="text-purple-300 font-bold text-lg mt-2">
            ${item.price}
          </p>

          <div className="flex justify-between items-center mt-6">
            <button className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm transition cursor-pointer">
              See details
            </button>

            <Link to='/wishlist'><button onClick = {() => addToWish(item)} className="bg-purple-600 hover:bg-purple-500 p-2 rounded-full transition hover:scale-110 cursor-pointer">
              <img src={photo} alt="" className="w-5" />
            </button></Link>
          </div>

        </div>
      </Link>
    ))}
  </div>
</div>
     
  )
}

export default Api;