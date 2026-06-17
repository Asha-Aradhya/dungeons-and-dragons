import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-lg text-base font-medium ${
    isActive ? 'bg-brand text-white' : 'text-sidebar-ink hover:bg-white/10 hover:text-white'
  }`;

export const Nav = () => {
  return (
    <nav className="bg-sidebar md:w-60 md:min-h-screen">
      <div className="flex flex-wrap md:flex-col gap-2 p-4">
        {/* `end` so "/" is only active on the exact home path, not every route */}
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/parties" className={linkClass}>
          Parties
        </NavLink>
        <NavLink to="/monsters" className={linkClass}>
          Monsters
        </NavLink>
        <NavLink to="/encounters" className={linkClass}>
          Encounters
        </NavLink>
      </div>
    </nav>
  );
};
