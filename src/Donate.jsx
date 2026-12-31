import { useState } from 'react';
import Copy from './assets/file-copy.svg?react';


function Donate() {
    const accNumber = "6546330730";
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(accNumber);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy account number", err);
        }
    };


    return (
        <div className=" bg-prycont px-4 md:px-6 lg:px-12 py-8 md:py-12">
            <h2 className=" font-bold font-wixmadefor mb-3 text-3xl md:text-5xl text-secondary">
                Support Hearts in <br className=" md:hidden" /> Action Initiative
            </h2>
            <p className=" small-text lg:leading-7 mb-8 text-[16px] md:text-xl">
                Hearts in Action Initiative is a nonprofit running charity outreaches, mainly for young girls. <br className=" hidden md:block" />
                Every gift, big or small, helps us show up for them.
            </p>
            <div className=" bg-surface border-outline border px-6 md:px-8 lg:px-10 pb-6 pt-4 rounded-3xl ">
                <div className=" border-b border-b-outline pb-6 py-4">
                    <span className=" small-text block mb-2 text-xs md:text-xl">
                        Bank
                    </span>
                    <span className="block font-instrumentsans font-semibold text-xl md:text-3xl text-secondary">
                        Moniepoint
                    </span>
                </div>
                <div className=" bg-prycont border-outline border my-6 px-6 md:px-8 py-3.5 rounded-3xl">
                    <span className=" block small-text mb-2 text-xs md:text-xl">
                        Account Number
                    </span>
                    <span className="block font-instrumentsans font-semibold text-2xl md:text-3xl text-secondary">
                        {accNumber}
                    </span>
                </div>
                <div className=" border-b border-t border-outline pb-6 py-4">
                    <span className=" small-text block mb-2 text-xs md:text-xl">
                        Account Name
                    </span>
                    <span className="block font-instrumentsans font-semibold text-xl md:text-3xl text-secondary">
                        Toluwalope Oluwafikayomi Ajiboye 
                    </span>
                </div>
                <div className=" pb-6 py-4">
                    <span className=" small-text block mb-2 text-xs md:text-xl">
                        Narration
                    </span>
                    <span className="block font-instrumentsans font-semibold text-xl md:text-3xl text-secondary">
                        HAI Donation
                    </span>
                </div>
                <button onClick={handleCopy} className=" bg-primary content-center cursor-pointer flex flex-wrap gap-x-1 h-12 justify-center justify-self-center px-2.5 rounded-3xl tracking-wide w-full md:w-[75%]">
                    <Copy  className=' h-4 flex-wrap self-center w-4' />
                    <span className=" font-instrumentsans font-semibold text[1rem] md:text-xl">
                        { copied ? "Account number copied to clipboard." : "Copy account number" }
                    </span>
                </button>
                <div className=" mt-3 pb-6 py-4">
                    <span className=" block font-instrumentsans md:font-semibold text-center text-xs md:text-xl text-tertiary tracking-wider">
                        Account number copied to clipboard.
                    </span>
                </div>
            </div>
            <div className=" my-6">
                <p className="  small-text lg:leading-7 my-8 text-[16px] md:text-xl">
                    After donating, please send your receipt to <a href="mailto:info.hainitiative@gmail.com" className="font-semibold underline">info.hainitiative@gmail.com</a> or WhatsApp: <span className="font-semibold underline">0800000</span> so we can thank you and keep our records straight.
                </p>
                <p className="  small-text lg:leading-7 my-8 text-[16px] md:text-xl">
                    Questions? Contact us <a href="mailto:info.hainitiative@gmail.com" className="font-semibold underline">here</a>
                </p>
            </div>
        </div>
    )
};

export default Donate;