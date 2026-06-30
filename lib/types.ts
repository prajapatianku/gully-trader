export type BaseCurrency = "INR" | "USD";
export type MarketType = "options" | "equity" | "futures" | "forex" | "crypto";
export type TradingStyle = "scalping" | "intraday" | "swing" | "positional";
export type TradeDirection = "long" | "short";
export type TradeStatus = "open" | "closed" | "cancelled" | "breakeven";

export interface Journal {
  id: string;
  name: string;
  baseCurrency: BaseCurrency;
  marketType: MarketType;
  tradingStyle: TradingStyle;
  startingCapital: number;
  defaultBroker: string;
  totalTrades: number;
  winRate: number;
  netProfit: number;
}

export interface Metric {
  label: string;
  value: string;
  change: string;
  tone: "positive" | "negative" | "neutral";
}

export interface CurvePoint {
  label: string;
  equity: number;
  drawdown: number;
}

export interface StrategyBreakdown {
  strategy: string;
  winRate: number;
  pnl: number;
  trades: number;
}

export interface NavItem {
  href: Route;
  label: string;
  description: string;
}
import type { Route } from "next";

