import React from 'react'

export default function About() {
  return (
    <>
      <div className="about ">
        <div className="about-cont container h-100 d-flex flex-column justify-content-center align-items-center">
          <h1 className='text-uppercase fw-bolder text-white  '>About Component</h1>
          <div className="style d-flex align-items-center justify-content-center ">
            <div className="line "> </div>
            <i className="fa-solid fa-star text-white"></i>
            <div className="line "> </div>
          </div>
          <div className="row align-items-center justify-content-center mt-3">
            <div className="right-cont col-lg-5 text-white">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization</div>
            <div className="Left-cont col-lg-5 text-white"> Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</div>
          </div>
        </div>
      </div>
    </>
  )
}
