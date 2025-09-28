import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import { Button } from '../ui/button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';
import useGetCompanyById from '@/hooks/useGetCompanyById';

const CompanySetup = () => {
  const params = useParams();
  useGetCompanyById(params.id);

  const { singleCompany } = useSelector(store => store.company);
  const [input, setInput] = useState({
    name: '',
    description: '',
    website: '',
    location: '',
    file: null,
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const changeEventHandler = e => setInput({ ...input, [e.target.name]: e.target.value });
  const changeFileHandler = e => setInput({ ...input, file: e.target.files?.[0] });

  const submitHandler = async e => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', input.name);
    formData.append('description', input.description);
    formData.append('website', input.website);
    formData.append('location', input.location);
    if (input.file) formData.append('file', input.file);

    try {
      setLoading(true);
      const res = await axios.put(`${COMPANY_API_END_POINT}/update/${params.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate('/admin/companies');
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (singleCompany) {
      setInput({
        name: singleCompany.name || '',
        description: singleCompany.description || '',
        website: singleCompany.website || '',
        location: singleCompany.location || '',
        file: singleCompany.file || null,
      });
    }
  }, [singleCompany]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 from-indigo-50 to-white">
      <Navbar />
      <div className="max-w-5xl mx-auto my-10 p-6 md:p-10 bg-white shadow-xl rounded-3xl border border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={() => navigate('/admin/companies')}
            variant="outline"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition"
          >
            <ArrowLeft />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-gray-800">Company Setup</h1>
        </div>

        <form onSubmit={submitHandler} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <Label className="font-semibold text-gray-700">Company Name</Label>
            <Input
              type="text"
              name="name"
              value={input.name}
              onChange={changeEventHandler}
              placeholder="Enter company name"
              className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label className="font-semibold text-gray-700">Description</Label>
            <Input
              type="text"
              name="description"
              value={input.description}
              onChange={changeEventHandler}
              placeholder="Short description"
              className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label className="font-semibold text-gray-700">Website</Label>
            <Input
              type="text"
              name="website"
              value={input.website}
              onChange={changeEventHandler}
              placeholder="https://example.com"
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

          <div className="md:col-span-2 flex flex-col gap-2">
            <Label className="font-semibold text-gray-700">Company Logo</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={changeFileHandler}
              className="rounded-xl border-gray-300 focus:ring-2 focus:ring-indigo-400"
            />
            {input.file && (
              <img
                src={URL.createObjectURL(input.file)}
                alt="preview"
                className="w-32 h-32 object-cover rounded-xl mt-2 shadow-md"
              />
            )}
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
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md  transition w-full md:w-auto"
              >
                Update Company
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanySetup;
