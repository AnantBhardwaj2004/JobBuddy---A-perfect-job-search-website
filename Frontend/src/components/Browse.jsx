// import React, { useEffect, useState } from 'react'
// import Navbar from './shared/Navbar'
// import Job from './job';
// import { useDispatch, useSelector } from 'react-redux';
// import { setSearchedQuery } from '@/redux/jobSlice';
// import useGetAllJobs from '@/hooks/useGetAllJobs';
// import { useNavigate } from 'react-router-dom';
// import { Button } from './ui/button';
// import { Search } from 'lucide-react';
// import Footer from './shared/Footer';

// const Browse = () => {
//     const [query, setQuery] = useState("");
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     const searchJobHandler = () => {
//         if (query.trim() === "") return;
//         dispatch(setSearchedQuery(query));
//         navigate("/browse");
//     };

//     useGetAllJobs();

//     const { allJobs, searchedQuery } = useSelector(store => store.job);
//     const [filterJobs, setFilterJobs] = useState(allJobs);

//     useEffect(() => {
//         if (searchedQuery) {
//             const filteredJobs = allJobs.filter((job) => {
//                 return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//                     job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//                     job.location.toLowerCase().includes(searchedQuery.toLowerCase())
//             })
//             setFilterJobs(filteredJobs)
//         } else {
//             setFilterJobs(allJobs)
//         }
//     }, [allJobs, searchedQuery]);

//     useEffect(() => {
//         return () => {
//             dispatch(setSearchedQuery(""));
//         }
//     }, [])

//     return (
//         <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen">
//             <Navbar />
//             <div className="max-w-7xl mx-auto px-4 py-10">
//                 {/* Search Bar */}
//                 <div className="flex flex-col md:flex-row items-center md:justify-between mb-10 space-y-4 md:space-y-0">
//                     <div className="flex w-full md:w-2/3 shadow-lg rounded-full overflow-hidden border border-gray-200 transition-transform hover:shadow-xl">
//                         <input
//                             type="text"
//                             placeholder="Search for jobs..."
//                             value={query}
//                             onChange={(e) => setQuery(e.target.value)}
//                             className="flex-1 px-6 py-4 bg-transparent text-gray-900 placeholder-gray-500 outline-none rounded-l-full"
//                         />
//                         <Button
//                             onClick={searchJobHandler}
//                             className="flex items-center justify-center px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition-transform text-white font-semibold rounded-r-full"
//                             style={{ minHeight: '56px' }}
//                         >
//                             <Search className="w-5 h-5 text-white" />
//                         </Button>
//                     </div>
//                     <h2 className="text-lg font-semibold text-gray-700">
//                         Showing {filterJobs.length} {filterJobs.length === 1 ? 'job' : 'jobs'}
//                     </h2>
//                 </div>

//                 {/* Job Grid */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {filterJobs.length > 0 ? (
//                         filterJobs.map((job) => (
//                             <div
//                                 key={job._id}
//                                 className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
//                             >
//                                 <Job job={job} />
//                             </div>
//                         ))
//                     ) : (
//                         <p className="text-gray-500 col-span-full text-center mt-10">
//                             No jobs found for "{searchedQuery}"
//                         </p>
//                     )}
//                 </div>
//             </div>
//             <Footer/> 
//         </div>
//     )
// }

// export default Browse





// import React, { useEffect } from 'react';
// import Navbar from './shared/Navbar';
// import Job from './Job';
// import { useDispatch, useSelector } from 'react-redux';
// import { setSearchedQuery } from '@/redux/jobSlice';
// import useGetAllJobs from '@/hooks/useGetAllJobs';

// const Browse = () => {
//     useGetAllJobs();
//     const { filteredJobs } = useSelector(store => store.job);
//     const dispatch = useDispatch();

//     useEffect(() => {
//         return () => {
//             dispatch(setSearchedQuery("")); // reset when leaving
//         };
//     }, [dispatch]);

//     return (
//         <div>
//             <Navbar />
//             <div className='max-w-7xl mx-auto my-10'>
//                 <h1 className='font-bold text-xl my-10'>Search Results ({filteredJobs.length})</h1>
//                 <div className='grid grid-cols-3 gap-4'>
//                     {filteredJobs.map((job) => (
//                         <Job key={job._id} job={job} />
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Browse;






// import React from 'react'
// import Navbar from './shared/Navbar'
// import Job from './Job';
// import { useSelector } from 'react-redux';
// import useGetAllJobs from '@/hooks/useGetAllJobs';

// const Browse = () => {
//     useGetAllJobs();
//     const { allJobs, searchedQuery } = useSelector(store => store.job);

//     return (
//         <div>
//             <Navbar />
//             <div className='max-w-7xl mx-auto my-10'>
//                 <h1 className='font-bold text-xl my-10'>
//                     Search Results ({allJobs.length})
//                 </h1>
//                 {searchedQuery && (
//                     <p className="mb-4">
//                         Showing results for: <b>{searchedQuery}</b>
//                     </p>
//                 )}

//                 <div className='grid grid-cols-3 gap-4'>
//                     {allJobs.length > 0 ? (
//                         allJobs.map((job) => (
//                             <Job key={job._id} job={job} />
//                         ))
//                     ) : (
//                         <span>No jobs found</span>
//                     )}
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Browse





// import React, { useState } from 'react'
// import Navbar from './shared/Navbar'
// import Job from './Job'
// import { useSelector, useDispatch } from 'react-redux'
// import useGetAllJobs from '@/hooks/useGetAllJobs'
// import { setSearchedQuery } from '@/redux/jobSlice'
// import { Button } from './ui/button'

// const Browse = () => {
//     useGetAllJobs();
//     const dispatch = useDispatch();
//     const { allJobs, searchedQuery } = useSelector(store => store.job);

//     // 🔹 Extra functionality: sorting
//     const [sortBy, setSortBy] = useState("latest");

//     // 🔹 Apply sorting logic
//     const sortedJobs = [...allJobs].sort((a, b) => {
//         if (sortBy === "latest") {
//             return new Date(b.createdAt) - new Date(a.createdAt);
//         }
//         if (sortBy === "oldest") {
//             return new Date(a.createdAt) - new Date(b.createdAt);
//         }
//         if (sortBy === "title") {
//             return a.title.localeCompare(b.title);
//         }
//         return 0;
//     });

//     const clearSearchHandler = () => {
//         dispatch(setSearchedQuery(""));
//     };

//     return (
//         <div>
//             <Navbar />
//             <div className='max-w-7xl mx-auto my-10'>
//                 <div className="flex justify-between items-center mb-6">
//                     <h1 className='font-bold text-xl'>
//                         Search Results ({allJobs.length})
//                     </h1>

//                     {/* 🔹 Sorting Dropdown */}
//                     <select
//                         value={sortBy}
//                         onChange={(e) => setSortBy(e.target.value)}
//                         className="border px-3 py-1 rounded-lg"
//                     >
//                         <option value="latest">Latest</option>
//                         <option value="oldest">Oldest</option>
//                         <option value="title">Title (A-Z)</option>
//                     </select>
//                 </div>

//                 {searchedQuery && (
//                     <div className="flex items-center justify-between mb-4">
//                         <p>
//                             Showing results for: <b>{searchedQuery}</b>
//                         </p>
//                         <Button
//                             variant="outline"
//                             onClick={clearSearchHandler}
//                             className="ml-4"
//                         >
//                             Clear Search
//                         </Button>
//                     </div>
//                 )}

//                 {/* 🔹 Job Results */}
//                 <div className='grid grid-cols-3 gap-4'>
//                     {sortedJobs.length > 0 ? (
//                         sortedJobs.map((job) => (
//                             <Job key={job._id} job={job} />
//                         ))
//                     ) : (
//                         <span>No jobs found</span>
//                     )}
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Browse




import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { useNavigate } from 'react-router-dom'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import Footer from './shared/Footer'

const Browse = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // 🔹 Local state for input inside Browse
    const [localQuery, setLocalQuery] = useState("")

    useGetAllJobs()

    const { allJobs, searchedQuery } = useSelector(store => store.job)
    const [filterJobs, setFilterJobs] = useState(allJobs)

    // 🔹 Sorting state
    const [sortBy, setSortBy] = useState("latest")

    // 🔹 Sync local input with Redux on mount
    useEffect(() => {
        setLocalQuery(searchedQuery)
    }, [searchedQuery])

    // 🔹 Search handler (both HeroSection and Browse)
    const searchJobHandler = () => {
        if (localQuery.trim() === "") return
        dispatch(setSearchedQuery(localQuery))
        navigate("/browse")
    }

    // 🔹 Clear search
    const clearSearchHandler = () => {
        setLocalQuery("")
        dispatch(setSearchedQuery(""))
    }

    // 🔹 Filter + Sorting
    useEffect(() => {
        let jobs = [...allJobs]

        if (searchedQuery) {
            jobs = jobs.filter(job =>
                job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                job.location.toLowerCase().includes(searchedQuery.toLowerCase())
            )
        }

        // Apply sorting
        jobs.sort((a, b) => {
            if (sortBy === "latest") return new Date(b.createdAt) - new Date(a.createdAt)
            if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt)
            if (sortBy === "title") return a.title.localeCompare(b.title)
            return 0
        })

        setFilterJobs(jobs)
    }, [allJobs, searchedQuery, sortBy])

    return (
        <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-10">
                {/* 🔹 Search Bar + Sorting */}
                <div className="flex flex-col md:flex-row items-center md:justify-between mb-10 space-y-4 md:space-y-0">
                    {/* Search Input */}
                    <div className="flex w-full md:w-2/3 shadow-lg rounded-full overflow-hidden border border-gray-200 transition-transform hover:shadow-xl">
                        <input
                            type="text"
                            placeholder="Search for jobs..."
                            value={localQuery}
                            onChange={(e) => setLocalQuery(e.target.value)}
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

                    {/* Sorting Dropdown */}
                    <div className="flex items-center gap-4">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="border px-4 py-2 rounded-lg shadow-sm"
                        >
                            <option value="latest">Latest</option>
                            <option value="oldest">Oldest</option>
                            <option value="title">Title (A-Z)</option>
                        </select>

                        {/* Clear Search */}
                        {searchedQuery && (
                            <Button variant="outline" onClick={clearSearchHandler}>
                                Clear Search
                            </Button>
                        )}
                    </div>
                </div>

                {/* 🔹 Results Count */}
                <h2 className="text-lg font-semibold text-gray-700 mb-6">
                    Showing {filterJobs.length} {filterJobs.length === 1 ? 'job' : 'jobs'}
                    {searchedQuery && (
                        <span className="ml-2 text-gray-500">
                            (for "{searchedQuery}")
                        </span>
                    )}
                </h2>

                {/* 🔹 Job Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filterJobs.length > 0 ? (
                        filterJobs.map((job) => (
                            <div
                                key={job._id}
                                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
                            >
                                <Job job={job} />
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 col-span-full text-center mt-10">
                            No jobs found {searchedQuery && `for "${searchedQuery}"`}
                        </p>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Browse
