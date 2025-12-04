import React from 'react';

interface HeroProps {
    img : string;
    img2 : string;
    img3 : string;
}

const Hero: React.FC<HeroProps> = ({img, img2, img3}) => {
    return ( 
        <div className='grid mx-auto'>
                <div className='flex justify-start items-center px-0.5 py-1 gap-5 '>
                    <img src={img} alt="img@one" className='w-30 h-30 transform-3d'/>
                    <h1 className='text-9xl font-black font-[Montserrat Alternates]'>STM</h1>
                </div>
                <div className='flex justify-start  items-center gap-10 px-0.5 py-1 '>
                        <p className='text-6xl text-nowrap'>System task management</p>
                        <img src={img2} alt="img@two" className='w-30 h-30' />
                        <img src={img3} alt="img@three" className='w-30 h-30'/>
                </div>
        </div>
     );
}

export default Hero;