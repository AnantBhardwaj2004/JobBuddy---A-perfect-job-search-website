// import { setAllJobs } from '@/redux/jobSlice'
// import { JOB_API_END_POINT } from '@/utils/constant'
// import axios from 'axios'
// import { useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'

// const useGetAllJobs = () => {
//     const dispatch = useDispatch();
//     const { searchedQuery } = useSelector(store => store.job);

//     useEffect(() => {
//         const fetchAllJobs = async () => {
//             try {
//                 const res = await axios.get(
//                     `${JOB_API_END_POINT}/get?keyword=${searchedQuery}`,
//                     { withCredentials: true }
//                 );
//                 if (res.data.success) {
//                     dispatch(setAllJobs(res.data.jobs));
//                 }
//             } catch (error) {
//                 console.log(error);
//             }
//         };
//         fetchAllJobs();
//     }, [searchedQuery, dispatch]); // <-- rerun when searchedQuery changes
// }

// export default useGetAllJobs;




// import { setAllJobs } from '@/redux/jobSlice';
// import { JOB_API_END_POINT } from '@/utils/constant';
// import axios from 'axios';
// import { useEffect } from 'react';
// import { useDispatch } from 'react-redux';

// const useGetAllJobs = () => {
//     const dispatch = useDispatch();

//     useEffect(() => {
//         const fetchAllJobs = async () => {
//             try {
//                 const res = await axios.get(`${JOB_API_END_POINT}/get`, { withCredentials: true });
//                 if (res.data.success) {
//                     dispatch(setAllJobs(res.data.jobs));
//                 }
//             } catch (error) {
//                 console.log(error);
//             }
//         };
//         fetchAllJobs();
//     }, [dispatch]); // fetch only once
// };

// export default useGetAllJobs;


// import { setAllJobs } from '@/redux/jobSlice'
// import { JOB_API_END_POINT } from '@/utils/constant'
// import axios from 'axios'
// import { useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'

// const useGetAllJobs = () => {
//     const dispatch = useDispatch();
//     const { searchedQuery } = useSelector(store => store.job);

//     useEffect(() => {
//         const fetchAllJobs = async () => {
//             try {
//                 const res = await axios.get(
//                     `${JOB_API_END_POINT}/get?keyword=${searchedQuery || ""}`,
//                     { withCredentials: true }
//                 );

//                 if (res?.data?.success && Array.isArray(res?.data?.jobs)) {
//                     dispatch(setAllJobs(res.data.jobs));
//                 } else {
//                     dispatch(setAllJobs([])); // ✅ avoid undefined
//                 }
//             } catch (error) {
//                 console.log("Error fetching jobs:", error);
//                 dispatch(setAllJobs([])); // ✅ clear jobs on error
//             }
//         };

//         fetchAllJobs();
//     }, [searchedQuery]);
// };

// export default useGetAllJobs;


//working
import { setAllJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const { searchedQuery } = useSelector((store) => store.job);

    useEffect(() => {
        const fetchAllJobs = async () => {
            try {
                const url = `${JOB_API_END_POINT}/get?keyword=${searchedQuery || ""}`;
                const res = await axios.get(url, { withCredentials: true });

                console.log("API response for query:", searchedQuery, res.data);

                // ✅ defensive check
                if (res && res.data && res.data.success && Array.isArray(res.data.jobs)) {
                    dispatch(setAllJobs(res.data.jobs));
                } else {
                    dispatch(setAllJobs([])); // always keep it an array
                }
            } catch (error) {
                console.error("Error fetching jobs:", error);
                dispatch(setAllJobs([]));
            }
        };

        fetchAllJobs();
    }, [searchedQuery, dispatch]); // re-run on search change
};

export default useGetAllJobs;
