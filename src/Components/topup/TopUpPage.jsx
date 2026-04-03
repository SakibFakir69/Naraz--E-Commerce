import React from 'react';
import { useForm } from 'react-hook-form';
import { Upload } from 'lucide-react';
import { useTopUp } from '../../network/api/topup';
import toast, { Toaster } from 'react-hot-toast';
import AdminAccount from './AdminAccount';

const TopUpPage = () => {
  const { submitTopUp, loading } = useTopUp(); 
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { country: 'Bangladesh', account_type: 'current', currency: 'USD' }
  });

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key === 'receipt') {
        formData.append('receipt', data.receipt[0]);
      } else {
        formData.append(key, data[key]);
      }
    });

    try {
      await submitTopUp(formData); 
      toast.success("Top-up request submitted successfully!");
      reset();
    } catch (err) {
      console.log(err);
      toast.error("Failed to submit request. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Toaster/>

        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Balance Top-Up</h1>
          <p className="text-slate-500">Add funds to your shop wallet by transferring to our bank.</p>
        </header>

        {/* --- MAIN LAYOUT CONTAINER --- */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* LEFT SIDE: Admin Account Details */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-8">
            <AdminAccount />
            
            <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl">
               <p className="text-sm text-blue-700 font-medium">
                 Step 1: Copy these details to make your transfer. <br/>
                 Step 2: Fill the form on the right to notify us.
               </p>
            </div>
          </div>

          {/* RIGHT SIDE: Submission Form */}
          <main className="w-full lg:w-2/3">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 md:p-8 space-y-6">
                
                {/* Amount Field */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Amount to Top-Up</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">USD</span>
                    <input 
                      type="number" 
                      step="0.01"
                      {...register("amount", { required: "Amount is required", min: 1 })}
                      placeholder="0.00"
                      className={`w-full pl-14 pr-4 py-3 bg-white border ${errors.amount ? 'border-red-500' : 'border-slate-200'} rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-xl font-semibold`}
                    />
                  </div>
                  {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Bank Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Your Bank Name</label>
                    <input 
                      {...register("bank_name", { required: "Bank name is required" })}
                      placeholder="e.g. Dutch Bangla Bank"
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    {errors.bank_name && <p className="text-red-500 text-xs mt-1">{errors.bank_name.message}</p>}
                  </div>

                  {/* Account Holder */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Account Holder Name</label>
                    <input 
                      {...register("account_holder_name", { required: "Name is required" })}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    {errors.account_holder_name && <p className="text-red-500 text-xs mt-1">{errors.account_holder_name.message}</p>}
                  </div>

                  {/* Account Number */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Account Number</label>
                    <input 
                      {...register("account_number", { required: "Account number is required" })}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    {errors.account_number && <p className="text-red-500 text-xs mt-1">{errors.account_number.message}</p>}
                  </div>

                  {/* Routing Number */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Routing Number</label>
                    <input 
                      {...register("routing_number", { required: "Routing number is required" })}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    {errors.routing_number && <p className="text-red-500 text-xs mt-1">{errors.routing_number.message}</p>}
                  </div>

                  {/* Account Type */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Account Type</label>
                    <select 
                      {...register("account_type")}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    >
                      <option value="current">Current</option>
                      <option value="savings">Savings</option>
                    </select>
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                    <input 
                      {...register("country")}
                      readOnly
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-500 outline-none"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description / Notes</label>
                  <textarea 
                    rows="2"
                    {...register("description")}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  ></textarea>
                </div>

                {/* File Upload Section */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Payment Receipt (Screenshot/PDF)</label>
                  <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-8 hover:bg-slate-50 transition-colors group text-center">
                    <input 
                      type="file" 
                      accept="image/*,.pdf"
                      {...register("receipt", { required: "Receipt is required" })}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    />
                    <div className="flex flex-col items-center">
                      <div className="p-3 bg-indigo-50 rounded-full text-indigo-600 group-hover:scale-110 transition-transform">
                        <Upload size={24} />
                      </div>
                      <p className="mt-3 text-sm font-medium text-slate-900">Click to upload or drag and drop</p>
                      <p className="text-xs text-slate-500">Max file size: 5MB (JPG, PNG, PDF)</p>
                    </div>
                  </div>
                  {errors.receipt && <p className="text-red-500 text-xs mt-1">{errors.receipt.message}</p>}
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-teal-600 text-white font-bold py-4 rounded-xl hover:bg-teal-700 shadow-lg transition-all disabled:bg-slate-300"
                  >
                    {loading ? "Processing..." : "Submit Top-Up Request"}
                  </button>
                </div>

              </div>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}

export default TopUpPage;