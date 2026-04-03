import React, { useState } from 'react';

const ShopOwnerChatpage = () => {
  // Mock data for the Chat List (Left Sidebar)
  const chatList = [
    { id: 1, name: "Alex Johnson", lastMsg: "Check order #4452", time: "10:30 AM", active: true, unread: 2 },
    { id: 2, name: "Maria Garcia", lastMsg: "Is this in stock?", time: "09:15 AM", active: false, unread: 0 },
  ];

  // Mock messages with Text and Template types
  const [messages] = useState([
    { 
      id: 1, 
      type: 'text', 
      sender: 'customer', 
      senderName: "Alex Johnson",
      content: "Hello! I'm checking on order #4452. Has it shipped?", 
      time: "10:30 AM",
      avatar: "A"
    },
    { 
      id: 2, 
      type: 'template', 
      sender: 'owner', 
      senderName: "My Shop (You)",
      title: "Shipping Update", 
      content: "Good news! Your order is packed and ready for pickup.", 
      imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80",
      buttonText: "View Tracking",
      time: "10:32 AM",
      avatar: "S"
    }
  ]);

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      
      {/* 1. Sidebar - Chat List (Hidden on mobile) */}
      <aside className="hidden md:flex flex-col w-80 lg:w-96 bg-white border-r">
        <div className="p-6 border-b flex justify-between items-center bg-white sticky top-0">
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Orders Chat</h1>
         
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {chatList.map((chat) => (
            <div key={chat.id} className={`flex items-center p-4 cursor-pointer transition-colors border-b ${chat.active ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-50'}`}>
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold flex-shrink-0">
                {chat.name.charAt(0)}
              </div>
              <div className="ml-4 flex-1 overflow-hidden">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
                  <span className="text-[10px] text-gray-400">{chat.time}</span>
                </div>
                <p className="text-sm text-gray-500 truncate">{chat.lastMsg}</p>
              </div>
              {chat.unread > 0 && (
                <div className="ml-2 w-5 h-5 bg-blue-600 text-white text-[10px] flex items-center justify-center rounded-full">
                  {chat.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* 2. Main Chat Area */}
      <main className="flex flex-col flex-1 bg-white relative">
        
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b bg-white/95 backdrop-blur z-10">
          <div className="flex items-center">
            <button className="md:hidden mr-3 text-gray-500">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
              A
            </div>
            <div className="ml-3">
              <h2 className="font-bold text-gray-800 text-base leading-none">Alex Johnson</h2>
              <p className="text-[11px] text-green-500 font-semibold mt-1 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span> Active Now
              </p>
            </div>
          </div>
          
        </header>

        {/* Messages Body */}
        <section className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 bg-[#f8fafc]">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex w-full items-start ${msg.sender === 'customer' ? 'flex-row' : 'flex-row-reverse'}`}>
              
              {/* Profile Icon */}
              <div className={`w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0
                ${msg.sender === 'customer' ? 'bg-blue-500 mr-3' : 'bg-gray-800 ml-3'}`}>
                {msg.avatar}
              </div>

              {/* Message Content */}
              <div className={`flex flex-col max-w-[85%] md:max-w-[65%] ${msg.sender === 'customer' ? 'items-start' : 'items-end'}`}>
                <span className="text-[10px] font-bold text-gray-400 mb-1 px-1 uppercase tracking-widest">
                  {msg.senderName} • {msg.time}
                </span>

                {/* Text UI */}
                {msg.type === 'text' && (
                  <div className={`p-4 rounded-2xl text-sm md:text-base shadow-sm leading-relaxed
                    ${msg.sender === 'customer' 
                      ? 'bg-white text-gray-800 rounded-tl-none border border-gray-100' 
                      : 'bg-indigo-600 text-white rounded-tr-none'}`}>
                    {msg.content}
                  </div>
                )}

                {/* Template UI */}
                {msg.type === 'template' && (
                  <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xl w-full">
                    {msg.imageUrl && (
                      <img src={msg.imageUrl} alt="Context" className="w-full h-40 object-cover border-b" />
                    )}
                    <div className="p-5">
                      <div className="flex items-center mb-2">
                        <span className="bg-indigo-100 text-indigo-700 text-[10px] font-black px-2 py-0.5 rounded mr-2 tracking-tighter uppercase">Template</span>
                        <h4 className="font-bold text-gray-900 text-base">{msg.title}</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{msg.content}</p>
                      <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all">
                        {msg.buttonText}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Action Bar & Input */}
        <footer className="p-4 border-t bg-white">
          {/* Quick Actions for Owner */}
          <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
             <button className="whitespace-nowrap flex items-center bg-gray-100 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-2 rounded-full text-xs font-bold transition">
               📦 Send Shipping Template
             </button>
             <button className="whitespace-nowrap flex items-center bg-gray-100 hover:bg-indigo-50 hover:text-indigo-600 px-4 py-2 rounded-full text-xs font-bold transition">
               📄 Send Invoice
             </button>
          </div>

          <div className="flex items-center bg-gray-50 rounded-2xl px-4 py-2 border border-gray-200 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400 transition-all">
            <input 
              type="text" 
              placeholder="Reply to Alex..." 
              className="flex-1 bg-transparent outline-none text-sm py-2 px-2 text-gray-700"
            />
            <button className="bg-indigo-600 text-white p-2.5 rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform rotate-90" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default ShopOwnerChatpage;