import { Link, LinkProps, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface NavLinkProps extends LinkProps {
  activeClassName?: string;
  end?: boolean;
}

export const NavLink = ({ 
  to, 
  className, 
  activeClassName = 'bg-accent text-accent-foreground font-semibold', 
  end = false,
  children,
  ...props 
}: NavLinkProps) => {
  const location = useLocation();
  const toPath = typeof to === 'string' ? to : to.pathname;
  
  const isActive = end 
    ? location.pathname === toPath
    : location.pathname.startsWith(toPath || '');

  return (
    <Link
      to={to}
      className={cn(
        'transition-all duration-200',
        className,
        isActive && activeClassName
      )}
      {...props}
    >
      {children}
    </Link>
  );
};
