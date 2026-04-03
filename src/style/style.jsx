

 export const getStatusStyle = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'accepted':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'rejected':
        return 'bg-rose-100 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

 export
  const getStatusIcon = (status) => {
    if (status === 'pending') return <Clock size={14} />;
    if (status === 'accepted') return <CheckCircle2 size={14} />;
    return <XCircle size={14} />;
  };