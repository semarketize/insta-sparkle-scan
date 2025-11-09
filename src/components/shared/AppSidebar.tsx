import { Home, TrendingUp, CheckSquare, User, Coins, LogOut } from 'lucide-react';
import { NavLink } from '@/components/shared/NavLink';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { useApp } from '@/context/AppContext';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter, useSidebar } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
const mainItems = [{
  title: 'Dashboard',
  url: '/dashboard',
  icon: Home
}, {
  title: 'Checklist',
  url: '/checklist',
  icon: CheckSquare
}, {
  title: 'Perfil',
  url: '/profile',
  icon: User
}];
export function AppSidebar() {
  const {
    state
  } = useSidebar();
  const navigate = useNavigate();
  const {
    signOut
  } = useAuth();
  const {
    toast
  } = useToast();
  const {
    coinsBalance
  } = useApp();
  const handleSignOut = async () => {
    const {
      error
    } = await signOut();
    if (error) {
      toast({
        title: 'Erro ao sair',
        description: error.message,
        variant: 'destructive'
      });
    } else {
      navigate('/');
    }
  };
  const handleBuyCoins = () => {
    navigate('/#precos');
    setTimeout(() => {
      document.getElementById('precos')?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 100);
  };
  const isCollapsed = state === 'collapsed';
  return <Sidebar className={isCollapsed ? 'w-16' : 'w-64'} collapsible="icon">
      

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleSignOut} className="text-destructive hover:text-destructive hover:bg-destructive/10">
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span>Sair</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>;
}