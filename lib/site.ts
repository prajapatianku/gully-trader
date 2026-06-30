import type { CurvePoint, Journal, Metric, NavItem, StrategyBreakdown } from "@/lib/types";

export const sidebarLinks: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", description: "Combined performance across every journal." },
  { href: "/journals", label: "Journals", description: "Create and manage unlimited journals." },
  { href: "/trades", label: "Trades", description: "Log trades with risk, charges, and notes." },
  { href: "/imports", label: "Imports", description: "Broker CSV and generic CSV import flows." },
  { href: "/analytics", label: "Analytics", description: "Equity curve, drawdown, symbols, and strategy edge." },
  { href: "/reports", label: "Reports", description: "Export-ready reports for review, tax, and sharing." },
  { href: "/risk", label: "Risk", description: "Capital tracking, position sizing, and drawdown control." },
  { href: "/psychology", label: "Psychology", description: "Rule book, violations, discipline, and reflection." }
];

export const dashboardMetrics: Metric[] = [
  { label: "Net Profit", value: "₹2.84L", change: "+12.8% vs last month", tone: "positive" },
  { label: "Win Rate", value: "58.4%", change: "+3.1 pts", tone: "positive" },
  { label: "Profit Factor", value: "1.92", change: "Healthy expectancy", tone: "neutral" },
  { label: "Max Drawdown", value: "₹46.2K", change: "-9.4% controlled", tone: "positive" },
  { label: "Brokerage Paid", value: "₹12.1K", change: "Includes taxes and fees", tone: "neutral" },
  { label: "Total Trades", value: "284", change: "Across 4 active journals", tone: "neutral" }
];

export const performanceCurve: CurvePoint[] = [
  { label: "Jan", equity: 100, drawdown: 0 },
  { label: "Feb", equity: 112, drawdown: -2 },
  { label: "Mar", equity: 118, drawdown: -5 },
  { label: "Apr", equity: 132, drawdown: -3 },
  { label: "May", equity: 126, drawdown: -8 },
  { label: "Jun", equity: 142, drawdown: -4 }
];

export const strategyBreakdown: StrategyBreakdown[] = [
  { strategy: "Opening Range Reversal", winRate: 61.5, pnl: 126000, trades: 78 },
  { strategy: "VWAP Retest", winRate: 56.8, pnl: 82400, trades: 102 },
  { strategy: "Swing Pullback", winRate: 63.1, pnl: 58300, trades: 44 },
  { strategy: "Breakout Continuation", winRate: 48.7, pnl: 17400, trades: 60 }
];

export const journals: Journal[] = [
  {
    id: "1",
    name: "Bank Nifty Scalping",
    baseCurrency: "INR",
    marketType: "options",
    tradingStyle: "scalping",
    startingCapital: 300000,
    defaultBroker: "Zerodha",
    totalTrades: 148,
    winRate: 57.2,
    netProfit: 184000
  },
  {
    id: "2",
    name: "Equity Swing Portfolio",
    baseCurrency: "INR",
    marketType: "equity",
    tradingStyle: "swing",
    startingCapital: 500000,
    defaultBroker: "Groww",
    totalTrades: 38,
    winRate: 63.4,
    netProfit: 72600
  },
  {
    id: "3",
    name: "Crypto Futures",
    baseCurrency: "USD",
    marketType: "crypto",
    tradingStyle: "intraday",
    startingCapital: 5000,
    defaultBroker: "Binance",
    totalTrades: 98,
    winRate: 54.8,
    netProfit: 3120
  }
];

export const featureHighlights = [
  {
    title: "Trade journaling built for Indian charges",
    description: "Capture brokerage, STT, GST, exchange charges, stamp duty, and SEBI fees without bolting on spreadsheets."
  },
  {
    title: "Multiple journals for multiple styles",
    description: "Separate Bank Nifty scalps, swing trades, crypto futures, and forex systems without mixing analytics."
  },
  {
    title: "Discipline tracking, not just P&L",
    description: "Log rules, violations, daily reviews, and lessons so the product improves execution instead of only reporting results."
  },
  {
    title: "Reports ready for review and sharing",
    description: "Generate exportable journal, strategy, tax, charges, and monthly review reports from one source of truth."
  }
];

export const importSteps = [
  "Upload broker or generic CSV files",
  "Preview parsed rows before anything is written",
  "Map columns to trade fields and charges",
  "Assign a destination journal",
  "Detect duplicates and choose skip or import anyway"
];

export const reviewPrompts = [
  "Did I follow my setup checklist before entry?",
  "Was the position size aligned with my risk cap?",
  "Did emotions alter the stop loss or target?",
  "What one process improvement matters most tomorrow?"
];
