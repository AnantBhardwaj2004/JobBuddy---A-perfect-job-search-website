import React, { useEffect, useState } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { setSingleJob } from '@/redux/jobSlice';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { MapPin, CalendarDays, Briefcase, DollarSign, Users } from 'lucide-react';

const JobDescription = () => {
    const { singleJob } = useSelector(store => store.job);
    const { user } = useSelector(store => store.auth);
    const isIntiallyApplied = singleJob?.applications?.some(application => application.applicant === user?._id) || false;
    const [isApplied, setIsApplied] = useState(isIntiallyApplied); 
    
    const params = useParams();
    const jobId = params.id;
    const dispatch = useDispatch();

    const applyJobHandler = async () => {
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, { withCredentials: true });
            if (res.data.success) {
                setIsApplied(true);
                const updatedSingleJob = { ...singleJob, applications: [...singleJob.applications, { applicant: user?._id }] }
                dispatch(setSingleJob(updatedSingleJob));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Something went wrong');
        }
    }

    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, { withCredentials: true });
                if (res.data.success) {
                    dispatch(setSingleJob(res.data.job));
                    setIsApplied(res.data.job.applications.some(application => application.applicant === user?._id))
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchSingleJob();
    }, [jobId, dispatch, user?._id])

    return (
        <div className='min-h-screen bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 py-12'>
            <div className='max-w-5xl mx-auto px-4'>
                <div className='bg-white rounded-2xl shadow-lg p-8'>
                    {/* Header */}
                    <div className='flex flex-col md:flex-row md:justify-between md:items-center mb-8'>
                        <div>
                            <h1 className='text-3xl font-bold text-gray-900'>{singleJob?.title}</h1>
                            <div className='flex flex-wrap items-center gap-3 mt-4'>
                                <Badge className='text-blue-700 bg-blue-50 border border-blue-200' variant='ghost'>{singleJob?.position} Positions</Badge>
                                <Badge className='text-[#F83002] bg-red-50 border border-red-200' variant='ghost'>{singleJob?.jobType}</Badge>
                                <Badge className='text-[#7209b7] bg-purple-50 border border-purple-200' variant='ghost'>{singleJob?.salary} LPA</Badge>
                            </div>
                        </div>
                        <Button
                            onClick={isApplied ? null : applyJobHandler}
                            disabled={isApplied}
                            className={`mt-4 md:mt-0 rounded-lg px-6 py-3 text-white font-semibold transition-all ${isApplied ? 'bg-gray-600 cursor-not-allowed' : 'bg-purple-700 hover:bg-purple-800'}`}
                        >
                            {isApplied ? 'Already Applied' : 'Apply Now'}
                        </Button>
                    </div>

                    {/* Job Details */}
                    <h2 className='text-xl font-semibold border-b border-gray-200 pb-2 mb-6'>Job Details</h2>
                    <div className='space-y-4 text-gray-700'>
                        <div className='flex items-center gap-3'><Briefcase className='w-5 h-5 text-gray-500' /> <span className='font-semibold'>Role:</span> {singleJob?.title}</div>
                        <div className='flex items-center gap-3'><MapPin className='w-5 h-5 text-gray-500' /> <span className='font-semibold'>Location:</span> {singleJob?.location}</div>
                        <div className='flex items-start gap-3'><Briefcase className='w-5 h-5 text-gray-500' /> <span className='font-semibold'>Description:</span> <span className='text-gray-800'>{singleJob?.description}</span></div>
                        <div className='flex items-center gap-3'><CalendarDays className='w-5 h-5 text-gray-500' /> <span className='font-semibold'>Experience:</span> {singleJob?.experience} yrs</div>
                        <div className='flex items-center gap-3'><DollarSign className='w-5 h-5 text-gray-500' /> <span className='font-semibold'>Salary:</span> {singleJob?.salary} LPA</div>
                        <div className='flex items-center gap-3'><Users className='w-5 h-5 text-gray-500' /> <span className='font-semibold'>Total Applicants:</span> {singleJob?.applications?.length}</div>
                        <div className='flex items-center gap-3'><CalendarDays className='w-5 h-5 text-gray-500' /> <span className='font-semibold'>Posted Date:</span> {singleJob?.createdAt?.split("T")[0]}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JobDescription
