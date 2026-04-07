import Dashboard from '../components/sections/Dashboard'

const DashboardPage = ({ onOpenAuth }) => {
  return (
    <div className="min-h-screen bg-base">
      <Dashboard onOpenAuth={onOpenAuth} />
    </div>
  )
}

export default DashboardPage
