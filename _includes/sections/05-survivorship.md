## What the data forgets {#survivorship}

<p class="lede">So far we have looked at crashes through the companies that lived to tell the tale. How much rosier does that make the picture?</p>

Here is a simple experiment. At the start of each crash, spread $1 equally over every company in our data. Then do the same with **every US stock that existed at the time**, including the ones that later went bankrupt, were bought up or were delisted. That second portfolio comes from the [Kenneth French data library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html), which keeps the records of dead companies. The difference between the two is exactly what our data forgets.

{% include chart.html name="survivor-index" size="wide"
   title="The companies that disappeared would have pulled the market down"
   subtitle="Value of $1 spread equally over each group at the start of the crash, month by month, for five years"
   howto="Pick a crash with the buttons. Hover to compare the three lines in any month."
   caption="Survivors: companies in our data that traded regularly before the crash. Every US stock: all US-listed common stocks in each month, including those that later died (and those listed after the crash began), from CRSP via the Kenneth French data library. Both are equally weighted and rebalanced monthly. S&P 500: the SPY fund, for reference. COVID is left out: our data ends a week after the bottom." %}

**In the dot-com bust, survivorship changes the whole story.** When the market hit bottom in October 2002, $1 spread over our survivors was worth about **$1.06**. Spread over every US stock of the time, it was worth about **$0.76**. In the big-company S&P 500, about **$0.61**. Our data makes the dot-com crash look like a non-event for the average company. In reality, the average company lost about a quarter of its value, and many of the ones that lost the most are not in our data at all.

**In the financial crisis, survivorship hides the failed recoveries.** On the way down, our survivors fell almost as much as everyone else: −47% against −53% for every US stock. The difference shows up afterwards. Three years after the peak, the survivors were **13% up**; the full market was still **5% down**. Five years after, it was +38% against +10%. Many of the companies that never recovered disappeared, so our data shows mostly the comeback stories.

<div class="but-wait" markdown="1">
In an earlier version of this analysis we compared our survivors with RSP, a fund that holds the 500 largest US companies with equal weights, and found a gap of only 2 to 3 points after the financial crisis. That comparison was too kind. Big companies rarely die. Against all US stocks, the gap is about **16 to 28 points** after three to five years, depending on whether the very smallest companies (which our data mostly lacks anyway) are counted.
</div>

### Even the survivors kept disappearing

Our data is a snapshot from April 2020. When we matched it against today's list of US-listed companies, about **4 in 10 of our stocks were gone**. Some only changed their ticker symbol, but most of those we checked were bought up, went bankrupt or were delisted. The younger the company, the more likely it vanished: about 80% of the companies whose prices go back to 1980 are still listed, but only about half of those that started trading in 2019.

<div class="but-wait" markdown="1">
Every other section of this story looks at the past through the companies that survived it. Keep that in mind when you read "who got back up": the honest answer is "fewer than our data suggests".
</div>
