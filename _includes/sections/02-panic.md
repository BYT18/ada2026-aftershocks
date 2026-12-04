## Is everything really falling together? {#panic}

<p class="lede">In a crash, it feels like every stock drops at once. Is that panic, or just the market being more volatile?</p>

The feeling is real, and it shows up in the data. If you take thousands of US stocks and ask, day after day, how closely the average pair of them moves together, the answer is normally "not very". In every crash, it spikes.

{% include chart.html name="panic-correlation" size="wide"
   title="In every crash, stocks start moving as one"
   subtitle="How closely the average pair of US stocks moved together, measured over a rolling three-month window"
   howto="Hover over the line to see any date. Shaded bands are the three crashes and the 2011 scare."
   caption="0 would mean the average pair of stocks moves independently, 1 that they move in lockstep. Computed on the stocks that traded regularly in each year, so the measure is not distorted by companies that listed later." %}

That is bad news for anyone who thought owning thirty different companies was protection. But before blaming panic, there is a catch worth understanding.

**Think of a crowd standing on a boat.** On calm water, people shuffle around for their own reasons and nobody looks coordinated. When a big wave hits, everyone leans the same way at the same moment. They have not linked arms; the thing they are all standing on simply started moving harder. Stocks work the same way. Each one's daily move is partly the whole market and partly its own news, and in a crash the market's swings get enormous while company news stays about the same size. The shared part drowns out the rest, and everything *looks* connected even if nothing about the connections changed.

Economists have a way to subtract that effect and see what is left. We applied it to each crash, comparing the calm year before with the crash itself.

{% include chart.html name="panic-correction" size="wide"
   title="Take the volatility out, and most of the panic goes with it"
   subtitle="How closely the average stock moved with the market: before the crash, during it, and during it once the jump in volatility is accounted for"
   howto="Hover to compare the three bars of a crash."
   caption="Method: Forbes and Rigobon (2002). The 2011 scare is included as a comparison: the market fell 19%, just short of a crash. Each crash uses the stocks that traded regularly in the year before it began." %}

**In the financial crisis and in COVID, the panic was almost entirely the wave.** Once the bigger swings are accounted for, stocks were no more tied to the market than in the calm year before, and by this measure slightly less. The 2011 scare is the same story.

**The dot-com bust is the exception,** and it took its time. Through 2000, while technology was collapsing, the rest of the market carried on much as before. Only from early 2001, roughly a year in, did stocks genuinely start moving together more than usual, and they stayed that way until the bottom in late 2002. A crash that began in one corner of the market slowly pulled in everything else.

One pattern does survive in every crash: **companies in the same industry fall together**, beyond anything the market explains. In the financial crisis that meant airlines, hotels, shops and restaurants sinking as a block. March 2020 looked like that too, until we checked it against company size and found something simpler: it was not really industries falling together, it was *small companies* falling together, everywhere at once, far harder than the household names in the index.

<div class="but-wait" markdown="1">
Every correlation on this page is measured between companies that survived to 2020. The most fragile firms, the ones that went under during these crashes, are missing from every pair. They were almost certainly the ones falling hardest and most together, so the real picture of a crash is probably a little more synchronised than what we can show.
</div>
