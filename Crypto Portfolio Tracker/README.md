# Crypto Portfolio Tracker (Google Sheets + Apps Script)

A lightweight crypto portfolio tracker built using Google Sheets and Google Apps Script.
The project fetches real-time cryptocurrency prices from the Coinbase public API and
automatically calculates portfolio value and growth.

## Features
- Manual portfolio input (coin, symbol, amount, purchase price)
- Live price fetching via Coinbase API
- Automatic calculation of:
  - Current price
  - Market value
  - Growth percentage
- Portfolio visualization using:
  - Pie chart (allocation)
  - Bar chart (market value by coin)

## Tech Stack
- Google Sheets
- Google Apps Script (JavaScript)
- Coinbase Public API

## Sheet Structure
A: Coin
B: Symbol
C: Amount Bought
D: Purchase Price
E: Current Price
F: Market Value
G: Growth %

## How It Works
1. User enters coin details manually.
2. Apps Script fetches current prices from Coinbase.
3. Calculations are performed in the script (no sheet formulas).
4. Charts update automatically based on calculated values.

## Limitations
- Manual portfolio entry (no wallet auto-sync)
- Not intended for trading or financial advice
- API rate limits depend on Coinbase availability

## Screenshots
See `/Screenshots` folder for sample output.

## Why This Project
This project demonstrates:
- API integration
- Data automation
- Financial calculations
- Clean separation of logic and presentation

