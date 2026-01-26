import React from 'react'
import Dashboard from '../components/Dashboard'
import { Outlet } from "react-router-dom";
function DashboardPage() {
  return (
    <Dashboard>
      <Outlet />
    </Dashboard>
  )
}

export default DashboardPage
