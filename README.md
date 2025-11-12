# Crypto Price Fetcher

A Node.js application that fetches cryptocurrency prices from multiple sources (Binance and CoinGecko) and calculates average prices for comparison.

## Features

- Fetches real-time cryptocurrency prices from Binance and CoinGecko APIs
- Normalizes data from different sources
- Calculates average prices across multiple exchanges
- RESTful API endpoint for easy integration
- Supports multiple cryptocurrencies (Bitcoin, Ethereum, Solana, and more)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Enmilo-dev/crypto-fetcher.git
cd Crypto-Fetcher
```

2. Install dependencies:
```bash
npm install
```

## Usage

1. Start the server:
```bash
node server.js
```

2. The server will run on `http://localhost:3000`

3. Access the prices endpoint:
```bash
curl http://localhost:3000/prices
```

## API Endpoints

### GET /prices

Fetches current cryptocurrency prices from Binance and CoinGecko.

**Response:**
```json
{
  "status": "success",
  "fetchedAt": "2025-11-12T16:38:36.970Z",
  "data": {
    "bitcoin": {
      "Binance": 101942.02,
      "Coingecko": 102006,
      "average": 101974.01
    },
    "ethereum": {
      "Binance": 3245.67,
      "Coingecko": 3248.12,
      "average": 3246.90
    }
  }
}
```

## Project Structure

```
Crypto-Fetcher/
├── src/
│   ├── services/
│   │   ├── binance.js      # Binance API integration
│   │   └── coingecko.js    # CoinGecko API integration
│   └── utils/
│       ├── normalizer.js   # Data normalization logic
│       └── symbolMapper.js # Symbol mapping (optional)
├── server.js               # Main server file
├── package.json
├── .gitignore
└── README.md
```

## Adding More Cryptocurrencies

To add more cryptocurrencies, update the `symbols` array in `src/services/binance.js`:

```javascript
const symbols = ["BTCUSDT", "ETHUSDT", "SOLUSDT"];
```


Make sure the cryptocurrency is available on both Binance and CoinGecko for accurate price comparison.

## Error Handling

The application includes error handling for:
- API request failures
- Network issues
- Invalid responses

If an API fails, the application will return an error response:

```json
{
  "status": "error",
  "message": "Error description"
}
```

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Axios** - HTTP client for API requests
- **ES6 Modules** - Modern JavaScript module system

## API Rate Limits

- **Binance**: No authentication required for public endpoints, but rate limits apply
- **CoinGecko**: Free tier allows 10-50 calls/minute

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Disclaimer

This application is for educational purposes only. Cryptocurrency prices are volatile and should not be used as the sole basis for trading decisions. Always verify prices from official exchange sources before making any transactions.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

## Roadmap

- [ ] Add more cryptocurrency exchanges
- [ ] Implement WebSocket for real-time price updates
- [ ] Add historical price data
- [ ] Create price alert notifications
- [ ] Build a frontend dashboard
- [ ] Add database for price history tracking

## Acknowledgments

- [Binance API Documentation](https://binance-docs.github.io/apidocs/)
- [CoinGecko API Documentation](https://www.coingecko.com/en/api/documentation)
