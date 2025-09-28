import React, { useState } from 'react';
import Navbar from './shared/Navbar';
import { Avatar, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Contact, Mail, Pen } from 'lucide-react';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import AppliedJobTable from './AppliedJobTable';
import UpdateProfileDialog from './UpdateProfileDialog';
import { useSelector } from 'react-redux';
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs';

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const { user } = useSelector(store => store.auth);
    const isResume = !!user?.profile?.resume;

    return (
        <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen">
            <Navbar />

            {/* Profile Card */}
            <div className='max-w-6xl mx-auto bg-white border border-gray-200 rounded-2xl my-6 p-8 shadow-lg flex flex-col md:flex-row gap-8'>
                {/* Left Column */}
                <div className='flex flex-col items-center md:items-start gap-4 md:w-1/3'>
                    <Avatar className="h-32 w-32 border-2 border-purple-500 shadow">
                        <AvatarImage src={user?.profile?.profilePhoto} alt="profile" />
                    </Avatar>
                    <h1 className='font-bold text-2xl text-gray-900'>{user?.fullname}</h1>
                    <p className='text-gray-600 text-center md:text-left'>{user?.profile?.bio || "No bio available"}</p>
                    <Button
                        onClick={() => setOpen(true)}
                        className="flex items-center gap-2 mt-4 text-gray-600 hover:text-white hover:bg-purple-600 border border-gray-300 shadow-md rounded-full p-2 transition"
                        variant="outline"
                    >
                        <Pen /> Edit Profile
                    </Button>
                </div>

                {/* Right Column */}
                <div className='md:w-2/3 flex flex-col gap-6'>
                    {/* Contact Info */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div className='flex items-center gap-3 text-gray-700'>
                            <Mail className="text-purple-500" />
                            <span>{user?.email}</span>
                        </div>
                        <div className='flex items-center gap-3 text-gray-700'>
                            <Contact className="text-purple-500" />
                            <span>{user?.phoneNumber || "NA"}</span>
                        </div>
                    </div>

                    {/* Skills */}
                    <div>
                        <Label className="text-lg font-bold text-gray-800">Skills</Label>
                        <div className='flex flex-wrap gap-2 mt-2'>
                            {
                                user?.profile?.skills?.length ? user?.profile?.skills.map((item, index) => (
                                    <Badge key={index} className="bg-purple-100 text-purple-800">{item}</Badge>
                                )) : <span className="text-gray-500">NA</span>
                            }
                        </div>
                    </div>

                    {/* Resume */}
                    <div>
                        <Label className="text-lg font-bold text-gray-800">Resume</Label>
                        {isResume ? (
                            <a
                                href={user?.profile?.resume}
                                target="_blank"
                                className="inline-block mt-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition"
                            >
                                {user?.profile?.resumeOriginalName || "View Resume"}
                            </a>
                        ) : (
                            <span className="text-gray-500 mt-2 block">NA</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Applied Jobs */}
            <div className='max-w-6xl mx-auto bg-white rounded-2xl p-6 shadow-lg mt-6'>
                <h1 className='font-bold text-xl text-gray-900 mb-4'>Applied Jobs</h1>
                <AppliedJobTable />
            </div>

            {/* Update Profile Dialog */}
            <UpdateProfileDialog open={open} setOpen={setOpen} />
        </div>
    );
}

export default Profile;
