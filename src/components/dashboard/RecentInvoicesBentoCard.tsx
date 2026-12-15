import React from 'react';
import { Button as GlisseButton } from 'glisse';
import { AlertTriangle, CheckCircle2, ChevronLeft, Clock, FileText, Plus } from 'lucide-react';
import type { ActiveModule, CurrencyUnit, Invoice } from '../../types/accounting';
import { formatMoney, toPersianDigits } from '../../shared/format';
import { HighlightedText } from '../FuzzyTableSearch';

interface RecentInvoicesBentoCardProps {
  invoices: Invoice[];
  totalInvoicesCount: number;
  quickSearch?: string;
  onClearSearch?: () => void;
  unit: CurrencyUnit;
  currencyWord: string;
  onNavigate: (mod: ActiveModule, intent?: string, subKey?: string) => void;
  dragControls?: React.ReactNode;
  balanceGlowClass?: string;
  customTitle?: string;
}

export const RecentInvoicesBentoCard: React.FC<RecentInvoicesBentoCardProps> = ({
  invoices,
  totalInvoicesCount,
  quickSearch = '',
  onClearSearch,
  unit,
  currencyWord,
  onNavigate,
  dragControls,
  balanceGlowClass: _balanceGlowClass = 'apex-bento-glow-neutral',
  customTitle,
}) => {
  return (
    <div
      className="spatial-card apex-bento-glass relative h-full rounded-2xl overflow-hidden flex flex-col"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-16 -top-2 h-4 bg-gradient-to-r from-transparent via-violet-400/45 to-transparent blur-md opacity-40 dark:opacity-55"
      />
      <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200/70 dark:border-white/[0.07] flex items-center justify-between gap-3">
        <div className="flex items-start gap-2 min-w-0">
          {dragControls}
          <div className="min-w-0">
            <h2 className="font-bold text-sm sm:text-[15px] text-slate-900 dark:text-white leading-snug">
              {customTitle || 'آخرین فاکتورهای صادر شده'}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              {quickSearch.trim()
                ? `${toPersianDigits(invoices.length)} نتیجه مطابق با «${quickSearch.trim()}»`
                : `نمایش ${toPersianDigits(invoices.length)} فاکتور اخیر از مجموع ${toPersianDigits(totalInvoicesCount)} فاکتور`}
            </p>
          </div>
        </div>
        <GlisseButton
          size="sm"
          variant="glass"
          onClick={() => onNavigate('invoices')}
          icon={<ChevronLeft />}
        >
          مشاهده همه
        </GlisseButton>
      </div>

      {invoices.length === 0 ? (
        <div className="p-8 text-center flex-1 flex flex-col items-center justify-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-slate-100/80 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.09] text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {quickSearch.trim() ? 'فاکتوری مطابق با جستجو یافت نشد' : 'هنوز فاکتوری ثبت نشده است'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {quickSearch.trim()
                ? 'عبارت جستجو را تغییر دهید یا پاک کنید تا لیست کامل فاکتورها نمایش داده شود.'
                : 'اولین فاکتور فروش یا پیش‌فاکتور را صادر کنید تا در این بخش نمایش داده شود.'}
            </p>
          </div>
          {quickSearch.trim() && onClearSearch ? (
            <GlisseButton
              size="md"
              variant="glass"
              onClick={onClearSearch}
            >
              پاک کردن جستجو
            </GlisseButton>
          ) : (
            <GlisseButton
              size="md"
              variant="filled"
              onClick={() => onNavigate('invoices', 'new-sale', 'inv-sale')}
              icon={<Plus />}
            >
              صدور اولین فاکتور
            </GlisseButton>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Spatial Obsidian Borderless Translucent Table */}
          <div className="hidden sm:block overflow-x-auto flex-1 px-3 pb-3 pt-2">
            <table className="w-full text-right border-collapse bg-transparent">
              <thead>
                <tr className="bg-slate-100/60 dark:bg-white/[0.035] text-slate-600 dark:text-slate-300/90 text-[11px]">
                  <th className="py-2.5 px-3 font-semibold whitespace-nowrap rounded-r-xl">شماره فاکتور</th>
                  <th className="py-2.5 px-3 font-semibold">طرف حساب</th>
                  <th className="py-2.5 px-3 font-semibold whitespace-nowrap">تاریخ شمسی</th>
                  <th className="py-2.5 px-3 font-semibold whitespace-nowrap">مبلغ کل ({currencyWord})</th>
                  <th className="py-2.5 px-3 font-semibold whitespace-nowrap rounded-l-xl">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/45 dark:divide-white/[0.045] text-xs sm:text-[12.5px]">
                {invoices.map((inv) => {
                  const isProforma = inv.invoiceType === 'proforma';
                  const isOfficialTax =
                    inv.invoiceType === 'sale' || inv.invoiceType === 'sale_return';
                  const isSettled = inv.status === 'settled';
                  const isCancelled = inv.status === 'cancelled';
                  return (
                    <tr
                      key={inv.id}
                      onClick={() => onNavigate('invoices')}
                      className="hover:bg-slate-100/60 dark:hover:bg-white/[0.045] transition-colors cursor-pointer"
                    >
                      <td className="py-2.5 px-3 font-code font-semibold text-slate-800 dark:text-slate-100 tabular-nums whitespace-nowrap">
                        <div>
                          <HighlightedText text={toPersianDigits(inv.invoiceNumber)} query={quickSearch} />
                        </div>
                        <div
                          className={`text-[10px] font-sans font-medium mt-0.5 ${
                            isProforma
                              ? 'text-amber-700 dark:text-amber-300'
                              : isOfficialTax
                                ? 'text-cyan-700 dark:text-cyan-300'
                                : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {isProforma
                            ? 'پیش‌فاکتور'
                            : inv.invoiceType === 'purchase'
                              ? 'فاکتور خرید'
                              : inv.invoiceType === 'sale_return'
                                ? 'برگشت از فروش'
                                : inv.invoiceType === 'purchase_return'
                                  ? 'برگشت از خرید'
                                  : 'رسمی / مودیان'}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-slate-100 max-w-[220px] truncate leading-snug">
                        <HighlightedText text={inv.partyName} query={quickSearch} />
                      </td>
                      <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400 text-[11.5px] font-code tabular-nums whitespace-nowrap">
                        <HighlightedText text={toPersianDigits(inv.date)} query={quickSearch} />
                      </td>
                      <td
                        data-sensitive-money="true"
                        className="py-2.5 px-3 font-bold font-code text-slate-900 dark:text-white tabular-nums whitespace-nowrap"
                      >
                        {formatMoney(inv.grandTotal, unit, false)}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                            isSettled
                              ? 'apex-obsidian-badge-emerald bg-emerald-500/14 text-emerald-700 dark:text-emerald-300 border-emerald-400/35 shadow-[0_0_12px_rgba(16,185,129,0.14)]'
                              : isCancelled
                                ? 'apex-obsidian-badge-rose bg-rose-500/14 text-rose-700 dark:text-rose-300 border-rose-400/35'
                                : 'apex-obsidian-badge-amber bg-amber-500/14 text-amber-800 dark:text-amber-300 border-amber-400/35 shadow-[0_0_12px_rgba(245,158,11,0.14)]'
                          }`}
                        >
                          {isSettled ? (
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                          ) : isCancelled ? (
                            <AlertTriangle className="w-3 h-3 shrink-0" />
                          ) : (
                            <Clock className="w-3 h-3 shrink-0" />
                          )}
                          <span>
                            {isSettled
                              ? 'تسویه شده'
                              : isCancelled
                                ? 'ابطال‌شده'
                                : isProforma
                                  ? 'در انتظار تبدیل'
                                  : 'در انتظار سررسید'}
                          </span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Structured Cards */}
          <div className="sm:hidden divide-y divide-slate-200/60 dark:divide-white/[0.06]">
            {invoices.map((inv) => {
              const isProforma = inv.invoiceType === 'proforma';
              const isSettled = inv.status === 'settled';
              const isCancelled = inv.status === 'cancelled';
              return (
                <button
                  key={inv.id}
                  type="button"
                  onClick={() => onNavigate('invoices')}
                  className="w-full p-4 text-right space-y-2 hover:bg-slate-100/60 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">
                        <HighlightedText text={inv.partyName} query={quickSearch} />
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5 font-code tabular-nums">
                        <span>
                          <HighlightedText text={toPersianDigits(inv.invoiceNumber)} query={quickSearch} />
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          <HighlightedText text={toPersianDigits(inv.date)} query={quickSearch} />
                        </span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${
                        isSettled
                          ? 'apex-obsidian-badge-emerald bg-emerald-500/14 text-emerald-700 dark:text-emerald-300 border-emerald-400/35'
                          : isCancelled
                            ? 'apex-obsidian-badge-rose bg-rose-500/14 text-rose-700 dark:text-rose-300 border-rose-400/35'
                            : 'apex-obsidian-badge-amber bg-amber-500/14 text-amber-800 dark:text-amber-300 border-amber-400/35'
                      }`}
                    >
                      {isSettled ? 'تسویه شده' : isCancelled ? 'ابطال‌شده' : 'در انتظار سررسید'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span
                      className={`text-xs font-medium ${
                        isProforma
                          ? 'text-amber-700 dark:text-amber-300'
                          : 'text-cyan-700 dark:text-cyan-300'
                      }`}
                    >
                      {isProforma ? 'پیش‌فاکتور' : 'فاکتور رسمی / مودیان'}
                    </span>
                    <span
                      data-sensitive-money="true"
                      className="font-bold font-code text-sm text-slate-900 dark:text-white tabular-nums"
                    >
                      {formatMoney(inv.grandTotal, unit, false)}{' '}
                      <span className="text-[11px] font-sans font-normal text-slate-500 dark:text-slate-400">
                        {currencyWord}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
