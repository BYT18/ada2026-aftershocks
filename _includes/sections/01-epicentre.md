## Where did it start? {#epicentre}

{% comment %}

<p class="lede">A crash rarely hits everything at once. Some sectors fall first, and the rest follow.</p>

<div class="todo" markdown="1">
**Greg.** Plain language, no formulas, short sentences, 300–500 words. Lead with the finding, then the evidence.
P2 starting point: tech fell 10% in 7 trading days in the dot-com bust (the market took 15), financials in 17 days in the GFC (market 62), and in COVID every sector fell within 4–7 days, so there was no epicentre.
Add from P3: threshold sensitivity, whether the order repeats across crashes (Spearman), lead–lag, and which differences survive the permutation test.
Figures: 1–2, exported with `src/story/export.py` and embedded with `{% raw %}{% include chart.html name="..." %}{% endraw %}`. A "days until each sector fell 10%, per crash" chart would carry this section.
</div>

<div class="but-wait" markdown="1">
**Greg:** one or two sentences on what survivorship means here, e.g. sector ETFs are fine (they hold the firms that later died), but any stock-level analysis only sees survivors.
</div>

{% endcomment %}

<p class="lede">A crash rarely hits everything at once. Some sectors fall first, and the rest follow.</p>

**In two of our three crashes, one sector went first, and it was the one history now blames.** In the dot-com bust, technology was down 10% after seven trading days, while the market as a whole took fifteen. In the financial crisis, banks and other financial companies got there in seventeen days. The market took sixty-two.

{% include chart.html name="epicentre" size="wide"
   title="Who fell first: it depends on the crash"
   subtitle="How far into each crash every sector had fallen 10% below its price on the day the market peaked"
   howto="Left is the market peak, right is the market bottom. Hover over a dot to see how many trading days it took."
   caption="Each sector is represented by its S&P 500 sector fund. Rows are sorted by how early the sector fell on average. A hollow dot means the sector never fell 10% before the market bottom." %}

**COVID had no epicentre.** Every sector was down 10% within four to seven days, and the market itself took six. Nothing in particular broke first: an outside shock hit everything at once.

**Is that just an effect of the 10% line?** We tried 5% and 15% as well. Technology and financials stay first in their crashes at all three levels. COVID only separates at 15%: energy gets there first (day 6), most sectors follow by day 13, and health care, consumer staples and utilities trail at day 16.

**Does the order repeat from one crash to the next?** Mostly not. Energy was one of the slowest sectors in the dot-com bust (over a year in) and one of the first in COVID. The one thing that does repeat is the end of the line: **consumer staples and utilities were among the last to fall every time.** In the dot-com bust, staples never fell 10% before the market bottomed. Health care, usually counted as a safe sector, was no shelter then: it fell almost as early as the market.

So the epicentre is not a sector with a permanent weakness. It is whichever corner the crash happens to start in, and the safe corners are the ones that hold out longest. With only nine sectors and three crashes, the evidence for this is thin, and we say so.

<div class="but-wait" markdown="1">
Sector funds hold every company in the sector at the time, including the ones that went under later, so this chart is not missing the dead. Once we look at individual stocks, as in the pages below, we only see the survivors. Our table also says <em>which</em> sector fell first, not <em>why</em>.
</div>