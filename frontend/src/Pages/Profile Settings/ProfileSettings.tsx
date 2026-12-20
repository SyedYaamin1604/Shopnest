import { useState } from "react";
import {
  FaPen,
  FaLock,
  FaArrowRight,
  FaPlus,
  FaPenToSquare,
  FaTrash,
  FaCircleCheck,
} from "react-icons/fa6";
import AddressModal from "../../Component/Addressmodal.tsx";
import type { AddressFormData } from "../../Component/Addressmodal.tsx";

const shopNestSettingsTabs = [
  "Personal Info",
  "Security",
  "Addresses",
  "Payment Methods",
  "Notifications",
];

const initialShopNestAddresses: AddressFormData[] = [
  {
    id: 1,
    label: "Home",
    primary: true,
    name: "Sarah Ahmed",
    street: "House #42, Street 7",
    area: "Sector F-7/1",
    city: "Islamabad",
    postalCode: "44000",
    phone: "+92 300 1234567",
  },
  {
    id: 2,
    label: "Work",
    primary: false,
    name: "Sarah Ahmed",
    street: "Office 204, Creative Center",
    area: "E-Street, Block 4, Clifton",
    city: "Karachi",
    postalCode: "",
    phone: "",
  },
];

const ProfileSettings = () => {
  const [activeTab, setActiveTab] = useState("Personal Info");
  const [shopNestAddresses, setShopNestAddresses] = useState(initialShopNestAddresses);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [addressModalMode, setAddressModalMode] = useState<"add" | "update">("add");
  const [selectedAddress, setSelectedAddress] = useState<AddressFormData | null>(null);

  const toggleTab = (tab: string) => {
    setActiveTab(tab);
  };

  const openAddAddressModal = () => {
    setAddressModalMode("add");
    setSelectedAddress(null);
    setIsAddressModalOpen(true);
  };

  const openUpdateAddressModal = (address: AddressFormData) => {
    setAddressModalMode("update");
    setSelectedAddress(address);
    setIsAddressModalOpen(true);
  };

  const handleSaveAddress = (data: AddressFormData) => {
    if (addressModalMode === "update") {
      const updatedAddresses = shopNestAddresses.map((address) => {
        return address.id === data.id ? data : address;
      });
      setShopNestAddresses(updatedAddresses);
    } else {
      const newAddress = { ...data, id: Date.now() };
      setShopNestAddresses([...shopNestAddresses, newAddress]);
    }
  };

  const showPersonalInfo = activeTab === "Personal Info";
  const showSecurity = activeTab === "Personal Info" || activeTab === "Security";
  const showAddresses = activeTab === "Personal Info" || activeTab === "Addresses";
  return (
    <div className="w-full min-w-0">
      {/* Header Start */}
      <header className="mb-8 sm:mb-12">
        <h1 className="text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight text-on-background">Profile Settings</h1>
      </header>
      {/* Header End */}

      {/* Tab Bar Start */}
      <div className="flex gap-6 sm:gap-8 mb-8 sm:mb-10 border-b border-(--primary)/20 overflow-x-auto [&::-webkit-scrollbar]:hidden">
        {shopNestSettingsTabs.map((tab) => {
          return (
            <button
              key={tab}
              className={
                activeTab === tab
                  ? "pb-4 text-(--primary) font-semibold border-b-2 border-(--primary) text-sm whitespace-nowrap cursor-pointer shrink-0"
                  : "pb-4 text-zinc-500 font-medium text-sm hover:text-(--primary) transition-colors whitespace-nowrap cursor-pointer shrink-0"
              }
              onClick={() => toggleTab(tab)}
            >
              {tab}
            </button>
          );
        })}
      </div>
      {/* Tab Bar End */}

      {/* Personal Info Section Start */}
      {showPersonalInfo ? (
        <section className="mb-12 sm:mb-16">
          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-6 sm:gap-8 mb-8 sm:mb-10 text-center sm:text-left">
            <div className="relative shrink-0">
              <img
                alt="Sarah Ahmed profile"
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover shadow-sm border-2 border-white"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnH9tlv4Ali9xJbZk4WchbECA2YS7DyENCUsSxFUB6jyyYqxaOU6tHQzRmNHfo6wbpLkA395r6IJL13_xvM69L92EfM0A_nNOCMziJpARB6yodQHOyOa15voqwZ1ZE1DT23f7rRwENIGR1ANRkdpgaSptvJFVToLwWUFTijlPRd3IdkfFptvm36m2OVHdnMLx2iVLMBXfhR54YlZzEMIHxiYZZkRse9YshenKrYJoslZkS80Mc2rTglSjLrt1gvXXwNJdAj2JvXS8"
              />
              <button className="absolute bottom-0 right-0 bg-(--primary) text-white p-2 rounded-full shadow-lg hover:scale-105 transition-transform cursor-pointer">
                <FaPen className="text-sm" />
              </button>
            </div>
            <div>
              <div className="flex justify-center sm:justify-start gap-4">
                <button className="text-(--primary) font-semibold text-sm hover:underline cursor-pointer">Upload photo</button>
                <button className="text-error font-semibold text-sm hover:underline cursor-pointer">Remove</button>
              </div>
              <p className="text-zinc-500 text-xs mt-2">JPG, GIF or PNG. Max size of 800K</p>
            </div>
          </div>

          <form className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">First Name</label>
              <input
                className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
                type="text"
                defaultValue="Sarah"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Last Name</label>
              <input
                className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
                type="text"
                defaultValue="Ahmed"
              />
            </div>
            <div className="space-y-1.5 lg:col-span-2">
              <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Email Address</label>
              <div className="relative">
                <input
                  className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 pr-28 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
                  type="email"
                  defaultValue="sarah.ahmed@example.com"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-surface-container-high px-3 py-1 rounded-full text-[10px] font-bold text-on-secondary-fixed-variant flex items-center gap-1">
                  <FaCircleCheck className="text-sm" />
                  VERIFIED
                </span>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Phone Number</label>
              <input
                className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
                type="tel"
                defaultValue="+92 300 1234567"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Date of Birth</label>
              <input
                className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
                type="date"
                defaultValue="1992-05-14"
              />
            </div>
            <div className="lg:col-span-2 pt-6">
              <button
                className="w-full sm:w-auto bg-(--primary) hover:opacity-90 text-white font-semibold py-3 px-8 rounded-lg transition-all active:scale-95 shadow-sm cursor-pointer"
                type="button"
              >
                Save Changes
              </button>
            </div>
          </form>
        </section>
      ) : null}
      {/* Personal Info Section End */}

      {showPersonalInfo && showSecurity ? <div className="h-px bg-outline-variant/20 w-full mb-12 sm:mb-16"></div> : null}

      {/* Security Section Start */}
      {showSecurity ? (
        <section className="mb-12 sm:mb-16">
          <h4 className="text-lg sm:text-xl font-bold mb-6 sm:mb-8">Security</h4>
          <div className="space-y-6">
            <div className="bg-surface-container-lowest p-4 sm:p-6 rounded-xl border border-gray-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-lg bg-primary-fixed/30 flex items-center justify-center text-(--primary)">
                  <FaLock className="text-lg" />
                </div>
                <div>
                  <h5 className="font-bold text-sm">Two-factor authentication</h5>
                  <p className="text-xs text-zinc-500">Add an extra layer of security to your account</p>
                </div>
              </div>
              <div className="relative inline-block w-12 h-6 rounded-full bg-surface-container-highest cursor-pointer shrink-0 self-start sm:self-auto">
                <div className="absolute left-1 top-1 w-4 h-4 bg-(--primary) rounded-full shadow-sm transition-all transform translate-x-6"></div>
              </div>
            </div>
            <button className="flex items-center gap-2 text-(--primary) font-bold text-sm hover:gap-3 transition-all cursor-pointer">
              Change Password <FaArrowRight className="text-lg" />
            </button>
          </div>
        </section>
      ) : null}
      {/* Security Section End */}

      {showSecurity && showAddresses ? <div className="h-px bg-outline-variant/20 w-full mb-12 sm:mb-16"></div> : null}

      {/* Address Management Start */}
      {showAddresses ? (
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
            <h4 className="text-lg sm:text-xl font-bold">Shipping Addresses</h4>
            <button
              className="flex items-center justify-center gap-2 text-(--primary) font-bold text-sm border-2 border-(--primary) px-4 py-2 rounded-lg hover:bg-(--primary) hover:text-white transition-all cursor-pointer"
              onClick={openAddAddressModal}
            >
              <FaPlus className="text-lg" /> Add New Address
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {shopNestAddresses.map((address) => {
              return (
                <div
                  key={address.id}
                  className={
                    address.primary
                      ? "p-6 bg-surface-container-lowest rounded-xl border-l-4 border-t border-r border-b border-gray-300 shadow-sm relative group"
                      : "p-6 bg-surface-container-lowest rounded-xl border border-gray-300 hover:border-(--primary)/40 transition-all relative group"
                  }
                >
                  <div className="flex justify-between items-start mb-4">
                    <span
                      className={
                        address.primary
                          ? "bg-primary-fixed text-(--primary) text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest"
                          : "bg-surface-container-highest text-zinc-500 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest"
                      }
                    >
                      {address.label}
                    </span>
                    <div className="flex gap-3">
                      <button
                        className="text-zinc-500 hover:text-(--primary) transition-colors cursor-pointer"
                        onClick={() => openUpdateAddressModal(address)}
                      >
                        <FaPenToSquare className="text-lg" />
                      </button>
                      <button className="text-zinc-500 hover:text-error transition-colors cursor-pointer">
                        <FaTrash className="text-lg" />
                      </button>
                    </div>
                  </div>
                  <h5 className="font-bold mb-1">{address.name}</h5>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {address.street}
                    <br />
                    {address.area}
                    <br />
                    {address.city}
                    {address.postalCode ? `, ${address.postalCode}` : ""}
                    {address.phone ? (
                      <>
                        <br />
                        {address.phone}
                      </>
                    ) : null}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}
      {/* Address Management End */}

      {/* Placeholder for tabs without dedicated content yet */}
      {activeTab === "Payment Methods" || activeTab === "Notifications" ? (
        <section className="text-center py-16 border border-gray-300 rounded-xl bg-surface-container-lowest">
          <p className="text-zinc-500 text-sm font-medium">{activeTab} settings coming soon.</p>
        </section>
      ) : null}

      {/* Address Modal Start */}
      <AddressModal
        key={selectedAddress ? selectedAddress.id : "new"}
        isOpen={isAddressModalOpen}
        mode={addressModalMode}
        initialData={selectedAddress}
        onClose={() => setIsAddressModalOpen(false)}
        onSave={handleSaveAddress}
      />
      {/* Address Modal End */}
    </div>
  );
};

export default ProfileSettings;