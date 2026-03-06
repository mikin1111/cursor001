"use client";

import TopBar from "@/components/TopBar";
import StatsCard from "@/components/StatsCard";
import CopyrightRadar from "@/components/CopyrightRadar";
import RecentActivity from "@/components/RecentActivity";
import QuickActions from "@/components/QuickActions";
import EarningsChart from "@/components/EarningsChart";
import { Coins, Image, Shield, Eye } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="relative">
      <TopBar title="Dashboard" />

      <div className="p-6 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Earnings"
            value="1,247 MATIC"
            change="+12.5%"
            trend="up"
            icon={Coins}
            color="amber"
            delay={0}
          />
          <StatsCard
            title="Minted NFTs"
            value="47"
            change="+3"
            trend="up"
            icon={Image}
            color="purple"
            delay={0.05}
          />
          <StatsCard
            title="Protected Works"
            value="45"
            change="95.7%"
            trend="up"
            icon={Shield}
            color="green"
            delay={0.1}
          />
          <StatsCard
            title="Total Views"
            value="12.4K"
            change="+8.2%"
            trend="up"
            icon={Eye}
            color="blue"
            delay={0.15}
          />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            <EarningsChart />
            <RecentActivity />
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <QuickActions />
            <CopyrightRadar />
          </div>
        </div>
      </div>
    </div>
  );
}
