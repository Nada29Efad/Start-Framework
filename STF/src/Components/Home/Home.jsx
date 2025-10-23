import React from 'react'
import photo from '../../assets/Photos/imgi_1_avataaars.svg'
export default function Home() {
  return (
    <>
      <div className="home">
        <div className="container py-2">
          <div className='w-25 mx-auto '>
            <img src={photo} className='w-100' alt="" />
          </div>
          <div className="home-cont mt-4">
            <h1 className='text-uppercase fw-bolder text-white text-center '>Start Framework</h1>
            <div className="style d-flex align-items-center justify-content-center mt-3 ">
              <div className="line "> </div>
              <i className="fa-solid fa-star text-white"></i>
              <div className="line "> </div>
            </div>
            <p className='text-white text-center mt-3'>Graphic Artist - Web Designer - Illustrator</p>
          </div>
        </div>
      </div>
    </>
  )
}
