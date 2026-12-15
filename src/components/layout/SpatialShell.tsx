import React from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
  Bell,
  Calculator,
  ChevronDown,
  Clock,
  Command,
  Eye,
  EyeOff,
  FileText,
  Flame,
  Landmark,
  LayoutDashboard,
  LayoutGrid,
  Menu,
  Moon,
  Package,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  RefreshCw,
  Search,
  Sun,
  Volume2,
  VolumeX,
  Wallet,
  X,
} from 'lucide-react';
import type { ActiveModule } from '../../types/accounting';
import type { TopBarGlassStyle, TopBarPreferences } from '../../lib/topBarPreferences';
import { TableDensityToggle } from '../TableDensityToggle';
import { Z_LAYER } from '../../lib/zIndex';
import { toPersianDigits } from '../../shared/format';

export interface SpatialSidebarNavItem {
  id: string;
  label: string;
  module: ActiveModule;
  intent?: string;
  subKey?: string;
  icon: React.ComponentType<{ className?: string }>;
  dotAccent?: boolean;
  shortcut?: string;
}

export interface SpatialSidebarNavSection {
  id: string;
  title: string;
  items: SpatialSidebarNavItem[];
}

export interface SpatialHoveredSlimTip {
  item: SpatialSidebarNavItem;
  badge: number;
  top: number;
  right: number;
}

export interface SpatialOperatorSummary {
  fullName: string;
  roleLabel: string;
  profilePhotoData?: string;
  fallbackAvatarSrc: string;
  avatarError: boolean;
  onAvatarError: () => void;
}

const SpatialAvatarBadge: React.FC<{
  operator: SpatialOperatorSummary;
  sizeClass: string;
  ringClass: string;
}> = ({ operator, sizeClass, ringClass }) => (
  <span className={`block ${sizeClass} rounded-full overflow-hidden shrink-0 ${ringClass}`}>
    {operator.profilePhotoData && !operator.avatarError ? (
      <img
        src={operator.profilePhotoData}
        alt={`عکس پروفایل ${operator.fullName}`}
        onError={operator.onAvatarError}
        className="w-full h-full rounded-full object-cover"
      />
    ) : !operator.avatarError ? (
      <img
        src={operator.fallbackAvatarSrc}
        alt={operator.fullName}
        referrerPolicy="no-referrer"
        onError={operator.onAvatarError}
        className="w-full h-full rounded-full object-cover"
      />
    ) : (
      <span className="w-full h-full rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 text-white flex items-center justify-center text-[11px] font-bold">
        {operator.fullName.slice(0, 1)}
      </span>
    )}
  </span>
);

/* ============================================================================
   1. DESKTOP RIGHT RTL FLOATING SIDEBAR RAIL (>= 768px)
   ============================================================================ */

export interface SpatialDesktopSidebarProps {
  sections: SpatialSidebarNavSection[];
  openSectionGroups: Record<string, boolean>;
  onToggleSectionGroup: (groupId: string) => void;
  isSidebarItemActive: (item: SpatialSidebarNavItem) => boolean;
  getSidebarItemBadge: (itemId: string) => number;
  isSideRailCollapsed: boolean;
  isSidebarMenuExpanded: boolean;
  isCompactViewport: boolean;
  isOverlaySidebarViewport: boolean;
  isResizingSidebar: boolean;
  sidebarWidth: number;
  zenTableMode: boolean;
  fiscalYear: string;
  connectedPeerCount: number;
  operator: SpatialOperatorSummary;
  hoveredSlimTip: SpatialHoveredSlimTip | null;
  onSetHoveredSlimTip: React.Dispatch<React.SetStateAction<SpatialHoveredSlimTip | null>>;
  onToggleSidebarMode: () => void;
  onResizeStart: (e: React.PointerEvent<HTMLDivElement>) => void;
  onResetSidebarWidth: () => void;
  onPrefetchModule: (mod: ActiveModule) => void;
  onNavigate: (mod: ActiveModule, intent?: string, subKey?: string) => void;
}

export const SpatialDesktopSidebar: React.FC<SpatialDesktopSidebarProps> = ({
  sections,
  openSectionGroups,
  onToggleSectionGroup,
  isSidebarItemActive,
  getSidebarItemBadge,
  isSideRailCollapsed,
  isSidebarMenuExpanded,
  isCompactViewport,
  isOverlaySidebarViewport,
  isResizingSidebar,
  sidebarWidth,
  zenTableMode,
  fiscalYear,
  connectedPeerCount,
  operator,
  hoveredSlimTip,
  onSetHoveredSlimTip,
  onToggleSidebarMode,
  onResizeStart,
  onResetSidebarWidth,
  onPrefetchModule,
  onNavigate,
}) => {
  const collapsedWidth = isCompactViewport ? '52px' : isOverlaySidebarViewport ? '60px' : '62px';

  return (
    <aside
      data-sidebar-mode={isSideRailCollapsed ? 'rail' : 'menu'}
      style={{
        width: isSideRailCollapsed ? collapsedWidth : `${sidebarWidth}px`,
        minWidth: isSideRailCollapsed ? collapsedWidth : undefined,
      }}
      className={`relative ${Z_LAYER.sidebar} ${
        zenTableMode ? 'hidden' : 'hidden md:flex flex-col'
      } shrink-0 flex-shrink-0 md:my-2.5 md:mr-2.5 md:h-[calc(100dvh-1.25rem)] md:rounded-[20px] sticky top-2.5 spatial-card apex-obsidian-rail ${
        isResizingSidebar || isOverlaySidebarViewport
          ? ''
          : 'transition-[width,min-width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
      } no-print overflow-visible`}
    >
      {/* Top Iridescent Specular Hairline */}
      <div
        aria-hidden="true"
        className="apex-sidebar-specular pointer-events-none absolute inset-x-4 top-0 h-[1px] hidden dark:block bg-gradient-to-l from-transparent via-[#22D3EE]/60 to-transparent rounded-full"
      />
      <div
        aria-hidden="true"
        className="apex-sidebar-aura-glow pointer-events-none absolute inset-x-0 top-0 h-40 rounded-t-[20px] hidden dark:block bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.13),rgba(129,140,248,0.08)_48%,transparent_72%)]"
      />

      {/* Interactive Resize Handle on Left Edge (RTL) */}
      {!isSideRailCollapsed && !isOverlaySidebarViewport && (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="تغییر عرض نوار کناری"
          title="کشیدن برای تغییر عرض منوی کناری (دوبار کلیک برای بازنشانی)"
          onPointerDown={onResizeStart}
          onDoubleClick={onResetSidebarWidth}
          className={`apex-pane-resizer absolute top-4 bottom-4 left-0 w-1.5 z-[30] ${
            isResizingSidebar ? 'is-resizing' : ''
          }`}
        />
      )}

      {/* Brand Lockup + Built-in Rail/Menu Mode Toggle */}
      <div
        className={`relative z-10 h-12 flex items-center border-b border-slate-900/[0.06] dark:border-white/[0.07] shrink-0 overflow-hidden ${
          isSideRailCollapsed ? 'px-1.5 sm:px-2 justify-center' : 'px-3 justify-between gap-2'
        }`}
      >
        <button
          type="button"
          onClick={() => (isSideRailCollapsed ? onToggleSidebarMode() : onNavigate('dashboard'))}
          title={
            isSideRailCollapsed
              ? 'باز کردن منوی کامل Billion.co'
              : `داشبورد Billion.co · سال مالی ${toPersianDigits(fiscalYear)}`
          }
          className="flex items-center gap-2 min-w-0 text-right cursor-pointer group"
        >
          <span
            aria-hidden="true"
            className="apex-obsidian-orb w-7 h-7 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          {!isSideRailCollapsed && (
            <div className="min-w-0 overflow-hidden">
              <div className="text-[13px] font-extrabold tracking-tight text-[#0F172A] dark:text-white truncate leading-tight">
                Billion.co
              </div>
              <div className="text-[9px] font-medium text-slate-500 dark:text-[#94A3B8] truncate leading-tight">
                Holoo Apex Corporate ERP
              </div>
            </div>
          )}
        </button>

        {!isSideRailCollapsed && (
          <button
            type="button"
            onClick={onToggleSidebarMode}
            title="جمع‌کردن سایدبار به حالت فقط آیکون (Alt+B)"
            aria-label="تبدیل سایدبار به حالت فقط آیکون"
            className="h-7 w-7 rounded-lg flex items-center justify-center text-slate-500 dark:text-[#94A3B8] hover:text-cyan-700 dark:hover:text-[#67E8F9] hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.07] transition-colors cursor-pointer shrink-0"
          >
            <PanelRightClose className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Navigation Sections (Full Menu vs Slim Icon Rail) */}
      <nav
        data-tour="sidebar-nav"
        onScroll={() => {
          if (hoveredSlimTip) onSetHoveredSlimTip(null);
        }}
        className={`no-scrollbar relative z-10 flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain ${
          isSideRailCollapsed ? 'px-1 sm:px-1.5 py-2' : 'px-2 py-2.5'
        }`}
        aria-label="منوی اصلی Billion"
      >
        {isSideRailCollapsed ? (
          <LayoutGroup id="sidebar-slim-rail">
            <div className="flex flex-col items-center gap-0.5">
              <button
                type="button"
                data-testid="sidebar-mode-toggle"
                onClick={onToggleSidebarMode}
                title="باز کردن حالت منوی کامل (Alt+B)"
                aria-label="باز کردن حالت منو"
                aria-pressed={isSidebarMenuExpanded}
                className={`w-10 py-1 mb-0.5 rounded-xl border flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  isSidebarMenuExpanded
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 border-cyan-400/50 text-white shadow-sm'
                    : 'bg-cyan-500/10 dark:bg-cyan-400/12 border-cyan-500/25 dark:border-cyan-400/30 text-cyan-700 dark:text-cyan-300 hover:border-cyan-400'
                }`}
              >
                <PanelRightOpen className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[8.5px] font-bold leading-none">منو</span>
              </button>
              <div aria-hidden="true" className="w-6 h-px bg-slate-200/90 dark:bg-white/[0.09] my-1" />
              {sections.map((section, sIdx) => (
                <React.Fragment key={section.id}>
                  {sIdx > 0 && (
                    <div aria-hidden="true" className="w-6 h-px bg-slate-200/90 dark:bg-white/[0.09] my-1" />
                  )}
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const active = isSidebarItemActive(item);
                    const badge = getSidebarItemBadge(item.id);
                    return (
                      <div
                        key={item.id}
                        className="relative w-full flex justify-center"
                        onPointerEnter={(e) => {
                          if (e.pointerType !== 'mouse') return;
                          if (
                            typeof window !== 'undefined' &&
                            window.matchMedia &&
                            !window.matchMedia('(hover: hover) and (pointer: fine)').matches
                          ) {
                            return;
                          }
                          const rect = e.currentTarget.getBoundingClientRect();
                          const vw = document.documentElement.clientWidth || window.innerWidth;
                          onSetHoveredSlimTip({
                            item,
                            badge,
                            top: rect.top + rect.height / 2,
                            right: Math.max(isCompactViewport ? 60 : 76, vw - rect.left + 10),
                          });
                          onPrefetchModule(item.module);
                        }}
                        onPointerLeave={() =>
                          onSetHoveredSlimTip((cur) => (cur?.item.id === item.id ? null : cur))
                        }
                      >
                        <button
                          type="button"
                          onFocus={() => onPrefetchModule(item.module)}
                          onClick={() => {
                            onSetHoveredSlimTip(null);
                            onNavigate(item.module, item.intent, item.subKey);
                          }}
                          aria-label={item.label}
                          className={`relative w-9 h-8 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                            active
                              ? 'apex-nav-active-text text-cyan-700 dark:text-cyan-300'
                              : 'text-slate-500 dark:text-[#94A3B8] hover:bg-slate-200/60 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.div
                              layoutId="slimRailActiveNav"
                              transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.75 }}
                              className="apex-nav-active-pill absolute inset-0 rounded-xl bg-cyan-500/12 dark:bg-cyan-400/12 border border-cyan-500/35 dark:border-cyan-400/30 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                            >
                              <span
                                aria-hidden="true"
                                className="apex-nav-active-bar absolute right-0 top-1/2 -translate-y-1/2 w-[2.5px] h-3.5 rounded-l-full bg-gradient-to-b from-[#22D3EE] to-[#818CF8] shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                              />
                            </motion.div>
                          )}
                          <Icon className="w-[16px] h-[16px] relative z-10" />
                          {badge > 0 && (
                            <span className="apex-nav-active-badge absolute -top-0.5 -left-0.5 z-20 min-w-[15px] h-[15px] px-1 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-code text-[9px] font-bold flex items-center justify-center leading-none shadow-sm">
                              {toPersianDigits(badge)}
                            </span>
                          )}
                          {badge === 0 && item.dotAccent && (
                            <span
                              aria-hidden="true"
                              className="apex-nav-dot absolute top-1.5 left-1.5 z-20 w-1.5 h-1.5 rounded-full bg-[#22D3EE]"
                            />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </LayoutGroup>
        ) : (
          <LayoutGroup id="sidebar-nav-desktop">
            <div className="space-y-3">
              {sections.map((group) => {
                const isOpen = openSectionGroups[group.id] ?? true;
                return (
                  <div key={group.id} className="space-y-0.5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? `menu-group-${group.id}` : undefined}
                      onClick={() => onToggleSectionGroup(group.id)}
                      className="w-full px-2.5 pb-0.5 flex items-center justify-between text-[10px] font-bold tracking-[0.05em] text-slate-500/90 dark:text-[#64748B] hover:text-cyan-700 dark:hover:text-[#67E8F9] transition-colors cursor-pointer select-none"
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={`w-3 h-3 opacity-60 transition-transform duration-200 ${
                          isOpen ? 'rotate-0' : 'rotate-90'
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`menu-group-${group.id}`}
                          key={`section-body-${group.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-visible space-y-0.5"
                        >
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            const active = isSidebarItemActive(item);
                            const badge = getSidebarItemBadge(item.id);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onMouseEnter={() => onPrefetchModule(item.module)}
                                onFocus={() => onPrefetchModule(item.module)}
                                onClick={() => onNavigate(item.module, item.intent, item.subKey)}
                                className={`group relative w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-[12px] transition-colors cursor-pointer ${
                                  active
                                    ? 'apex-nav-active-text text-cyan-800 dark:text-white font-semibold'
                                    : 'text-slate-600 dark:text-[#94A3B8] hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.045] hover:text-[#0F172A] dark:hover:text-white font-medium'
                                }`}
                              >
                                {active && (
                                  <motion.div
                                    layoutId="desktopActiveNav"
                                    transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.75 }}
                                    className="apex-nav-active-pill absolute inset-0 rounded-xl bg-cyan-500/12 dark:bg-cyan-400/12 border border-cyan-500/30 dark:border-cyan-400/30 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="apex-nav-active-bar absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-l-full bg-gradient-to-b from-[#22D3EE] to-[#818CF8] shadow-[0_0_12px_rgba(34,211,238,0.9)]"
                                    />
                                  </motion.div>
                                )}
                                <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                                  <Icon
                                    className={`w-[17px] h-[17px] shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                                      active
                                        ? 'apex-nav-active-icon text-cyan-600 dark:text-[#22D3EE]'
                                        : 'text-slate-500 dark:text-[#64748B] group-hover:text-slate-700 dark:group-hover:text-slate-200'
                                    }`}
                                  />
                                  <span className="truncate">{item.label}</span>
                                </span>
                                <span className="relative z-10 flex items-center gap-1.5 shrink-0">
                                  {badge > 0 ? (
                                    <span
                                      className={`font-code tabular-nums text-[10.5px] font-bold px-1.5 py-0.5 rounded-md ${
                                        active
                                          ? 'apex-nav-active-badge bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-[0_0_10px_-2px_rgba(34,211,238,0.65)]'
                                          : 'bg-cyan-500/12 dark:bg-cyan-400/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 dark:border-cyan-400/25'
                                      }`}
                                    >
                                      {toPersianDigits(badge)}
                                    </span>
                                  ) : item.dotAccent ? (
                                    <span
                                      aria-hidden="true"
                                      className="apex-nav-dot w-1.5 h-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                                    />
                                  ) : item.shortcut ? (
                                    <span className="font-code text-[10px] text-slate-400/80 dark:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                      {item.shortcut}
                                    </span>
                                  ) : null}
                                </span>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </LayoutGroup>
        )}
      </nav>

      {/* Viewport-Anchored Floating Tooltip for Collapsed Icon Rail */}
      <AnimatePresence>
        {isSideRailCollapsed && hoveredSlimTip && (
          <motion.div
            key={`rail-tip-${hoveredSlimTip.item.id}`}
            initial={{ opacity: 0, x: 10, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 6, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 480, damping: 32, mass: 0.65 }}
            style={{ top: hoveredSlimTip.top, right: hoveredSlimTip.right }}
            className="pointer-events-none fixed -translate-y-1/2 z-[65]"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0D1426]/95 text-white border border-white/15 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.75),0_0_0_1px_rgba(34,211,238,0.18)] backdrop-blur-xl text-xs font-semibold whitespace-nowrap">
              <span>{hoveredSlimTip.item.label}</span>
              {hoveredSlimTip.badge > 0 && (
                <span className="font-code text-[10px] px-1.5 py-0.5 rounded-md bg-gradient-to-r from-cyan-500 to-indigo-500 text-white leading-none">
                  {toPersianDigits(hoveredSlimTip.badge)}
                </span>
              )}
              {hoveredSlimTip.item.shortcut && (
                <span className="font-code text-[10px] text-slate-400">
                  {hoveredSlimTip.item.shortcut}
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Law 7 (Serial Position Effect): Pinned Bottom Primary CTA & Compact Operator Strip */}
      <div className="apex-sidebar-footer relative z-10 border-t border-slate-900/[0.06] dark:border-white/[0.07] bg-white/30 dark:bg-[#080D1B]/45 backdrop-blur-md rounded-b-[20px] shrink-0 p-2.5 space-y-2">
        {isSideRailCollapsed ? (
          <div className="flex flex-col items-center gap-2 py-0.5">
            <button
              type="button"
              onClick={() => onNavigate('invoices', 'new-sale', 'inv-sale')}
              title="ثبت سریع فاکتور فروش (F2)"
              aria-label="ثبت سریع فاکتور فروش"
              className="spatial-cta-gradient apex-law-von-restorff w-9 h-9 rounded-xl inline-flex items-center justify-center cursor-pointer shrink-0 active:scale-95"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings', 'rbac', 'tool-rbac')}
              title={`${operator.fullName} — پروفایل و تنظیمات`}
              aria-label="پروفایل کاربر"
              className="cursor-pointer shrink-0 rounded-full"
            >
              <SpatialAvatarBadge
                operator={operator}
                sizeClass="w-8 h-8"
                ringClass="ring-2 ring-cyan-400/45 dark:ring-[#22D3EE]/55 hover:ring-[#22D3EE] shadow-[0_0_14px_-4px_rgba(34,211,238,0.5)] transition-all"
              />
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onNavigate('invoices', 'new-sale', 'inv-sale')}
              className="spatial-cta-gradient apex-law-von-restorff w-full min-h-[40px] px-3 py-2 rounded-xl flex items-center justify-center gap-2 text-xs font-extrabold cursor-pointer active:scale-[0.985]"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">ثبت سریع فاکتور (F2)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings', 'rbac', 'tool-rbac')}
              className="w-full flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05] transition-colors text-right cursor-pointer"
            >
              <SpatialAvatarBadge
                operator={operator}
                sizeClass="w-7 h-7"
                ringClass="ring-1 ring-cyan-400/45 dark:ring-[#22D3EE]/50 shadow-[0_0_10px_-4px_rgba(34,211,238,0.5)]"
              />
              <div className="min-w-0 flex-1">
                <div className="text-[11.5px] font-bold text-[#0F172A] dark:text-white truncate leading-tight">
                  {operator.fullName}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-[#94A3B8] truncate">
                  {operator.roleLabel}
                  {connectedPeerCount > 0 ? ` · ${toPersianDigits(connectedPeerCount)} همگام` : ''}
                </div>
              </div>
            </button>
          </>
        )}
      </div>
    </aside>
  );
};

/* ============================================================================
   2. MOBILE SLIDE-OVER FULL MENU DRAWER (< 768px)
   ============================================================================ */

export interface SpatialMobileDrawerProps {
  open: boolean;
  sections: SpatialSidebarNavSection[];
  mobileOpenSectionGroups: Record<string, boolean>;
  onToggleMobileSectionGroup: (groupId: string) => void;
  isSidebarItemActive: (item: SpatialSidebarNavItem) => boolean;
  getSidebarItemBadge: (itemId: string) => number;
  drawerPanelRef: React.RefObject<HTMLDivElement | null>;
  onTouchStart: (e: React.TouchEvent<HTMLDivElement>) => void;
  onTouchMove: (e: React.TouchEvent<HTMLDivElement>) => void;
  onTouchEnd: () => void;
  themeMode: 'dark' | 'light' | 'aura';
  onCycleThemeMode: () => void;
  currencyUnit: 'IRR' | 'IRT';
  onToggleCurrencyUnit: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  operator: SpatialOperatorSummary;
  onPrefetchModule: (mod: ActiveModule) => void;
  onClose: () => void;
  onNavigate: (mod: ActiveModule, intent?: string, subKey?: string) => void;
}

export const SpatialMobileDrawer: React.FC<SpatialMobileDrawerProps> = ({
  open,
  sections,
  mobileOpenSectionGroups,
  onToggleMobileSectionGroup,
  isSidebarItemActive,
  getSidebarItemBadge,
  drawerPanelRef,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  themeMode,
  onCycleThemeMode,
  currencyUnit,
  onToggleCurrencyUnit,
  audioEnabled,
  onToggleAudio,
  operator,
  onPrefetchModule,
  onClose,
  onNavigate,
}) => (
  <div
    role="dialog"
    aria-modal={open ? 'true' : undefined}
    aria-hidden={!open}
    aria-label="منوی ناوبری موبایل"
    data-open={open ? 'true' : 'false'}
    className={`apex-mobile-drawer-overlay fixed inset-0 ${Z_LAYER.modalOverlay} md:hidden flex no-print`}
  >
    <div
      ref={drawerPanelRef}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="apex-mobile-drawer-panel apex-obsidian-rail w-64 sm:w-72 max-w-[78vw] h-full flex flex-col shadow-2xl"
    >
      <div className="h-14 px-3 flex items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/[0.08] shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <span aria-hidden="true" className="apex-obsidian-orb w-8 h-8 rounded-full shrink-0" />
          <div className="min-w-0">
            <div className="font-extrabold text-sm text-[#0F172A] dark:text-white leading-tight truncate">
              Billion.co
            </div>
            <div className="text-[9.5px] text-slate-500 dark:text-[#94A3B8] truncate">
              Holoo Apex Corporate ERP
            </div>
          </div>
        </div>
        <button
          type="button"
          tabIndex={open ? undefined : -1}
          onClick={onClose}
          className="inline-flex items-center gap-1 px-2.5 min-h-[34px] py-1 rounded-xl border border-slate-200/85 dark:border-white/[0.12] bg-white/80 dark:bg-white/[0.06] text-[11px] font-semibold text-slate-600 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-[#67E8F9] active:scale-95 transition-transform cursor-pointer shrink-0 touch-manipulation"
          aria-label="بستن منو"
        >
          <X className="w-3.5 h-3.5 shrink-0" />
          <span>بستن</span>
        </button>
      </div>

      <nav className="apex-mobile-drawer-scroll flex-1 min-h-0 overflow-y-auto p-2.5">
        <div className="space-y-2">
          {sections.map((group) => {
            const isOpen = mobileOpenSectionGroups[group.id] ?? false;
            return (
              <div key={group.id} className="space-y-0.5">
                <button
                  type="button"
                  tabIndex={open ? undefined : -1}
                  aria-expanded={isOpen}
                  aria-controls={`mobile-menu-group-${group.id}`}
                  onClick={() => onToggleMobileSectionGroup(group.id)}
                  className="w-full min-h-[32px] px-2 py-1 rounded-lg flex items-center justify-between text-[10px] font-bold tracking-[0.03em] text-slate-500 dark:text-[#788DB8] hover:text-slate-700 dark:hover:text-[#A5BCFF] active:bg-slate-200/60 dark:active:bg-white/[0.06] transition-colors cursor-pointer select-none touch-manipulation"
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`w-3 h-3 opacity-70 transition-transform duration-200 ${
                      isOpen ? 'rotate-0' : 'rotate-90'
                    }`}
                  />
                </button>
                <div
                  id={`mobile-menu-group-${group.id}`}
                  data-open={isOpen ? 'true' : 'false'}
                  aria-hidden={!isOpen}
                  className="apex-mobile-accordion"
                >
                  <div className="apex-mobile-accordion-inner space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = isSidebarItemActive(item);
                      const badge = getSidebarItemBadge(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          tabIndex={open && isOpen ? undefined : -1}
                          onTouchStart={() => onPrefetchModule(item.module)}
                          onMouseEnter={() => onPrefetchModule(item.module)}
                          onFocus={() => onPrefetchModule(item.module)}
                          onClick={() => onNavigate(item.module, item.intent, item.subKey)}
                          className={`group relative w-full min-h-[34px] flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[11.5px] transition-transform duration-100 active:scale-[0.985] cursor-pointer touch-manipulation ${
                            active
                              ? 'apex-nav-active-pill apex-nav-active-text bg-cyan-500/12 dark:bg-cyan-400/12 border border-cyan-500/30 dark:border-cyan-400/30 text-cyan-800 dark:text-white font-semibold shadow-[0_0_16px_-6px_rgba(34,211,238,0.5)]'
                              : 'border border-transparent text-slate-600 dark:text-[#94A3B8] active:bg-slate-200/70 dark:active:bg-white/[0.08] hover:bg-slate-200/55 dark:hover:bg-white/[0.045] hover:text-[#0F172A] dark:hover:text-white font-medium'
                          }`}
                        >
                          {active && (
                            <span
                              aria-hidden="true"
                              className="apex-nav-active-bar absolute right-0 top-1/2 -translate-y-1/2 w-[2.5px] h-3.5 rounded-l-full bg-gradient-to-b from-[#22D3EE] to-[#818CF8]"
                            />
                          )}
                          <span className="flex items-center gap-2 min-w-0">
                            <Icon
                              className={`w-3.5 h-3.5 shrink-0 ${
                                active ? 'apex-nav-active-icon text-cyan-600 dark:text-[#22D3EE]' : 'text-slate-500 dark:text-[#64748B]'
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </span>
                          <span className="flex items-center gap-1 shrink-0">
                            {badge > 0 ? (
                              <span
                                className={`font-code tabular-nums text-[9.5px] font-bold px-1.5 py-0.5 rounded-md leading-none ${
                                  active
                                    ? 'apex-nav-active-badge bg-gradient-to-r from-cyan-500 to-indigo-500 text-white'
                                    : 'bg-cyan-500/12 dark:bg-cyan-400/15 text-cyan-700 dark:text-cyan-300'
                                }`}
                              >
                                {toPersianDigits(badge)}
                              </span>
                            ) : item.dotAccent ? (
                              <span aria-hidden="true" className="apex-nav-dot w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </nav>

      <div className="p-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] border-t border-slate-200/80 dark:border-white/[0.08] bg-white/50 dark:bg-[#070B16]/70 backdrop-blur-md space-y-2 shrink-0">
        <button
          type="button"
          tabIndex={open ? undefined : -1}
          onClick={() => {
            onClose();
            onNavigate('invoices', 'new-sale', 'inv-sale');
          }}
          className="spatial-cta-gradient apex-law-von-restorff w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center justify-center gap-2 text-xs font-bold active:scale-[0.985] cursor-pointer touch-manipulation"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>ثبت سریع فاکتور جدید</span>
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            tabIndex={open ? undefined : -1}
            onClick={onCycleThemeMode}
            className="flex-1 min-w-0 min-h-[36px] inline-flex items-center justify-center gap-1 py-1.5 px-1.5 text-[11px] font-semibold rounded-xl border border-slate-200/85 dark:border-white/[0.10] bg-white/85 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 active:scale-95 transition-transform cursor-pointer whitespace-nowrap touch-manipulation"
            aria-label="تغییر پوسته"
          >
            {themeMode === 'dark' ? (
              <Moon className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
            ) : themeMode === 'aura' ? (
              <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            )}
            <span className="truncate">
              {themeMode === 'dark' ? 'تاریک' : themeMode === 'aura' ? 'اورا' : 'روشن'}
            </span>
          </button>
          <button
            type="button"
            tabIndex={open ? undefined : -1}
            onClick={onToggleCurrencyUnit}
            className="flex-1 min-w-0 min-h-[36px] inline-flex items-center justify-center gap-1 py-1.5 px-1.5 text-[11px] font-semibold rounded-xl border border-slate-200/85 dark:border-white/[0.10] bg-white/85 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 active:scale-95 transition-transform cursor-pointer whitespace-nowrap touch-manipulation"
          >
            <span className="truncate">واحد: {currencyUnit === 'IRT' ? 'تومان' : 'ریال'}</span>
          </button>
          <button
            type="button"
            tabIndex={open ? undefined : -1}
            onClick={onToggleAudio}
            className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center p-2 rounded-xl border border-slate-200/85 dark:border-white/[0.10] bg-white/85 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 active:scale-95 transition-transform cursor-pointer touch-manipulation"
            aria-label={audioEnabled ? 'قطع صدای برنامه' : 'وصل صدای برنامه'}
          >
            {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
        </div>
        <button
          type="button"
          tabIndex={open ? undefined : -1}
          onClick={() => {
            onClose();
            onNavigate('settings', 'rbac', 'tool-rbac');
          }}
          className="w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-200/60 dark:hover:bg-white/[0.05] active:scale-[0.985] transition-transform text-right cursor-pointer touch-manipulation"
        >
          <SpatialAvatarBadge
            operator={operator}
            sizeClass="w-8 h-8"
            ringClass="ring-2 ring-cyan-400/45 dark:ring-[#22D3EE]/55"
          />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-[#0F172A] dark:text-white truncate leading-tight">
              {operator.fullName}
            </div>
            <div className="text-[10.5px] text-slate-500 dark:text-[#94A3B8] truncate mt-0.5">
              {operator.roleLabel}
            </div>
          </div>
        </button>
      </div>
    </div>
    <div
      aria-hidden="true"
      className="apex-mobile-drawer-backdrop flex-1 bg-slate-950/65 backdrop-blur-xs"
      onPointerDown={onClose}
    />
  </div>
);

/* ============================================================================
   3. TOP COMMAND BAR — DESKTOP SINGLE-ROW + MOBILE COMPACT HEADER & PILL SEARCH
   ============================================================================ */

export interface SpatialTopCommandBarProps {
  topBarPrefs: TopBarPreferences;
  zenTableMode: boolean;
  onToggleZenTableMode: () => void;
  breadcrumbText: string;
  fiscalYear: string;
  liveClockFa: string;
  alertCount: number;
  privacyBlur: boolean;
  themeMode: 'dark' | 'light' | 'aura';
  showCalculator: boolean;
  showQuickCreateMenu: boolean;
  showToolsMenu: boolean;
  showAccountMenu: boolean;
  operator: SpatialOperatorSummary;
  onNavigateDashboard: () => void;
  onOpenCommandPalette: () => void;
  onOpenActionPalette: () => void;
  onToggleCalculator: () => void;
  onOpenAlertsDrawer: () => void;
  onTogglePrivacyBlur: () => void;
  onCycleThemeMode: () => void;
  onToggleQuickCreateMenu: () => void;
  onToggleToolsMenu: () => void;
  onToggleAccountMenu: () => void;
  meshWidgetSlot: React.ReactNode;
  appearanceStudioSlot: React.ReactNode;
  quickCreatePopoverSlot: React.ReactNode;
  toolsPopoverSlot: React.ReactNode;
  accountPopoverSlot: React.ReactNode;
  avatarInputSlot: React.ReactNode;
  tabsBarSlot?: React.ReactNode;
  breadcrumbBarSlot?: React.ReactNode;
}

export const SpatialTopCommandBar: React.FC<SpatialTopCommandBarProps> = ({
  topBarPrefs,
  zenTableMode,
  onToggleZenTableMode,
  breadcrumbText,
  fiscalYear,
  liveClockFa,
  alertCount,
  privacyBlur,
  themeMode,
  showCalculator,
  showQuickCreateMenu,
  showToolsMenu,
  showAccountMenu,
  operator,
  onNavigateDashboard,
  onOpenCommandPalette,
  onOpenActionPalette,
  onToggleCalculator,
  onOpenAlertsDrawer,
  onTogglePrivacyBlur,
  onCycleThemeMode,
  onToggleQuickCreateMenu,
  onToggleToolsMenu,
  onToggleAccountMenu,
  meshWidgetSlot,
  appearanceStudioSlot,
  quickCreatePopoverSlot,
  toolsPopoverSlot,
  accountPopoverSlot,
  avatarInputSlot,
  tabsBarSlot,
  breadcrumbBarSlot,
}) => (
  <div
    data-bar-glass={topBarPrefs.glassStyle}
    className={`apex-top-chrome apex-glass-bar ${
      topBarPrefs.stickyHeader
        ? `sticky top-2 sm:top-2.5 ${Z_LAYER.topChrome}`
        : `relative ${Z_LAYER.topChrome}`
    } mx-2.5 sm:mx-4 lg:mx-5 mt-2 sm:mt-2.5 rounded-2xl sm:rounded-[20px] flex flex-col gap-0 overflow-visible`}
  >
    <div
      aria-hidden="true"
      className="apex-header-specular pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 dark:via-[#22D3EE]/60 to-transparent"
    />

    {/* Single-Row Top Header (Mobile Compact + Desktop Minimal Command Bar) */}
    <header
      data-bar-glass={topBarPrefs.glassStyle}
      className={`relative ${Z_LAYER.headerBar} mt-0 min-w-0 ${
        topBarPrefs.compactBar ? 'h-11 sm:h-12' : 'h-[52px]'
      } px-3 sm:px-4 ${
        topBarPrefs.showTabsBar || topBarPrefs.showBreadcrumbBar
          ? 'md:border-b md:border-slate-900/[0.06] md:dark:border-white/[0.07]'
          : ''
      } flex items-center justify-between gap-2 sm:gap-3 no-print transition-[height] duration-150`}
    >
      {/* Zone 1 (Right in RTL): Mobile Brand Lockup OR Sleek Single-Line Desktop Brand */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1 lg:flex-initial lg:max-w-[360px] xl:max-w-[400px]">
        {zenTableMode && (
          <button
            type="button"
            data-testid="sidebar-mode-toggle"
            onClick={onToggleZenTableMode}
            title="خروج از تمام‌عرض و نمایش سایدبار (Alt+F)"
            aria-label="نمایش سایدبار"
            className="inline-flex h-8 px-3 items-center justify-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/12 dark:bg-cyan-400/15 text-cyan-700 dark:text-cyan-300 text-[11px] font-semibold cursor-pointer shrink-0 whitespace-nowrap"
          >
            <PanelRightOpen className="w-3.5 h-3.5 shrink-0" />
            <span>نمایش منو</span>
          </button>
        )}

        {/* Mobile Compact Brand Lockup (< md) */}
        <button
          type="button"
          onClick={onNavigateDashboard}
          className="md:hidden flex items-center gap-2 min-w-0 text-right cursor-pointer group"
          aria-label="داشبورد Billion.co"
        >
          <span aria-hidden="true" className="apex-obsidian-orb w-7 h-7 rounded-full shrink-0" />
          <span className="min-w-0 flex flex-col">
            <span className="text-[13px] font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight truncate">
              Billion.co
            </span>
            <span className="text-[9px] font-medium text-slate-500 dark:text-[#94A3B8] leading-tight truncate">
              Holoo Apex Corporate ERP
            </span>
          </span>
        </button>

        {/* Desktop Sleek Single-Line Brand Lockup (>= md) */}
        <button
          type="button"
          onClick={onNavigateDashboard}
          title={`${breadcrumbText} · سال مالی ${toPersianDigits(fiscalYear)}`}
          className="hidden md:flex items-center gap-2.5 min-w-0 text-right cursor-pointer group"
        >
          <span aria-hidden="true" className="apex-obsidian-orb w-7 h-7 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <h1 className="min-w-0 text-[13.5px] sm:text-[14px] font-extrabold text-[#0F172A] dark:text-white tracking-tight truncate leading-none">
            Billion.co{' '}
            <span className="font-semibold text-slate-500 dark:text-slate-300/90">
              (Holoo Apex Corporate ERP)
            </span>
          </h1>
        </button>
      </div>

      {/* Zone 2 (Center): Desktop Pill Global Search Trigger (Ctrl+K) */}
      {topBarPrefs.showSearch && (
        <button
          type="button"
          data-tour="global-search"
          onClick={onOpenCommandPalette}
          className="apex-obsidian-search hidden lg:flex flex-1 max-w-[380px] min-w-0 h-8 items-center justify-between gap-3 px-3.5 text-xs text-slate-500 dark:text-[#94A3B8] hover:text-slate-800 dark:hover:text-white rounded-full cursor-pointer"
        >
          <span className="flex items-center gap-2 min-w-0 truncate">
            <Search className="w-3.5 h-3.5 shrink-0 text-cyan-600 dark:text-[#22D3EE]" />
            <span className="truncate">جستجوی هوشمند (Ctrl+K)</span>
          </span>
          <kbd className="font-code text-[10px] px-2 py-0.5 rounded-full bg-white/75 dark:bg-white/[0.06] border border-slate-900/[0.08] dark:border-white/[0.10] text-slate-500 dark:text-slate-300 shrink-0">
            Ctrl+K
          </kbd>
        </button>
      )}

      {/* Zone 3 (Left in RTL): Live Clock + P2P Pill + Compact Utility Triggers + Bell + Glowing Avatar */}
      <div className="flex items-center gap-1 sm:gap-1.5 min-w-0 shrink-0">
        {/* Crisp Live Persian Clock (Desktop >= xl) */}
        <div
          className="hidden xl:inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full text-[11.5px] font-code font-semibold text-slate-600 dark:text-slate-300 tabular-nums apex-privacy-unblur shrink-0"
          aria-label={`ساعت فعلی ${liveClockFa}`}
        >
          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>{liveClockFa}</span>
        </div>

        {/* Tablet Search Icon (md <= w < lg) */}
        {topBarPrefs.showSearch && (
          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="جستجوی هوشمند منوها، اسناد و حساب‌ها (Ctrl+K)"
            aria-label="جستجوی هوشمند منوها، اسناد و حساب‌ها"
            className="hidden md:inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-[18px] h-[18px] text-cyan-600 dark:text-[#22D3EE]" />
          </button>
        )}

        {/* Quick Create (+ جدید) Launcher */}
        {topBarPrefs.showQuickCreate && (
          <div className="relative hidden md:block min-w-0 shrink-0">
            <button
              type="button"
              onClick={onToggleQuickCreateMenu}
              title="ثبت سریع فاکتور، سند حسابداری یا چک جدید"
              aria-label="ثبت سریع سند یا فاکتور جدید"
              aria-expanded={showQuickCreateMenu}
              className="spatial-cta-gradient h-9 px-3.5 min-w-0 inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">جدید</span>
            </button>
            {quickCreatePopoverSlot}
          </div>
        )}

        {/* Action Palette Trigger (Alt+P) */}
        {topBarPrefs.showActionPalette && (
          <button
            type="button"
            onClick={onOpenActionPalette}
            title="پالت دستورات فوری حسابداری (Alt+P)"
            aria-label="پالت دستورات فوری حسابداری"
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-slate-300 hover:bg-white/55 dark:hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
          >
            <Command className="w-[17px] h-[17px] text-indigo-600 dark:text-indigo-400" />
          </button>
        )}

        {/* Table Density Toggle (Alt+D) */}
        {topBarPrefs.showTableDensity && (
          <div className="hidden md:flex shrink-0">
            <TableDensityToggle variant="header-button" className="h-9 !rounded-full" />
          </div>
        )}

        {/* Floating Paper-Tape Calculator Toggle (Alt+C) */}
        {topBarPrefs.showCalculator && (
          <button
            type="button"
            onClick={onToggleCalculator}
            title="ماشین‌حساب حسابداری شناور با نوار کاغذی و تزریق به فیلد مبلغ (Alt+C)"
            aria-label="باز کردن ماشین‌حساب حسابداری"
            className={`hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer shrink-0 ${
              showCalculator
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-white/55 dark:hover:bg-white/[0.08]'
            }`}
          >
            <Calculator className="w-[17px] h-[17px]" />
          </button>
        )}

        {/* P2P Mesh Status Pill (Visible on both Mobile & Desktop headers) */}
        {topBarPrefs.showCloudSync && <div className="shrink-0">{meshWidgetSlot}</div>}

        {/* Unified Financial Alerts Bell (Visible on both Mobile & Desktop headers) */}
        {topBarPrefs.showAlerts && (
          <button
            type="button"
            data-fly-target="notifications"
            onClick={onOpenAlertsDrawer}
            title="مرکز اعلان‌های هوشمند (چک‌ها، تراز و ردپای آخرین اسناد)"
            aria-label="مرکز اعلان‌های مالی و اقدامات اخیر"
            className="relative h-8 w-8 sm:h-9 sm:w-9 inline-flex items-center justify-center rounded-full text-slate-600 dark:text-slate-300 hover:bg-white/55 dark:hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
          >
            <Bell className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
            {alertCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-rose-600 text-white text-[9.5px] font-bold font-code tabular-nums flex items-center justify-center leading-none shadow-xs">
                {toPersianDigits(alertCount)}
              </span>
            )}
          </button>
        )}

        {/* 1-Click Privacy Blur Toggle (Alt+H) */}
        {topBarPrefs.showQuickPrivacy && (
          <button
            type="button"
            onClick={onTogglePrivacyBlur}
            title={
              privacyBlur
                ? 'حالت حریم خصوصی فعال است — کلیک برای نمایش مبالغ (Alt+H)'
                : 'مخفی‌سازی سریع مبالغ مالی (Alt+H)'
            }
            aria-label="مخفی‌سازی سریع مبالغ مالی"
            aria-pressed={privacyBlur}
            className={`hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer shrink-0 ${
              privacyBlur
                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-400/50'
                : 'text-slate-600 dark:text-slate-300 hover:bg-white/55 dark:hover:bg-white/[0.08]'
            }`}
          >
            {privacyBlur ? (
              <EyeOff className="w-[17px] h-[17px]" />
            ) : (
              <Eye className="w-[17px] h-[17px]" />
            )}
          </button>
        )}

        {/* Animated 1-Click Dark / Light / Aura Theme Toggle */}
        {topBarPrefs.showQuickTheme && (
          <button
            type="button"
            onClick={onCycleThemeMode}
            title={
              themeMode === 'dark'
                ? 'پوسته تاریک — کلیک برای حالت روشن'
                : themeMode === 'light'
                  ? 'پوسته روشن — کلیک برای حالت اورا'
                  : 'پوسته اورا — کلیک برای حالت تاریک'
            }
            aria-label="تغییر سریع پوسته نمایش"
            className={`hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer shrink-0 overflow-hidden ${
              themeMode === 'aura'
                ? 'bg-orange-500/15 text-orange-300 border border-orange-400/40'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.08]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={themeMode}
                initial={{ rotate: -40, scale: 0.65, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 40, scale: 0.65, opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center justify-center"
              >
                {themeMode === 'dark' ? (
                  <Sun className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] text-amber-400" />
                ) : themeMode === 'aura' ? (
                  <Flame className="w-[16px] h-[16px] sm:w-[17px] sm:h-[17px] text-orange-400" />
                ) : (
                  <Moon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] text-cyan-600" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        )}

        {/* Appearance Studio Popover */}
        {topBarPrefs.showAppearance && <div className="hidden md:block shrink-0">{appearanceStudioSlot}</div>}

        {/* Quick Workspace Tools & Top Bar Customization Trigger */}
        <div className="relative hidden md:block" data-tour="action-palette">
          <button
            type="button"
            onClick={onToggleToolsMenu}
            title="ابزارهای سریع و شخصی‌سازی دکمه‌های نوار بالا"
            aria-label="ابزارهای سریع و شخصی‌سازی نوار بالا"
            aria-expanded={showToolsMenu}
            className={`relative h-8 w-8 sm:h-9 sm:w-9 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer shrink-0 ${
              showToolsMenu
                ? 'bg-cyan-500/15 text-cyan-700 dark:text-[#67E8F9] border border-cyan-400/40'
                : 'text-slate-600 dark:text-slate-300 hover:bg-white/55 dark:hover:bg-white/[0.08]'
            }`}
          >
            <LayoutGrid className="w-[17px] h-[17px]" />
          </button>
          {toolsPopoverSlot}
        </div>

        <span className="hidden md:inline-block h-5 w-px bg-slate-200 dark:bg-white/10 mx-0.5 shrink-0" aria-hidden="true" />

        {avatarInputSlot}

        {/* Glowing User Account Avatar Dropdown */}
        <div className="relative min-w-0 shrink-0">
          <button
            type="button"
            onClick={onToggleAccountMenu}
            title={`${operator.fullName} — حساب کاربری و تنظیمات`}
            aria-label="منوی حساب کاربری"
            aria-expanded={showAccountMenu}
            className="h-8 sm:h-9 pl-1 sm:pl-2 pr-0.5 sm:pr-1 min-w-0 inline-flex items-center gap-2 rounded-full hover:bg-white/55 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            <SpatialAvatarBadge
              operator={operator}
              sizeClass="w-7 h-7"
              ringClass="p-[1.5px] bg-gradient-to-tr from-[#22D3EE] via-[#818CF8] to-[#22D3EE] shadow-[0_0_14px_-3px_rgba(34,211,238,0.65)]"
            />
            <span className="hidden 2xl:inline text-xs font-semibold text-[#0F172A] dark:text-white whitespace-nowrap max-w-[110px] truncate">
              {operator.fullName}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 hidden md:block" />
          </button>
          {accountPopoverSlot}
        </div>
      </div>
    </header>

    {/* Mobile Full-Width Pill Search Bar (< 768px — clean, without Ctrl+K shortcut badge) */}
    {topBarPrefs.showSearch && (
      <div className="md:hidden px-3 pb-2 pt-0 no-print">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="apex-obsidian-search w-full h-8 flex items-center justify-between gap-2 px-3.5 rounded-full text-xs text-slate-500 dark:text-[#94A3B8] cursor-pointer active:scale-[0.99] transition-transform touch-manipulation"
        >
          <span className="flex items-center gap-2 min-w-0 truncate">
            <Search className="w-3.5 h-3.5 shrink-0 text-cyan-600 dark:text-[#22D3EE]" />
            <span className="truncate">جستجوی هوشمند...</span>
          </span>
        </button>
      </div>
    )}

    <div className="hidden md:block">
      {tabsBarSlot}
      {breadcrumbBarSlot}
    </div>
  </div>
);

/* ============================================================================
   4. DESKTOP FLOATING BOTTOM UTILITY STRIP (>= md)
   ============================================================================ */

export interface SpatialDesktopFooterStripProps {
  isOnline: boolean;
  onToggleCloudPopover: () => void;
  onOpenReports: () => void;
  onOpenActionPalette: () => void;
  onToggleCalculator: () => void;
}

export const SpatialDesktopFooterStrip: React.FC<SpatialDesktopFooterStripProps> = ({
  isOnline,
  onToggleCloudPopover,
  onOpenReports,
  onOpenActionPalette,
  onToggleCalculator,
}) => (
  <div
    className={`hidden md:flex items-center justify-center pointer-events-none fixed bottom-2.5 left-1/2 -translate-x-1/2 ${Z_LAYER.mobileDock} no-print`}
  >
    <div className="apex-obsidian-footer-strip pointer-events-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-2xl text-[11px] font-semibold text-slate-600 dark:text-slate-300">
      <button
        type="button"
        onClick={onToggleCloudPopover}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl hover:bg-slate-200/60 dark:hover:bg-white/[0.07] text-emerald-700 dark:text-emerald-300 transition-colors cursor-pointer whitespace-nowrap"
      >
        <RefreshCw className="w-3.5 h-3.5 shrink-0" />
        <span>{isOnline ? 'همگام‌سازی P2P فعال' : 'حالت آفلاین محلی'}</span>
      </button>
      <span className="w-px h-3.5 bg-slate-200 dark:bg-white/[0.12]" aria-hidden="true" />
      <button
        type="button"
        onClick={onOpenReports}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl hover:bg-slate-200/60 dark:hover:bg-white/[0.07] hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
      >
        <FileText className="w-3.5 h-3.5 text-cyan-600 dark:text-[#22D3EE] shrink-0" />
        <span>جستجوی گزارش</span>
      </button>
      <span className="w-px h-3.5 bg-slate-200 dark:bg-white/[0.12]" aria-hidden="true" />
      <button
        type="button"
        onClick={onOpenActionPalette}
        title="پالت دستورات فوری (Alt+P)"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl hover:bg-slate-200/60 dark:hover:bg-white/[0.07] hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
      >
        <Command className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
        <span>دستورات سریع</span>
      </button>
      <span className="w-px h-3.5 bg-slate-200 dark:bg-white/[0.12]" aria-hidden="true" />
      <button
        type="button"
        onClick={onToggleCalculator}
        title="ماشین‌حساب شناور (Alt+C)"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl hover:bg-slate-200/60 dark:hover:bg-white/[0.07] hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
      >
        <Calculator className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
        <span>ماشین‌حساب</span>
      </button>
    </div>
  </div>
);

/* ============================================================================
   5. MOBILE FLOATING QUICK-INVOICE CAPSULE CTA & 5-SLOT BOTTOM DOCK (< md)
   ============================================================================ */

export interface SpatialMobileBottomDockProps {
  activeModule: ActiveModule;
  mobileMenuOpen: boolean;
  glassStyle: TopBarGlassStyle;
  onPrefetchModule: (mod: ActiveModule) => void;
  onNavigate: (mod: ActiveModule, intent?: string, subKey?: string) => void;
  onToggleDrawer: () => void;
}

export const SpatialMobileBottomDock: React.FC<SpatialMobileBottomDockProps> = ({
  activeModule,
  mobileMenuOpen,
  glassStyle,
  onPrefetchModule,
  onNavigate,
  onToggleDrawer,
}) => {
  const dockItems = [
    {
      id: 'dashboard' as const,
      label: 'داشبورد',
      icon: LayoutDashboard,
      prefetchMod: 'dashboard' as ActiveModule,
      isActive: !mobileMenuOpen && activeModule === 'dashboard',
      onClick: () => onNavigate('dashboard', undefined, 'dashboard'),
    },
    {
      id: 'invoices' as const,
      label: 'مالی',
      icon: Wallet,
      prefetchMod: 'invoices' as ActiveModule,
      isActive: !mobileMenuOpen && (activeModule === 'invoices' || activeModule === 'vouchers'),
      onClick: () => onNavigate('invoices', 'new-sale', 'inv-sale'),
    },
    {
      id: 'inventory' as const,
      label: 'انبار',
      icon: Package,
      prefetchMod: 'inventory' as ActiveModule,
      isActive: !mobileMenuOpen && activeModule === 'inventory',
      onClick: () => onNavigate('inventory', undefined, 'inv-products'),
    },
    {
      id: 'treasury' as const,
      label: 'چک و خزانه',
      icon: Landmark,
      prefetchMod: 'treasury' as ActiveModule,
      isActive: !mobileMenuOpen && activeModule === 'treasury',
      onClick: () => onNavigate('treasury', 'cheques', 'tr-cheques'),
    },
    {
      id: 'menus' as const,
      label: 'منوها',
      icon: Menu,
      prefetchMod: undefined,
      isActive:
        mobileMenuOpen ||
        (activeModule !== 'dashboard' &&
          activeModule !== 'invoices' &&
          activeModule !== 'vouchers' &&
          activeModule !== 'inventory' &&
          activeModule !== 'treasury'),
      onClick: onToggleDrawer,
    },
  ];

  return (
    <>
      {/* Sleek Centered Capsule Quick Invoice CTA above Mobile Bottom Dock */}
      <button
        type="button"
        onClick={() => onNavigate('invoices', 'new-sale', 'inv-sale')}
        className="apex-mobile-fab-cta md:hidden fixed bottom-[76px] left-1/2 -translate-x-1/2 z-40 px-6 h-10 rounded-full bg-gradient-to-l from-cyan-500/85 to-indigo-600/85 backdrop-blur-md border border-white/25 text-white font-semibold text-xs whitespace-nowrap shadow-[0_0_24px_rgba(34,211,238,0.3)] flex items-center justify-center gap-2 cursor-pointer active:scale-[0.985] transition-transform touch-manipulation no-print"
      >
        <span>+ ثبت سریع فاکتور</span>
      </button>

      {/* Floating 5-Slot Mobile Bottom Dock with Luminous Active Pill Highlight */}
      <nav
        aria-label="دسترسی سریع موبایل"
        data-bar-glass={glassStyle}
        className="md:hidden fixed bottom-3 inset-x-3 z-50 h-14 rounded-2xl bg-white/90 dark:bg-[#0b101d]/90 backdrop-blur-2xl border border-slate-200/80 dark:border-white/10 px-2 flex items-center justify-around shadow-2xl apex-floating-mobile-dock no-print"
      >
        <LayoutGroup id="mobile-bottom-dock">
          {dockItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => item.prefetchMod && onPrefetchModule(item.prefetchMod)}
                onFocus={() => item.prefetchMod && onPrefetchModule(item.prefetchMod)}
                onClick={item.onClick}
                aria-current={item.isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 text-[10px] py-1.5 px-3 rounded-xl transition-colors cursor-pointer touch-manipulation ${
                  item.isActive
                    ? 'apex-mobile-dock-item--active font-semibold text-cyan-700 dark:text-cyan-200'
                    : 'apex-mobile-dock-item font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.isActive && (
                  <motion.span
                    layoutId="mobileActiveNav"
                    transition={{ type: 'spring', stiffness: 460, damping: 34, mass: 0.7 }}
                    aria-hidden="true"
                    className="apex-mobile-dock-item__active-glass apex-nav-active-pill absolute inset-0 rounded-xl pointer-events-none"
                  />
                )}
                <span
                  className={`relative z-10 flex flex-col items-center justify-center gap-0.5 max-w-full ${
                    item.isActive ? 'apex-nav-active-text' : ''
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span className="truncate max-w-full">{item.label}</span>
                </span>
              </button>
            );
          })}
        </LayoutGroup>
      </nav>
    </>
  );
};

