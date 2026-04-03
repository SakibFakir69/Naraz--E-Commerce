import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import { customStyles } from "../style/modal";
import getCookieToken from "../utils/cookies";
import api from "../Axios/AxiosApiInstance";

const token = getCookieToken();

const Marketing = () => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1); // 1: Templates, 2: Customers
  const [templates, setTemplates] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [history, setHistory] = useState([]);

  // Selection States
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedCustomers, setSelectedCustomers] = useState([]);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [tplRes, custRes, histRes] = await Promise.all([
        api.get("/api/messaging/templates/", config),
        api.get("/account/customers/", config), // Updated endpoint
        api.get("/api/messaging/templates/", config),
      ]);
      console.log(tplRes , custRes, histRes)

      setTemplates(tplRes.data || []);
      setCustomers(custRes.data || []);
      setHistory(histRes.data || []);
    } catch (error) {
      console.error("Error fetching marketing data:", error);
    }
  };

  const handleSelectAll = () => {
    if (selectedCustomers.length === customers.length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(customers.map((c) => c.id));
    }
  };

  const handleSendMessages = async () => {
    try {
      const payload = {
        template_id: selectedTemplate.id,
        customer_ids: selectedCustomers,
      };

      await api.post("/api/marketing/send/", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Marketing campaign launched successfully!");
      closeModal();
      fetchInitialData();
    } catch (error) {
      alert("Error sending messages. Check console for details.");
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    setStep(1);
    setSelectedTemplate(null);
    setSelectedCustomers([]);
  };

  console.log(history , ' history')

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">Marketing Center</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-md font-medium transition-colors shadow-sm"
        >
          Start Marketing
        </button>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-gray-300 border-b">
              <th className="p-4 text-sm font-semibold text-gray-600">Date</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Body</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Media</th>
              
            </tr>
          </thead>
          <tbody>
            {history.length > 0 ? (
              history.map((h) => (
                <tr key={h.id} className="border-b border-gray-300 last:border-0 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">{new Date(h.created_at).toLocaleDateString()}</td>
                  <td className="p-4 text-sm font-medium text-gray-800">{h.body}</td>
                  <td className="p-4">
                    {h.media ? (
                      <img 
                        src={h.media} 
                        className="w-10 h-10 object-cover rounded border" 
                        alt="Template media" 
                      />
                    ) : (
                      <span className="text-gray-400 text-xs">No media</span>
                    )}
                  </td>
                 
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-8 text-center text-gray-400 italic">
                  No campaigns sent yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Multi-Step Marketing Modal */}
      <Modal isOpen={modalIsOpen} onRequestClose={closeModal} style={customStyles} ariaHideApp={false}>
        <div className="w-[900px] max-w-full bg-white flex flex-col h-[600px]">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                {step === 1 ? "Choose Messaging Template" : "Select Target Customers"}
              </h2>
              <span className="text-xs text-teal-600 font-bold uppercase tracking-widest">
                Step {step} of 2
              </span>
            </div>
            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-hidden p-6">
            {step === 1 ? (
              <div className="flex gap-6 h-full">
                {/* Left: Scrollable Template List */}
                <div className="w-1/2 overflow-y-auto space-y-3 pr-2">
                  {templates.map((t) => (
                    <div
                      key={t.id}
                      onClick={() => setSelectedTemplate(t)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedTemplate?.id === t.id
                          ? "border-teal-500 bg-teal-50"
                          : "border-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <h4 className="font-bold text-gray-800">{t.name || t.title}</h4>
                      <p className="text-xs text-gray-500 line-clamp-1">{t.body}</p>
                    </div>
                  ))}
                </div>

                {/* Right: Template Preview */}
                <div className="w-1/2 bg-gray-50 rounded-xl border border-gray-200 p-6 flex flex-col shadow-inner">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-4 tracking-tighter">Preview Window</p>
                  {selectedTemplate ? (
                    <div className="bg-white p-5 rounded shadow-sm flex-1 border border-gray-100">
                      {selectedTemplate.media && (
                        <img src={selectedTemplate.media} className="w-full h-32 object-contain mb-4 rounded" alt="media" />
                      )}
                      <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">{selectedTemplate.title}</h3>
                      <p className="text-gray-700 text-sm italic mb-4 leading-relaxed">"{selectedTemplate.body}"</p>
                      <p className="text-xs text-gray-400 text-right">{selectedTemplate.footer}</p>
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                      Select a template to preview its content
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Step 2: Customer List */
              <div className="h-full flex flex-col">
                <div className="flex justify-between items-center mb-4 px-2">
                  <span className="text-sm font-medium text-gray-600">{customers.length} Customers Found</span>
                  <button 
                    onClick={handleSelectAll}
                    className="text-sm font-bold text-teal-600 hover:underline"
                  >
                    {selectedCustomers.length === customers.length ? "Deselect All" : "Select All"}
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto border border-gray-300 rounded-lg bg-white">
                  {customers.map((c) => (
                    <label key={c.id} className="flex items-center justify-between p-4 border-b last:border-0 border-gray-300 hover:bg-gray-50 cursor-pointer">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800">{c.name || "Unknown Customer"}</span>
                        <span className="text-xs text-gray-500">{c.phone_number || c.email}</span>
                      </div>
                      <input
                        type="checkbox"
                        className="h-5 w-5 accent-teal-600 rounded"
                        checked={selectedCustomers.includes(c.id)}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedCustomers([...selectedCustomers, c.id]);
                          else setSelectedCustomers(selectedCustomers.filter((id) => id !== c.id));
                        }}
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-gray-300 border-t flex justify-end gap-3 bg-gray-50">
            <button
              onClick={step === 1 ? closeModal : () => setStep(1)}
              className="px-5 py-2 text-gray-600 font-semibold hover:bg-gray-200 rounded transition-colors"
            >
              {step === 1 ? "Cancel" : "Back"}
            </button>
            {step === 1 ? (
              <button
                disabled={!selectedTemplate}
                onClick={() => setStep(2)}
                className="bg-teal-600 text-white px-8 py-2 rounded font-bold disabled:opacity-50 shadow-md transition-transform active:scale-95"
              >
                Next Step
              </button>
            ) : (
              <button
                disabled={selectedCustomers.length === 0}
                onClick={handleSendMessages}
                className="bg-teal-600 text-white px-8 py-2 rounded font-bold disabled:opacity-50 shadow-md transition-transform active:scale-95"
              >
                Send to {selectedCustomers.length} Customers
              </button>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Marketing;