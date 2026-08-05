import React from 'react';
import { NavSection } from '../../config/navigation';
import { SidebarLink } from './SidebarLink';

interface SidebarSectionProps {
  section: NavSection;
  currentPath: string;
  onLinkClick?: () => void;
  isCollapsed?: boolean;
}

export const SidebarSection: React.FC<SidebarSectionProps> = ({
  section,
  currentPath,
  onLinkClick,
  isCollapsed = false,
}) => {
  return (
    <div className="space-y-1">
      {!isCollapsed ? (
        <h4 className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
          {section.title}
        </h4>
      ) : (
        <div className="my-2 border-t border-white/10 w-8 mx-auto" />
      )}

      <div className="space-y-1">
        {section.items.map((item) => {
          const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
          return (
            <SidebarLink
              key={item.path}
              label={item.label}
              path={item.path}
              icon={item.icon}
              badge={item.badge}
              isActive={isActive}
              onClick={onLinkClick}
              isCollapsed={isCollapsed}
            />
          );
        })}
      </div>
    </div>
  );
};

