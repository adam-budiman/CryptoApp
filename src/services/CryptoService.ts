export interface CryptoTicker {
    id: string;
    symbol: string;
    name: string;
    nameid: string;
    rank: number;
    price_usd: string;
    percent_change_24h: string;
    percent_change_1h: string;
    percent_change_7d: string;
    price_btc: string;
    market_cap_usd: string;
    volume24: number;
    volume24a: number;
    csupply: string;
    tsupply: string;
    msupply: string;
}

export interface CryptoResponse {
    data: CryptoTicker[];
    info: {
        coins_num: number;
        time: number;
    };
}

const API_URL = 'https://api.coinlore.net/api/tickers/';

export const CryptoService = {
    async getTickers(): Promise<CryptoTicker[]> {
        // Return mock data to match the specific design request
        return [
            {
                id: '90',
                symbol: 'BTC',
                name: 'Bitcoin',
                nameid: 'bitcoin',
                rank: 1,
                price_usd: '86221.07',
                percent_change_24h: '3.18',
                percent_change_1h: '0.5',
                percent_change_7d: '5.2',
                price_btc: '1.0',
                market_cap_usd: '1000000000',
                volume24: 50000000,
                volume24a: 50000000,
                csupply: '19000000',
                tsupply: '19000000',
                msupply: '21000000'
            },
            {
                id: '80',
                symbol: 'ETH',
                name: 'Ethereum',
                nameid: 'ethereum',
                rank: 2,
                price_usd: '2811.97',
                percent_change_24h: '3.05',
                percent_change_1h: '0.2',
                percent_change_7d: '4.1',
                price_btc: '0.05',
                market_cap_usd: '300000000',
                volume24: 20000000,
                volume24a: 20000000,
                csupply: '120000000',
                tsupply: '120000000',
                msupply: ''
            },
            {
                id: '518',
                symbol: 'USDT',
                name: 'Tether',
                nameid: 'tether',
                rank: 3,
                price_usd: '1.00',
                percent_change_24h: '0.02',
                percent_change_1h: '0.0',
                percent_change_7d: '0.1',
                price_btc: '0.00002',
                market_cap_usd: '80000000',
                volume24: 40000000,
                volume24a: 40000000,
                csupply: '80000000000',
                tsupply: '80000000000',
                msupply: ''
            },
            {
                id: '58',
                symbol: 'XRP',
                name: 'XRP',
                nameid: 'ripple',
                rank: 4,
                price_usd: '2.04',
                percent_change_24h: '7.22',
                percent_change_1h: '1.2',
                percent_change_7d: '15.5',
                price_btc: '0.00004',
                market_cap_usd: '50000000',
                volume24: 5000000,
                volume24a: 5000000,
                csupply: '50000000000',
                tsupply: '100000000000',
                msupply: '100000000000'
            },
            {
                id: '2710',
                symbol: 'BNB',
                name: 'Binance Coin',
                nameid: 'binance-coin',
                rank: 5,
                price_usd: '642.37',
                percent_change_24h: '2.00',
                percent_change_1h: '0.1',
                percent_change_7d: '3.5',
                price_btc: '0.01',
                market_cap_usd: '90000000',
                volume24: 1000000,
                volume24a: 1000000,
                csupply: '150000000',
                tsupply: '150000000',
                msupply: '150000000'
            },
            {
                id: '33285',
                symbol: 'USDC',
                name: 'USD Coin',
                nameid: 'usd-coin',
                rank: 6,
                price_usd: '1.00',
                percent_change_24h: '-0.12',
                percent_change_1h: '0.0',
                percent_change_7d: '0.0',
                price_btc: '0.00002',
                market_cap_usd: '30000000',
                volume24: 2000000,
                volume24a: 2000000,
                csupply: '30000000000',
                tsupply: '30000000000',
                msupply: ''
            },
            {
                id: '48543',
                symbol: 'SOL',
                name: 'Solana',
                nameid: 'solana',
                rank: 7,
                price_usd: '129.97',
                percent_change_24h: '3.27',
                percent_change_1h: '0.8',
                percent_change_7d: '8.5',
                price_btc: '0.002',
                market_cap_usd: '60000000',
                volume24: 3000000,
                volume24a: 3000000,
                csupply: '400000000',
                tsupply: '500000000',
                msupply: ''
            },
            {
                id: '2713',
                symbol: 'TRX',
                name: 'TRON',
                nameid: 'tron',
                rank: 8,
                price_usd: '0.27',
                percent_change_24h: '0.32',
                percent_change_1h: '0.1',
                percent_change_7d: '1.2',
                price_btc: '0.000005',
                market_cap_usd: '10000000',
                volume24: 500000,
                volume24a: 500000,
                csupply: '90000000000',
                tsupply: '90000000000',
                msupply: ''
            },
            {
                id: '58057',
                symbol: 'STETH',
                name: 'Staked Ether',
                nameid: 'staked-ether',
                rank: 9,
                price_usd: '2793.14',
                percent_change_24h: '3.24',
                percent_change_1h: '0.2',
                percent_change_7d: '4.0',
                price_btc: '0.05',
                market_cap_usd: '30000000',
                volume24: 100000,
                volume24a: 100000,
                csupply: '10000000',
                tsupply: '10000000',
                msupply: ''
            }
        ];
    }
};
