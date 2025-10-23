import React from 'react'

export default function Contact() {
  return (
    <>
      <div className="contact">
        <div className="container py-5">
          <div className="contact-content">
            <h1 className='text-center fw-bolder text-uppercase'>Contact Component</h1>
            <div className="style d-flex align-items-center justify-content-center mt-4 ">
              <div className="line "> </div>
              <i className="fa-solid fa-star"></i>
              <div className="line "> </div>
            </div>
          </div>
          <form>
            <div className="w-50 inputs mx-auto d-flex flex-column mb-5 ">
              <input className='border-0 border-bottom rounded-1  p-2 mt-5' type="text" placeholder='userName' />
              <input className='border-0 border-bottom rounded-1  p-2 mt-5' type="text" placeholder='userAge' />
              <input className='border-0 border-bottom rounded-1  p-2 mt-5' type="text" placeholder='userEmail' />
              <input className='border-0 border-bottom rounded-1  p-2 mt-5' type="text" placeholder='userPassword' />
              <button className=' mt-4'> Send Message </button>

            </div>
          </form>

        </div>
      </div>
    </>
  )
}
