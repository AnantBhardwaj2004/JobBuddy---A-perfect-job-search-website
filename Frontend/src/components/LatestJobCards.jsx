import { Avatar, AvatarImage } from '@radix-ui/react-avatar';
import { Badge } from './ui/badge';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/description/${job._id}`)}
            className="flex items-start gap-6 p-6 rounded-xl shadow-md bg-white border border-gray-100 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
            {/* Company Logo / Initials */}
            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-white flex items-center justify-center text-white font-bold text-lg">
                <Avatar>
                    <AvatarImage src={job?.company?.logo} />
                </Avatar>
            </div>

            {/* Job Info */}
            <div className="flex-1">
                {/* Company + Location */}
                <div className="flex items-center justify-between">
                    <h1 className="font-semibold text-lg text-gray-800">{job?.company?.name}</h1>
                    <p className="text-sm text-gray-500">📍 {job?.location || "India"}</p>
                </div>

                {/* Title + Description */}
                <h2 className="font-bold text-xl text-gray-900 mt-1">{job?.title}</h2>
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{job?.description}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-3 mt-4">
                    <Badge className="bg-indigo-100 text-indigo-700 font-medium rounded-full px-3 py-1">
                        {job?.position} Positions
                    </Badge>
                    <Badge className="bg-red-100 text-red-700 font-medium rounded-full px-3 py-1">
                        {job?.jobType}
                    </Badge>
                    <Badge className="bg-green-100 text-green-700 font-medium rounded-full px-3 py-1">
                        {job?.salary} LPA
                    </Badge>
                </div>
            </div>
        </div>
    );
};

export default LatestJobCards;





// import React from 'react'
// import { Badge } from './ui/badge'
// import { useNavigate } from 'react-router-dom'

// const LatestJobCards = ({job}) => {
//     const navigate = useNavigate();
//     return (
//         <div onClick={()=> navigate(`/description/${job._id}`)} className='p-5 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer'>
//             <div>
//                 <h1 className='font-medium text-lg'>{job?.company?.name}</h1>
//                 <p className='text-sm text-gray-500'>India</p>
//             </div>
//             <div>
//                 <h1 className='font-bold text-lg my-2'>{job?.title}</h1>
//                 <p className='text-sm text-gray-600'>{job?.description}</p>
//             </div>
//             <div className='flex items-center gap-2 mt-4'>
//                 <Badge className={'text-blue-700 font-bold'} variant="ghost">{job?.position} Positions</Badge>
//                 <Badge className={'text-[#F83002] font-bold'} variant="ghost">{job?.jobType}</Badge>
//                 <Badge className={'text-[#7209b7] font-bold'} variant="ghost">{job?.salary}LPA</Badge>
//             </div>

//         </div>
//     )
// }

// export default LatestJobCards