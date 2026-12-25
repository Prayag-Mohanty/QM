---
title: "Painters: Baroque and the Dutch Golden Age"
category: MELA
group: Art
order: 4
updated: 2026-12-25
summary: "Caravaggio, Artemisia Gentileschi, Rubens, Van Dyck, Rembrandt, Vermeer, Frans Hals, Velázquez, Poussin, Claude Lorrain and Georges de La Tour: the paintings, the stories and the deep cuts."
---

<script>
function artNext(img){var f=img.closest('figure');function gone(){if(f)f.remove();}
var a=img.dataset.alt?img.dataset.alt.split(' '):[];if(a.length){img.src=a.shift();img.dataset.alt=a.join(' ');return;}
var st=img.dataset.stage||'0';
if(st==='0'&&img.dataset.wiki){img.dataset.stage='1';fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(img.dataset.wiki.replace(/ /g,'_'))).then(function(r){return r.json();}).then(function(j){var s=j&&j.thumbnail&&j.thumbnail.source;if(s){img.src=s;}else{artNext(img);}}).catch(function(){artNext(img);});return;}
if((st==='0'||st==='1')&&img.dataset.q){img.dataset.stage='2';fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=500&gsrsearch='+encodeURIComponent(img.dataset.q)).then(function(r){return r.json();}).then(function(j){var p=j&&j.query&&j.query.pages,s=null;if(p){for(var k in p){if(p[k].thumbnail){s=p[k].thumbnail.source;}}}if(s){img.src=s;}else{gone();}}).catch(gone);return;}
gone();}
</script>

Part of [Great Painters](../great-painters/). Pictures load from Wikimedia Commons; a picture that cannot be found is hidden.

## Caravaggio (1571–1610)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/The_Calling_of_Saint_Matthew-Caravaggo_%281599-1600%29.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Caravaggio_-_La_vocazione_di_San_Matteo.jpg?width=500" data-wiki="The Calling of Saint Matthew" data-q="The Calling of Saint Matthew Caravaggio painting" alt="Caravaggio, The Calling of Saint Matthew (1599–1600), San Luigi dei Francesi, Rome" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Caravaggio, <em>The Calling of Saint Matthew</em> (1599–1600), San Luigi dei Francesi, Rome</figcaption></figure>

- He was born **Michelangelo Merisi**; "Caravaggio" is the town his family came from.
- In ***The Calling of Saint Matthew***, the light follows Christ's pointing hand, which copies **Adam's hand** in Michelangelo's *Creation of Adam*. Scholars still argue whether Matthew is the bearded man pointing at himself or the young man slumped at the end of the table.
- He made almost **no drawings**, painting straight onto the canvas and scratching guidelines into the wet ground.
- In **1606** he killed **Ranuccio Tomassoni** in a street fight, possibly over a bet on a game of tennis. He was sentenced to death *in absentia*, which meant anyone could kill him on sight, and fled to Naples, **Malta** and Sicily.
- The **Knights of Malta** made him a knight, then threw him out as "a foul and rotten member" after another brawl.
- In ***David with the Head of Goliath*** the severed head is a **self-portrait**, painted to beg the Pope for a pardon.
- His *Death of the Virgin* was rejected because the model for Mary was rumoured to be a drowned **prostitute**; **Rubens** advised the Duke of Mantua to buy it.
- His ***Nativity*** was stolen from an oratory in **Palermo** in **1969**, probably by the **Mafia**, and has never been found.
- He died at **38** in 1610 at Porto Ercole, of fever, infection, lead poisoning or murder: nobody knows.

## Artemisia Gentileschi (1593–c. 1656)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Artemisia_Gentileschi_-_Judith_Beheading_Holofernes_-_WGA8563.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Judith_Beheading_Holofernes_by_Artemisia_Gentileschi.jpg?width=500" data-wiki="Judith Slaying Holofernes (Artemisia Gentileschi, Florence)" data-q="Judith Slaying Holofernes Artemisia Gentileschi painting" alt="Artemisia Gentileschi, Judith Slaying Holofernes (c. 1620), Uffizi" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Artemisia Gentileschi, <em>Judith Slaying Holofernes</em> (c. 1620), Uffizi</figcaption></figure>

- At **17** she was raped by the painter **Agostino Tassi**, her father's colleague. At the trial in **1612** she was **tortured** with cords tightened around her fingers to test her evidence. Tassi was convicted, but the sentence was never carried out.
- In **1616** she became the first woman admitted to the **Accademia delle Arti del Disegno** in Florence.
- Her Uffizi *Judith Slaying Holofernes* was painted for Grand Duke **Cosimo II**. She had trouble getting paid until **Galileo**, a friend, helped her.
- She worked in **London** for **Charles I** with her father, **Orazio**. Her *Self-Portrait as the Allegory of Painting* is still in the **Royal Collection**.
- In **2018** the National Gallery bought her *Self-Portrait as Saint Catherine* and toured it to a women's **prison**, a school and a doctor's surgery.

## Peter Paul Rubens (1577–1640)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Peter_Paul_Rubens_-_The_Elevation_of_the_Cross_-_WGA20212.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Rubens_Elevation_of_the_Cross.jpg?width=500" data-wiki="The Elevation of the Cross" data-q="The Elevation of the Cross Rubens painting" alt="Rubens, The Elevation of the Cross (1610–11), Antwerp Cathedral" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Rubens, <em>The Elevation of the Cross</em> (1610–11), Antwerp Cathedral</figcaption></figure>

- He was born in **Siegen**, Germany, where his father lived in exile after an affair with the wife of **William the Silent**.
- He was also a **diplomat**. He helped negotiate peace between England and Spain in **1630** and was knighted by **both** Charles I and Philip IV.
- He painted the ceiling of the **Banqueting House** in Whitehall. **Charles I** walked under it to his **execution** in 1649.
- He spoke about **six** languages and liked to have **Tacitus** read aloud to him as he painted.
- At 53 he married **Helena Fourment**, aged 16, who became the model for many of his later women.
- His ***Massacre of the Innocents***, long thought to be by a follower, sold for **£49.5 million** in **2002**.
- The Louvre's **Marie de' Medici cycle** is **24** huge paintings of one queen's life.

## Anthony van Dyck (1599–1641)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Charles_I_in_Three_Positions_by_Anthony_van_Dyck.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Anthony_van_Dyck_-_Charles_I_%281600-49%29_-_Google_Art_Project.jpg?width=500" data-wiki="Charles I in Three Positions" data-q="Charles I in Three Positions Van Dyck painting" alt="Van Dyck, Charles I in Three Positions (c. 1635–36), Royal Collection" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Van Dyck, <em>Charles I in Three Positions</em> (c. 1635–36), Royal Collection</figcaption></figure>

- ***Charles I in Three Positions*** was painted so the sculptor **Bernini** in Rome could carve a **bust** of the king without meeting him. The bust was destroyed in the **Whitehall fire** of 1698.
- The pointed "**Van Dyke**" beard and the pigment **Vandyke brown** are named after him.
- Charles I **knighted** him in 1632 and gave him a house by the Thames.
- He died at **42** and was buried in **Old St Paul's**; his tomb was lost in the **Great Fire** of 1666.

## Rembrandt (1606–1669)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/The_Night_Watch_-_HD.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/La_ronda_de_noche%2C_por_Rembrandt_van_Rijn.jpg?width=500" data-wiki="The Night Watch" data-q="The Night Watch Rembrandt painting" alt="Rembrandt, The Night Watch (1642), Rijksmuseum" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Rembrandt, <em>The Night Watch</em> (1642), Rijksmuseum</figcaption></figure>

- ***The Night Watch*** is not a night scene. Its real title is about the **militia company** of Captain **Frans Banninck Cocq**; dark varnish made it look like night.
- In **1715** it was **cut down** on all sides to fit a wall in Amsterdam's town hall, losing two figures. In **2021** the Rijksmuseum used **AI** to recreate the missing strips.
- The glowing **girl** in the middle carries a dead **chicken**: its **claws** were the company's emblem.
- It was slashed with a knife in **1975** and sprayed with acid in **1990**. Its latest restoration, "**Operation Night Watch**", has been done in public view behind glass since 2019.
- The corpse in ***The Anatomy Lesson of Dr Nicolaes Tulp*** was an executed thief, **Aris Kindt**.
- His only seascape, ***The Storm on the Sea of Galilee***, with himself in the boat, was stolen from the **Isabella Stewart Gardner Museum** in Boston in **1990**. The empty frame still hangs.
- He made about **80** self-portraits in paint, print and drawing.
- He went **bankrupt** in **1656** and was buried in an **unmarked grave** in the Westerkerk.

## Johannes Vermeer (1632–1675)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/1665_Girl_with_a_Pearl_Earring.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Johannes_Vermeer_%281632-1675%29_-_The_Girl_With_The_Pearl_Earring_%281665%29.jpg?width=500" data-wiki="Girl with a Pearl Earring" data-q="Girl with a Pearl Earring Vermeer painting" alt="Vermeer, Girl with a Pearl Earring (c. 1665), Mauritshuis" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Vermeer, <em>Girl with a Pearl Earring</em> (c. 1665), Mauritshuis</figcaption></figure>

- *Girl with a Pearl Earring* is a ***tronie***, a study of a face or type, not a portrait of a real sitter. The "pearl" has no hook and may be **glass** or **tin**.
- Research in **2018** found tiny **eyelashes** and a green curtain behind her that has faded to black.
- **Tracy Chevalier**'s novel (1999) and the film with **Scarlett Johansson** (2003) imagine who she was.
- Only about **35** paintings are his. He used costly **natural ultramarine** from lapis lazuli even when in debt.
- He died at 43, leaving **11** children and big debts. His widow paid the **baker** with two paintings.
- Some think he used a ***camera obscura***; the documentary ***Tim's Vermeer*** (2013) tried to prove it.
- The forger **Han van Meegeren** sold a fake Vermeer to **Hermann Göring**. Tried for treason in 1945, he proved he was a forger by painting another "Vermeer" under supervision.
- **Hitler** bought *The Art of Painting* in 1940.
- His ***The Concert***, stolen in the Gardner heist of 1990, is thought to be the most valuable stolen painting in the world.
- In **Proust**'s novel, the writer Bergotte dies in front of the "**little patch of yellow wall**" in Vermeer's *View of Delft*.

## Frans Hals (c. 1582–1666)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Frans_Hals_-_The_Laughing_Cavalier_-_WGA11091.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/The_Laughing_Cavalier.jpg?width=500" data-wiki="Laughing Cavalier" data-q="The Laughing Cavalier Hals painting" alt="Hals, The Laughing Cavalier (1624), Wallace Collection" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Hals, <em>The Laughing Cavalier</em> (1624), Wallace Collection</figcaption></figure>

- ***The Laughing Cavalier*** is not laughing (he smiles) and not known to be a cavalier; the title was invented in the 19th century.
- The **Wallace Collection**'s founder bought it in **1865**, outbidding a **Rothschild**, at six times the estimate.
- **Van Gogh** wrote that Hals had no fewer than **27 blacks**.
- He died poor; the town of **Haarlem** gave him a small pension.

## Diego Velázquez (1599–1660)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Las_Meninas_01.jpg?width=500" data-wiki="Las Meninas" data-q="Las Meninas Velázquez painting" alt="Velázquez, Las Meninas (1656), Prado" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Velázquez, <em>Las Meninas</em> (1656), Prado</figcaption></figure>

- In ***Las Meninas***, the **mirror** at the back shows **King Philip IV** and **Queen Mariana**: we stand where they stand.
- Velázquez wears the red cross of the **Order of Santiago**, which he received only in **1659**, three years after the painting. Legend says the king painted it on himself.
- The group includes the Infanta **Margarita**, her maids, the dwarfs **Mari Bárbola** and Nicolasito, and a dog. **Picasso** painted **58** variations on it in 1957.
- The ***Rokeby Venus*** is his only surviving female **nude**. In **1914** the suffragette **Mary Richardson** slashed it with a **meat cleaver**.
- He painted his assistant **Juan de Pareja**, an enslaved man whom he **freed** in **1650**. The Met paid a record **$5.5 million** for it in **1970**.
- Shown his portrait, **Pope Innocent X** is said to have said "*troppo vero*": "too true". **Francis Bacon** painted dozens of screaming versions.

## Nicolas Poussin (1594–1665)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Nicolas_Poussin_-_Et_in_Arcadia_ego_%28deuxi%C3%A8me_version%29.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Et-in-Arcadia-ego.jpg?width=500" data-wiki="Et in Arcadia ego" data-q="Et in Arcadia ego Poussin painting" alt="Poussin, Et in Arcadia ego (c. 1637–38), Louvre" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Poussin, <em>Et in Arcadia ego</em> (c. 1637–38), Louvre</figcaption></figure>

- *Et in Arcadia ego* means "Even in Arcadia, I am here": the "I" is **Death**, speaking from the tomb the shepherds are reading.
- The painting became part of the **Rennes-le-Château** and **Priory of Sion** conspiracy theories, later used in *The Da Vinci Code*.
- He planned his pictures with little **wax figures** arranged in a box like a stage.
- **Louis XIII** called him to Paris, but he disliked court life and went back to **Rome** for good.

## Claude Lorrain (c. 1600–1682)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Claude_Lorrain_-_Seaport_with_the_Embarkation_of_the_Queen_of_Sheba_-_WGA05008.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Claude_Lorrain_008.jpg?width=500" data-wiki="Seaport with the Embarkation of the Queen of Sheba" data-q="Seaport with the Embarkation of the Queen of Sheba Claude painting" alt="Claude, Seaport with the Embarkation of the Queen of Sheba (1648), National Gallery, London" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Claude, <em>Seaport with the Embarkation of the Queen of Sheba</em> (1648), National Gallery, London</figcaption></figure>

- Tourists in the 18th century carried a "**Claude glass**", a tinted mirror, to see real landscapes looking like his paintings.
- He kept the ***Liber Veritatis***, a book of drawings of all his paintings, to fight forgers.
- **Turner** left two of his paintings to the National Gallery on condition they hang **beside two Claudes**. They still do.
- Tradition says he started as a **pastry cook**.\*

## Georges de La Tour (1593–1652)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Georges_de_La_Tour_-_The_Cheat_with_the_Ace_of_Diamonds_-_WGA12343.jpg?width=500" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Le_Tricheur_%C3%A0_l%27as_de_carreau_-_Georges_de_La_Tour_-_Mus%C3%A9e_du_Louvre_Peintures_RF_1972_8.jpg?width=500" data-wiki="The Cheat with the Ace of Diamonds" data-q="The Cheat with the Ace of Diamonds De La Tour painting" alt="De La Tour, The Cheat with the Ace of Diamonds (c. 1635), Louvre" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>De La Tour, <em>The Cheat with the Ace of Diamonds</em> (c. 1635), Louvre</figcaption></figure>

- Famous in his lifetime, he was **forgotten** for nearly 300 years and only rediscovered from **1915**.
- In ***The Cheat with the Ace of Diamonds***, the man on the left pulls an **ace** from his belt behind his back while the women's eyes signal to each other.
- A second version, *The Cheat with the Ace of **Clubs***, is in Fort Worth, Texas.
- His candlelit **Magdalens** sit in silence with a skull and a flame.

## Sources

Museum catalogues and general art histories. Details marked \* are from general knowledge and worth checking.
