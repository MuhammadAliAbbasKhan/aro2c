// src/app/dashboard/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import {
  FaChartLine, FaFileInvoiceDollar, FaCoins, FaUserCheck,
  FaCreditCard, FaSignOutAlt, FaRobot, FaCheckCircle, FaBell
} from "react-icons/fa";

function DashboardContent() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  const metrics = [
    { label: "Cash Reconciled Today", value: "$1,842,600", change: "+12.4%", icon: <FaCoins className="text-brand-emerald" /> },
    { label: "Open Invoices", value: "347", change: "-8 today", icon: <FaFileInvoiceDollar className="text-brand-purple" /> },
    { label: "DSO (Current)", value: "34 Days", change: "-3 vs last mo", icon: <FaChartLine className="text-blue-500" /> },
    { label: "Credit Apps Pending", value: "12", change: "5 auto-approved", icon: <FaUserCheck className="text-amber-500" /> },
  ];

  const transactions = [
    { id: "TXN-90281", customer: "Horizon Logistics", amount: "$48,200.00", status: "Matched", method: "Wire" },
    { id: "TXN-90282", customer: "Apex Corp", amount: "$12,500.00", status: "Pending Review", method: "ACH" },
    { id: "TXN-90283", customer: "CoreTech Solutions", amount: "$95,000.00", status: "Matched", method: "Virtual Card" },
    { id: "TXN-90284", customer: "Alpha Tradings", amount: "$6,800.00", status: "Dispute Filed", method: "Check" },
    { id: "TXN-90285", customer: "Beta Distributors", amount: "$34,100.00", status: "Matched", method: "Wire" },
  ];

  const alerts = [
    { text: "Autopilot sent dunning reminder to Apex Corp (Invoice #8921)", time: "2 mins ago" },
    { text: "Credit application from NovaTech Industries auto-approved ($150K)", time: "15 mins ago" },
    { text: "Wire deposit $95,000 matched to CoreTech invoices #20993-20994", time: "28 mins ago" },
  ];

  return (
    <div className="w-full min-h-screen bg-slate-100">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded border-2 border-brand-emerald flex items-center justify-center transform rotate-45 bg-brand-emerald/10">
              <div className="w-2.5 h-2.5 border-t border-l border-brand-emerald"></div>
            </div>
            <span className="text-lg font-extrabold tracking-tight">aro2c</span>
          </Link>
          <span className="text-[10px] bg-brand-purple/20 text-brand-purple border border-brand-purple/30 rounded px-2 py-0.5 font-black uppercase tracking-wider">Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400">
            <FaBell className="text-brand-emerald" />
            <span>3 new alerts</span>
          </div>
          <div className="hidden sm:block text-right">
            <span className="block text-xs font-extrabold text-white">{user?.name}</span>
            <span className="block text-[10px] text-slate-400 font-bold">{user?.companyName} &middot; {user?.role}</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold px-3 py-2 rounded-lg transition-colors cursor-pointer"
          >
            <FaSignOutAlt /> Log Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {metrics.map((m, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{m.label}</span>
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">{m.icon}</div>
              </div>
              <span className="block text-2xl font-black text-slate-800">{m.value}</span>
              <span className="text-xs font-bold text-brand-emerald mt-1 block">{m.change}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Transactions Table */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Recent Transactions</h2>
              <div className="flex gap-2">
                {["overview", "disputes", "pending"].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      activeTab === tab ? "bg-brand-purple text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="text-left p-3">ID</th>
                    <th className="text-left p-3">Customer</th>
                    <th className="text-left p-3">Amount</th>
                    <th className="text-left p-3">Method</th>
                    <th className="text-left p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx, idx) => (
                    <tr key={idx} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="p-3 font-bold text-slate-600">{tx.id}</td>
                      <td className="p-3 font-bold text-slate-800">{tx.customer}</td>
                      <td className="p-3 font-extrabold text-slate-800">{tx.amount}</td>
                      <td className="p-3 text-slate-500 font-semibold">{tx.method}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          tx.status === "Matched" ? "bg-brand-emerald/10 text-brand-emerald" :
                          tx.status === "Dispute Filed" ? "bg-red-50 text-red-500" :
                          "bg-amber-50 text-amber-600"
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl shadow-sm p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Autopilot Activity</h2>
              <FaRobot className="text-brand-purple" />
            </div>
            <div className="flex flex-col gap-3">
              {alerts.map((a, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs">
                  <div className="w-2 h-2 rounded-full bg-brand-emerald mt-1.5 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-slate-700 leading-relaxed">{a.text}</p>
                    <span className="text-[10px] text-slate-400 font-bold">{a.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/products/collections"
              className="mt-auto w-full text-center py-2.5 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-600 rounded-xl border border-slate-200 transition-all"
            >
              View All Collections Activity
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          <Link href="/products/credit-management" className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all">
            <FaUserCheck className="text-xl text-brand-purple mx-auto mb-2" />
            <span className="text-xs font-extrabold text-slate-800 block">Credit Management</span>
          </Link>
          <Link href="/products/cash-application" className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all">
            <FaCoins className="text-xl text-amber-500 mx-auto mb-2" />
            <span className="text-xs font-extrabold text-slate-800 block">Cash Application</span>
          </Link>
          <Link href="/products/payments-network" className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all">
            <FaCreditCard className="text-xl text-blue-500 mx-auto mb-2" />
            <span className="text-xs font-extrabold text-slate-800 block">Payments Network</span>
          </Link>
          <Link href="/pricing" className="bg-white border border-slate-200 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all">
            <FaCheckCircle className="text-xl text-brand-emerald mx-auto mb-2" />
            <span className="text-xs font-extrabold text-slate-800 block">Upgrade Plan</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
