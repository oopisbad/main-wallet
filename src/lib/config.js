/**
 * Local simulation settings. Change these values to edit the demo.
 * No network request, price feed or blockchain call is made anywhere.
 */
export const SOL_USD_RATE = 150.0; // fixed local SOL/USD exchange rate
export const INITIAL_USD_BALANCE = 951.23;
export const INITIAL_SOL_AMOUNT = Number(
  (INITIAL_USD_BALANCE / SOL_USD_RATE).toFixed(6)
);
export const CHANGE_PERCENT = 1.84; // positive, shown in green
export const STORAGE_KEY = "demo-wallet.sol-quantity";

// Demo only. No person controls this address and it holds no funds.
export const DEMO_WALLET_ADDRESS =
  "8FhX4kQ2mN7pRtYw3LsJcVeB6nGaUiDq1Zo5TxHrKbMv";

// Fixed local network fee for the demo send flow.
export const TRANSFER_FEE_SOL = 0.000005;
