# Round trip 來回

How the Chinese words for liberty, democracy and revolution went to Japan and came back, 1860–1910.
An illustrated essay by Jason Cheung, December 2026.

Read it here: https://jasonclcheung-cloud.github.io/round-trip/

## What the site contains

- An essay in seven short chapters that follows twenty political words, such as 自由 liberty, 民主 democracy, 權利 rights, 社會 society and 革命 revolution. It starts in Wilhelm Lobscheid's *English and Chinese Dictionary* (Hong Kong, 1866–69) and Inoue Tetsujirō's Tokyo revision of it (1883–84), and ends with the words in Chinese print by 1910.
- An 1880 map of China and Japan with the route drawn on it, and fourteen pictures from the period: photographs, woodblock prints and title pages.
- A chart of when each word was first found in Japanese and in Chinese.
- A page for each of the twenty words: the dictionary entries, a classical source, a timeline of dated uses, and the words that lost.

## Research

- **Dictionaries:** every entry was read from page scans of both editions at the Internet Archive, and each word page links to the exact page.
- **Japanese first uses:** from the *Nihon Kokugo Daijiten* (Shogakukan), read on Kotobank.
- **Chinese texts:** classical quotations and most Chinese texts of 1895–1910 were checked word for word on Chinese Wikisource.
- **Scholarship:** Chen Liwei (2011), Huang Ko-wu (2008) and Lin Laifan (2018), partly through Wikipedia's summaries. On the word pages, sources marked * are reference works or summaries; the rest were read in the original.
- **Pictures:** public-domain images (and one CC0 image) from Wikimedia Commons. The full list, with links, is at the end of the page.

"Earliest found" means the earliest use found for this essay, not the first ever.

## How it is built

Plain HTML, CSS and JavaScript, with no framework. `data.js` holds the twenty words, and `app.js` draws the chart, the index and the word pages from it. The dictionary crops are in `scans/` and the other pictures in `img/`.

Made with the help of Claude.
