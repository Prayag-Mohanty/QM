---
title: "Painters: Impressionism, Post-Impressionism and Art Nouveau"
category: MELA
group: Art
order: 6
updated: 2026-12-25
summary: "Manet, Monet, Degas, Renoir, Morisot, Pissarro, Cézanne, Gauguin, Van Gogh, Seurat, Toulouse-Lautrec, Mucha, Klimt and Munch: the paintings, the stories and the deep cuts."
---

<script>
function artNext(img){var f=img.closest('figure');function gone(){if(f)f.remove();}
var a=img.dataset.alt?img.dataset.alt.split(' '):[];if(a.length){img.src=a.shift();img.dataset.alt=a.join(' ');return;}
var st=img.dataset.stage||'0';
if(st==='0'&&img.dataset.wiki){img.dataset.stage='1';fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(img.dataset.wiki.replace(/ /g,'_'))).then(function(r){return r.json();}).then(function(j){var s=j&&j.thumbnail&&j.thumbnail.source;if(s){img.src=s;}else{artNext(img);}}).catch(function(){artNext(img);});return;}
if((st==='0'||st==='1')&&img.dataset.q){img.dataset.stage='2';fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=480&gsrsearch='+encodeURIComponent(img.dataset.q)).then(function(r){return r.json();}).then(function(j){var p=j&&j.query&&j.query.pages,s=null;if(p){for(var k in p){if(p[k].thumbnail){s=p[k].thumbnail.source;}}}if(s){img.src=s;}else{gone();}}).catch(gone);return;}
gone();}
</script>

Part of [Great Painters](../great-painters/). Pictures load from Wikimedia Commons; a picture that cannot be found is hidden.

## Édouard Manet (1832–1883)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Edouard_Manet_-_Olympia_-_Google_Art_Project_3.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Edouard_Manet_-_Olympia_-_Google_Art_Project.jpg?width=480" data-wiki="Olympia (Manet)" data-q="Olympia Manet painting" alt="Manet, Olympia (1863), Musée d&#x27;Orsay" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Manet, <em>Olympia</em> (1863), Musée d'Orsay</figcaption></figure>

- The model for ***Olympia*** and *Le Déjeuner sur l'herbe* was **Victorine Meurent**, who later became a painter herself and showed at the Salon.
- Manet swapped the sleeping **dog** of Titian's *Venus of Urbino* for a bristling **black cat**. At the 1865 Salon, **guards** had to protect *Olympia* from angry visitors.
- ***Le Déjeuner sur l'herbe*** was shown at the **Salon des Refusés** of **1863**, which **Napoleon III** set up for rejected works.
- In ***A Bar at the Folies-Bergère***, the barmaid's reflection is in the wrong place. The **feet** of a trapeze artist dangle at top left, and the bottles of **Bass** pale ale carry its red triangle, Britain's first registered trademark.
- A collector paid him **1,000** francs for *A Bunch of Asparagus* instead of the 800 agreed. Manet sent him a small painting of a **single asparagus** with a note: there was one missing from your bunch.
- He **never** exhibited with the Impressionists.

## Claude Monet (1840–1926)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Monet_-_Impression%2C_Sunrise.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Claude_Monet%2C_Impression%2C_soleil_levant.jpg?width=480" data-wiki="Impression, Sunrise" data-q="Impression, Sunrise Monet painting" alt="Monet, Impression, Sunrise (1872), Musée Marmottan Monet" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Monet, <em>Impression, Sunrise</em> (1872), Musée Marmottan Monet</figcaption></figure>

- The critic **Louis Leroy** mocked ***Impression, Sunrise*** at the first group show in **1874**, and his scornful word "**Impressionists**" stuck.
- It shows the port of **Le Havre**. Astronomers worked out from the sun and tides that it was painted at about **7:35 am** on **13 November 1872**.
- It was **stolen** from the Marmottan in **1985** and found in **Corsica** in **1990**.
- He painted his wife **Camille** on her **deathbed** in 1879, and later said he caught himself noting the colours of her face.
- He made about **30** paintings of **Rouen Cathedral** and 25 of **haystacks** at different times of day. A *Haystacks* sold for **$110.7 million** in 2019.
- At **Giverny** he diverted a stream to make his **water-lily pond** and built a **Japanese bridge**.
- **Cataracts** turned his colours red and muddy; after surgery in **1923** he repainted some works.
- He offered the great ***Water Lilies*** to France on **12 November 1918**, the day after the **Armistice**. They are in the **Orangerie**.
- A **fire** at **MoMA** in **1958** destroyed two of his *Water Lilies*.

## Edgar Degas (1834–1917)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Edgar_Degas_-_The_Dance_Class_-_Google_Art_Project.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Edgar_Degas_-_La_Classe_de_danse.jpg?width=480" data-wiki="The Dance Class (Degas)" data-q="The Dance Class Degas painting" alt="Degas, The Dance Class (1874), Met" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Degas, <em>The Dance Class</em> (1874), Met</figcaption></figure>

- He hated being called an Impressionist and preferred "**Realist**" or "**Independent**".
- His wax ***Little Dancer Aged Fourteen*** (1881) wore a **real** tutu, satin ribbon and **human hair**. Critics called her a **monkey**. The model was **Marie van Goethem**, a poor Opera ballet student.
- It was the **only sculpture** he exhibited; the bronzes were cast after his death.
- As his eyesight failed he turned to **pastel** and sculpture.
- He was **anti-Dreyfusard** and broke with Jewish friends, including **Pissarro**.
- ***The Absinthe Drinker*** shows the actress **Ellen Andrée** and the engraver **Marcellin Desboutin**; it caused a moral outcry in London in 1893.

## Pierre-Auguste Renoir (1841–1919)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Pierre-Auguste_Renoir%2C_Le_Moulin_de_la_Galette.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Auguste_Renoir_-_Dance_at_Le_Moulin_de_la_Galette_-_Mus%C3%A9e_d%27Orsay_RF_2739_%28derivative_work_-_AutoContrast_edit_in_LCH_space%29.jpg?width=480" data-wiki="Bal du moulin de la Galette" data-q="Bal du moulin de la Galette Renoir painting" alt="Renoir, Bal du moulin de la Galette (1876), Musée d&#x27;Orsay" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Renoir, <em>Bal du moulin de la Galette</em> (1876), Musée d'Orsay</figcaption></figure>

- He started as a painter of **porcelain**.
- In ***Luncheon of the Boating Party***, the woman with the little dog is **Aline Charigot**, his future wife, and the man astride a back-to-front chair is the painter **Gustave Caillebotte**.
- A smaller version of the *Moulin de la Galette* sold for **$78.1 million** in **1990** to the Japanese businessman **Ryoei Saito**, who said he wanted to be **cremated** with it.
- His son **Jean Renoir** became one of the great film directors.
- In old age, crippled by **arthritis**, he painted with brushes wedged between his fingers.

## Berthe Morisot (1841–1895)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Berthe_Morisot%2C_Le_berceau_-_The_cradle.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Berthe_Morisot_-_The_Cradle_-_Google_Art_Project.jpg?width=480" data-wiki="The Cradle (Morisot)" data-q="The Cradle Morisot painting" alt="Morisot, The Cradle (1872), Musée d&#x27;Orsay" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Morisot, <em>The Cradle</em> (1872), Musée d'Orsay</figcaption></figure>

- She showed at **seven** of the eight Impressionist exhibitions.
- ***The Cradle*** shows her sister **Edma** watching her baby. It was the first Morisot to enter the Louvre's collection, in 1930.
- She married **Eugène Manet**, Édouard's brother. Édouard painted her more than ten times.
- Her **death certificate** said "**no profession**".

## Camille Pissarro (1830–1903)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Camille_Pissarro%2C_The_Boulevard_Montmartre_at_Night%2C_1897.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Camille_Pissarro_-_The_Boulevard_Montmartre_at_Night_-_Google_Art_Project.jpg?width=480" data-wiki="The Boulevard Montmartre at Night" data-q="The Boulevard Montmartre at Night Pissarro painting" alt="Pissarro, The Boulevard Montmartre at Night (1897), National Gallery, London" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Pissarro, <em>The Boulevard Montmartre at Night</em> (1897), National Gallery, London</figcaption></figure>

- He was born on **St Thomas**, in the Danish West Indies, now the US Virgin Islands.
- He was the only painter in **all eight** Impressionist exhibitions.
- In **1870** Prussian soldiers occupied his house at Louveciennes and used his canvases as **aprons** and floor mats; hundreds were destroyed.
- An eye infection kept him from painting outdoors, so his late Paris boulevards were painted from **hotel windows**.
- **Cézanne** signed himself "pupil of Pissarro".

## Paul Cézanne (1839–1906)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Les_Joueurs_de_cartes%2C_par_Paul_C%C3%A9zanne.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Paul_C%C3%A9zanne_-_The_Card_Players_-_Google_Art_Project.jpg?width=480" data-wiki="The Card Players" data-q="The Card Players Cézanne painting" alt="Cézanne, The Card Players (one of five versions, 1890s)" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Cézanne, <em>The Card Players</em> (one of five versions, 1890s)</figcaption></figure>

- His school friend **Émile Zola** wrote a novel, *L'Œuvre* (1886), about a failed painter; Cézanne took it personally and their friendship ended.
- "I want to astonish Paris with an **apple**," he said.
- One version of ***The Card Players*** was sold to **Qatar** in **2011** for a reported **$250 million**.
- He painted **Mont Sainte-Victoire** dozens of times.
- He made the dealer **Ambroise Vollard** sit more than **100** times for a portrait, and still said only the shirt front was satisfactory.
- He died after being caught in a **storm** while painting outdoors.

## Paul Gauguin (1848–1903)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Paul_Gauguin_-_D%27ou_venons-nous.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Paul_Gauguin_-_Where_Do_We_Come_From_What_Are_We_Where_Are_We_Going_-_Google_Art_Project.jpg?width=480" data-wiki="Where Do We Come From? What Are We? Where Are We Going?" data-q="Where Do We Come From? What Are We? Where Are We Going? Gauguin painting" alt="Gauguin, Where Do We Come From? What Are We? Where Are We Going? (1897–98), Boston" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Gauguin, <em>Where Do We Come From? What Are We? Where Are We Going?</em> (1897–98), Boston</figcaption></figure>

- He spent his early childhood in **Lima**, Peru. His grandmother was the socialist feminist **Flora Tristan**.
- He was a **stockbroker** until the crash of 1882.
- He lived with **Van Gogh** in Arles for about **nine weeks**; their quarrel ended with Van Gogh cutting his ear. Some historians argue Gauguin, a fencer, cut it with his **sword**.
- He painted ***Where Do We Come From?*** as a last testament and then tried to kill himself with **arsenic**. It reads from **right to left**, from birth to old age.
- His Tahitian "wives" were girls of **13 and 14**, which now makes him a deeply controversial figure.
- He died in the **Marquesas Islands** in 1903.

## Vincent van Gogh (1853–1890)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/VanGogh-starry_night_ballance1.jpg?width=480" data-wiki="The Starry Night" data-q="The Starry Night Van Gogh painting" alt="Van Gogh, The Starry Night (1889), MoMA" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Van Gogh, <em>The Starry Night</em> (1889), MoMA</figcaption></figure>

**The Starry Night**

- He painted it from memory at the **asylum** in **Saint-Rémy**, looking from his window but adding an imagined **village** and church.
- The brightest "star" is probably **Venus**.
- He thought it a **failure**.

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Vincent_Willem_van_Gogh_127.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Vincent_van_Gogh_-_Sunflowers_-_VGM_F458.jpg?width=480" data-wiki="Sunflowers (Van Gogh series)" data-q="Sunflowers Van Gogh painting" alt="Van Gogh, Sunflowers (1888), National Gallery, London" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Van Gogh, <em>Sunflowers</em> (1888), National Gallery, London</figcaption></figure>

**Sunflowers and more**

- He painted the Arles ***Sunflowers*** to decorate **Gauguin's room**. One version was destroyed in Japan in a US air raid in **1945**; another sold for **£24.75 million** in **1987**; activists threw **tomato soup** at the London one in **2022**.
- He made about **860** paintings in about ten years, most in his last two.
- The myth is that he sold only **one** painting, *The Red Vineyard*. He sold a few other works too, but almost nothing.
- He cut off his **ear**, or most of it, on **23 December 1888** and handed it to a young woman, **Gabrielle Berlatier**, who worked at a brothel.
- He had been a lay **preacher** among coal miners in the **Borinage**, Belgium.
- He wrote more than **650** letters to his brother **Theo**. Theo's widow, **Jo van Gogh-Bonger**, made him famous.
- He shot himself in a wheatfield in **July 1890** and died two days later. A 2011 biography argued he was shot by **teenagers**; most experts still think it was suicide.
- ***Café Terrace at Night*** (1888) was his first painting with a **starry sky**.
- His *Portrait of Dr Gachet* sold for **$82.5 million** in **1990**, then a record.

## Georges Seurat (1859–1891)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg?width=480" data-wiki="A Sunday Afternoon on the Island of La Grande Jatte" data-q="A Sunday Afternoon on the Island of La Grande Jatte Seurat painting" alt="Seurat, A Sunday Afternoon on the Island of La Grande Jatte (1884–86), Art Institute of Chicago" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Seurat, <em>A Sunday Afternoon on the Island of La Grande Jatte</em> (1884–86), Art Institute of Chicago</figcaption></figure>

- ***La Grande Jatte*** took **two years** and is about 2 m by 3 m. The **zinc yellow** he used has turned brown.
- He preferred the word "**chromoluminarism**" to pointillism.
- The painting inspired **Sondheim**'s musical ***Sunday in the Park with George***, and a scene in ***Ferris Bueller's Day Off***.
- He hid his partner, **Madeleine Knobloch**, and their son from his family. He died at **31**, and the boy died soon after.

## Henri de Toulouse-Lautrec (1864–1901)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Henri_de_Toulouse-Lautrec_-_At_the_Moulin_Rouge_-_Google_Art_Project.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Henri_de_Toulouse-Lautrec_005.jpg?width=480" data-wiki="At the Moulin Rouge" data-q="At the Moulin Rouge Toulouse-Lautrec painting" alt="Toulouse-Lautrec, At the Moulin Rouge (1892–95), Art Institute of Chicago" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Toulouse-Lautrec, <em>At the Moulin Rouge</em> (1892–95), Art Institute of Chicago</figcaption></figure>

- He broke both **thigh bones** as a teenager and his legs stopped growing; he was about **1.5 m** tall. His parents were **first cousins**, and he probably had a genetic bone disease.
- He carried a hollow **walking stick** filled with alcohol, and is credited with a cocktail of absinthe and cognac called the "**Earthquake**".
- In ***At the Moulin Rouge***, he appears in the background next to his very tall cousin. The woman with the ghostly **green face** at right was once cut off and later restored.
- He died at **36** at the family château of **Malromé**.

## Alphonse Mucha (1860–1939)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Alfons_Mucha_-_1894_-_Gismonda.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Alphonse_Mucha_-_Gismonda.jpg?width=480" data-wiki="Gismonda (Mucha)" data-q="Gismonda Mucha painting" alt="Mucha, Gismonda poster (1894)" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Mucha, <em>Gismonda</em> poster (1894)</figcaption></figure>

- Around Christmas **1894**, **Sarah Bernhardt** needed a poster for ***Gismonda*** and the printer's usual artists were away. Mucha got the job, and Bernhardt signed him for **six years**.
- He spent about **18 years** on ***The Slav Epic***, 20 huge canvases.
- He designed the first **banknotes** and **stamps** of Czechoslovakia.
- He was among the first people arrested by the **Gestapo** after Germany invaded in **1939**, and died weeks later.

## Gustav Klimt (1862–1918)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Gustav_Klimt_016.jpg?width=480" data-wiki="The Kiss (Klimt)" data-q="The Kiss Klimt painting" alt="Klimt, The Kiss (1907–08), Belvedere, Vienna" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Klimt, <em>The Kiss</em> (1907–08), Belvedere, Vienna</figcaption></figure>

- His father was a **gold engraver**, and he used real **gold leaf**.
- The Austrian state bought ***The Kiss*** in **1908**, before it was even finished.
- ***Portrait of Adele Bloch-Bauer I*** was looted by the **Nazis**. Adele's niece **Maria Altmann** won it back in court in **2006**; **Ronald Lauder** bought it for **$135 million** for the Neue Galerie. The film ***Woman in Gold*** (2015) tells the story.
- His three ceiling paintings for **Vienna University** were destroyed by fire at **Schloss Immendorf** in **1945**.
- He often worked in a long **smock**, and is thought to have fathered **14** children.\*

## Edvard Munch (1863–1944)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/The_Scream.jpg?width=480" data-wiki="The Scream" data-q="The Scream Munch painting" alt="Munch, The Scream (1893), National Museum, Oslo" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Munch, <em>The Scream</em> (1893), National Museum, Oslo</figcaption></figure>

- There are **four** versions of ***The Scream***, two painted and two in pastel, plus prints. A pastel sold for **$119.9 million** in **2012**.
- A faint pencil line on the 1893 version reads "can only have been painted by a madman". In **2021** experts confirmed it is in **Munch's own handwriting**.
- It was stolen on the opening day of the **1994 Lillehammer Olympics**; the thieves left a note thanking the museum for its poor security. Another version and ***Madonna*** were stolen at **gunpoint** from the Munch Museum in **2004** and recovered in 2006.
- The blood-red sky may have been the glow after the **Krakatoa** eruption of 1883, or rare **mother-of-pearl clouds**.
- It inspired the **Ghostface** mask in the *Scream* films and the 😱 **emoji**.
- He lost part of a finger to a **gunshot** in a quarrel with his lover **Tulla Larsen** in 1902.
- He survived the **Spanish flu** and painted himself recovering from it.

## Sources

Museum catalogues and general art histories. Details marked \* are from general knowledge and worth checking.
