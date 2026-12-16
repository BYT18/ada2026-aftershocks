## Who got back up? {#recovery}

<p class="lede">After the fall comes the long climb back. How long did it take, and which companies recovered fastest?</p>

{% comment %}

<div class="todo" markdown="1">
**Louis.** Plain language, no formulas, 250–400 words (this section is shorter by design).
P2 starting point: half of the surviving stocks were back at their pre-crash price within about 380 trading days after the dot-com peak and about 800 after the GFC peak; COVID cannot be measured yet because the data ends a week after the bottom.
Add from P3: which pre-crash traits (beta, volatility, momentum, liquidity, industry) predicted a faster recovery, from the Cox model, stated as "stocks that … recovered X times faster".
Figures: 1. The recovery curves ("share of stocks still below their old price") for dot-com and GFC.
</div>

<div class="but-wait" markdown="1">
**Louis:** the key caveat here: we only see companies that survived to 2020, so firms that never recovered are mostly missing and every recovery looks faster than it was. Then point to the next section, which measures how much.
</div>

{% endcomment %}

**Half of the stocks that survived were back at their pre-crash price within about a year and a half of the dot-com peak, and within a little over three years of the financial-crisis peak.** For every stock we start the clock on the day the market peaked and stop it the first day the stock closes at or above its own price from that day. Dividends are included.

{% include chart.html name="recovery-curves" size="wide"
   title="How long did stocks take to get back?"
   subtitle="Share of stocks back at their own price from the day the market peaked"
   howto="Hover over a curve to see any point. The dot marks the moment when half of the stocks are back."
   caption="Stocks that had still not recovered when our data ends are counted with a standard method for such cases (Kaplan–Meier), so they do not bias the curve. Each crash uses stocks that traded regularly in the year before its peak." %}

The dot-com curve starts fast. Some stocks never fell below their old price at all: for many small and value companies, the market's peak in March 2000 was not a peak. The financial-crisis curve is slower and steadier.

**That looks backwards, and the reason is worth knowing.** The S&P 500 itself needed about six and a half years to get back after the dot-com peak and about five after the financial-crisis peak, much longer than the typical stock here. There are two reasons. First, the typical stock is not the index: in 2000–02 the large technology companies that dominate the index collapsed, while many smaller and "boring" companies held up. Second, and more important for this project, these are stocks that **survived until 2020**.

**COVID cannot be measured yet.** Our data ends a week after the market bottomed in March 2020, so almost every stock is still waiting to recover.

{% comment %}
Cox model (P3): which pre-crash traits predicted a faster recovery, stated as "stocks that ... recovered X times faster". Add one paragraph here once the model is in src/.
{% endcomment %}

<div class="but-wait" markdown="1">
We only see companies that were still around in 2020. The firms that never got back up are mostly missing from our data, so every recovery here looks faster than it really was. The next section measures how much.
</div>