import React from "react";
import Hero from "../../components/hero/hero";
import cosmo from '../../assets/cosmo.svg';
import mouse from '../../assets/mouse.svg';
import vr from '../../assets/vr.svg';

const HomePage: React.FC = () => {
  return (
    <div className="grid h-screen place-items-center">
        <Hero img={vr} img2={cosmo} img3={mouse}/>
    </div>
  )
};


export default HomePage;