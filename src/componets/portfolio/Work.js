import React from 'react'
import './Work.css';
import portImg1 from "../../assets/portfolio-1.png";
import portImg2 from '../../assets/portfolio-2.png';
import portImg3 from '../../assets/portfolio-3.png';
import portImg4 from '../../assets/portfolio-4.png';
import portImg5 from '../../assets/portfolio-5.png';
import portImg6 from '../../assets/portfolio-6.png';


const Work = () => {
  return (
    <section id='Works'>
            <h1 className="WorkHead">What I Do</h1>
      <p className="WorkDesc">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
        distinctio quo ipsa quas. Sapiente tempora porro aspernatur dolor est
        repellat quod eaque beatae, at consectetur.
      </p>

      <div className="worksImg">
        <img src= {portImg1} alt="" className='Imgwork' />
        <img src= {portImg2} alt="" className='Imgwork' />
        <img src= {portImg3} alt="" className='Imgwork' />
        <img src= {portImg4} alt="" className='Imgwork' />
        <img src= {portImg5} alt="" className='Imgwork' />
        <img src= {portImg6} alt="" className='Imgwork' />
      </div>
       
       <button className='Morebtn'>Show More</button>

    </section>
  )
}

export default Work