import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import ExamRecommendations from './pages/ExamRecommendations';
import Mentorship from './pages/Mentorship';
import CareerCounseling from './pages/CareerCounseling';
import Notifications from './pages/Notifications';
import { notifications } from './data/mockData';

const pages = {
  dashboard: Dashboard,
  exam: ExamRecommendations,
  mentorship: Mentorship,
  career: CareerCounseling,
  notifications: Notifications,
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const unreadCount = notifications.filter(n => !n.read).length;
  const Page = pages[activePage] || Dashboard;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      <Sidebar active={activePage} setActive={setActivePage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header active={activePage} notifCount={unreadCount} />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <Page />
        </main>
      </div>
    </div>
  );
}
