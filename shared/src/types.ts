

/**
 * A security — describes what something IS, independent of whether you hold it.
 * One entry per unique ticker.
 */
export type Security = {
    ticker: string;           // "VFV" — without exchange suffix
    exchange: string;         // "TSX", "NYSE"
    mic: string;              // "XTSE", "XNYS" — more precise exchange identifier
    name: string;             // "Vanguard S&P 500 Index ETF"
    securityType: string;     // Eg. ETF, Equity, etc.
    currency: string;         // "CAD", "USD" — the currency it trades in
};

/**
 * A holding — a specific position in a specific account.
 * Identified by (ticker + accountId).
 */
export type Holding = {
    accountId: string;
    ticker: string;
    accountType: string; // Eg. "TFSA", "Non-registered"

    quantity: number; // Can be fractional
    bookValueCAD: number;     // What you paid, in CAD
    bookValueMarket: number;  // What you paid, in market currency
};


/**
 * A snapshot of current valuation — point-in-time pricing data.
 * Changes every time you upload a new CSV.
 */
export type PriceSnapshot = {
    ticker: string;
    marketPrice: number;       // Current price per share; marketValue => quantity * marketPrice, in market currency
    asOfDate: string;          // ISO date string from the CSV timestamp
};

/**
 * What the frontend sends to the backend after parsing a CSV.
 * One upload = one snapshot of the entire portfolio.
 */
export type CSVUploadPayload = {
    asOfDate: string;
    holdings: ParsedHolding[];
};

/**
 * A single row from the parsed CSV — the flat representation
 * before the backend splits it into Security + Holding + Valuation.
 */
export type ParsedHolding = {
    ticker: string;
    exchange: string;
    mic: string;
    name: string;
    securityType: string;
    quantity: number;
    marketPrice: number;
    currency: string;
    bookValueCAD: number;
    bookValueMarket: number;
    accountId: string;
    accountType: string;
};