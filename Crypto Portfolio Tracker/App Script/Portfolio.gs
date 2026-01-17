function fetchCoinbasePrices(symbols) {
  const prices = {};

  symbols.forEach(symbol => {
    const url = `https://api.coinbase.com/v2/exchange-rates?currency=${symbol}`;
    try {
      const res = UrlFetchApp.fetch(url);
      const data = JSON.parse(res.getContentText());
      prices[symbol] = parseFloat(data.data.rates.USD);
    } catch (e) {
      prices[symbol] = 0;
    }
  });

  return prices;
}

function updatePortfolio() {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Portfolio");
  if (!sheet) throw new Error("Sheet 'Portfolio' not found");

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  // Read A–D
  const rows = sheet.getRange(2, 1, lastRow - 1, 4).getValues();

  const symbols = [...new Set(rows.map(r => r[1]).filter(Boolean))];
  const prices = fetchCoinbasePrices(symbols);

  const currentPrices = [];
  const marketValues = [];
  const growthValues = [];

  rows.forEach(row => {
    const symbol = row[1];
    const amount = Number(row[2]) || 0;
    const buyPrice = Number(row[3]) || 0;

    const currentPrice = prices[symbol] || 0;
    const marketValue = amount * currentPrice;
    const growth = buyPrice ? (currentPrice - buyPrice) / buyPrice : 0;

    currentPrices.push([currentPrice]);
    marketValues.push([marketValue]);
    growthValues.push([growth]);
  });

  // Write E, F, G
  sheet.getRange(2, 5, currentPrices.length, 1).setValues(currentPrices);
  sheet.getRange(2, 6, marketValues.length, 1).setValues(marketValues);
  sheet.getRange(2, 7, growthValues.length, 1).setValues(growthValues);
}
