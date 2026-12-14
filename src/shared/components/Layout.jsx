import { NavLink, Outlet } from 'react-router-dom';
import { setFailNext } from '../api/mockApi';

const links = [
  { to: '/', label: 'Forecast' },
  { to: '/experiments', label: 'Experiments' },
  { to: '/data-sources', label: 'Data sources' },
];

export default function Layout() {
  return (
    <div className="shell">
      <header className="topbar">
        <h1>Climate Forecast Analytics</h1>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>
          ))}
        </nav>
        <button className="ghost" onClick={() => setFailNext(true)} title="The next API request will fail">
          Simulate API error
        </button>
      </header>
      <main><Outlet /></main>
    </div>
  );
}
