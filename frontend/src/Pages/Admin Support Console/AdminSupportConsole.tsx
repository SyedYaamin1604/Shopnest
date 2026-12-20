import { useState } from "react";
import {
  IoFilterOutline,
  IoPersonOutline,
  IoChatbubbleOutline,
  IoClose,
  IoImageOutline,
  IoDownloadOutline,
  IoAttachOutline,
  IoSend,
  IoCheckmark,
} from "react-icons/io5";

interface SupportTicket {
  id: number;
  priority: "high" | "medium" | "low";
  ticketId: string;
  title: string;
  customerName: string;
  userId: string;
  comments: number;
  updatedAt: string;
}

interface ServiceHealthStat {
  id: number;
  value: string;
  label: string;
}

interface ChatMessage {
  id: number;
  sender: "user" | "admin";
  message: string;
  timestamp: string;
  attachment?: string;
}

const supportTicketsData: SupportTicket[] = [
  {
    id: 1,
    priority: "high",
    ticketId: "#T-8921",
    title: "Order #4402 - Payment verification failure on JazzCash",
    customerName: "Ahmed Khan",
    userId: "SN-9021",
    comments: 8,
    updatedAt: "Updated 12m ago",
  },
  {
    id: 2,
    priority: "medium",
    ticketId: "#T-8919",
    title: "Damaged product received: Linen Shirt Collection",
    customerName: "Sara Malik",
    userId: "SN-1102",
    comments: 3,
    updatedAt: "Updated 2h ago",
  },
  {
    id: 3,
    priority: "low",
    ticketId: "#T-8915",
    title: "Request for change of delivery address",
    customerName: "Bilal Ahmed",
    userId: "SN-7742",
    comments: 1,
    updatedAt: "Updated 5h ago",
  },
  {
    id: 4,
    priority: "medium",
    ticketId: "#T-8910",
    title: "Size exchange inquiry for Suede Loafers",
    customerName: "Hina Raza",
    userId: "SN-3390",
    comments: 5,
    updatedAt: "Updated 1d ago",
  },
];

const serviceHealthStatsData: ServiceHealthStat[] = [
  {
    id: 1,
    value: "1.4h",
    label: "Avg. Response Time",
  },
  {
    id: 2,
    value: "94%",
    label: "CSAT Score",
  },
];

const quickActionsData: string[] = [
  "Request Screenshot",
  "Refund Initiated",
  "Escalate to Tech",
];

const ticketConversationData: ChatMessage[] = [
  {
    id: 1,
    sender: "user",
    message:
      "Assalam o Alaikum, I tried to pay for my order using JazzCash, the amount was deducted from my account but the order status on ShopNest still shows 'Pending Payment'. Please check this immediately as the item was a gift.",
    timestamp: "Oct 24, 10:46 AM",
  },
  {
    id: 2,
    sender: "admin",
    message:
      "Hi Ahmed, thank you for reaching out. We are sorry for the inconvenience. Our team is currently verifying the transaction with JazzCash. Could you please provide the Transaction ID (TID) from your SMS receipt?",
    timestamp: "Oct 24, 11:15 AM",
  },
  {
    id: 3,
    sender: "user",
    message:
      "Yes, the TID is 0922114556. Please let me know once it's confirmed.",
    timestamp: "Oct 24, 11:20 AM",
    attachment: "Screenshot_JazzCash.jpg",
  },
];

function AdminSupportConsole() {
  const [activeStatusTab, setActiveStatusTab] = useState<
    "open" | "resolved"
  >("open");

  const [isTicketModalOpen, setIsTicketModalOpen] = useState<boolean>(false);

  const [selectedTicket, setSelectedTicket] =
    useState<SupportTicket | null>(null);

  const [isInternalNote, setIsInternalNote] = useState<boolean>(false);

  const handleOpenTicket = (ticket: SupportTicket) => {
    setSelectedTicket(ticket);
    setIsTicketModalOpen(true);
  };

  const handleCloseTicket = () => {
    setIsTicketModalOpen(false);
    setSelectedTicket(null);
    setIsInternalNote(false);
  };

  const getPriorityClasses = (
    priority: SupportTicket["priority"]
  ): string => {
    if (priority === "high") {
      return "bg-[var(--error)]/10 text-[var(--error)]";
    }

    if (priority === "medium") {
      return "bg-[var(--warning)]/10 text-[var(--warning)]";
    }

    return "bg-gray-100 text-gray-500";
  };

  const getPriorityLabel = (
    priority: SupportTicket["priority"]
  ): string => {
    if (priority === "high") {
      return "High Priority";
    }

    if (priority === "medium") {
      return "Medium Priority";
    }

    return "Low Priority";
  };

  return (
    <div className="w-full min-h-screen bg-[var(--secondary)] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* ==================== PAGE HEADER ==================== */}

      <div className="mb-8 lg:mb-10">
        <p className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.05em] text-[var(--theme-text)] mb-2">
          Service Excellence
        </p>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--primary-text)]">
          Support Console
        </h1>
      </div>

      {/* ==================== MAIN CONTENT ==================== */}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* ==================== TICKET LIST ==================== */}

        <div className="lg:col-span-7 space-y-4">
          {/* Tabs + Sort */}

          <div className="flex flex-wrap justify-between items-center gap-3 mb-4 sm:mb-6">
            {/* Status Tabs */}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveStatusTab("open")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  activeStatusTab === "open"
                    ? "bg-[var(--primary)] text-[var(--secondary-text)]"
                    : "bg-gray-200 text-gray-500 hover:bg-gray-300"
                }`}
              >
                Open Tickets (24)
              </button>

              <button
                type="button"
                onClick={() => setActiveStatusTab("resolved")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  activeStatusTab === "resolved"
                    ? "bg-[var(--primary)] text-[var(--secondary-text)]"
                    : "bg-gray-200 text-gray-500 hover:bg-gray-300"
                }`}
              >
                Resolved (142)
              </button>
            </div>

            {/* Sort Button */}

            <button
              type="button"
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[var(--theme-text)] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <IoFilterOutline className="text-sm" />

              Sort by Recent
            </button>
          </div>

          {/* Tickets */}

          <div className="space-y-4">
            {supportTicketsData.map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => handleOpenTicket(ticket)}
                className="bg-white p-5 sm:p-6 rounded-xl border border-gray-200 hover:shadow-xl hover:border-[var(--primary)]/20 transition-all duration-300 cursor-pointer group"
              >
                {/* Ticket Top Row */}

                <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    {/* Priority */}

                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${getPriorityClasses(
                        ticket.priority
                      )}`}
                    >
                      {getPriorityLabel(ticket.priority)}
                    </span>

                    {/* Ticket ID */}

                    <span className="text-gray-400 text-xs">
                      {ticket.ticketId}
                    </span>
                  </div>

                  {/* Updated Time */}

                  <span className="text-gray-400 text-[11px] font-medium whitespace-nowrap">
                    {ticket.updatedAt}
                  </span>
                </div>

                {/* Ticket Title */}

                <h3 className="text-base sm:text-lg font-bold text-[var(--primary-text)] group-hover:text-[var(--theme-text)] transition-colors duration-200 mb-3">
                  {ticket.title}
                </h3>

                {/* Ticket Details */}

                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <IoPersonOutline className="text-sm" />

                    User ID: {ticket.userId}
                  </span>

                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <IoChatbubbleOutline className="text-sm" />

                    {ticket.comments}{" "}
                    {ticket.comments === 1 ? "Comment" : "Comments"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ==================== SERVICE HEALTH SIDEBAR ==================== */}

        <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
          {/* Service Health */}

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200">
            <h4 className="text-[11px] font-bold tracking-widest uppercase text-gray-500 mb-6">
              Service Health
            </h4>

            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              {serviceHealthStatsData.map((stat) => (
                <div key={stat.id}>
                  <p className="text-2xl sm:text-3xl font-bold text-[var(--theme-text)]">
                    {stat.value}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Digest */}

          <div className="relative overflow-hidden rounded-2xl h-64 sm:h-80 border border-gray-200">
            <img
              className="w-full h-full object-cover"
              alt="Minimalist corporate office reception"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGHA88aUTc4hUBPrrJf8kyUF0HoANcrJCmu9wqkHvC07RwWSmo-9GU_xmkSKpSSb2ONRLvo0y8CMief9RRqqJaeD43oy8Wcsev2z6R86CLHHwE8ct_RV130S_p8WG339Pzf2R3HfhU-HMoTxC9IvUgziDUJst-_eXvQKC7FJzJsNqx09u-WnNEIxi5603_Kqk6vhTPWLcPd10Dh7VXVUKaWc59y8QpPrf2YzEHy6Qs5ARm9BvJ1euGXRqRmNF-0stVnsBXltEP1n8"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/85 to-transparent flex items-end p-6 sm:p-8">
              <div>
                <p className="text-[var(--secondary-text)]/80 text-xs font-bold uppercase tracking-widest mb-1">
                  Weekly Digest
                </p>

                <h4 className="text-[var(--secondary-text)] text-lg sm:text-xl font-bold">
                  Maintaining the Premium Service Standard
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== TICKET DETAIL DRAWER ==================== */}

      {isTicketModalOpen && selectedTicket && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          {/* Overlay */}

          <div
            onClick={handleCloseTicket}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          />

          {/* Drawer */}

          <div className="relative w-full max-w-2xl bg-[var(--secondary)] h-full shadow-2xl flex flex-col">
            {/* ==================== DRAWER HEADER ==================== */}

            <div className="p-6 sm:p-8 border-b border-gray-200 flex justify-between items-start gap-4">
              <div className="min-w-0">
                {/* Priority + Ticket ID */}

                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getPriorityClasses(
                      selectedTicket.priority
                    )}`}
                  >
                    {getPriorityLabel(selectedTicket.priority)}
                  </span>

                  <span className="text-gray-400 text-xs">
                    {selectedTicket.ticketId}
                  </span>
                </div>

                {/* Title */}

                <h2 className="text-xl sm:text-2xl font-bold text-[var(--primary-text)] leading-tight">
                  {selectedTicket.title}
                </h2>

                {/* Customer */}

                <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                  <IoPersonOutline className="text-sm" />

                  Customer: {selectedTicket.customerName} (ID:{" "}
                  {selectedTicket.userId})
                </p>
              </div>

              {/* Close Button */}

              <button
                type="button"
                onClick={handleCloseTicket}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors duration-200 shrink-0"
              >
                <IoClose className="text-xl" />
              </button>
            </div>

            {/* ==================== CONVERSATION ==================== */}

            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              {/* Ticket Created */}

              <div className="flex justify-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-100 px-4 py-1 rounded-full">
                  Ticket Created: Oct 24, 10:45 AM
                </span>
              </div>

              {/* Messages */}

              {ticketConversationData.map((chatMessage) => {
                if (chatMessage.sender === "user") {
                  return (
                    <div
                      key={chatMessage.id}
                      className="flex gap-3 sm:gap-4 items-start max-w-[90%] sm:max-w-[85%]"
                    >
                      {/* Avatar */}

                      <div className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full bg-[var(--primary)]/10 flex items-center justify-center text-[var(--theme-text)] font-bold text-xs">
                        AK
                      </div>

                      {/* Message */}

                      <div className="bg-white p-4 sm:p-5 rounded-2xl rounded-tl-none border border-gray-200">
                        <p className="text-sm leading-relaxed text-[var(--primary-text)]">
                          {chatMessage.message}
                        </p>

                        {/* Attachment */}

                        {chatMessage.attachment && (
                          <div className="mt-4 flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200">
                            <IoImageOutline className="text-[var(--theme-text)]" />

                            <span className="text-xs font-medium text-[var(--primary-text)] truncate">
                              {chatMessage.attachment}
                            </span>

                            <button
                              type="button"
                              className="ml-auto text-gray-500 hover:text-[var(--theme-text)] transition-colors duration-200 shrink-0"
                            >
                              <IoDownloadOutline className="text-sm" />
                            </button>
                          </div>
                        )}

                        {/* Timestamp */}

                        <p className="text-[10px] text-gray-400 mt-3">
                          {chatMessage.timestamp}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={chatMessage.id}
                    className="flex gap-3 sm:gap-4 items-start flex-row-reverse max-w-[90%] sm:max-w-[85%] ml-auto"
                  >
                    {/* Admin Avatar */}

                    <div className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[var(--theme-text)] font-bold text-xs">
                      SP
                    </div>

                    {/* Admin Message */}

                    <div className="bg-[var(--primary)] p-4 sm:p-5 rounded-2xl rounded-tr-none">
                      <p className="text-sm text-[var(--secondary-text)] leading-relaxed">
                        {chatMessage.message}
                      </p>

                      <p className="text-[10px] text-[var(--secondary-text)]/60 mt-3">
                        {chatMessage.timestamp}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ==================== REPLY AREA ==================== */}

            <div className="p-6 sm:p-8 bg-white border-t border-gray-200">
              {/* Quick Actions */}

              <div className="flex gap-3 mb-4 overflow-x-auto pb-2">
                {quickActionsData.map((action) => (
                  <button
                    key={action}
                    type="button"
                    className="shrink-0 px-4 py-2 bg-[var(--secondary)] rounded-full text-[11px] font-bold text-[var(--theme-text)] border border-gray-200 hover:bg-[var(--primary)]/10 transition-colors duration-200 whitespace-nowrap"
                  >
                    {action}
                  </button>
                ))}
              </div>

              {/* Textarea */}

              <div className="relative">
                <textarea
                  placeholder={
                    isInternalNote
                      ? "Type your internal note..."
                      : "Type your response..."
                  }
                  className="w-full bg-[var(--secondary)] border border-gray-200 focus:ring-2 focus:ring-[var(--primary)]/20 focus:outline-none rounded-2xl p-4 pr-16 text-sm resize-none h-28 sm:h-32"
                />

                {/* Send Controls */}

                <div className="absolute right-4 bottom-4 flex items-center gap-3">
                  {/* Attachment */}

                  <button
                    type="button"
                    className="text-gray-500 hover:text-[var(--theme-text)] transition-colors duration-200"
                  >
                    <IoAttachOutline className="text-lg" />
                  </button>

                  {/* Send */}

                  <button
                    type="button"
                    className="h-10 w-10 bg-[var(--primary)] text-[var(--secondary-text)] rounded-xl flex items-center justify-center hover:bg-[var(--theme-text)] transition-all duration-200 active:scale-95 shadow-lg shadow-[var(--primary)]/20"
                  >
                    <IoSend className="text-base" />
                  </button>
                </div>
              </div>

              {/* Bottom Controls */}

              <div className="flex flex-wrap justify-between items-center gap-4 mt-6">
                {/* Internal Note */}

                <button
                  type="button"
                  onClick={() => setIsInternalNote((prev) => !prev)}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <span
                    className={`h-5 w-5 rounded border flex items-center justify-center transition-colors duration-200 ${
                      isInternalNote
                        ? "bg-[var(--primary)] border-[var(--primary)]"
                        : "border-gray-300 group-hover:border-[var(--primary)]"
                    }`}
                  >
                    {isInternalNote && (
                      <IoCheckmark className="text-[14px] text-[var(--secondary-text)]" />
                    )}
                  </span>

                  <span className="text-xs font-medium text-gray-500">
                    Internal Note
                  </span>
                </button>

                {/* Resolve Ticket */}

                <button
                  type="button"
                  className="px-6 py-2 border-2 border-[var(--primary)] text-[var(--theme-text)] font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-[var(--primary)] hover:text-[var(--secondary-text)] transition-all duration-200"
                >
                  Resolve Ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminSupportConsole;