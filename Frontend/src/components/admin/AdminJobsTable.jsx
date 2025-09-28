import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Avatar, AvatarImage } from '../ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Edit2, Eye, MoreHorizontal } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const JobsTable = () => {
    const { allAdminJobs, searchJobByText } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] = useState(allAdminJobs);
    const navigate = useNavigate();

    useEffect(() => {
        const filteredJobs = allAdminJobs.filter((job) => {
            if (!searchJobByText) return true;
            return (
                job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
                job?.company?.name?.toLowerCase().includes(searchJobByText.toLowerCase())
            );
        });
        setFilterJobs(filteredJobs);
    }, [allAdminJobs, searchJobByText]);

    return (
        <div className="overflow-x-auto rounded-2xl shadow-lg border border-gray-200 bg-white">
            <Table className="min-w-full">
                <TableHeader>
                    <TableRow className="bg-gray-100">
                        <TableHead className="text-left">Company</TableHead>
                        <TableHead className="text-left">Role</TableHead>
                        <TableHead className="text-left">Date</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filterJobs?.map((job, index) => (
                        <TableRow
                            key={job._id}
                            className={`transition hover:bg-gray-50 ${index % 2 === 0 ? '' : 'bg-gray-50'}`}
                        >
                            {/* Company */}
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={job?.company?.logo} />
                                    </Avatar>
                                    <span className="font-medium">{job?.company?.name}</span>
                                </div>
                            </TableCell>

                            {/* Role */}
                            <TableCell>{job?.title}</TableCell>

                            {/* Date */}
                            <TableCell>{job?.createdAt?.split('T')[0]}</TableCell>

                            {/* Action */}
                            <TableCell className="text-right">
                                <Popover>
                                    <PopoverTrigger>
                                        <MoreHorizontal className="cursor-pointer hover:text-indigo-600 transition" />
                                    </PopoverTrigger>
                                    <PopoverContent className="w-36 p-2 rounded-lg shadow-md bg-white border border-gray-200">
                                        <div
                                            onClick={() => navigate(`/admin/jobs/${job._id}/edit`)}
                                            className="flex items-center gap-2 px-2 py-1 hover:bg-indigo-50 rounded-md cursor-pointer transition"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                            <span>Edit</span>
                                        </div>
                                        <div
                                            onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                                            className="flex items-center gap-2 px-2 py-1 mt-1 hover:bg-indigo-50 rounded-md cursor-pointer transition"
                                        >
                                            <Eye className="w-4 h-4" />
                                            <span>Applicants</span>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};

export default JobsTable;
