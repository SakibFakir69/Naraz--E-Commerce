import React from 'react';
import { Clock, CheckCircle2, XCircle, Wallet, TrendingUp, Search, ArrowUpRight } from 'lucide-react';
import { useTransactionList } from '../../network/api/topup';

const TransactionList = () => {
  const { data = [], loading } = useTransactionList();

  // --- CALCULATIONS ---
  // 1. Total Successful Balance
  const totalBalance = data
    .filter(tx => tx.status === 'completed' || tx.status === 'success')
    .reduce((acc, curr) => acc + parseFloat(curr.amount), 0);

  // 2. Total Pending (Money in transit)
  const pendingBalance = data
    .filter(tx => tx.status === 'pending')
    .reduce((acc, curr) => acc + parseFloat(curr.amount), 0);

  // 3. Last Deposit (Most recent transaction)
  const lastDeposit = data.length > 0 ? data[0].amount : 0;

  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': case 'success': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'pending': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'failed': case 'rejected': return 'bg-rose-50 text-rose-700 border-rose-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Financial Overview</h1>
          <p className="text-slate-500 text-sm">Real-time calculation of your shop's wallet and top-up history.</p>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Main Balance Card */}
          <div className="bg-indigo-600 rounded-3xl p-6 shadow-lg shadow-indigo-200 text-white flex flex-col justify-between min-h-[160px]">
            <div>
              <div className="flex items-center gap-2 opacity-80 mb-1">
                <Wallet size={16} />
                <span className="text-[11px] font-bold uppercase tracking-widest">Available Balance</span>
              </div>
              <h2 className="text-4xl font-black">${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
            </div>
            <div className="flex items-center gap-2 text-indigo-100 text-xs font-medium">
              <CheckCircle2 size={14} /> Confirmed Funds
            </div>
          </div>

          {/* Pending Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <Clock size={16} />
                <span className="text-[11px] font-bold uppercase tracking-widest">Pending Top-ups</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800">${pendingBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
            </div>
            <div className="text-amber-600 text-xs font-bold flex items-center gap-1">
               Processing by Bank
            </div>
          </div>

          {/* Last Activity Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <TrendingUp size={16} />
                <span className="text-[11px] font-bold uppercase tracking-widest">Last Deposit</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800">${parseFloat(lastDeposit).toLocaleString()}</h2>
            </div>
            <div className="text-slate-400 text-xs font-medium">
              Latest request status: <span className="text-slate-600 font-bold">{data[0]?.status || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction Info</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Account Details</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  [1, 2, 3].map(i => <tr key={i} className="animate-pulse"><td colSpan="4" className="p-8 bg-slate-50/30"></td></tr>)
                ) : data.map((tx) => (
                  <tr key={tx.id} className="group hover:bg-slate-50 transition-all">
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-slate-800">{tx.bank_name}</p>
                      <p className="text-[10px] text-slate-400">{new Date(tx.created_at).toLocaleString()}</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs font-semibold text-slate-600">{tx.account_holder_name}</p>
                      <p className="text-[10px] font-mono text-slate-400 italic">Acc: {tx.account_number}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-slate-900">${parseFloat(tx.amount).toFixed(2)}</span>
                        <span className="text-[9px] font-bold text-indigo-400 tracking-tighter">{tx.currency}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase border ${getStatusStyles(tx.status)}`}>
                        {tx.status}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionList;