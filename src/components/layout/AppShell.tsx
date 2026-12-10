import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Briefcase,
  CheckSquare,
  Compass,
  Home,
  Menu,
  MessageSquareQuote,
  Search,
  UserCheck,
} from 'lucide-react';
import { SearchModal } from './SearchModal';
import { MobileTocDrawer } from './MobileTocDrawer';
import { useLearningStore } from '../../store/useLearningStore';

interface AppShellProps {
  children: React.ReactNode;
  pageTitle?: string;
  activeChapterSlug?: string;
  showBackButton?: boolean;
  backTo?: string;
}

const DESKTOP_NAV = [
  { to: '/', label: '首页', icon: Home },
  { to: '/catalog', label: '课程目录', icon: BookOpen },
  { to: '/templates', label: '话术工具箱', icon: MessageSquareQuote },
  { to: '/metrics', label: '指标诊断', icon: BarChart3 },
  { to: '/cases', label: '90天案例', icon: Briefcase },
  { to: '/checklist', label: '实战清单', icon: CheckSquare },
  { to: '/hub', label: '术语与笔记', icon: UserCheck },
];

const MOBILE_BOTTOM_NAV = [
  { to: '/', label: '首页', icon: Home },
  { to: '/catalog', label: '课程', icon: BookOpen },
  { to: '/templates', label: '话术', icon: MessageSquareQuote },
  { to: '/checklist', label: '清单', icon: CheckSquare },
  { to: '/hub', label: '我的', icon: Compass },
];

export const AppShell: React.FC<AppShellProps> = ({
  children,
  pageTitle,
  activeChapterSlug,
  showBackButton = false,
  backTo,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const { overallProgressPct } = useLearningStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onOfflineReady = () => setOfflineReady(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pwa-offline-ready', onOfflineReady);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pwa-offline-ready', onOfflineReady);
    };
  }, []);

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/catalog');
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F2EF] text-slate-900 flex flex-col">
      {/* Sticky Top Header (Safe-Area Ready for iPhone Notch & Dynamic Island) */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur safe-top safe-x">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          {/* Left: Brand or Back + Mobile Drawer */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
            {showBackButton ? (
              <button
                type="button"
                onClick={handleBack}
                className="touch-target flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
                aria-label="返回上一页"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="touch-target flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
                aria-label="打开课程目录"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}

            <Link to="/" className="flex min-w-0 items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] text-sm font-extrabold tracking-tight text-white">
                in
              </span>
              <span className="truncate text-sm font-bold text-slate-900 sm:text-base">
                {pageTitle ? <span className="lg:hidden">{pageTitle}</span> : null}
                <span className={pageTitle ? 'hidden lg:inline' : ''}>领英 B2B 获客实战</span>
              </span>
            </Link>
          </div>

          {/* Center: Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="主导航">
            {DESKTOP_NAV.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to) ||
                    (item.to === '/catalog' && location.pathname.startsWith('/chapter'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EDF3F8] text-[#0A66C2]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Progress Badge + Search Trigger + Mobile TOC */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {showBackButton && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="touch-target flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
                aria-label="打开章节目录"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}

            <span
              className="hidden sm:inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
              title="当前课程学习进度"
            >
              进度 {overallProgressPct}%
            </span>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="touch-target flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:border-[#0A66C2] hover:text-[#0A66C2]"
              aria-label="搜索课程内容"
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">搜索</span>
              <kbd className="hidden xl:inline rounded border border-slate-200 bg-white px-1 text-[10px] text-slate-400">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Offline Ready Toast Banner */}
      {offlineReady && (
        <div className="border-b border-emerald-200 bg-emerald-50 px-4 py-1.5 text-center text-xs font-medium text-[#057642]">
          已开启 PWA 离线缓存：全部课程章节、话术与案例可在无网络时随时查阅。
          <button
            type="button"
            onClick={() => setOfflineReady(false)}
            className="ml-2 underline"
          >
            知道了
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 safe-x safe-pb-nav">{children}</main>

      {/* Mobile Bottom Safe-Area Navigation Bar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur safe-bottom safe-x lg:hidden"
        aria-label="底部主导航"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {MOBILE_BOTTOM_NAV.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to) ||
                  (item.to === '/catalog' && location.pathname.startsWith('/chapter'));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors ${
                  isActive ? 'text-[#0A66C2]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Global Search Modal & Mobile TOC Drawer */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileTocDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeSlug={activeChapterSlug}
      />
    </div>
  );
};
