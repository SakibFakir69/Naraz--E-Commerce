import React, { useState } from 'react';

const CustomerChatPage = () => {
  const [messages] = useState([
    { 
      id: 1, 
      type: 'text', 
      sender: 'customer', 
      senderName: "Alex Johnson",
      content: "Hello! I'm checking on order #4452.", 
      time: "10:30 AM" 
    },
    { 
      id: 2, 
      type: 'template', 
      sender: 'agent', 
      senderName: "Support Bot",
      title: "Shipping Update", 
      content: "Your order has been shipped and is on its way!", 
      imageUrl: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?w=400&q=80",
      buttonText: "Track Now",
      time: "10:32 AM" 
    }
  ]);

  return (
    <div className="flex h-screen bg-white md:bg-gray-100 font-sans overflow-hidden">
      
      {/* 1. Sidebar - Responsive: Hidden on Mobile */}
      <aside className="hidden lg:flex flex-col w-80 bg-white border-r">
        <div className="p-5 border-b flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">Chats</h1>
          
        </div>
        <div className="flex-1 overflow-y-auto">
          {/* Active User Example */}
          <div className="flex items-center p-4 bg-blue-50 border-l-4 border-blue-500 cursor-pointer">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">AJ</div>
            <div className="ml-3 overflow-hidden">
              <p className="font-semibold text-gray-900 leading-tight">Alex Johnson</p>
              <p className="text-xs text-blue-600 truncate">Check order #4452</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Main Chat Area */}
      <main className="flex flex-col flex-1 h-full bg-white relative">
        
        {/* Header - Fixed */}
        <header className="flex items-center p-4 border-b bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <button className="lg:hidden mr-3 text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="relative">
            <div className="w-10 h-10 bg-blue-600 rounded-full text-white flex items-center justify-center font-bold">AJ</div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="ml-3">
            <p className="font-bold text-gray-800 text-sm md:text-base leading-none">Alex Johnson</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Order Support</p>
          </div>
        </header>

        {/* Messages Body */}
        <section className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8 bg-slate-50/50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex w-full items-start ${msg.sender === 'customer' ? 'flex-row' : 'flex-row-reverse'}`}>
              
              {/* Profile Icon */}
              <div className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm shadow-sm
                ${msg.sender === 'customer' ? 'bg-blue-500 mr-2 md:mr-3' : 'bg-gray-700 ml-2 md:ml-3'}`}>
                {msg.sender === 'customer' ? 'C' : 'S'}
              </div>

              {/* Message Content Area */}
              <div className={`flex flex-col max-w-[85%] md:max-w-[70%] ${msg.sender === 'customer' ? 'items-start' : 'items-end'}`}>
                {/* Name Label */}
                <span className="text-[11px] font-bold text-gray-400 mb-1 px-1 uppercase tracking-tight">
                  {msg.senderName} • {msg.time}
                </span>

                {/* Text Message Bubble */}
                {msg.type === 'text' && (
                  <div className={`p-3 md:p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed
                    ${msg.sender === 'customer' 
                      ? 'bg-white text-gray-800 rounded-tl-none border border-gray-100' 
                      : 'bg-blue-600 text-white rounded-tr-none'}`}>
                    {msg.content}
                  </div>
                )}

                {/* Template Message Bubble */}
                {msg.type === 'template' && (
                  <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md w-full">
                    {msg.imageUrl && (
                      <img src={msg.imageUrl} alt="Shipping" className="w-full h-32 md:h-48 object-cover border-b" />
                    )}
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 text-base mb-1">{msg.title}</h3>
                      <p className="text-sm text-gray-600 mb-4 leading-snug">{msg.content}</p>
                      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-200 transition-all active:scale-95">
                        {msg.buttonText}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Input Area - Fixed at bottom */}
        <footer className="p-3 md:p-4 border-t bg-white">
          <div className="max-w-4xl mx-auto flex items-center bg-gray-50 rounded-2xl px-3 py-1 border border-gray-200 focus-within:border-blue-400 transition-colors">
            <button className="p-2 text-gray-400 hover:text-blue-500 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <input 
              type="text" 
              placeholder="Write a message..." 
              className="flex-1 bg-transparent outline-none text-sm md:text-base py-3 px-2 text-gray-700"
            />
            <button className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-100">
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

export default CustomerChatPage;