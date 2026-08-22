import React from "react";
import StatsCards from "../components/DashboardComponents/StatsCards";
import RecentOrders from "../components/DashboardComponents/RecentOrders";
import RecentUsers from "../components/DashboardComponents/RecentUser";

const Dashboard = () => {
  return (
    <div>
      <StatsCards />
      <RecentOrders />
      <RecentUsers />
    </div>
  );
};

export default Dashboard;
