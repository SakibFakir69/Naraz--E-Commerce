// src/pages/Dashboard.jsx
import React from 'react';
import AnalyticsDashboard from '../Components/AnalyticsDashboard';

const ProfileDashboard = () => {


  return (
    <>
      <h1 className="text-2xl font-semibold mb-4 text-teal-500"> Dashboard</h1>
      <p className='text-white'>Welcome to your dashboard. Put cards, charts, stats here.</p>

      {/* Example quick cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white  rounded-lg shadow"><span className='font-bold '>Total Users:</span>  120</div>

        <div className="p-4 bg-white  rounded-lg shadow"> <span className='font-bold '> Sales:</span> $4,200</div>
        <div className="p-4 bg-white  rounded-lg shadow"> <span className='font-bold'> Active:</span> 18</div>
      </div>



      
      {/* Marketing analyting  */}
      {/* <AnalyticsDashboard/> */}


    </>
  );
};

export default ProfileDashboard;
