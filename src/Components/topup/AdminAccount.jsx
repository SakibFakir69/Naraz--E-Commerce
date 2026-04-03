import React, { useState } from 'react';
import { Copy, Check, Landmark, User, Hash, Globe, ShieldCheck, CreditCard } from 'lucide-react';

function AdminAccount() {
  const [copiedField, setCopiedField] = useState(null);

  const adminBankDetails = {
    bank_name: "Dutch Bangla Bank",
    account_holder_name: "Admin Management Team",
    account_number: "7017070312341234",
    routing_number: "701707",
    country: "Bangladesh",
    account_type: "Current",
    currency: "USD"
  };

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden sticky top-8">
      {/* Header with Verified Badge */}
      <div className="bg-slate-900 p-5 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Landmark size={20} className="text-blue-400" />
              Deposit Account
            </h2>
            <p className="text-slate-400 text-xs mt-1 font-medium">Official Admin Bank Details</p>
          </div>
          <div className="flex items-center gap-1 bg-blue-500/20 text-blue-300 px-2 py-1 rounded-md border border-blue-500/30">
            <ShieldCheck size={14} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Highlighted Account Number Card */}
        <div className="relative overflow-hidden group p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 transition-all hover:shadow-md">
          <div className="flex justify-between items-center relative z-10">
            <div>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">Account Number</p>
              <p className="text-xl font-mono font-bold text-slate-800 tracking-tight">
                {adminBankDetails.account_number}
              </p>
            </div>
            <button 
              onClick={() => handleCopy(adminBankDetails.account_number, 'acc')}
              className={`p-2.5 rounded-lg transition-all duration-300 ${
                copiedField === 'acc' 
                ? 'bg-green-500 text-white' 
                : 'bg-white text-blue-600 shadow-sm hover:shadow-indigo-200'
              }`}
            >
              {copiedField === 'acc' ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          {/* Subtle background decoration */}
          <CreditCard className="absolute -right-4 -bottom-4 text-blue-200/40 rotate-12" size={80} />
        </div>

        {/* Other Details List */}
        <div className="space-y-4 px-1">
          <DetailItem 
            icon={<User size={16} className="text-slate-400" />} 
            label="Beneficiary Name" 
            value={adminBankDetails.account_holder_name} 
          />
          
          <DetailItem 
            icon={<Landmark size={16} className="text-slate-400" />} 
            label="Bank" 
            value={adminBankDetails.bank_name} 
          />

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-50">
            <DetailItem 
              icon={<Hash size={16} className="text-slate-400" />} 
              label="Routing" 
              value={adminBankDetails.routing_number} 
            />
            <DetailItem 
              icon={<Globe size={16} className="text-slate-400" />} 
              label="Currency" 
              value={`${adminBankDetails.currency} (${adminBankDetails.country})`} 
            />
          </div>
        </div>

        {/* Interactive Instruction */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
          <div className="flex gap-3">
            <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 shrink-0 mt-0.5">
              !
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Make the transfer via your bank app, then upload the <strong>PDF or Screenshot</strong> of the successful transaction receipt on the form.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Optimized DetailItem for a Sidebar context
function DetailItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 bg-slate-100 p-1.5 rounded-md">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
          {label}
        </p>
        <p className="text-sm font-semibold text-slate-700 truncate">
          {value}
        </p>
      </div>
    </div>
  );
}

export default AdminAccount;