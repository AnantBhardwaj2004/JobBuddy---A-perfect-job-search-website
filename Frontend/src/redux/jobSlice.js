// import { createSlice } from "@reduxjs/toolkit";

// const jobSlice = createSlice({
//     name: "job",
//     initialState: {
//         allJobs: [],
//         filteredJobs: [],
//         allAdminJobs: [],
//         singleJob: null,
//         searchJobByText: "",
//         allAppliedJobs: [],
//         searchedQuery: "",
//     },
//     reducers: {
//         setAllJobs: (state, action) => {
//             state.allJobs = action.payload;
//             state.filteredJobs = action.payload; // default copy
//         },
//         setFilteredJobs: (state, action) => {
//             state.filteredJobs = action.payload;
//         },
//         setSingleJob: (state, action) => {
//             state.singleJob = action.payload;
//         },
//         setAllAdminJobs: (state, action) => {
//             state.allAdminJobs = action.payload;
//         },
//         setSearchJobByText: (state, action) => {
//             state.searchJobByText = action.payload;
//         },
//         setAllAppliedJobs: (state, action) => {
//             state.allAppliedJobs = action.payload;
//         },
//         setSearchedQuery: (state, action) => {
//             state.searchedQuery = action.payload;
//         }
//     }
// });

// export const {
//     setAllJobs,
//     setFilteredJobs,
//     setSingleJob,
//     setAllAdminJobs,
//     setSearchJobByText,
//     setAllAppliedJobs,
//     setSearchedQuery
// } = jobSlice.actions;

// export default jobSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
    name: "job",
    initialState: {
        allJobs: [],
        filteredJobs: [],
        allAdminJobs: [],
        singleJob: null,
        searchJobByText: "",
        allAppliedJobs: [],
        searchedQuery: "",
    },
    reducers: {
        setAllJobs: (state, action) => {
            state.allJobs = action.payload;
            state.filteredJobs = action.payload; // copy for filtering
        },
        setFilteredJobs: (state, action) => {
            state.filteredJobs = action.payload;
        },
        setSingleJob: (state, action) => {
            state.singleJob = action.payload;
        },
        setAllAdminJobs: (state, action) => {
            state.allAdminJobs = action.payload;
        },
        setSearchJobByText: (state, action) => {
            state.searchJobByText = action.payload;
        },
        setAllAppliedJobs: (state, action) => {
            state.allAppliedJobs = action.payload;
        },
        setSearchedQuery: (state, action) => {
            state.searchedQuery = action.payload;
        }
    }
});

export const {
    setAllJobs,
    setFilteredJobs,
    setSingleJob,
    setAllAdminJobs,
    setSearchJobByText,
    setAllAppliedJobs,
    setSearchedQuery
} = jobSlice.actions;

export default jobSlice.reducer;

