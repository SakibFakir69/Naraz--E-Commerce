

const ShopSetting = () => {

    return (
        <div>
             <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-teal-600 px-6 py-5">
          <h1 className="text-3xl font-bold text-white">
            Shop Settings
          </h1>
          <p className="text-teal-100 text-sm mt-1">
            Manage your shop policies & contact information
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-8">

          {/* CONTACT INFO */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              📞 Contact Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label font-medium">Contact Email</label>
                <input
                  type="email"
                  placeholder="shop@email.com"
                  className="input input-bordered w-full"
                />
              </div>

              <div>
                <label className="label font-medium">Contact Phone</label>
                <input
                  type="text"
                  placeholder="+880 1234 567890"
                  className="input input-bordered w-full"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="label font-medium">Shop Address</label>
              <textarea
                rows="3"
                placeholder="Enter full shop address"
                className="textarea textarea-bordered w-full"
              ></textarea>
            </div>
          </div>

          {/* POLICIES */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              📜 Shop Policies
            </h2>

            <div className="space-y-4">
              <div>
                <label className="label font-medium">
                  Return Policy
                </label>
                <textarea
                  rows="3"
                  placeholder="Describe your return policy"
                  className="textarea textarea-bordered w-full"
                ></textarea>
              </div>

              <div>
                <label className="label font-medium">
                  Shipping Policy
                </label>
                <textarea
                  rows="3"
                  placeholder="Describe your shipping policy"
                  className="textarea textarea-bordered w-full"
                ></textarea>
              </div>

              <div>
                <label className="label font-medium">
                  Privacy Policy
                </label>
                <textarea
                  rows="3"
                  placeholder="Describe your privacy policy"
                  className="textarea textarea-bordered w-full"
                ></textarea>
              </div>
            </div>
          </div>

          {/* SAVE BUTTON */}
          <div className="flex justify-end">
            <button className="btn bg-teal-600 hover:bg-teal-700 text-white px-8 text-lg rounded-xl">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
        </div>
    );
};

export default ShopSetting;