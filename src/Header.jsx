import Logo from './assets/hai-logo.svg';
import Heart from './assets/heart.svg?react';


function Header() {
    return (
        <div className=" bg-surface border-b border-outline content-center flex flex-wrap h-14 md:h-20 justify-between px-4 md:px-6 lg:px-12 sticky top-0">
            <div className=' flex flex-wrap gap-x-3.5'>
                <img src={Logo} alt='Hearts in Action Initiative logo' className=' self-center h-9 md:h-12 w-9 md:w-12' />
                <div className=' leading-2 md:leading-3.5'>
                    <h3 className=' font-semibold font-wixmadefor text-sm md:text-2xl text-secondary'>Hearts in Action</h3>
                    <h5 className=' font-semibold font-wixmadefor text-xs md:text-[1.1rem] text-secondary'>Initiative (HAI) </h5>
                </div>
            </div>
            <button className=' bg-primary content-center flex flex-wrap  gap-x-1 h-8 md:h-10 px-2.5 rounded-3xl self-center '>
                <Heart className=' self-center' />
                <span className=' hidden xs:inline font-medium font-wixmadefor text-sm md:text-xl text-black'>Donate</span>
            </button>
        </div>
    )
};

export default Header;