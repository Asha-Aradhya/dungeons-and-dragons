import { Link } from 'react-router-dom';
import d20Logo from '@assets/d20.svg';

export const Header = () => {
  return (
    <header className="bg-sidebar shadow-lg px-4 py-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" className="flex items-center">
            <img src={d20Logo} alt="D20 Logo" className="mr-2 w-9 h-9 brightness-0 invert" />
            <span className="font-extrabold text-gold text-2xl tracking-wide">Echoes of the Realm</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
