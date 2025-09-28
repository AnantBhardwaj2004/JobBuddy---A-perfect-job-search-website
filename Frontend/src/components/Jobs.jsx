import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './job';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import Footer from './shared/Footer';

const Jobs = () => {
  const { allJobs, searchedQuery } = useSelector(store => store.job);
  const [filterJobs, setFilterJobs] = useState(allJobs);

  useEffect(() => {
    if (searchedQuery) {
      const filteredJobs = allJobs.filter((job) => {
        return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
          job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
          job.location.toLowerCase().includes(searchedQuery.toLowerCase())
      })
      setFilterJobs(filteredJobs)
    } else {
      setFilterJobs(allJobs)
    }
  }, [allJobs, searchedQuery]);

  return (
    <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen">
      {/* Navbar */}
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex gap-6">
          {/* Sidebar Filter */}
          <aside className="w-1/4 hidden md:block">
            <div className="sticky top-20">
              <FilterCard />
            </div>
          </aside>

          {/* Jobs List */}
          <main className="flex-1">
            {
              filterJobs.length <= 0 ? (
                <div className="flex items-center justify-center h-[70vh]">
                  <span className="text-gray-500 text-lg font-medium">No jobs found</span>
                </div>
              ) : (
                <div className="h-[88vh] overflow-y-auto pb-6 pr-2">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filterJobs.map((job) => (
                      <motion.div
                        key={job?._id}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -40 }}
                        transition={{ duration: 0.3 }}
                        className="bg-white shadow-sm hover:shadow-lg rounded-2xl transition-shadow duration-300"
                      >
                        <Job job={job} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )
            }
          </main>
        </div>
      </div>
      <Footer/> 
    </div>
  )
}

export default Jobs



// import React, { useEffect } from 'react';
// import Navbar from './shared/Navbar';
// import FilterCard from './FilterCard';
// import Job from './Job';
// import { useDispatch, useSelector } from 'react-redux';
// import { setFilteredJobs } from '@/redux/jobSlice';
// import { motion } from 'framer-motion';

// const Jobs = () => {
//     const { allJobs, filteredJobs, searchedQuery } = useSelector(store => store.job);
//     const dispatch = useDispatch();

//     useEffect(() => {
//         if (searchedQuery) {
//             const filtered = allJobs.filter((job) =>
//                 job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//                 job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//                 job.location.toLowerCase().includes(searchedQuery.toLowerCase())
//             );
//             dispatch(setFilteredJobs(filtered));
//         } else {
//             dispatch(setFilteredJobs(allJobs));
//         }
//     }, [allJobs, searchedQuery, dispatch]);

//     return (
//         <div>
//             <Navbar />
//             <div className='max-w-7xl mx-auto mt-5'>
//                 <div className='flex gap-5'>
//                     <div className='w-20%'>
//                         <FilterCard />
//                     </div>
//                     {
//                         filteredJobs.length <= 0 ? <span>Job not found</span> : (
//                             <div className='flex-1 h-[88vh] overflow-y-auto pb-5'>
//                                 <div className='grid grid-cols-3 gap-4'>
//                                     {
//                                         filteredJobs.map((job) => (
//                                             <motion.div
//                                                 initial={{ opacity: 0, x: 100 }}
//                                                 animate={{ opacity: 1, x: 0 }}
//                                                 exit={{ opacity: 0, x: -100 }}
//                                                 transition={{ duration: 0.3 }}
//                                                 key={job?._id}
//                                             >
//                                                 <Job job={job} />
//                                             </motion.div>
//                                         ))
//                                     }
//                                 </div>
//                             </div>
//                         )
//                     }
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Jobs;
