import React, { useState } from 'react';
import { Button } from './ui/button';
import { Search } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        if (query.trim() === "") return;
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    };

    return (
        <div className="relative bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 py-15 flex justify-center overflow-hidden">
            {/* Decorative Background Shapes */}
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

            {/* Glass Card */}
            <div className="relative z-10 bg-white/30 backdrop-blur-md rounded-3xl p-10 max-w-3xl text-center shadow-2xl">
                <span className="inline-block px-6 py-2 rounded-full bg-white/40 backdrop-blur-md text-yellow-600 font-bold tracking-wide shadow-md mb-4">
                    Your Gateway to Top Careers
                </span>

                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                     Find, Apply & <span className="text-teal-500">Excel in Your Dream Job</span>
                </h1>

                <p className="text-gray-800 text-lg md:text-xl mb-6">
                    Explore thousands of opportunities, filter by your skills, and grow your career faster.
                </p>

                {/* Search Bar */}
                <div className="flex w-full md:w-2/3 mx-auto shadow-lg rounded-full overflow-hidden border border-gray-200">
                    <input
                        type="text"
                        placeholder="Search for jobs..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="flex-1 px-6 py-4 bg-transparent text-gray-900 placeholder-gray-500 outline-none rounded-l-full"
                    />
                    <Button
                        onClick={searchJobHandler}
                        className="flex items-center justify-center px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition-transform text-white font-semibold rounded-r-full"
                        style={{ minHeight: '56px' }}
                    >
                        <Search className="w-5 h-5 text-white" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;





// import React, { useState } from 'react'
// import { Button } from './ui/button'
// import { Search } from 'lucide-react'
// import { useDispatch } from 'react-redux';
// import { setSearchedQuery } from '@/redux/jobSlice';
// import { useNavigate } from 'react-router-dom';

// const HeroSection = () => {
//     const [query, setQuery] = useState("");
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const searchJobHandler = () => {
//         dispatch(setSearchedQuery(query));
//         navigate("/browse");
//     }

//     return (
//         <div className='text-center'>
//             <div className='flex flex-col gap-5 my-10'>
//                 <span className=' mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#F83002] font-medium'>No. 1 Job Hunt Website</span>
//                 <h1 className='text-5xl font-bold'>Search, Apply & <br /> Get Your <span className='text-[#6A38C2]'>Dream Jobs</span></h1>
//                 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid aspernatur temporibus nihil tempora dolor!</p>
//                 <div className='flex w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto'>
//                     <input
//                         type="text"
//                         placeholder='Find your dream jobs'
//                         onChange={(e) => setQuery(e.target.value)}
//                         className='outline-none border-none w-full'

//                     />
//                     <Button onClick={searchJobHandler} className="rounded-r-full bg-[#6A38C2]">
//                         <Search className='h-5 w-5' />
//                     </Button>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default HeroSection