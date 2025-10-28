import React from 'react'
import { useState } from 'react'

const App = () => {
 const images=[ 
  'https://imgs.search.brave.com/VfnnHLetbMQGJ6y0gTqGDpiaKyJBDyaMxthNmhTUADc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly92ei5j/bndpbWcuY29tL3Ro/bS9qVG9xbk05cDln/WWc4czJZNlEyU2Mx/ME5qQ0k9LzMzOHgz/MzgvY2VudGVyL2Zp/bHRlcnM6Zm9ybWF0/KHdlYnApLzIwMTgv/MDcvdGh1bWItMS5q/cGc',
  'https://imgs.search.brave.com/XwPq7x2U8kz-Gb0glxfPfG2qBuASKSj__7grwsB34jA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/b3BlbmFydC5haS91/cGxvYWRzL2ltYWdl/X3VyOEN1aDcyXzE2/ODQwMjk4OTk2MDVf/NTEyLndlYnA',
  'https://imgs.search.brave.com/ytTT76Qm_gzQ3bLYaUkzUKGaHadGx_vv9BaBJ_z__JM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM4/Mzg1NTEzMy9waG90/by9tYWRyaWQtc3Bh/aW4tbmV5bWFyLWpy/LW9mLXBhcmlzLXNh/aW50LWdlcm1haW4t/d2FybXMtdXAtYmVm/b3JlLWR1cmluZy10/aGUtdWVmYS1jaGFt/cGlvbnMuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPVpmMkgw/VkJEbDJqZU1WMmRJ/Vnh6RDhtQ3pTbTg3/M2Y4LXd4dkpUdDZx/U3M9',
 ];
 const [currentIndex, settCurrentIndex] = useState(0);
 const nextImage = ()=>{
  settCurrentIndex((prevIndex) => (currentIndex +1) % images.length);
 } 
  const prevImage = ()=>{
  settCurrentIndex((prevIndex) => (currentIndex -1 + images.length) % images.length);
 };
  return (
    <div className="App">
  <h1>React image slider</h1>
  <div className="image-slider">
  <button onClick={prevImage} className="prev"> majt  </button>
  <img src={images[currentIndex]} className="slider-image" />
  <button onClick={nextImage} className='next'> djatht  </button>
  </div>
    </div>
  )
}

export default App