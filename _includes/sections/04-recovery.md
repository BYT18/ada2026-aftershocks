## Who got back up? {#recovery}

<p class="lede">After the fall comes the long climb back. How long did it take, and which companies recovered fastest?</p>

**Half of the stocks that survived were back at their pre-crash price within about a year and a half of the dot-com peak, and within a little over three years of the financial-crisis peak.** For every stock we start the clock on the day the market peaked and stop it the first day the stock closes at or above its own price from that day. Dividends are included.

{% include chart.html name="recovery-curves" size="wide"
   title="How long did stocks take to get back?"
   subtitle="Share of stocks back at their own price from the day the market peaked"
   howto="Hover over a curve to see any point. The dot marks the moment when half of the stocks are back."
   caption="Stocks that had still not recovered when our data ends are counted with a standard method for such cases (Kaplan–Meier), so they do not bias the curve. Each crash uses stocks that traded regularly in the year before its peak." %}

The dot-com curve starts fast. Some stocks never fell below their old price at all: for many small and value companies, the market's peak in March 2000 was not a peak. The financial-crisis curve is slower and steadier.

**That looks backwards, and the reason matters.** The S&P 500 itself needed about six and a half years to get back after the dot-com peak and about five after the financial-crisis peak, much longer than the typical stock here. There are two reasons. First, the typical stock is not the index: in 2000–02 the large technology companies that dominate the index collapsed, while many smaller and "boring" companies held up. Second, and more important for this project, these are stocks that **survived until 2020**.

**COVID cannot be measured yet.** Our data ends a week after the market bottomed in March 2020, so almost every stock is still waiting to recover.

**Which companies got back up fastest? After the dot-com bust, the boring ones.** We looked at what each stock had been like in the year *before* the crash: how much it had risen, how wildly it swung, how closely it followed the market, and how long it had been listed. In the dot-com bust these tell you a lot. The shares that had climbed the most going in were the slowest to come back, and so were the most volatile ones: a stock one step above average on either count recovered at roughly half the rate of an ordinary one. That is what a bubble deflating looks like: what had run up hardest took longest to return. Nor is it only a technology story: the pattern still holds when each industry is compared only with itself.

**After the financial crisis, none of that helped.** The same measures barely beat a coin flip at telling fast recoveries from slow ones, and the little signal they had disappears once companies are compared within their own industry. In 2008 what mattered was the industry a company was in, not how its shares had behaved beforehand.

{% include chart.html name="recovery-predictors" size="wide"
   title="Before the dot-com bust, the high-flyers were set to come back slowest"
   subtitle="How fast a stock recovered for each trait, measured in the year before the crash, compared with an otherwise similar stock"
   howto="Hover over a dot for the exact value. The line through each dot is its 95% range; one that crosses “no effect” is not clearly different from it."
   caption="Each dot compares a stock one standard deviation above average on that trait with an average one, holding the other traits fixed (Cox model). Same stocks as the curves above." %}

<div class="but-wait" markdown="1">
We only see companies that were still around in 2020. The firms that never got back up are mostly missing from our data, so every recovery here looks faster than it really was. The next section measures how much.
</div>