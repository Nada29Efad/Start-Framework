import React from 'react'

export default function Footer() {
  return (
    <>
      <div className="footer py-5">
        <div className="container py-3 px-5">
          <div className="row justify-content-center">
            <div className="col-lg-4 text-center">
              <h3 className='text-white text-uppercase'>Location</h3>
              <p className='text-white'>2215 John Daniel Drive</p>
              <p className='text-white'>Clark, MO 65243</p>
            </div>
            <div className="col-lg-4 text-center">
              <h3 className='text-white text-uppercase'>Around the web</h3>
              <div className='icons d-flex gap-4 justify-content-center mt-4 '>
                <i className="text-white fa-brands fa-facebook  p-3" />
                <i className="fa-brands text-white fa-twitter  p-3" />
                <i className="fa-brands text-white fa-linkedin-in p-3" />
                <i className="fa-solid text-white fa-globe p-3" />
              </div>

            </div>
            <div className="col-lg-4 text-center">
              <h3 className='text-white text-uppercase'>About freelancer</h3>
              <p className='text-white'>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
          </div>
        </div>
      </div>
      <div className="copy-right py-3">
        <div className="container">
          <div className="cpy-cont text-center">
            <p className='text-white mt-2 '>Copyright © Your Website 2025</p>
          </div>
        </div>
      </div>
    </>
  )
}
