import React, { useState } from 'react';
import photo1 from '../../assets/Photos/imgi_1_poert1.png';
import photo2 from '../../assets/Photos/imgi_2_port2.png';
import photo3 from '../../assets/Photos/imgi_3_port3.png';

const images = [photo1, photo2, photo3, photo1, photo2, photo3];

export default function Modal() {
  const [selectImage, setselectImage] = useState(null);

  return (
    <>
      <div className="container py-2">
        <div className="port-cont mb-3">
          <h1 className="text-center fw-bolder mt-4 text-uppercase">Portfolio Component</h1>
          <div className="style d-flex align-items-center justify-content-center mt-4 ">
            <div className="line"> </div>
            <i className="fa-solid fa-star"></i>
            <div className="line"> </div>
          </div>
        </div>

        <div className="row">
          {images.map((photo, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4 my-3">
              <div className="port-photos position-relative text-center d-flex justify-content-center align-items-center">
                <div onClick={() => setselectImage(photo)} className="layer position-absolute top-0 start-0 w-100 h-100 rounded-2 d-flex justify-content-center align-items-center" >
                  <i className="fa-solid fa-plus text-white "></i>
                </div>
                <img src={photo} alt="ay haga" className="sora w-100 rounded-2"/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectImage && (
        <div
          className="modal-overlay position-fixed top-0 start-0 end-0 bottom-0 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center" onClick={() => setselectImage(null)} >
          <img src={selectImage} alt="selected" className="modal-image" />
        </div>
      )}
    </>
  );
}
