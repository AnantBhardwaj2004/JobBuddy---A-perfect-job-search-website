import React, { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '@/utils/constant';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAllApplicants } from '@/redux/applicationSlice';
import { Card } from "@/components/ui/card";
import { Users } from "lucide-react";

const Applicants = () => {
    const params = useParams();
    const dispatch = useDispatch();
    const { applicants } = useSelector(store => store.application);

    useEffect(() => {
        const fetchAllApplicants = async () => {
            try {
                const res = await axios.get(
                    `${APPLICATION_API_END_POINT}/${params.id}/applicants`,
                    { withCredentials: true }
                );
                dispatch(setAllApplicants(res.data.job));
            } catch (error) {
                console.log(error);
            }
        };
        fetchAllApplicants();
    }, []);

    return (
        <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-6 py-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                            Applicants
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Manage and review all job applications.
                        </p>
                    </div>
                    <Card className="flex items-center gap-3 px-5 py-3 bg-white shadow-md rounded-2xl">
                        <Users className="w-6 h-6 text-blue-600" />
                        <span className="text-lg font-semibold text-gray-700">
                            {applicants?.applications?.length || 0} Applicants
                        </span>
                    </Card>
                </div>

                {/* Applicants Table */}
                <div className="bg-white shadow-md rounded-2xl p-6">
                    <ApplicantsTable />
                </div>
            </div>
        </div>
    );
};

export default Applicants;
