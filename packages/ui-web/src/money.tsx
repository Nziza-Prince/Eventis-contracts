import { type CurrencyCode, formatMinor, money } from '@eventis/contracts';

import { cn } from './cn.js';

export interface MoneyProps {
  /** Minor units. Accepts the wire string or a bigint — never a number. */
  amountMinor: string | bigint;
  currency?: CurrencyCode;
  withSymbol?: boolean;
  className?: string;
}

/**
 * The only way money is rendered on the web.
 *
 * `tabular-nums` is not decoration: in a column of figures, proportional digits
 * make totals impossible to scan and mis-read by an order of magnitude.
 */
export function Money({ amountMinor, currency = 'RWF', withSymbol = true, className }: MoneyProps) {
  const value = typeof amountMinor === 'bigint' ? amountMinor : money.parse(amountMinor);
  return (
    <span className={cn('tabular-nums', className)} data-amount-minor={value.toString()}>
      {formatMinor(value, currency, { withSymbol })}
    </span>
  );
}
