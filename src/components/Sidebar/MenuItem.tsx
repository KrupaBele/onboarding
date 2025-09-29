import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Divide as LucideIcon } from 'lucide-react';

interface MenuItemProps {
  icon: LucideIcon;
  label: string;
  path: string;
  collapsed?: boolean;
  onClick?: () => void;
}

export const MenuItem: React.FC<MenuItemProps> = ({ 
  icon: Icon, 
  label, 
  path,
  collapsed = false,
  onClick
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = location.pathname === path;
  
  const handleClick = () => {
    navigate(path);
    onClick?.();
  };
  
  return (
    <button
      onClick={handleClick}
      className={`w-full flex items-center px-3 py-2.5 text-sm relative group transition-colors duration-200 rounded-lg ${
        isActive 
          ? 'text-white bg-orange-500' 
          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
      
      {!collapsed && (
        <span className="truncate font-medium">
          {label}
        </span>
      )}
      
      {collapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-xs text-white rounded whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          {label}
        </div>
      )}
    </button>
  );
};