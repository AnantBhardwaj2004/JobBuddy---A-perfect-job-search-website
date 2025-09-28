import React, { useState } from 'react';
import Navbar from '../shared/Navbar';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';
import { setSingleCompany } from '@/redux/companySlice';

const CompanyCreate = () => {
    const navigate = useNavigate();
    const [companyName, setCompanyName] = useState('');
    const dispatch = useDispatch();

    const registerNewCompany = async () => {
        if (!companyName.trim()) {
            toast.error("Company name cannot be empty");
            return;
        }
        try {
            const res = await axios.post(
                `${COMPANY_API_END_POINT}/register`,
                { companyName },
                {
                    headers: { 'Content-Type': 'application/json' },
                    withCredentials: true,
                }
            );
            if (res?.data?.success) {
                dispatch(setSingleCompany(res.data.company));
                toast.success(res.data.message);
                const companyId = res?.data?.company?._id;
                navigate(`/admin/companies/${companyId}`);
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-3xl mx-auto my-16 p-8 bg-white shadow-lg rounded-2xl">
                <h1 className="text-3xl font-bold mb-2 text-gray-800">
                    Create Your Company
                </h1>
                <p className="text-gray-500 mb-6">
                    Enter your company name. You can change it later if needed.
                </p>

                <div className="mb-6">
                    <Label className="mb-2">Company Name</Label>
                    <Input
                        type="text"
                        placeholder="JobHunt, Microsoft etc."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full"
                    />
                </div>

                <div className="flex justify-end gap-4">
                    <Button
                        variant="outline"
                        onClick={() => navigate("/admin/companies")}
                        className="px-6 py-2"
                    >
                        Cancel
                    </Button>
                    <Button onClick={registerNewCompany} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2">
                        Continue
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default CompanyCreate;
