import Logo from './assets/hai-logo.svg';
import Email from './assets/email.svg?react';
import Phone from './assets/phone.svg?react';
import Mappin from './assets/map-pin.svg?react';
import Instagram from './assets/instagram.svg?react';
import Twitter from './assets/twitter-x.svg?react';
import Copyright from './assets/copyright.svg?react';


function Footer() {
    return (
        <div className=" bg-secondary bottom-0 h-fit px-4 md:px-6 lg:px-12 pt-8 pb-6 md:py-12">
            <div className=' flex flex-wrap gap-x-3.5 mb-2'>
                <img src={Logo} alt='Hearts in Action Initiative logo' className=' flex h-8 rounded-[50%] self-center w-8' />
                <h3 className=' font-semibold font-wixmadefor text-xl xs:text-2xl md:text-3xl text-white'>
                    Hearts in <br className=' block sm:hidden' />Action Initiative
                </h3>
            </div>
            <p className=" font-instrumentsans leading-7 lg:leading-7 mb-3 text-[16px] md:text-[18px] text-white">
                Bringing love and hope to girls, orphans, and vulnerable children. 
                Supporting education, menstrual health, and mentorship in partnership with local communities.
            </p>
            <div className='block md:gap-x-2.5 lg:gap-x-0 md:grid md:grid-cols-2'>
                <div className=' mb-3 md:mb-0 md:col-start-1 md:col-end-2'>
                    <h4 className='font-semibold font-wixmadefor mb-2 text-[1.1rem] text-white'>
                        Contact
                    </h4>
                    <div className=' mb-1'>
                        <Email className=' flex-wrap h-4 inline mr-2 self-center text-primary w-4' />
                        <span className=' font-instrumentsans text-xs md:text-[16px] text-white'>
                            <a href="mailto:info.hainitiative@gmail.com" className="font-semibold underline">
                                info.hainitiative@gmail.com
                            </a>
                        </span>
                    </div>
                    <div className=' mb-1'>
                        <Phone className=' flex-wrap h-4 inline mr-2 self-center text-primary w-4' />
                        <span className=' font-instrumentsans text-xs md:text-[16px] text-white'>
                            +234 000 000 0000
                        </span>
                    </div>
                    <div className=' mb-1'>
                        <Mappin className=' flex-wrap h-4 inline mr-2 self-center text-primary w-4' />
                        <span className=' font-instrumentsans text-xs md:text-[16px] text-white'>
                            Lagos, Nigeria
                        </span>
                    </div>
                </div>
                <div className=' mb-4 md:mb-0 md:col-start-2 md:col-end-3'>
                    <h4 className='font-semibold font-wixmadefor mb-2 text-[1.1rem] text-white'>
                        Follow HAI
                    </h4>
                    <div className=' flex gap-x-3 '>
                        <a href="https://www.instagram.com/ha.initiative?knvt=MXUzZTVpZHYwOHJwbw%3D%3D&utm_source=qr" className=' bg-white/10 content-center flex h-8 md:h-10  justify-center p-2 rounded-[50%] w-8 md:w-10' target='_blank'>
                            <Instagram className=' flex-wrap h-4 md:h-5 self-center text-white w-4 md:w-5' />
                        </a> 
                        <a href="https://x.com/heartsinaction?s=11" className=' bg-white/10 content-center flex h-8 md:h-10 justify-center p-2 rounded-[50%] w-8 md:w-10' target='_blank'>
                            <Twitter className=' flex-wrap h-4 md:h-5 inline self-center text-white w-4 md:w-5' />
                        </a>
                    </div>
                </div>
            </div>
            <div className='border-t border-outline/70 pt-4'>
                <Copyright className=' h-4 flex-wrap inline mr-1.5 self-center text-white w-4 ' />
                <span className=' font-instrumentsans text-xs md:text-[16px] text-white'>
                    2026 Hearts in Action Initiative (HAI). All rights reserved.
                </span>
            </div>
        </div>
    )
};

export default Footer;