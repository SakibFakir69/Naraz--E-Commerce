import React, { useEffect, useState } from "react";
import { MessageSquare, Calendar, ChevronRight, FileText, Copy } from "lucide-react";
import api from "../../Axios/AxiosApiInstance";
import {format} from 'date-fns';
import getCookieToken from "../../utils/cookies";
import { copyButton } from "../../utils/copyTemplate";

function TemplatesList() {

  const [ data , setData]=useState([]);
  const token = getCookieToken();
  
  
  useEffect(()=>{

    const fetchData =async ()=>{

      try {
        const res = await api('/api/messaging/templates/',{
          headers:{
            Authorization:`Bearer ${token}`
          }
        })
        const data = await res?.data;
        setData(data);
        
      } catch (error) {
        console.log(error)
        
      }
    }
    fetchData();

  },[])
  console.log(data);



  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">Message Templates</h2>
        <p className="text-sm text-gray-500">View your existing messaging assets</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Template Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Content Preview</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date Created</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
           
            { (!data || data.length === 0) ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                  <FileText className="mx-auto h-10 w-10 text-gray-300 mb-2" />
                  <p>No templates found in your account.</p>
                </td>
              </tr>
            ) : (
              /* Map data if it exists */
              data?.map((template) => (
                <tr 
                  key={template._id} 
                  className="hover:bg-teal-50/30 transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-teal-50 text-teal-600 rounded">
                        <MessageSquare size={16} />
                      </div>
                      <span className="font-medium text-gray-900">{template.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <p className="truncate max-w-xs">
                      {template.body || template.description || "No preview"}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                      {template.status || 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-gray-400" />
                      {  format(new Date(template.created_at), "dd MMM yyyy, hh:mm a")}
                    </div>
                  </td>
                 
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TemplatesList;