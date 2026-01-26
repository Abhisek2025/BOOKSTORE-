import React from 'react'
import Dashboard from './Dashboard'
import { Outlet } from "react-router-dom";
function DashboardPage() {
  return (
    <Dashboard>
      <Outlet />
    </Dashboard>
  )
}

export default DashboardPage
