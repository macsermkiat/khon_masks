"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Package, Heart, UserIcon } from "lucide-react";
import { OrderList } from "@/components/account/order-list";
import { AccountWishlist } from "@/components/account/account-wishlist";

type Tab = "orders" | "wishlist" | "profile";

const tabs: Array<{ id: Tab; label: string; icon: typeof Package }> = [
  { id: "orders", label: "Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "profile", label: "Profile", icon: UserIcon },
];

export default function AccountPage() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<Tab>("orders");

  if (status === "loading") {
    return (
      <main className="min-h-screen py-20 px-6 max-w-4xl mx-auto">
        <p className="text-khon-ivory/50">Loading...</p>
      </main>
    );
  }

  if (!session) {
    redirect("/auth/login");
  }

  return (
    <main className="min-h-screen py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-khon-ivory mb-2">
          My Account
        </h1>
        <p className="text-khon-ivory/50 mb-8">
          Welcome back, {session.user?.name}
        </p>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-khon-gold/10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? "text-khon-gold border-khon-gold"
                    : "text-khon-ivory/40 border-transparent hover:text-khon-ivory/70"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === "orders" && <OrderList />}
        {activeTab === "wishlist" && <AccountWishlist />}
        {activeTab === "profile" && (
          <div className="bg-khon-dark-surface rounded border border-khon-gold/10 p-6">
            <h2 className="text-lg font-bold text-khon-ivory mb-4">
              Profile Information
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-khon-ivory/50">Name</span>
                <span className="text-khon-ivory">
                  {session.user?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-khon-ivory/50">Email</span>
                <span className="text-khon-ivory">
                  {session.user?.email}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
