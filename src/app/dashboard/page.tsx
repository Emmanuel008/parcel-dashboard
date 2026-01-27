"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

// Icon Components
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const ParcelIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
);

const AgentIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const RouteIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
  </svg>
);

const ReportIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
  </svg>
);

const BellIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

export default function Dashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState("DASHBOARD");

  const handleLogout = () => {
    router.push("/login");
  };

  const menuItems = [
    { id: "DASHBOARD", label: "DASHBOARD", icon: <HomeIcon /> },
    { id: "PARCEL_MANAGEMENT", label: "PARCEL MANAGEMENT", icon: <ParcelIcon /> },
    { id: "AGENT_MANAGEMENT", label: "AGENT MANAGEMENT", icon: <AgentIcon /> },
    { id: "ROUTE_MANAGEMENT", label: "ROUTE MANAGEMENT", icon: <RouteIcon /> },
    { id: "REPORT_MANAGER", label: "REPORT MANAGER", icon: <ReportIcon /> },
  ];

  return (
    <div className="flex h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      {/* Sidebar */}
      <div className="w-72 text-white" style={{ backgroundColor: '#1E293B' }}>
        <div className="flex items-center gap-2 p-6 border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <Image
            src="/images/parcellogo.png"
            alt="Parcel Logo"
            width={60}
            height={60}
            className="object-contain"
          />
          <span className="font-semibold text-lg">Admin Panel</span>
        </div>
        
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                activeMenu === item.id
                  ? "text-white font-semibold"
                  : "text-white"
              }`}
              style={activeMenu === item.id 
                ? { backgroundColor: '#F59E0B' }
                : { backgroundColor: 'transparent' }
              }
              onMouseEnter={(e) => {
                if (activeMenu !== item.id) {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeMenu !== item.id) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span className="text-sm whitespace-nowrap">{item.label}</span>
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">
            {activeMenu === "DASHBOARD" && "Dashboard"}
            {activeMenu === "PARCEL_MANAGEMENT" && "Parcel Management"}
            {activeMenu === "AGENT_MANAGEMENT" && "Agent Management"}
            {activeMenu === "ROUTE_MANAGEMENT" && "Route Management"}
            {activeMenu === "REPORT_MANAGER" && "Report Manager"}
          </h1>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
              <BellIcon />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
              <UserIcon />
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-white font-semibold rounded-lg transition-colors"
              style={{ backgroundColor: '#F59E0B' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#D97706';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#F59E0B';
              }}
            >
              Logout
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="rounded-lg shadow-md p-8" style={{ backgroundColor: '#F8FAFC' }}>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {activeMenu === "DASHBOARD" && "Dashboard"}
              {activeMenu === "PARCEL_MANAGEMENT" && "Parcel Management"}
              {activeMenu === "AGENT_MANAGEMENT" && "Agent Management"}
              {activeMenu === "ROUTE_MANAGEMENT" && "Route Management"}
              {activeMenu === "REPORT_MANAGER" && "Report Manager"}
            </h2>
            <p className="text-gray-600">
              {activeMenu === "DASHBOARD" && "Welcome to the Parcel Dashboard"}
              {activeMenu === "PARCEL_MANAGEMENT" && "Manage all parcels from this section"}
              {activeMenu === "AGENT_MANAGEMENT" && "Manage delivery agents and their assignments"}
              {activeMenu === "ROUTE_MANAGEMENT" && "Configure and manage delivery routes"}
              {activeMenu === "REPORT_MANAGER" && "View and generate reports"}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
