import React, { useEffect } from "react";
import { 
  ArrowLeft, Upload, MousePointerClick, 
  X, Trash2, Phone, Heading, Type
} from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import { useTemplatePost } from "../../network/api/template";
import { useNavigate } from "react-router";

const TemplateCreate = ({ onBack }) => {
  const [step, setStep] = React.useState(1);
  const { fetchTemplate, loading } = useTemplatePost(); 

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control, 
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      title: "",
      body: "",
      footer: "",
      buttons: [], 
      mediaFile: null,
      mediaPreview: null,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "buttons",
  });
 
  const navigate= useNavigate();
  const formData = watch();

  // Button Validation Logic
  const webButtonCount = formData.buttons?.filter(b => b.type === "WEB").length || 0;
  const callButtonCount = formData.buttons?.filter(b => b.type === "CALL").length || 0;

  const handleAddButton = (type) => {
    if (formData.buttons.length >= 3) return toast.error("Maximum 3 buttons total");
    if (type === "WEB" && webButtonCount >= 2) return toast.error("Max 2 Website buttons");
    if (type === "CALL" && callButtonCount >= 1) return toast.error("Max 1 Call button");
    
    append({ type, text: "", value: "" });
  };

  const handleMediaChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Revoke old object URL to prevent memory leaks
    if (formData.mediaPreview) URL.revokeObjectURL(formData.mediaPreview);
    
    setValue("mediaFile", file);
    setValue("mediaPreview", URL.createObjectURL(file));
  };

  const onSubmit = handleSubmit(async (data) => {
    const loadingToast = toast.loading("Saving template...");
    try {
      const payload = new FormData();
      payload.append("name", data.name);
      payload.append("title", data.title || "");
      payload.append("body", data.body || "");
      payload.append("footer", data.footer || "");
      
      if (data.mediaFile) {
        payload.append("media", data.mediaFile); 
      }

      // Append buttons if any exist
      if (data.buttons && data.buttons.length > 0) {
        // Mapping buttons for backend compatibility
        payload.append("button_name", data.buttons[0].text || "");
        payload.append("button_link", data.buttons[0].value || "");
        payload.append("button_type", data.buttons[0].type || "");
        payload.append("buttons_json", JSON.stringify(data.buttons));
      }

      await fetchTemplate(payload);

      toast.success("Template saved!", { id: loadingToast });
      navigate('/dashboard/template')
      reset();

      if (onBack) setTimeout(onBack, 800);
    } catch (err) {
      console.log(err);
      toast.error("Error saving data", { id: loadingToast });
    }
  });

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (formData.mediaPreview) URL.revokeObjectURL(formData.mediaPreview);
    };
  }, []);

  if (step === 1) {
    return (
      <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-3xl shadow-xl border border-gray-100">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">New Template</h2>
        <p className="text-sm text-gray-500 mb-6">Enter a name to start designing your message.</p>
        <input 
          {...register("name", { required: true })} 
          placeholder="e.g., Summer_Sale_Blast"
          className="w-full p-4 border border-gray-200 rounded-xl mb-6 outline-none focus:ring-2 focus:ring-teal-500 transition-all"
        />
        <button 
          onClick={() => { if(formData.name) setStep(2); else toast.error("Template name is required"); }}
          className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-lg shadow-teal-100"
        >
          Design Template
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6 bg-gray-50 min-h-screen">
      <Toaster />
      <div className="flex-1 bg-white p-8 rounded-3xl shadow-sm border border-gray-200 overflow-y-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => setStep(1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ArrowLeft size={24}/></button>
          <h2 className="text-xl font-extrabold text-gray-800 uppercase tracking-tight">Design: {formData.name}</h2>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          {/* Media Header */}
          <div className="space-y-2">
            <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">1. Media Header</label>
            <div className={`border-2 border-dashed rounded-2xl p-4 text-center transition-all ${formData.mediaPreview ? 'border-teal-500 bg-teal-50/30' : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'}`}>
              {formData.mediaPreview ? (
                <div className="relative group">
                  <img src={formData.mediaPreview} className="h-48 mx-auto rounded-xl object-cover shadow-md" alt="preview" />
                  <button type="button" onClick={() => { setValue("mediaFile", null); setValue("mediaPreview", null); }} className="absolute -top-2 -right-2 p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600"><X size={16}/></button>
                </div>
              ) : (
                <label className="cursor-pointer block py-8">
                  <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                  <p className="text-sm text-gray-600 font-semibold">Click to upload image</p>
                  <p className="text-xs text-gray-400 mt-1">Recommended size: 800x400px</p>
                  <input type="file" className="hidden" onChange={handleMediaChange} accept="image/*" />
                </label>
              )}
            </div>
          </div>

          {/* Title and Body */}
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">2. Message Title (Header)</label>
              <input {...register("title")} placeholder="Catchy Headline..." className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 font-bold text-gray-700" />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">3. Message Content</label>
              <textarea {...register("body", { required: true })} placeholder="Type your message here..." className="w-full p-4 border border-gray-200 rounded-xl h-40 outline-none focus:ring-2 focus:ring-teal-500 resize-none leading-relaxed" />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">4. Footer Text</label>
              <input {...register("footer")} placeholder="e.g. Reply UNSUBSCRIBE to opt out" className="w-full p-4 border border-gray-200 rounded-xl text-sm text-gray-500 italic" />
            </div>
          </div>

          {/* Buttons Section */}
          <div className="pt-6 border-t border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">5. Call to Action Buttons ({formData.buttons.length}/3)</label>
              <div className="flex gap-2">
                <button type="button" onClick={() => handleAddButton("WEB")} className="text-[11px] bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-md shadow-blue-100 flex items-center gap-2">
                  <MousePointerClick size={14}/> Website
                </button>
                <button type="button" onClick={() => handleAddButton("CALL")} className="text-[11px] bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-md shadow-green-100 flex items-center gap-2">
                  <Phone size={14}/> Call
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field, index) => (
                <div key={field.id} className="p-5 bg-gray-50 rounded-2xl border border-gray-200 relative group animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`p-1.5 rounded-lg ${formData.buttons[index]?.type === "WEB" ? "bg-blue-100 text-blue-600" : "bg-green-100 text-green-600"}`}>
                      {formData.buttons[index]?.type === "WEB" ? <MousePointerClick size={14}/> : <Phone size={14}/>}
                    </div>
                    <span className="text-[10px] font-black text-gray-500 uppercase">{formData.buttons[index]?.type} BUTTON</span>
                  </div>
                  
                  <button type="button" onClick={() => remove(index)} className="absolute top-5 right-5 text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={20}/></button>
                  
                  <div className="space-y-3">
                    <input {...register(`buttons.${index}.text`, { required: true })} placeholder="Button Label" className="w-full p-3 border border-gray-200 rounded-xl text-sm bg-white" />
                    <input {...register(`buttons.${index}.value`, { required: true })} placeholder={formData.buttons[index]?.type === "WEB" ? "https://..." : "+1234567890"} className="w-full p-3 border border-gray-200 rounded-xl text-sm bg-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-teal-600 text-white font-bold py-5 rounded-2xl hover:bg-teal-700 active:scale-[0.98] transition-all disabled:bg-gray-300 shadow-xl shadow-teal-100 text-lg">
            {loading ? "Sending to Server..." : "Create Template"}
          </button>
        </form>
      </div>

      {/* WhatsApp Mobile Preview */}
      <div className="w-full lg:w-[400px] flex flex-col items-center">
        <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6">Mobile Preview</h3>
        <div className="w-[320px] h-[650px] bg-[#0b141a] rounded-[3rem] p-3 shadow-2xl border-[8px] border-gray-800 relative">
          {/* Background Image Container */}
          <div className="w-full h-full bg-[#E5DDD5] rounded-[2.2rem] overflow-hidden flex flex-col p-3 relative" style={{backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")'}}>
            
            {/* The Message Bubble */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden w-full mt-4 max-w-[95%]">
              {/* Image Preview inside the bubble */}
              {formData.mediaPreview && (
                <div className="w-full bg-gray-100 overflow-hidden">
                   <img src={formData.mediaPreview} className="w-full h-36 object-cover" alt="media" />
                </div>
              )}
              
              <div className="p-3">
                {formData.title && <p className="font-bold text-[14px] text-gray-900 mb-1">{formData.title}</p>}
                <p className="text-[12.5px] text-gray-800 whitespace-pre-wrap leading-tight">
                  {formData.body || "Your message content will appear here..."}
                </p>
                {formData.footer && (
                  <p className="text-[10px] text-gray-400 mt-2 font-medium">{formData.footer}</p>
                )}
                <div className="flex justify-end mt-1">
                   <span className="text-[9px] text-gray-400">12:00 PM</span>
                </div>
              </div>

              {/* Action Buttons inside bubble */}
              <div className="border-t border-gray-50 divide-y divide-gray-50">
                {formData.buttons?.map((btn, i) => (
                  <div key={i} className="py-2.5 text-center text-[#00A884] font-bold text-[13px] flex items-center justify-center gap-2 hover:bg-gray-50">
                    {btn.type === "WEB" ? <MousePointerClick size={14}/> : <Phone size={14}/>}
                    {btn.text || "Action Button"}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateCreate;