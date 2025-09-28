import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import { Button } from '../ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { JOB_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';

const JobSetup = () => {
    const params = useParams();
    const navigate = useNavigate();

    const [input, setInput] = useState({
        title: '',
        description: '',
        requirements: '',
        salary: '',
        experienceLevel: '',
        location: '',
        jobType: '',
        position: '',
    });

    const [loading, setLoading] = useState(false);

    // ✅ fetch job by id
    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${params.id}`, {
                    withCredentials: true,
                });
                if (res.data.success) {
                    const job = res.data.job;
                    setInput({
                        title: job?.title || '',
                        description: job?.description || '',
                        requirements: job?.requirements?.join(', ') || '',
                        salary: job?.salary || '',
                        experienceLevel: job?.experienceLevel || '',
                        location: job?.location || '',
                        jobType: job?.jobType || '',
                        position: job?.position || '',
                    });
                }
            } catch (error) {
                console.log(error);
                toast.error(error.response?.data?.message || 'Failed to fetch job');
            }
        };
        fetchJob();
    }, [params.id]);

    // ✅ handle input
    const changeEventHandler = e =>
        setInput({ ...input, [e.target.name]: e.target.value });

    // ✅ submit update
    const submitHandler = async e => {
        e.preventDefault();
        try {
            setLoading(true);
            const res = await axios.put(`${JOB_API_END_POINT}/update/${params.id}`, input, {
                withCredentials: true,
            });

            if (res.data.success) {
                toast.success(res.data.message);
                navigate('/admin/jobs');
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50">
            <Navbar />
            <div className="max-w-5xl mx-auto my-10 p-6 md:p-10 bg-white shadow-xl rounded-3xl border border-gray-100">
                <div className="flex items-center justify-between mb-8">
                    <Button
                        onClick={() => navigate('/admin/jobs')}
                        variant="outline"
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition"
                    >
                        <ArrowLeft />
                        Back
                    </Button>
                    <h1 className="text-3xl font-bold text-gray-800">Edit Job</h1>
                </div>

                <form
                    onSubmit={submitHandler}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    <div className="flex flex-col gap-2">
                        <Label className="font-semibold text-gray-700">Job Title</Label>
                        <Input
                            type="text"
                            name="title"
                            value={input.title}
                            onChange={changeEventHandler}
                            placeholder="Enter job title"
                            className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    <div className="flex flex-col gap-2 md:col-span-2">
                        <Label className="font-semibold text-gray-700">Description</Label>
                        <Textarea
                            name="description"
                            value={input.description}
                            onChange={changeEventHandler}
                            placeholder="Enter job description"
                            className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
                            rows={4}
                        />
                    </div>

                    <div className="flex flex-col gap-2 md:col-span-2">
                        <Label className="font-semibold text-gray-700">Requirements</Label>
                        <Input
                            type="text"
                            name="requirements"
                            value={input.requirements}
                            onChange={changeEventHandler}
                            placeholder="Skills (comma separated)"
                            className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label className="font-semibold text-gray-700">Salary</Label>
                        <Input
                            type="number"
                            name="salary"
                            value={input.salary}
                            onChange={changeEventHandler}
                            placeholder="Enter salary"
                            className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label className="font-semibold text-gray-700">Experience Level</Label>
                        <Input
                            type="number"
                            name="experienceLevel"
                            value={input.experienceLevel}
                            onChange={changeEventHandler}
                            placeholder="Years of experience"
                            className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label className="font-semibold text-gray-700">Location</Label>
                        <Input
                            type="text"
                            name="location"
                            value={input.location}
                            onChange={changeEventHandler}
                            placeholder="City, Country"
                            className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label className="font-semibold text-gray-700">Job Type</Label>
                        <Input
                            type="text"
                            name="jobType"
                            value={input.jobType}
                            onChange={changeEventHandler}
                            placeholder="Full-time, Part-time, Remote..."
                            className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label className="font-semibold text-gray-700">Open Positions</Label>
                        <Input
                            type="number"
                            name="position"
                            value={input.position}
                            onChange={changeEventHandler}
                            placeholder="Number of positions"
                            className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    <div className="md:col-span-2 flex justify-end gap-4 mt-6">
                        {loading ? (
                            <Button className="flex items-center gap-2 px-6 py-2 bg-indigo-500 text-white rounded-xl shadow-md hover:bg-indigo-600 transition w-full md:w-auto">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Updating...
                            </Button>
                        ) : (
                            <Button
                                type="submit"
                                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md transition w-full md:w-auto"
                            >
                                Update Job
                            </Button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default JobSetup;
