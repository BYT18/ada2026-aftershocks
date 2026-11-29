### How we did it

**Data.** Daily prices of 5,884 US-listed stocks and 2,165 funds traded on NASDAQ's platform in April 2020, up to 1 April 2020, from Yahoo Finance via [Kaggle](https://www.kaggle.com/datasets/jacksoncrow/stock-market-dataset). We added the Nasdaq stock screener (industries), FRED (VIX, recessions, 10-year Treasury yields) and the Kenneth French data library (market returns that include companies that later died).

**Cleaning.** We fixed empty holiday rows, broken dividend adjustments and price histories mixed up between companies that reused the same ticker, and kept only ordinary shares that traded regularly before each crash. Apart from removing a handful of corrupted price series, we never used information from after a crash to decide which companies to study.

**Methods.** Crashes are falls of more than 20% from the market's previous high. Every method, formula and robustness check is documented in our [course repository]({{ site.project_repo }}) (notebook `results.ipynb`; access for EPFL course staff).

**Team.** {{ site.team }}.
