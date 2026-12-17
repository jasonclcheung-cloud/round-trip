/* Round trip · 來回 · the data behind every page.
   Each word is one object. The page script (app.js) turns these into the chart,
   the dictionary table and the twenty word pages.

   Field guide
   slug   the #address of the word page          zh   today's word
   en     English idea                            jy / py / ja   Cantonese, Mandarin, Japanese readings
   kind   home | cnjp | oldnew | jpnew | both | apart   (see SITE.kinds)
   sortCn year of the earliest Chinese use with today's meaning found for this site
   old    a classical use: q quote, tr translation, src source, note
   hk     Lobscheid, Hong Kong 1866–69: head (English headword), vol, leaf (scan page), page (printed page),
          img + rect (scan file and crop [x0,y0,x1,y1] in a 1200-px-wide image), text ({today's word} marked)
   tk     Inoue's Tokyo revision, 1883–84: leaf, page, text, optional img + rect
   ev     dated events: y (year), y2 (end of a range), p (jp = Japan, cn = Chinese incl. Hong Kong),
          m (r = read in the original; s = from a reference work), k (1 = drawn on the charts), l (short chart label),
          c (1 = approximate), alt (a different word, e.g. Japan's 大統領), t (text), s (source)
   voice  a quotation from the period, with translation
   rivals words that lost, with who used them and when
   refs   links for checking
*/
window.SITE = {
kinds: {
  home:   {name: "Already in Hong Kong in 1866", blurb: "Lobscheid’s dictionary already gives today’s word."},
  cnjp:   {name: "Written first in Chinese, carried by Japan", blurb: "Chinese translators of Western books used it first; Japan made it common; Chinese took it back."},
  oldnew: {name: "Old Chinese word, new meaning from Japan", blurb: "A word from the classics that Japanese translators gave a modern meaning, which Chinese writers then borrowed back."},
  jpnew:  {name: "New in Japan", blurb: "No classical source found here: the earliest dated use is Japanese."},
  both:   {name: "On both sides at once", blurb: "Used in Japan and in a Chinese dictionary within a few years of each other."},
  apart:  {name: "Different words in China and Japan", blurb: "Japan used its own word; Chinese never took it."}
},

words: [
/* ---------------------------------------------------------------- 自由 */
{slug:"ziyou", zh:"自由", en:"liberty", jy:"zi6 jau4", py:"zìyóu", ja:"jiyū", kind:"home", sortCn:1866,
 story:"Already in Lobscheid’s Hong Kong dictionary in 1866, the second of five ways to say “liberty”. But Japan had printed it four years earlier, and in Chinese it still sounded like “doing as you please”.",
 old:{q:"吾意久懷忿，汝豈得自由", tr:"My anger has been building for a long time. How can you have your own way?",
      src:"古詩為焦仲卿妻作 (“Southeast Fly the Peacocks”), a Han-dynasty ballad, in the anthology 玉臺新詠",
      note:"A mother scolds her son for taking his wife’s side. Here 自由 is a fault: acting on your own will instead of your duty."},
 hk:{head:"Liberty", vol:3, leaf:135, page:1107, img:"liberty-1866", rect:[0,0,1200,222],
     short:"自主, {自由}, 治己之權, 自操之權, 自主之理",
     text:"Liberty, freedom from restraint: 自主, {自由}, 治己之權, 自操之權, 自主之理. Political liberty: 國治己之權.",
     also:"Under Citizen (vol. 1, p. 391): someone “who enjoys the freedom and privileges of the city” is a 自由之人."},
 tk:{leaf:691, page:677, img:"liberty-1883", rect:[0,0,1005,210], short:"+ 無別人拘束",
     text:"The same five, plus 無別人拘束, “no one else to restrain you”."},
 voice:{q:"中文自繇，常含放誕、恣睢、無忌憚諸劣義。", tr:"In Chinese, 自繇 often carries the bad senses of recklessness, wilfulness and lawlessness.", who:"Yan Fu, notes to his translation of Mill’s _On Liberty_, 1903"},
 ev:[
  {y:1862, p:"jp", m:"s", k:1, l:"Japanese pocket dictionary", t:"A Japanese pocket dictionary of English, the 英和対訳袖珍辞書, gives 自由 for “liberty”.", s:"Nihon Kokugo Daijiten"},
  {y:1866, p:"cn", m:"r", k:1, l:"Lobscheid, Hong Kong", t:"Lobscheid’s dictionary: 自由 is the second of five translations of “Liberty”.", s:"Lobscheid, vol. 3, p. 1107"},
  {y:1866, y2:1870, p:"jp", m:"s", t:"Fukuzawa Yukichi notes that translators often write 自由 for “liberty” and 通義 for “right”, but that these words do not fully carry the original meaning.", s:"_Seiyō jijō_, quoted in Nihon Kokugo Daijiten"},
  {y:1872, p:"jp", m:"s", t:"Nakamura Masanao translates John Stuart Mill’s _On Liberty_ as 自由之理.", s:"Daijisen; Nihon Kokugo Daijiten"},
  {y:1883, p:"jp", m:"r", t:"Inoue Tetsujirō’s Tokyo revision of Lobscheid keeps all five words and adds 無別人拘束.", s:"Inoue’s revision, p. 677"},
  {y:1889, p:"jp", m:"s", t:"The Meiji Constitution, article 22, grants 居住及移転の自由, freedom to choose where to live and to move.", s:"Nihon Kokugo Daijiten"},
  {y:1899, p:"cn", m:"r", t:"Liang Qichao names his column 自由書 after “the three great freedoms”, among them freedom of speech and of the press.", s:"飲冰室自由書, preface dated 1899"},
  {y:1902, p:"cn", m:"r", t:"Liang: the words “自由, 自由” have become a catchphrase on young people’s lips.", s:"新民說, 論自由"},
  {y:1903, p:"cn", m:"r", t:"Yan Fu writes 自繇, he says, only to mark it as a term of art. He warns that in Chinese the word often carries the bad senses of recklessness, wilfulness and lawlessness, yet he calls the translation “made by heaven” (獨此天成).", s:"群己權界論, translator’s notes"},
  {y:1908, p:"cn", m:"s", t:"The Qing government’s constitutional outline allows speech, writing, publishing, assembly and association, 准其自由, “within the law”.", s:"欽定憲法大綱 (Chinese Wikipedia)"}
 ],
 rivals:[["自主","Lobscheid’s first choice, 1866"],["自繇","Yan Fu, 1903"],["治己之權","Lobscheid, 1866"],["自主之理","Lobscheid, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 自由","https://kotobank.jp/word/自由-76701"],["群己權界論, 譯凡例 (Wikisource)","https://zh.wikisource.org/wiki/群己權界論/譯凡例"],["新民說, 論自由 (Wikisource)","https://zh.wikisource.org/wiki/新民說/第九節"],["飲冰室自由書 (Wikisource)","https://zh.wikisource.org/wiki/飲冰室自由書"]]},

/* ---------------------------------------------------------------- 主權 */
{slug:"zhuquan", zh:"主權", en:"sovereignty", jy:"zyu2 kyun4", py:"zhǔquán", ja:"shuken", kind:"home", sortCn:1866,
 story:"One of the few modern political words already in Lobscheid. Missionary translators in China had turned “the ruler’s power” into “the power of a state”, and Japan took the new meaning from their books.",
 old:{q:null, note:"In older Chinese 主權 meant the power held by a ruler (Nihon Kokugo Daijiten, word history)."},
 hk:{head:"Sovereignty", vol:4, leaf:232, page:1640, img:"sovereignty-1866", rect:[0,0,1200,100],
     short:"{主權}; supremacy, 為主", text:"Sovereignty, supreme power: {主權}. Supremacy: 為主."},
 tk:{leaf:1008, page:994, short:"no change", text:"No change: 主權; supremacy, 為主."},
 ev:[
  {y:1866, p:"cn", m:"r", k:1, l:"Lobscheid, Hong Kong", t:"Lobscheid’s dictionary gives 主權 for “Sovereignty, supreme power”.", s:"Lobscheid, vol. 4, p. 1640"},
  {y:1868, p:"jp", m:"s", k:1, l:"Tsuda Mamichi", t:"Tsuda Mamichi’s translated treatise on Western law, 泰西国法論, defines 主権 as the highest power, held by the 君主.", s:"Nihon Kokugo Daijiten"},
  {y:1883, p:"jp", m:"r", t:"The Tokyo revision keeps 主權 unchanged.", s:"Inoue’s revision, p. 994"},
  {y:1904, p:"jp", m:"s", t:"A Tokyo newspaper writes of respecting “Qing sovereignty and territorial integrity in Manchuria” (清国の主権).", s:"Tōkyō Asahi Shinbun, 24 March 1904, in Nihon Kokugo Daijiten"}
 ],
 rivals:[["為主","Lobscheid, for “supremacy”, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 主権","https://kotobank.jp/word/主権-77651"]]},

/* ---------------------------------------------------------------- 平等 */
{slug:"pingdeng", zh:"平等", en:"equality", jy:"ping4 dang2", py:"píngděng", ja:"byōdō", kind:"home", sortCn:1866,
 story:"A Buddhist word for the levelness of the Dharma. Lobscheid already used it for “equality of rank” in 1866, and Tan Sitong made it the heart of his philosophy before he was executed in 1898.",
 old:{q:"是法平等，無有高下", tr:"This Dharma is level and equal; it has no high and no low.", src:"The _Diamond Sutra_ (金剛經)",
      note:"平等 was a religious word: all things are equal before the Buddha’s teaching."},
 hk:{head:"Equality", vol:2, leaf:203, page:745, img:"equality-1866", rect:[14,18,1200,194],
     short:"均平者; equality of rank: {平等}, 並肩, 同等, 同品",
     text:"Equality, an agreement of things in dimensions, quantity and quality: 均平者. Equality of rank: {平等}, 並肩, 同等, 同品."},
 tk:{leaf:475, page:461, short:"no change", text:"No change."},
 voice:{q:"通之象為平等。", tr:"The sign of connection is equality.", who:"Tan Sitong, 仁學"},
 ev:[
  {y:1866, p:"cn", m:"r", k:1, l:"Lobscheid, Hong Kong", t:"Lobscheid’s dictionary: “equality of rank” is 平等.", s:"Lobscheid, vol. 2, p. 745"},
  {y:1887, y2:1888, p:"jp", m:"s", k:1, l:"Suehiro Tetchō", t:"A Japanese political novel, Suehiro Tetchō’s 花間鶯, describes “an enthusiast for equality and liberty” (平等自由の熱心家).", s:"Nihon Kokugo Daijiten"},
  {y:1898, y2:1901, p:"cn", m:"r", t:"Tan Sitong’s 仁學, “the sign of connection is equality”, is printed in Liang Qichao’s Yokohama journal 清議報 after Tan’s execution.", s:"仁學 (Wikisource); 清議報 (Britannica Japan)"}
 ],
 rivals:[["均平","Lobscheid, 1866"],["並肩","Lobscheid, 1866"],["同等","Lobscheid, 1866"]],
 refs:[["仁學 (Wikisource)","https://zh.wikisource.org/wiki/仁學"],["Nihon Kokugo Daijiten: 平等","https://kotobank.jp/word/平等-121375"]]},

/* ---------------------------------------------------------------- 權利 */
{slug:"quanli", zh:"權利", en:"rights", jy:"kyun4 lei6", py:"quánlì", ja:"kenri", kind:"cnjp", sortCn:1864,
 story:"Written in Beijing in 1864 to translate a book of international law, it was left out of the Hong Kong dictionary and taken up by Japanese lawyers. It became common in Chinese only after it came back from Tokyo around 1900.",
 old:{q:"是故權利不能傾也，羣衆不能移也", tr:"So power and profit cannot topple him, and the crowd cannot move him.", src:"荀子, 勸學 (3rd century BCE)",
      note:"權利 meant “power and profit”: the things a learned man should not be swayed by."},
 hk:{head:"Right", vol:4, leaf:91, page:1499, img:"right-1866", rect:[0,0,1200,305],
     short:"the right of citizens: 百姓嘅權, 民之權; legal power: 權",
     text:"Right (noun): prerogative, 格外之權, 異常之權; the right of citizens, 百姓嘅權, 民之權; legal power, 權. To maintain one’s right: 揸權, 執權.",
     also:"No 權利. A right is simply 權, “power”; to keep your right is 揸權, Cantonese for “to grip the power”."},
 tk:{leaf:924, page:910, short:"+ the right of self-defence, 自護之權",
     text:"Adds “the right of self-defence”, 自護之權. Still no 權利, and the Cantonese stays: “I have a right to it” is 實係我嘅."},
 ev:[
  {y:1864, p:"cn", m:"s", k:1, l:"Martin, Beijing", t:"W. A. P. Martin uses 權利 for “rights” in 萬國公法, his translation of Henry Wheaton’s _Elements of International Law_, printed in Beijing.", s:"Wikipedia, citing Lin Laifan (2018)"},
  {y:1866, p:"jp", m:"s", k:1, l:"Tsuda Mamichi", t:"Tsuda Mamichi writes 権利 in 泰西法学要領, his summary of Western law.", s:"Nihon Kokugo Daijiten"},
  {y:1866, y2:1870, p:"jp", m:"s", t:"Fukuzawa Yukichi prefers 通義 for “right”.", s:"_Seiyō jijō_, in Nihon Kokugo Daijiten"},
  {y:1880, y2:1889, p:"jp", m:"s", t:"Through the legal translations of Tsuda Mamichi and Mitsukuri Rinshō, 権利 becomes standard in Japanese.", s:"Wikipedia, citing Lin Laifan (2018)"},
  {y:1900, p:"cn", m:"s", k:1, l:"Zhang Zongxiang", t:"Zhang Zongxiang translates part of Rudolf von Jhering’s _Der Kampf ums Recht_ as 權利競爭論, working from a Japanese version. Japanese law books make the word common in Chinese.", s:"Wikipedia, citing Lin Laifan (2018)"},
  {y:1902, p:"cn", m:"r", t:"Liang Qichao gives a chapter of 新民說 the title 論權利思想, “On the idea of rights”.", s:"新民說 (Wikisource)"},
  {y:1903, p:"cn", m:"s", t:"Yan Fu prefers 天直 and 民直 for Mill’s “rights”.", s:"Huang Ko-wu (2008), via Wikipedia"},
  {y:1908, p:"cn", m:"s", t:"The appendix of the Qing constitutional outline is headed 臣民權利義務, “rights and duties of subjects”.", s:"欽定憲法大綱 (Chinese Wikipedia)"}
 ],
 rivals:[["權","Lobscheid, “legal power”, 1866"],["民之權","Lobscheid, 1866"],["通義","Fukuzawa Yukichi, 1866–70"],["天直, 民直","Yan Fu, 1903"]],
 refs:[["Wikipedia: Wasei-kango (on 權利)","https://en.wikipedia.org/wiki/Wasei-kango"],["Nihon Kokugo Daijiten: 権利","https://kotobank.jp/word/権利-61129"],["Chinese Wikipedia: 權利","https://zh.wikipedia.org/wiki/權利"]]},

/* ---------------------------------------------------------------- 民主 */
{slug:"minzhu", zh:"民主", en:"democracy", jy:"man4 zyu2", py:"mínzhǔ", ja:"minshu", kind:"cnjp", sortCn:1864,
 story:"It began as “the lord of the people”, meant “republic” in 1864 and “president” in the 1890s, and settled as “democracy” only after the word had travelled to Japan and back.",
 old:{q:"天惟時求民主，乃大降顯休命于成湯", tr:"Heaven sought a lord for the people, and sent down its bright mandate to Tang.", src:"尚書, 多方 (_Book of Documents_)",
      note:"民主 is 民之主, “the people’s master”: a king."},
 hk:{head:"Democracy", vol:2, leaf:47, page:589, img:"democracy-1866", rect:[0,0,1200,166],
     short:"民政, 眾人管轄, 百姓弄權",
     text:"Democracy, government by the people: 民政, 眾人管轄, 百姓弄權.",
     also:"百姓弄權 means “the common people playing with power”, a phrase with a disapproving ring."},
 tk:{leaf:384, page:370, img:"democracy-1883", rect:[0,0,1000,101], short:"+ 推民自主之國政; Republic: + {民主}之國",
     text:"Adds 推民自主之國政. Under Republic (p. 896) the Tokyo editor adds 民主之國, the phrase from Martin’s 1864 translation."},
 voice:{q:"夫民主者，衣服飲食與齊民同。美國俸僅五萬，權在議院，民主僅拱手畫押而已。", tr:"The 民主 dresses and eats like ordinary people. In America he is paid only fifty thousand; power lies with the legislature, and the 民主 merely folds his hands and signs.", who:"國聞報, Tianjin, late 1890s (quoted in Chinese Wikipedia; here 民主 means the president)"},
 ev:[
  {y:1864, p:"cn", m:"s", k:1, l:"Martin, Beijing", t:"Martin’s 萬國公法 uses 民主之國 mainly for “republic”.", s:"Chen Liwei (2011), via Wikipedia"},
  {y:1870, y2:1871, p:"jp", m:"s", k:1, l:"Nishi Amane", t:"Nishi Amane’s lectures 百学連環 contrast “Monarchy (君主の治)” with “Democracy (民主の治)”.", s:"Nihon Kokugo Daijiten"},
  {y:1883, p:"jp", m:"r", t:"The Tokyo revision of Lobscheid adds 民主之國 under Republic.", s:"Inoue’s revision, p. 896"},
  {y:1895, p:"cn", m:"r", k:1, l:"Republic of Formosa", t:"Resisting Japanese rule, Taiwan declares the 臺灣民主國, the “Democratic State of Taiwan”: 民主國 means republic. Its seal reads 臺灣民主國總統之印.", s:"documents of 25 May 1895 (Wikisource)"},
  {y:1897, c:1, p:"cn", m:"s", t:"A Tianjin newspaper uses 民主 for the American president.", s:"國聞報, 民權與民主不同說 (Chinese Wikipedia)"},
  {y:1897, y2:1906, p:"jp", m:"s", t:"Japanese settles on 民主 for “democracy” only in the Meiji 30s; in the 1880s–90s writers still rendered democracy as 共和制 or 共和主義.", s:"Nihon Kokugo Daijiten, word history"},
  {y:1900, y2:1910, p:"cn", m:"s", t:"Chinese borrows 民主主義 from Japanese; 民主 comes to mean democracy and 共和 republic.", s:"Chen Liwei (2011), via Wikipedia"}
 ],
 rivals:[["民政","Lobscheid, 1866"],["眾人管轄","Lobscheid, 1866"],["百姓弄權","Lobscheid, 1866"],["民主 = president","Tianjin, late 1890s"]],
 refs:[["Chen Liwei 陳力衛 (2011), on 民主 and 共和 (PDF via Wikipedia)","https://en.wikipedia.org/wiki/Wasei-kango"],["Nihon Kokugo Daijiten: 民主","https://kotobank.jp/word/民主-640600"],["唐景崧就任大總統宣言 (Wikisource)","https://zh.wikisource.org/wiki/唐景崧就任大總統宣言"]]},

/* ---------------------------------------------------------------- 國會 */
{slug:"guohui", zh:"國會", en:"parliament", jy:"gwok3 wui2", py:"guóhuì", ja:"kokkai", kind:"both", sortCn:1872,
 story:"Fukuzawa in Japan and Doolittle’s dictionary in China both used it by 1872. Lobscheid preferred “a council of debating gentlemen”, 議士會.",
 old:{q:null, note:"No classical use was found for this site."},
 hk:{head:"Parliament", vol:3, leaf:309, page:1281, img:"parliament-1866", rect:[0,10,1200,177],
     short:"議士會, 民委員會, 國大公會",
     text:"Parliament: 議士會, 民委員會, 國大公會.",
     also:"Under Congress (vol. 1, p. 470), the assembly of the delegates of the United States is 民委官會 or 紳耆公局."},
 tk:{leaf:312, page:298, img:"congress-1883", rect:[0,0,1005,111], short:"Congress: + national congress, {國會}",
     text:"Under Congress the Tokyo editor adds “national congress, 國會”. Under Parliament (p. 781) he adds 議事亭 and 商量國事之大會."},
 ev:[
  {y:1866, y2:1870, p:"jp", m:"s", k:1, l:"Fukuzawa Yukichi", t:"Fukuzawa Yukichi writes 国会, glossed ナショナルアッセンブル, “national assembly”.", s:"_Seiyō jijō_, in Nihon Kokugo Daijiten"},
  {y:1866, p:"jp", m:"s", t:"Fukuzawa also writes 議事院; the later 議院 may be a shortening of it.", s:"Nihon Kokugo Daijiten, word history of 議院"},
  {y:1872, p:"cn", m:"s", k:1, l:"Doolittle’s dictionary", t:"Justus Doolittle’s _Vocabulary and Hand-book of the Chinese Language_ lists 國會 for “parliament, congress”.", s:"Feng Tianyu, via Wikipedia"},
  {y:1883, p:"jp", m:"r", t:"The Tokyo revision of Lobscheid adds “national congress, 國會”.", s:"Inoue’s revision, p. 298"},
  {y:1910, p:"cn", m:"s", t:"On 3 October the 資政院 opens in Beijing: China’s first national assembly, 200 members, half appointed by the throne and half chosen by the provincial assemblies.", s:"資政院 (Chinese Wikipedia)"}
 ],
 rivals:[["議士會","Lobscheid, 1866"],["國大公會","Lobscheid, 1866"],["議事院","Fukuzawa Yukichi, 1866"],["議事亭","Inoue’s revision, 1883"]],
 refs:[["Wikipedia: Wasei-kango (Feng Tianyu’s dictionary table)","https://en.wikipedia.org/wiki/Wasei-kango"],["Nihon Kokugo Daijiten: 国会","https://kotobank.jp/word/国会-65177"],["Chinese Wikipedia: 資政院","https://zh.wikipedia.org/wiki/资政院"]]},

/* ---------------------------------------------------------------- 革命 */
{slug:"geming", zh:"革命", en:"revolution", jy:"gaak3 ming6", py:"gémìng", ja:"kakumei", kind:"oldnew", sortCn:1895,
 story:"In the classics it meant Heaven changing its mandate. Fukuzawa used it for Western revolutions; in 1895 Sun Yat-sen read it in a Kobe newspaper and took the name for his party.",
 old:{q:"湯武革命，順乎天而應乎人", tr:"Tang and Wu changed the mandate, obeying Heaven and answering the people.", src:"周易, 革 (_Book of Changes_)",
      note:"革命 meant the fall of one dynasty and the rise of another, approved by Heaven."},
 hk:{head:"Revolution", vol:4, leaf:86, page:1494, img:"revolution-1866", rect:[0,0,1030,222],
     short:"變, 亂, 反, 叛, 叛逆; 作亂",
     text:"Revolution, rebellion: 變, 亂, 反, 叛, 叛逆. To be in a state of revolution: 亂, 作亂.",
     also:"Every word here means rebellion or disorder."},
 tk:{leaf:921, page:907, short:"+ revolution of a state: 國之亂, 國之變, 大變",
     text:"Adds “the revolution of a state”: 國之亂, 國之變, 大變. Still no 革命."},
 voice:{q:"革命二字出於《易經》湯武革命順乎天而應乎人一語，日人稱吾黨爲革命黨，意義甚佳，吾黨以後卽稱革命黨可也。", tr:"The word 革命 comes from the _Book of Changes_. The Japanese call our party the revolutionary party, which has a fine meaning. From now on let us call ourselves that.", who:"Sun Yat-sen at Kobe in 1895, as told later by Feng Ziyou, 革命逸史"},
 ev:[
  {y:1868, p:"jp", m:"s", k:1, l:"Fukuzawa Yukichi", t:"Fukuzawa Yukichi: “when a government is suddenly overturned by war, it is called 革命”. He is thought to be the one who chose 革命 for “revolution”.", s:"_Seiyō jijō_, supplementary volume (外編), in Nihon Kokugo Daijiten"},
  {y:1895, p:"cn", m:"r", k:1, l:"Sun Yat-sen at Kobe", t:"After a failed rising in Guangzhou, Sun Yat-sen, Chen Shaobai and Zheng Shiliang land at Kobe and buy a paper headed 支那革命黨首領孫逸仙抵日; Sun decides to call his party the 革命黨.", s:"Feng Ziyou, 革命逸史 (Wikisource)"},
  {y:1903, p:"cn", m:"r", t:"Zou Rong’s pamphlet 革命軍 calls revolution “a universal law of evolution” (革命者，天演之公例也).", s:"革命軍, ch. 1 (Wikisource)"}
 ],
 rivals:[["亂, 作亂","Lobscheid, 1866"],["叛逆","Lobscheid, 1866"],["國之變, 大變","Inoue’s revision, 1883"]],
 refs:[["“革命”二字之由来 (Wikisource)","https://zh.wikisource.org/wiki/“革命”二字之由来"],["革命軍 (Wikisource)","https://zh.wikisource.org/wiki/革命軍"],["Nihon Kokugo Daijiten: 革命","https://kotobank.jp/word/革命-43816"]]},

/* ---------------------------------------------------------------- 總統 */
{slug:"zongtong", zh:"總統", en:"president", jy:"zung2 tung2", py:"zǒngtǒng", ja:"daitōryō (大統領)", kind:"apart", sortCn:1895,
 story:"Japan said 大統領 from the 1850s. China tried 伯理璽天德 and “the great official of the Flowery Flag” before settling on 總統. It never took the Japanese word.",
 old:{q:null, note:"No classical use was found for this site."},
 hk:{head:"President", vol:3, leaf:390, page:1362, img:"president-1866", rect:[14,0,1200,122],
     short:"長, 首事, 管總, 頭目…; US: 花旗合部大憲",
     text:"President of a society: 長, 掌者, 首事, 理長, 管總, 頭目. The president of the United States: 花旗合部大憲.",
     also:"花旗, “the Flowery Flag”, was the Cantonese name for the United States; 大憲 is a high official."},
 tk:{leaf:844, page:830, short:"no change", text:"No change: still 花旗合部大憲."},
 voice:{q:"臺灣民主國總統之印", tr:"Seal of the President of the Democratic State of Taiwan", who:"Republic of Formosa, 1895"},
 ev:[
  {y:1850, c:1, p:"cn", m:"s", l:"總統領", t:"“President” is written by sound as 伯理璽天德 or 普利璽天德; around 1850 also 總統領.", s:"總統 (Chinese Wikipedia)"},
  {y:1855, p:"jp", m:"s", k:1, alt:1, l:"大統領", t:"Mitsukuri Genpo writes 大統領 with the reading ブレシデント.", s:"玉石志林, in Nihon Kokugo Daijiten"},
  {y:1858, p:"jp", m:"s", t:"A treaty text speaks of the 亜米利加合衆国大統領.", s:"Nihon Kokugo Daijiten"},
  {y:1866, p:"cn", m:"r", t:"Lobscheid: the president of the United States is 花旗合部大憲.", s:"Lobscheid, vol. 3, p. 1362"},
  {y:1895, p:"cn", m:"r", k:1, l:"Republic of Formosa", t:"The governor Tang Jingsong becomes 大總統 of the Republic of Formosa; its seal reads 臺灣民主國總統之印.", s:"documents of 25 May 1895 (Wikisource)"},
  {y:1915, p:"cn", m:"s", t:"After the period: 大統領 appears in the Chinese dictionary 辭源 (1915) but is not an entry in 辭海 (1936).", s:"Liu Fanfu and Fan Huiying, via Wikipedia"}
 ],
 rivals:[["伯理璽天德","sound translation, mid-19th century"],["花旗合部大憲","Lobscheid, 1866"],["大統領","Japan, 1855"],["民主","as “president”, Tianjin, late 1890s"]],
 refs:[["Chinese Wikipedia: 總統","https://zh.wikipedia.org/wiki/總統"],["Nihon Kokugo Daijiten: 大統領","https://kotobank.jp/word/大統領-557914"],["唐景崧就任大總統宣言 (Wikisource)","https://zh.wikisource.org/wiki/唐景崧就任大總統宣言"]]},

/* ---------------------------------------------------------------- 國民 */
{slug:"guomin", zh:"國民", en:"citizen, the nation’s people", jy:"gwok3 man4", py:"guómín", ja:"kokumin", kind:"oldnew", sortCn:1899,
 story:"In the _Zuo zhuan_, the 國民 simply trust their prince. Liang Qichao made them the people who think of the state as their own, yet the Qing constitutional outline of 1908 still called them 臣民, subjects.",
 old:{q:"先神命之，國民信之", tr:"The spirits have chosen him, and the people of the state trust him.", src:"左傳, 昭公十三年 (_Zuo zhuan_)",
      note:"國民 meant the people living in a state, with no rights or duties attached."},
 hk:{head:"Citizen", vol:1, leaf:444, page:391, img:"citizen-1866", rect:[0,24,1022,136],
     short:"邑人; 赤子, 入籍客, 自由之人",
     text:"Citizen, a native of a city: 邑人. An inhabitant who enjoys the freedom and privileges of the city: 赤子, 入籍客, 自由之人.",
     also:"赤子, “newborn children”, is the old word for the people as the ruler’s babes. 自由之人 is “a free person”."},
 tk:{leaf:264, page:250, short:"no change", text:"No change."},
 voice:{q:"有國家思想，能自布政治者，謂之國民。", tr:"Those who have the idea of the state, and can govern themselves, are called 國民.", who:"Liang Qichao, 新民說, 1902"},
 ev:[
  {y:1899, p:"cn", m:"r", k:1, l:"Liang Qichao", t:"Liang Qichao, 論近世國民競爭之大勢及中國前途, on the competition between nations (國民) in modern times.", s:"飲冰室合集 (Wikisource)"},
  {y:1900, p:"cn", m:"r", t:"Liang: “China is not an independent state because its 國民 lack the virtue of independence.”", s:"十種德性相反相成義 (Wikisource)"},
  {y:1902, p:"cn", m:"r", t:"Liang defines 國民 against 部民, people who merely live together in tribes.", s:"新民說, 論國家思想 (Wikisource)"},
  {y:1908, p:"cn", m:"s", t:"The Qing constitutional outline still speaks of 臣民, “subjects”, not 國民.", s:"欽定憲法大綱 (Chinese Wikipedia)"}
 ],
 note:"Chinese Wikipedia says the modern sense came from Japanese after the Meiji Restoration; a Japanese date has not been checked for this site.",
 rivals:[["臣民","subjects, Qing constitutional outline, 1908"],["部民","Liang Qichao’s opposite of 國民, 1902"],["赤子","Lobscheid, 1866"]],
 refs:[["新民說, 論國家思想 (Wikisource)","https://zh.wikisource.org/wiki/新民說/第六節"],["論近世國民競爭之大勢及中國前途 (Wikisource)","https://zh.wikisource.org/wiki/論近世國民競爭之大勢及中國前途"],["Chinese Wikipedia: 國民","https://zh.wikipedia.org/wiki/國民"]]},

/* ---------------------------------------------------------------- 獨立 */
{slug:"duli", zh:"獨立", en:"independence", jy:"duk6 laap6", py:"dúlì", ja:"dokuritsu", kind:"oldnew", sortCn:1899,
 story:"In the _Book of Changes_ the gentleman “stands alone without fear”. Fukuzawa turned it into national independence in 1875; for Liang Qichao, China was weak because its people lacked “the virtue of independence”.",
 old:{q:"君子以獨立不懼，遯世无悶", tr:"The gentleman stands alone without fear, and withdraws from the world without regret.", src:"周易, 大過 (_Book of Changes_)",
      note:"獨立 was a personal virtue, not a property of states."},
 hk:{head:"Independence", vol:3, leaf:40, page:1012, img:"independence-1866", rect:[0,12,1200,122],
     short:"自主者, 治己者, 自理之事", text:"Independence: 自主者, 治己者, 自理之事.",
     also:"Under Independent, “an independent state” is 治己之國, “a state that governs itself”."},
 tk:{leaf:635, page:621, short:"no change", text:"No change."},
 voice:{q:"吾中國所以不成為獨立國者，以國民乏獨立之德而已。", tr:"China is not an independent state only because its people lack the virtue of independence.", who:"Liang Qichao, 1900"},
 ev:[
  {y:1875, p:"jp", m:"s", k:1, l:"Fukuzawa Yukichi", t:"Fukuzawa Yukichi: “the countries of the world are separate, each forming an independent body (独立の体)”.", s:"文明論之概略, in Nihon Kokugo Daijiten"},
  {y:1888, p:"jp", m:"s", t:"Japanese dictionaries of Chinese words printed from 1888 on all read it dokuritsu; until then dokuryū was also found.", s:"Nihon Kokugo Daijiten, word history"},
  {y:1899, p:"cn", m:"r", k:1, l:"Liang Qichao", t:"Liang Qichao writes 論支那獨立之實力與日本東方政策, on China’s strength to be independent and Japan’s policy in the East.", s:"飲冰室合集 (Wikisource)"},
  {y:1900, p:"cn", m:"r", t:"Liang: 吾中國所以不成為獨立國者，以國民乏獨立之德而已.", s:"十種德性相反相成義 (Wikisource)"},
  {y:1903, p:"cn", m:"r", t:"Zou Rong’s 革命軍 gives a chapter to 革命獨立之大義 and ends 皇漢人種革命獨立萬歲.", s:"革命軍 (Wikisource)"}
 ],
 rivals:[["自主者","Lobscheid, 1866"],["治己者","Lobscheid, 1866"],["自理之事","Lobscheid, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 独立","https://kotobank.jp/word/独立-104946"],["十種德性相反相成義 (Wikisource)","https://zh.wikisource.org/wiki/十種德性相反相成義"]]},

/* ---------------------------------------------------------------- 主義 */
{slug:"zhuyi", zh:"主義", en:"principle, -ism", jy:"zyu2 ji6", py:"zhǔyì", ja:"shugi", kind:"oldnew", sortCn:1900,
 story:"Sima Qian used it for holding to what is right. Japan made it “principle” and then the ending “-ism”; by 1905 Chinese revolutionaries had their own: 三民主義, the Three Principles of the People.",
 old:{q:"敢犯顏色以達主義，不顧其身", tr:"He dared to offend his ruler’s face to make the right principle prevail, careless of his own safety.", src:"史記, 太史公自序 (_Records of the Grand Historian_)",
      note:"主義 meant upholding what is right, said of the ministers Yuan Ang and Chao Cuo."},
 hk:{head:"Principle", vol:3, leaf:399, page:1371, img:"principle-1866", rect:[0,0,1200,167],
     short:"原, 本, 本原, 原由; 理, 道, 道理", text:"Principle, cause or source: 原, 本, 本原, 原由; element, 本行; a general truth: 理, 道, 道理."},
 tk:{leaf:849, page:835, short:"no change", text:"No change."},
 ev:[
  {y:1877, p:"jp", m:"s", k:1, l:"Kume Kunitake", t:"Kume Kunitake’s report on the Iwakura embassy, 米欧回覧実記, uses 主義 for “principle”. Later in the Meiji period it also translates the ending “-ism”.", s:"Nihon Kokugo Daijiten"},
  {y:1899, y2:1901, p:"cn", m:"r", t:"Among Liang Qichao’s 自由書 essays is one titled 破壞主義, “destructionism”.", s:"飲冰室自由書 (Wikisource)"},
  {y:1900, p:"cn", m:"s", k:1, l:"譯書彙編, Tokyo", t:"The Tokyo journal of Chinese students, 譯書彙編, borrows 社會主義 and uses ~主義 freely, even coining 正統主義.", s:"Liu Fanfu and Fan Huiying, via Wikipedia"},
  {y:1905, p:"cn", m:"s", t:"Sun Yat-sen’s manifesto for 民報 names 民族, 民權 and 民生; his comrade Feng Ziyou shortens them to 三民主義.", s:"三民主義 (Chinese Wikipedia)"}
 ],
 rivals:[["道理","Lobscheid, 1866"],["本原","Lobscheid, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 主義","https://kotobank.jp/word/主義-528045"],["Wikipedia: Wasei-kango (on ~主義)","https://en.wikipedia.org/wiki/Wasei-kango"]]},

/* ---------------------------------------------------------------- 社會 */
{slug:"shehui", zh:"社會", en:"society", jy:"se5 wui2", py:"shèhuì", ja:"shakai", kind:"oldnew", sortCn:1901,
 story:"A village gathering for the earth god became Japan’s word for “society” in 1875. Yan Fu fought it with 群, but by 1903 even he was writing 社會.",
 old:{q:"鄉民為社會，為立科條，旌別善惡", tr:"He organised the villagers into 社會, gave them rules, and marked out the good and the bad.", src:"Cheng Yi on his brother Cheng Hao, 明道先生行狀 (11th century), quoted in 近思錄",
      note:"社 was the god of the soil; a 社會 was a gathering for his festival, or a village association."},
 hk:{head:"Society", vol:4, leaf:220, page:1628, img:"society-1866", rect:[0,0,995,224],
     short:"會, 結社; 三合會, 白蓮會",
     text:"Society: 會, 結社. The triad society: 三合會. The white lotus society: 白蓮會, 白蓮社.",
     also:"A society is a club or a secret society. There is no word for society in general."},
 tk:{leaf:1001, page:987, short:"+ 公會, 入會, 會友", text:"Adds a public society, 公會; to enter a society, 入會; a member, 會友."},
 voice:{q:"故所與爭者乃在社會，乃在國羣，乃在流俗。", tr:"So what one must contend with is society, the nation-group and popular custom.", who:"Yan Fu, notes to his translation of Mill’s _On Liberty_, 1903"},
 ev:[
  {y:1875, p:"jp", m:"s", k:1, l:"Fukuchi Ōchi", t:"On 14 January, Fukuchi Ōchi’s newspaper 東京日日新聞 prints 社會 with the reading ソサイチー, “society”: the earliest use the Nihon Kokugo Daijiten knows. Earlier Japanese renderings were 交際, 仲間, 組, 連中, 社中.", s:"Nihon Kokugo Daijiten, word history"},
  {y:1876, p:"jp", m:"s", t:"Fukuzawa Yukichi uses 社會 for “society” in part 17 of 學問のすゝめ.", s:"社會 (Chinese Wikipedia)"},
  {y:1901, p:"cn", m:"r", k:1, l:"清議報", t:"Liang Qichao’s 清議報 counts a translated 社會進化論 among the works it has printed.", s:"清議報 100th-issue address (Wikisource)"},
  {y:1903, p:"cn", m:"r", t:"Yan Fu, who preferred 群, writes 社會 in the notes to his translation of Mill.", s:"群己權界論, translator’s notes"},
  {y:1909, y2:1911, p:"cn", m:"s", t:"The Qing office for standard terms, with Yan Fu as chief editor, fixes 社會 as the term for “society”.", s:"社會 (Chinese Wikipedia); Huang Ko-wu (2008)"}
 ],
 rivals:[["群, 群學","Yan Fu (群學 = sociology)"],["會, 結社","Lobscheid, 1866"],["交際, 仲間","Japan, before 1875"]],
 refs:[["Nihon Kokugo Daijiten: 社会","https://kotobank.jp/word/社会-75542"],["Chinese Wikipedia: 社會","https://zh.wikipedia.org/wiki/社会"],["明道先生行狀 (Wikisource)","https://zh.wikisource.org/wiki/明道先生行狀"]]},

/* ---------------------------------------------------------------- 進化 */
{slug:"jinhua", zh:"進化", en:"evolution", jy:"zeon3 faa3", py:"jìnhuà", ja:"shinka", kind:"jpnew", sortCn:1901,
 story:"Made in Japan around 1881 for Darwin and Spencer. Yan Fu’s elegant 天演 reached Chinese readers first, in 1898. By 1902 Liang Qichao was using both, and 進化 won.",
 old:{q:null, note:"No classical source: 進化 is a new compound."},
 hk:{head:"Evolution", vol:2, leaf:218, page:760, img:"evolution-1866", rect:[14,0,1200,56],
     short:"展開者; evolution of troops, 步武", text:"Evolution, the act of unfolding: 展開者. Evolution of troops: 步武."},
 tk:{leaf:484, page:470, short:"+ in mathematics: 開方, 少廣", text:"Adds the mathematical sense: 開方, 少廣."},
 voice:{q:"革命者，天演之公例也。", tr:"Revolution is a universal law of evolution (天演).", who:"Zou Rong, 革命軍, 1903"},
 ev:[
  {y:1881, p:"jp", m:"s", k:1, l:"Tetsugaku jii", t:"The Tokyo dictionary of philosophy 哲学字彙 lists 進化; another word, 化醇, was also in use.", s:"Nihon Kokugo Daijiten"},
  {y:1882, p:"jp", m:"s", t:"Katō Hiroyuki’s 人権新説 attacks natural rights in the name of evolution; he probably coined 進化.", s:"Nihon Kokugo Daijiten; Yamakawa dictionary of Japanese history"},
  {y:1898, p:"cn", m:"s", t:"Yan Fu’s 天演論, from Huxley’s _Evolution and Ethics_, appears as a book (serialised from December 1897).", s:"天演論 (Chinese Wikipedia)"},
  {y:1899, p:"cn", m:"s", t:"In 清議報 Liang Qichao writes of “生存競爭… 優勝劣敗”, the struggle for existence in which the superior win and the inferior lose.", s:"自由書, 3 December 1899 (Chinese Wikipedia)"},
  {y:1901, p:"cn", m:"r", k:1, l:"清議報", t:"清議報 counts a translated 社會進化論 among the works it has printed.", s:"清議報 100th-issue address (Wikisource)"},
  {y:1902, p:"cn", m:"r", t:"Liang uses both words in one year: 進化論革命者頡德之學說 and 天演學初祖達爾文之學說.", s:"飲冰室合集, contents (Wikisource)"}
 ],
 rivals:[["天演","Yan Fu, 1898"],["化醇","Japan, 1880s"],["展開","Lobscheid, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 進化","https://kotobank.jp/word/進化-81348"],["Chinese Wikipedia: 天演論","https://zh.wikipedia.org/wiki/天演論"]]},

/* ---------------------------------------------------------------- 經濟 */
{slug:"jingji", zh:"經濟", en:"economy", jy:"ging1 zai3", py:"jīngjì", ja:"keizai", kind:"oldnew", sortCn:1902,
 story:"It meant “ordering the world and relieving the people”: statecraft. Japan made it “the economy”. In 1902 Liang Qichao still had to explain it as “what the Japanese call 經濟”, and Yan Fu’s 計學 lost.",
 old:{q:"式重舟楫之才，以宏經濟之道", tr:"…valuing men who can steer the ship of state, to widen the way of 經濟, ordering the world.", src:"A Tang-dynasty edict appointing Wei Guanzhi chief minister (授韋貫之尚書右丞平章事制), 9th century",
      note:"經濟 is short for 經世濟民, “to order the world and relieve the people”."},
 hk:{head:"Economy", vol:2, leaf:161, page:703, img:"economy-1866", rect:[0,0,1035,50],
     short:"治家之道…; political economy: 治國之道, 治國之法",
     text:"Economy, the management of a household: 治家者, 治家之道, 齊家之道. Political economy: 治國之道, 治國之法.",
     also:"Economy is “the way of running a household”; political economy is “the way of running a state”."},
 tk:{leaf:450, page:436, short:"no change", text:"No change."},
 voice:{q:"四曰生計上之自由。〈即日本所謂經濟上自由〉", tr:"Fourth, liberty in livelihood (what the Japanese call 經濟上自由, economic liberty).", who:"Liang Qichao, 新民說, 1902"},
 ev:[
  {y:1868, y2:1887, p:"jp", m:"s", t:"In the early Meiji period “economics” is usually 理財; 経済 settles only later.", s:"Nihon Kokugo Daijiten"},
  {y:1902, p:"cn", m:"r", k:1, l:"Liang Qichao", t:"Liang Qichao writes 生計上之自由 and explains it as “what the Japanese call 經濟上自由”.", s:"新民說, 論自由 (Wikisource)"},
  {y:1902, p:"cn", m:"r", t:"Yan Fu’s translation of _The Wealth of Nations_, 原富, calls economics 計學: “計學者，制治經國之學之一支”.", s:"原富 (Wikisource)"},
  {y:1903, p:"cn", m:"r", t:"A Shanghai newspaper still uses 經濟 in the old sense, of readers “who care about statecraft and study science”.", s:"申報, 11 December 1903 (Wikisource)"},
  {y:1915, p:"cn", m:"s", t:"After the period: Peng Wenzu attacks 經濟 for “economy” as blind copying of Japanese.", s:"盲人瞎馬之新名詞, via Wikipedia"}
 ],
 rivals:[["計學","Yan Fu, 1902"],["生計","Liang Qichao, 1902"],["理財","Japan, early Meiji"],["治國之道","Lobscheid, 1866"]],
 refs:[["新民說, 論自由 (Wikisource)","https://zh.wikisource.org/wiki/新民說/第九節"],["原富 (Wikisource)","https://zh.wikisource.org/wiki/原富"],["Nihon Kokugo Daijiten: 経済","https://kotobank.jp/word/経済-488478"]]},

/* ---------------------------------------------------------------- 文明 */
{slug:"wenming", zh:"文明", en:"civilisation", jy:"man4 ming4", py:"wénmíng", ja:"bunmei", kind:"oldnew", sortCn:1902,
 story:"In the _Book of Changes_ 文明 is the brightness of a well-ordered world. Fukuzawa made it a stage of history; by 1902 Chinese writers were sorting liberty itself into the civilised and the savage.",
 old:{q:"見龍在田，天下文明", tr:"The dragon appears in the field: all under heaven is bright and ordered.", src:"周易, 乾, 文言 (_Book of Changes_)",
      note:"文明 meant cultured brightness, the radiance of a good order."},
 hk:{head:"Civilization", vol:1, leaf:445, page:392, img:"civilization-1866", rect:[0,0,1022,272],
     short:"教化者, 開化者; 禮文者, 通物理者, 管物者",
     text:"Civilization, the act of civilizing: 教化者, 開化者. The state of being civilized: 禮文者, 通物理者, 管物者.",
     also:"To be civilised is to have rites (禮文), to understand how things work (通物理) and to manage things (管物)."},
 tk:{leaf:265, page:251, short:"no change", text:"No change."},
 voice:{q:"革命者，由野蠻而進文明者也。", tr:"Revolution is the step from savagery to civilisation.", who:"Zou Rong, 革命軍, 1903"},
 ev:[
  {y:1875, p:"jp", m:"s", k:1, l:"Fukuzawa Yukichi", t:"Fukuzawa Yukichi publishes 文明論之概略, _An Outline of a Theory of Civilisation_.", s:"Nihon Kokugo Daijiten"},
  {y:1899, p:"cn", m:"r", t:"Liang Qichao titles an essay 文野三界之別, “the three realms of the civilised and the savage”.", s:"飲冰室自由書 (Wikisource)"},
  {y:1902, p:"cn", m:"r", k:1, l:"Liang Qichao", t:"Liang writes that there is civilised liberty and there is savage liberty (有文明之自由，有野蠻之自由).", s:"新民說, 論自由 (Wikisource)"},
  {y:1903, p:"cn", m:"r", t:"Zou Rong: revolution is the step from savagery to 文明.", s:"革命軍 (Wikisource)"},
  {y:1903, p:"cn", m:"r", t:"申報 lists 泰西民族文明史, a history of the civilisation of the Western peoples, among new books from the Commercial Press.", s:"申報, 11 December 1903 (Wikisource)"}
 ],
 rivals:[["教化, 開化","Lobscheid, 1866"],["禮文者","Lobscheid, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 文明","https://kotobank.jp/word/文明-128688"],["新民說, 論自由 (Wikisource)","https://zh.wikisource.org/wiki/新民說/第九節"]]},

/* ---------------------------------------------------------------- 民族 */
{slug:"minzu", zh:"民族", en:"a people, a nation", jy:"man4 zuk6", py:"mínzú", ja:"minzoku", kind:"oldnew", sortCn:1902,
 story:"It turns up in a 6th-century history. Fukuzawa used it in the 1860s for “a people”; by 1905 it was the first of Sun Yat-sen’s three principles.",
 old:{q:"今諸華士女，民族弗革", tr:"Now the men and women of China, though they are the same stock (民族) as before, …", src:"南齊書, 卷54, quoting Gu Huan’s essay on Chinese and barbarians (5th century)",
      note:"Gu Huan complains that the Chinese, unchanged in stock, have taken up foreign Buddhist manners."},
 hk:{head:"Nation", vol:3, leaf:239, page:1211, img:"nation-1866", rect:[0,4,1200,165],
     short:"民, 國, 邦, 邦國; 萬民, 萬邦, 萬國", text:"Nation: 民, 國, 邦, 邦國. All nations: 萬民, 萬邦, 萬國."},
 tk:{leaf:754, page:740, short:"no change", text:"No change."},
 voice:{q:"三曰民族上之自由", tr:"Third, national liberty (the liberty of a 民族)", who:"Liang Qichao, 新民說, 1902"},
 ev:[
  {y:1866, y2:1870, p:"jp", m:"s", k:1, l:"Fukuzawa Yukichi", t:"Fukuzawa Yukichi writes of a barbarous 民族 called the Scythians.", s:"_Seiyō jijō_, in Nihon Kokugo Daijiten"},
  {y:1902, p:"cn", m:"r", k:1, l:"Liang Qichao", t:"Liang Qichao lists 民族上之自由, national liberty, among the four liberties Europe fought for.", s:"新民說, 論自由 (Wikisource)"},
  {y:1903, p:"cn", m:"r", t:"申報 lists 泰西民族文明史 among new books from the Commercial Press.", s:"申報, 11 December 1903 (Wikisource)"},
  {y:1905, p:"cn", m:"s", t:"Sun Yat-sen’s manifesto for 民報 puts 民族 first of his three principles.", s:"三民主義 (Chinese Wikipedia)"}
 ],
 rivals:[["民, 邦","Lobscheid, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 民族","https://kotobank.jp/word/民族-140094"],["南齊書, 卷54 (Wikisource)","https://zh.wikisource.org/wiki/南齊書_(維基文庫點校本)/卷54"]]},

/* ---------------------------------------------------------------- 共和 */
{slug:"gonghe", zh:"共和", en:"republic", jy:"gung6 wo4", py:"gònghé", ja:"kyōwa", kind:"oldnew", sortCn:1903,
 story:"A Japanese geographer named the republic after a regency of 841 BCE. Neither the Hong Kong nor the Tokyo dictionary would use it, but by 1903 Chinese revolutionaries were cheering it.",
 old:{q:"召公、周公二相行政，號曰共和", tr:"The two ministers, the Duke of Shao and the Duke of Zhou, governed together; this was called Gonghe.", src:"史記, 周本紀 (_Records of the Grand Historian_)",
      note:"For fourteen years the Zhou had no king on the throne. Another account says Gonghe was named after a noble, He of Gong."},
 hk:{head:"Republic", vol:4, leaf:66, page:1474, img:"republic-1866", rect:[0,0,1040,226],
     short:"眾政之邦, 眾政之國, 公共之政", text:"Republic: 眾政之邦, 眾政之國, 公共之政."},
 tk:{leaf:910, page:896, img:"republic-1883", rect:[0,0,1005,102], short:"+ 合眾政治之國, 民主之國",
     text:"Adds 合眾政治之國 and 民主之國. Still no 共和, although Japanese writers had used it since 1845."},
 voice:{q:"中華共和國萬歲！", tr:"Long live the Chinese Republic!", who:"Zou Rong, 革命軍, 1903"},
 ev:[
  {y:1845, p:"jp", m:"s", k:1, l:"Mitsukuri Shōgo", t:"Mitsukuri Shōgo’s world geography 坤輿図識 uses 共和政治 for states with no monarch.", s:"Heibonsha encyclopedia; Wikipedia"},
  {y:1862, p:"jp", m:"s", t:"A Japanese pocket dictionary gives 共和政治 for both “republic” and “democracy”.", s:"Chen Liwei (2011), via Wikipedia"},
  {y:1875, p:"jp", m:"s", t:"Fukuzawa Yukichi: a government may be “monarchy or republic” (立君にても共和にても).", s:"文明論之概略, in Nihon Kokugo Daijiten"},
  {y:1883, p:"jp", m:"r", t:"The Tokyo revision of Lobscheid adds 民主之國, not 共和, under Republic.", s:"Inoue’s revision, p. 896"},
  {y:1895, y2:1900, c:1, p:"cn", m:"s", t:"Chinese students in Japan bring the Japanese meaning of 共和 back into Chinese.", s:"Chen Liwei (2011), via Wikipedia"},
  {y:1903, p:"cn", m:"r", k:1, l:"Zou Rong", t:"Zou Rong’s 革命軍 ends: 中華共和國萬歲！", s:"革命軍, ch. 7 (Wikisource)"}
 ],
 rivals:[["眾政之邦","Lobscheid, 1866"],["公共之政","Lobscheid, 1866"],["民主之國","Martin, 1864; Inoue, 1883"]],
 refs:[["Wikipedia: Wasei-kango (民主 and 共和)","https://en.wikipedia.org/wiki/Wasei-kango"],["Nihon Kokugo Daijiten: 共和","https://kotobank.jp/word/共和-479170"],["革命軍 (Wikisource)","https://zh.wikisource.org/wiki/革命軍"]]},

/* ---------------------------------------------------------------- 政黨 */
{slug:"zhengdang", zh:"政黨", en:"political party", jy:"zing3 dong2", py:"zhèngdǎng", ja:"seitō", kind:"jpnew", sortCn:1903,
 story:"A 黨 was a faction, and a gentleman was not supposed to belong to one. Japan’s party politics of the 1870s and 1880s made 政黨 respectable; by 1903 a Shanghai publisher was printing books about it.",
 old:{q:"君子矜而不爭，群而不黨", tr:"The gentleman is dignified but does not quarrel; he mixes with others but does not form a faction.", src:"論語, 衞靈公 (_Analects_)",
      note:"黨 was a bad word: a clique working for its own interest."},
 hk:{head:"Party", vol:3, leaf:313, page:1285, img:"party-1866", rect:[0,0,1030,160],
     short:"一夥, 一班, 一黨, 儔類, 一隊; to form a party: 結黨", text:"Party: 一夥, 一班, 一黨, 儔類, 一隊. To form a party: 結黨."},
 tk:{leaf:797, page:783, short:"+ party-man: 朋黨; party-spirit: 黨氣, 黨心", text:"Adds “party-man”, 朋黨, and “party-spirit”, 黨氣, 黨心."},
 ev:[
  {y:1874, p:"jp", m:"s", t:"Japan’s first political party, the 愛國社, is founded.", s:"政黨 (Chinese Wikipedia)"},
  {y:1877, p:"jp", m:"s", k:1, l:"Japanese press", t:"The earliest use of 政党 in the Nihon Kokugo Daijiten, from a Japanese political paper.", s:"草莽事情, in Nihon Kokugo Daijiten"},
  {y:1881, y2:1882, p:"jp", m:"s", t:"Japan’s Liberal Party (自由黨) and Constitutional Reform Party (立憲改進黨) are founded.", s:"政黨 (Chinese Wikipedia)"},
  {y:1903, p:"cn", m:"r", k:1, l:"Shanghai bookseller", t:"The Shanghai newspaper 申報 thanks the Commercial Press for copies of its new books, among them 議會政黨論, “On parliaments and parties”.", s:"申報, 11 December 1903 (Wikisource)"},
  {y:1911, p:"cn", m:"r", t:"Just after the period: Du Yaquan publishes 政黨論 in the Shanghai magazine 東方雜誌 (25 March 1911).", s:"政黨論 (Wikisource)"}
 ],
 rivals:[["結黨","Lobscheid, 1866"],["朋黨","Inoue’s revision, 1883"],["一夥","Lobscheid, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 政党","https://kotobank.jp/word/政党-86273"],["申報 1903/12/11 (Wikisource)","https://zh.wikisource.org/wiki/申報/1903/12/11"]]},

/* ---------------------------------------------------------------- 憲法 */
{slug:"xianfa", zh:"憲法", en:"constitution", jy:"hin3 faat3", py:"xiànfǎ", ja:"kenpō", kind:"oldnew", sortCn:1906,
 story:"An ancient word for “the laws of the state”, which a Japanese translator fixed on for “constitution” in the 1870s. China’s first constitutional document, in 1908, was modelled on Japan’s.",
 old:{q:"賞善罰姦，國之憲法也", tr:"To reward the good and punish the wicked: these are the laws of the state.", src:"國語, 晉語九 (_Discourses of the States_)",
      note:"憲法 meant law and rule in general."},
 hk:{head:"Constitution", vol:1, leaf:534, page:481, img:"constitution-1866", rect:[0,0,1200,226],
     short:"國政, 國法; of the Qing: 大清會典", text:"The established form of government in a state: 國政, 國法. The constitution of the Qing dynasty: 大清會典."},
 tk:{leaf:319, page:305, short:"+ 政法, 政事", text:"Adds “the constitution or form of government”, 政法 and 政事. Still no 憲法, although Japan had used it for a decade."},
 voice:{q:"各國所以富強，在實行憲法，取決公論。", tr:"Other countries are rich and strong because they put a constitution into practice and decide by public opinion.", who:"Qing edict, 1906 (quoted in Chinese Wikipedia)"},
 ev:[
  {y:1868, y2:1872, p:"jp", m:"s", t:"Japanese translators try 国憲, 国制, 朝綱, 根本律法 and 律例 for “constitution”.", s:"Nihon Kokugo Daijiten, word history"},
  {y:1873, p:"jp", m:"s", k:1, l:"Mitsukuri Rinshō", t:"Mitsukuri Rinshō, translating the French codes, publishes a volume titled 憲法; by 1875 he uses 憲法 for “constitution”.", s:"Nihon Kokugo Daijiten, word history"},
  {y:1889, p:"jp", m:"s", t:"The Meiji Constitution, 大日本帝国憲法.", s:"Nihon Kokugo Daijiten"},
  {y:1906, p:"cn", m:"s", k:1, l:"Qing edict", t:"A Qing edict announces preparation for constitutional government: strong countries 實行憲法.", s:"資政院 (Chinese Wikipedia)"},
  {y:1908, p:"cn", m:"s", t:"27 August: the 欽定憲法大綱, 23 articles modelled on the Meiji Constitution.", s:"欽定憲法大綱 (Chinese Wikipedia)"}
 ],
 rivals:[["國政, 國法","Lobscheid, 1866"],["大清會典","Lobscheid, 1866"],["国憲, 朝綱","Japan, c. 1870"],["政法","Inoue’s revision, 1883"]],
 refs:[["Nihon Kokugo Daijiten: 憲法","https://kotobank.jp/word/憲法-61073"],["Chinese Wikipedia: 欽定憲法大綱","https://zh.wikipedia.org/wiki/钦定宪法大纲"]]},

/* ---------------------------------------------------------------- 選舉 */
{slug:"xuanju", zh:"選舉", en:"election", jy:"syun2 geoi2", py:"xuǎnjǔ", ja:"senkyo", kind:"oldnew", sortCn:1908,
 story:"Under the Han, 選舉 meant picking worthy men for office. A Japanese translator used it for voting in 1868, and in 1909 Chinese men voted under that name for the first time.",
 old:{q:"選舉足以得賢士之心", tr:"His choice of officials is enough to win the hearts of worthy men.", src:"淮南子, 兵略訓 (2nd century BCE)",
      note:"選舉 was how officials were chosen from above: by recommendation, not by votes."},
 hk:{head:"Election", vol:2, leaf:169, page:711, img:"election-1866", rect:[12,10,1200,112],
     short:"選者, 選擇者, 挑選者; of MPs: 選民委官", text:"Election, the act of choosing: 選者, 選擇者, 挑選者. The election of members of the parliament: 選民委官者."},
 tk:{leaf:455, page:441, short:"no change", text:"No change."},
 ev:[
  {y:1868, p:"jp", m:"s", k:1, l:"Tsuda Mamichi", t:"Tsuda Mamichi’s translated treatise 泰西国法論 uses 選挙 for choosing representatives.", s:"Nihon Kokugo Daijiten"},
  {y:1908, p:"cn", m:"s", k:1, l:"election rules", t:"July: the Qing court issues rules for provincial assemblies and their elections (各省諮議局章程及議員選舉章程).", s:"諮議局 (Chinese Wikipedia)"},
  {y:1909, p:"cn", m:"s", t:"The provincial assembly elections, the first elections of representatives in Chinese history. Voters had to be men of 25 or over who met one of several qualifications. The assemblies open in October.", s:"諮議局 (Chinese Wikipedia)"}
 ],
 rivals:[["選民委官","Lobscheid, 1866"],["挑選","Lobscheid, 1866"]],
 refs:[["Nihon Kokugo Daijiten: 選挙","https://kotobank.jp/word/選挙-88091"],["淮南子, 兵略訓 (Wikisource)","https://zh.wikisource.org/wiki/淮南子/兵略訓"],["Chinese Wikipedia: 諮議局","https://zh.wikipedia.org/wiki/諮議局"]]}
],

lost: [
  {w:"自繇", f:"liberty", by:"Yan Fu, 1903", won:"自由"},
  {w:"百姓弄權", f:"democracy", by:"Lobscheid, Hong Kong, 1866", won:"民主"},
  {w:"花旗合部大憲", f:"the president of the United States", by:"Lobscheid, 1866", won:"總統"},
  {w:"天演", f:"evolution", by:"Yan Fu, 1898", won:"進化"},
  {w:"計學", f:"economics", by:"Yan Fu, 1902", won:"經濟"},
  {w:"眾政之邦", f:"republic", by:"Lobscheid, 1866", won:"共和"},
  {w:"通義", f:"a right", by:"Fukuzawa Yukichi, 1866–70", won:"權利"},
  {w:"群", f:"society", by:"Yan Fu, 1903", won:"社會"},
  {w:"伯理璽天德", f:"president, by sound", by:"mid-19th century", won:"總統"},
  {w:"議士會", f:"parliament", by:"Lobscheid, 1866", won:"國會"},
  {w:"大統領", f:"president", by:"Japan, 1855", won:"總統"},
  {w:"理財", f:"economics", by:"Japan, early Meiji", won:"経済"},
  {w:"選民委官", f:"electing members of parliament", by:"Lobscheid, 1866", won:"選舉"},
  {w:"禮文者", f:"civilised", by:"Lobscheid, 1866", won:"文明"},
  {w:"化醇", f:"evolution", by:"Japan, 1880s", won:"進化"},
  {w:"天直", f:"a right", by:"Yan Fu, 1903", won:"權利"},
  {w:"生計", f:"the economy", by:"Liang Qichao, 1902", won:"經濟"},
  {w:"國大公會", f:"parliament", by:"Lobscheid, 1866", won:"國會"}
]
};
