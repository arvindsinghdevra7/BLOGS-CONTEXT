import React, { useContext, useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Blogs from './components/Blogs'
import { AppContext } from './context/AppContext'

const App = () => {

   const {fetchBlogPosts} = useContext(AppContext);

  useEffect(() => {
    fetchBlogPosts();
  },[]);

  return (
      <div className="w-full h-full flex flex-col gap-y-1 justify-center items-center">
      <Header/>
      <Blogs/>
      <Footer/>
      

    </div>
  )
}

export default App