import { useState } from "react";
import { FaXmark } from "react-icons/fa6";

interface AddressFormData {
  id?: number;
  label: string;
  primary: boolean;
  name: string;
  street: string;
  area: string;
  city: string;
  postalCode: string;
  phone: string;
}

interface AddressModalProps {
  isOpen: boolean;
  mode: "add" | "update";
  initialData: AddressFormData | null;
  onClose: () => void;
  onSave: (data: AddressFormData) => void;
}

const AddressModal = ({ isOpen, mode, initialData, onClose, onSave }: AddressModalProps) => {
  const [label, setLabel] = useState(initialData ? initialData.label : "Home");
  const [name, setName] = useState(initialData ? initialData.name : "");
  const [street, setStreet] = useState(initialData ? initialData.street : "");
  const [area, setArea] = useState(initialData ? initialData.area : "");
  const [city, setCity] = useState(initialData ? initialData.city : "");
  const [postalCode, setPostalCode] = useState(initialData ? initialData.postalCode : "");
  const [phone, setPhone] = useState(initialData ? initialData.phone : "");
  const [primary, setPrimary] = useState(initialData ? initialData.primary : false);

  const modalTitle = mode === "update" ? "Update Address" : "Add New Address";

  const handleSave = () => {
    onSave({
      id: initialData ? initialData.id : undefined,
      label,
      primary,
      name,
      street,
      area,
      city,
      postalCode,
      phone,
    });
    onClose();
  };

  return isOpen ? (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg max-h-[90vh] overflow-y-auto">
        {/* Modal Header Start */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-300">
          <h3 className="text-lg font-bold">{modalTitle}</h3>
          <button className="text-zinc-500 hover:text-error transition-colors cursor-pointer" onClick={onClose}>
            <FaXmark className="text-xl" />``
          </button>
        </div>
        {/* Modal Header End */}

        {/* Modal Form Start */}
        <div className="px-6 py-6 space-y-5">
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Address Label</label>
            <select
              className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all cursor-pointer"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            >
              <option value="Home">Home</option>
              <option value="Work">Work</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Full Name</label>
            <input
              className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
              type="text"
              placeholder="Sarah Ahmed"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Street Address</label>
            <input
              className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
              type="text"
              placeholder="House #42, Street 7"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Area / Sector</label>
            <input
              className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
              type="text"
              placeholder="Sector F-7/1"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">City</label>
              <input
                className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
                type="text"
                placeholder="Islamabad"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Postal Code</label>
              <input
                className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
                type="text"
                placeholder="44000"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Phone Number</label>
            <input
              className="w-full h-12 bg-surface-container-lowest border border-gray-300 rounded-lg px-4 focus:ring-1 focus:ring-(--primary) focus:border-(--primary) outline-none transition-all"
              type="tel"
              placeholder="+92 300 1234567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              className="w-4 h-4 accent-(--primary) cursor-pointer"
              type="checkbox"
              checked={primary}
              onChange={(e) => setPrimary(e.target.checked)}
            />
            <span className="text-sm text-zinc-500 font-medium">Set as primary address</span>
          </label>
        </div>
        {/* Modal Form End */}

        {/* Modal Footer Start */}
        <div className="flex flex-col sm:flex-row gap-3 px-6 py-5 border-t border-gray-300">
          <button
            className="w-full sm:w-auto sm:ml-auto order-2 sm:order-1 border-2 border-gray-300 text-zinc-500 font-semibold py-3 px-8 rounded-lg hover:bg-surface-container-lowest transition-all cursor-pointer"
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="w-full sm:w-auto order-1 sm:order-2 bg-(--primary) hover:opacity-90 text-white font-semibold py-3 px-8 rounded-lg transition-all active:scale-95 shadow-sm cursor-pointer"
            type="button"
            onClick={handleSave}
          >
            {mode === "update" ? "Update Address" : "Save Address"}
          </button>
        </div>
        {/* Modal Footer End */}
      </div>
    </div>
  ) : null;
};

export default AddressModal;
export type { AddressFormData };