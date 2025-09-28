import React, { useState, useEffect } from 'react';
import Navbar from '../shared/Navbar';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import CompaniesTable from './CompaniesTable';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import useGetAllCompanies from '@/hooks/useGetAllCompanies';
import { setSearchCompanyByText } from '@/redux/companySlice';

const Companies = () => {
    useGetAllCompanies();
    const [input, setInput] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSearchCompanyByText(input));
    }, [input, dispatch]);

    return (
        <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen">
            <Navbar />

            <div className="max-w-6xl mx-auto my-10 p-4">
                {/* Search & Action Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-15">
                    <Input
                        className="w-full md:w-1/2 rounded-lg shadow-sm border border-gray-300 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
                        placeholder="Filter companies by name..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <Button
                        onClick={() => navigate("/admin/companies/create")}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-5 py-2 shadow-md transition"
                    >
                        New Company
                    </Button>
                </div>
                <CompaniesTable />

                
            </div>
        </div>
    );
};

export default Companies;
