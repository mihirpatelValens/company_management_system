import { useState } from "react";
import { NavLink } from "react-router";
import MenuIcon from '@mui/icons-material/Menu';

const Navigation = () => {
  const [isOpen,setIsOpen] = useState(false)
  const navHandler = () => {
    setIsOpen((prev)=>!prev);
  }
  return (
    <div className="w-[90%] sticky top-0 z-10 bg-primary flex-col lg:flex-row text-secondary-bg mx-auto px-5 py-4 font-medium rounded-b-2xl flex justify-between items-center mb-5 shadow-xl">
      <div className="logo flex w-full justify-between md:justify-center lg:justify-between">
        <h3 className="text-2xl text-left font-bold mx-5">XYZ World!</h3>
        <div onClick={navHandler} className="md:invisible cursor-pointer">{isOpen?"close":<MenuIcon/>}</div>
      </div>
      <div className={`navItems lg:ml-auto mt-5 ${isOpen ? "" : "max-md:hidden"} lg:mt-0`}>
        <nav onClick={()=>setIsOpen(false)} className={`flex gap-7 flex-col md:flex-row list-none`}>
          <List navigate="/" title="Dashboard"/>
          <List navigate="/departments" title="Departments" />
          <List navigate="/employees" title="Employees" />
          <List navigate="/reports" title="Reports" />
          <List navigate="/settings" title="Settings" />
        </nav>
      </div>
    </div>
  );
};

export default Navigation;

const List = ({ navigate, title }) => {
  return (
    <li className="text-center">
      <NavLink
        to={navigate}
        className={({ isActive }) =>
          `${isActive ? "bg-[#f26522]" : "hover:bg-[rgba(21,121,120,0.2)] "} rounded-[5px] px-3 py-2`
        }
      >
        {title}
      </NavLink>
    </li>
  );
};