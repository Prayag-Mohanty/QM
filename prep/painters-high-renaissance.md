---
title: "Painters: High Renaissance, Venice and the North"
category: MELA
group: Art
order: 3
updated: 2026-12-25
summary: "Leonardo, Michelangelo, Raphael, Titian, Giorgione, Tintoretto, Veronese, Dürer, Holbein, Bruegel, Arcimboldo and El Greco: the paintings, the stories and the deep cuts."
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

## Leonardo da Vinci (1452–1519)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Mona_Lisa.jpg?width=480" data-wiki="Mona Lisa" data-q="Mona Lisa Leonardo painting" alt="Leonardo, Mona Lisa (c. 1503–19), Louvre" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Leonardo, <em>Mona Lisa</em> (c. 1503–19), Louvre</figcaption></figure>

**The Mona Lisa**

- The sitter is **Lisa Gherardini**, wife of the Florentine silk merchant **Francesco del Giocondo**: hence ***La Gioconda*** in Italian and ***La Joconde*** in French.
- Leonardo never handed it over. He kept working on it for years and took it to **France**, where **Francis I** acquired it.
- It is painted on a **poplar** panel, not canvas.
- She has no visible **eyebrows** or eyelashes; they may have faded or been cleaned off.
- **Napoleon** hung it in his **bedroom** at the Tuileries.
- On **21 August 1911** an Italian handyman, **Vincenzo Peruggia**, who had worked at the Louvre, walked out with it under his smock. The poet **Guillaume Apollinaire** was arrested and **Picasso** questioned. It turned up in **Florence** in **1913**, and the theft made it the world's most famous painting.
- It was valued at **$100 million** for insurance before a US tour in **1962–63**, a Guinness record.
- It has been attacked with acid and a rock (both 1956), a teacup (2009), a **cake** (2022) and **soup** (2024), and sits behind bulletproof glass.

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_%281452-1519%29_-_The_Last_Supper_%281495-1498%29.jpg?width=480" data-wiki="The Last Supper (Leonardo)" data-q="The Last Supper Leonardo painting" alt="Leonardo, The Last Supper (1495–98), Santa Maria delle Grazie, Milan" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Leonardo, <em>The Last Supper</em> (1495–98), Santa Maria delle Grazie, Milan</figcaption></figure>

**The Last Supper**

- It is **not a true fresco**: Leonardo painted on dry plaster so he could work slowly, and it began **flaking** within his lifetime.
- In **1652** a **door** was cut through the wall, removing **Jesus's feet**.
- In **1943** an Allied bomb destroyed much of the refectory; the painting survived behind **sandbags**.
- A restoration took **21 years** (1978–1999). Visitors get about **15 minutes** in small groups.\*
- It shows the moment after Jesus says one of them will betray him. Vasari says Leonardo threatened to use the nagging **prior** of the monastery as the model for **Judas**.

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Lady_with_an_Ermine_-_Leonardo_da_Vinci_-_Google_Art_Project.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_-_Lady_with_an_Ermine_-_Google_Art_Project.jpg?width=480" data-wiki="Lady with an Ermine" data-q="Lady with an Ermine Leonardo painting" alt="Leonardo, Lady with an Ermine (c. 1489–91), Kraków" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Leonardo, <em>Lady with an Ermine</em> (c. 1489–91), Kraków</figcaption></figure>

**More Leonardo**

- *Lady with an Ermine* shows **Cecilia Gallerani**, mistress of **Ludovico Sforza** of Milan. The ermine is a pun on her name (Greek *galê*) and also Ludovico's emblem. The **Nazis** took it; it came back to Kraków, and **Poland** bought the whole Czartoryski collection in **2016**.
- Fewer than **20** paintings are firmly his. He wrote in **mirror script**, right to left, and was **left-handed**.
- ***Salvator Mundi***, sold for **$450.3 million** in **2017**, is the most expensive painting ever sold. Many experts doubt it is mostly by Leonardo, and it has not been shown in public since.
- **Bill Gates** bought Leonardo's notebook the ***Codex Leicester*** in **1994** for about **$30.8 million**.
- Vasari says he bought **caged birds** in the market just to set them free.
- He died at **Clos Lucé**, Amboise, in **1519**. The story that he died in the arms of **Francis I** is a legend.

## Michelangelo (1475–1564)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Michelangelo_-_Creation_of_Adam.jpg?width=480" data-wiki="The Creation of Adam" data-q="The Creation of Adam Michelangelo painting" alt="Michelangelo, The Creation of Adam (c. 1512), Sistine Chapel" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Michelangelo, <em>The Creation of Adam</em> (c. 1512), Sistine Chapel</figcaption></figure>

- He thought of himself as a **sculptor** and tried to get out of painting the **Sistine ceiling** (1508–12).
- He painted it **standing** on a scaffold he designed, head bent back, **not lying down**. He wrote a comic poem about his neck, his beard pointing to the sky and paint dripping on his face.
- In *The Creation of Adam*, the fingers of God and Adam **do not touch**. In **1990** a doctor pointed out that the shape around God, with the angels, looks like a **human brain**.
- In ***The Last Judgment***, the papal master of ceremonies **Biagio da Cesena**, who complained about the nudes, appears in hell as **Minos** with **donkey's ears** and a snake biting him. When Biagio protested, the pope is said to have replied that he had no power over hell.
- After Michelangelo died, **Daniele da Volterra** painted cloths over the nudes and was nicknamed "**Il Braghettone**", "the breeches-maker".
- Michelangelo painted his own face on the **flayed skin** held by **St Bartholomew** in the *Last Judgment*.
- He signed only **one** work, the **Pietà** in St Peter's, after hearing visitors credit it to another sculptor.
- His nose was broken in his teens by a punch from the sculptor **Pietro Torrigiano**.
- The **Libyan Sibyl**, like many of his women, was drawn from a **male** model.

## Raphael (1483–1520)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Raffael_058.jpg?width=480" data-wiki="The School of Athens" data-q="The School of Athens Raphael painting" alt="Raphael, The School of Athens (1509–11), Vatican" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Raphael, <em>The School of Athens</em> (1509–11), Vatican</figcaption></figure>

- In ***The School of Athens***, **Plato** is thought to have Leonardo's face, the brooding **Heraclitus** in front, added late, Michelangelo's, and **Euclid** the architect **Bramante**'s. Raphael put **himself** near the right edge, looking out at us.
- The two bored **cherubs** at the bottom of the ***Sistine Madonna*** are some of the most reproduced figures in art, on stamps, mugs and wrapping paper. The **Soviet army** took the painting in **1945** and returned it to Dresden in **1955**.
- According to Vasari he was born and died on **Good Friday**, and died on his **37th** birthday (6 April 1520), after a fever Vasari blamed on too much lovemaking.
- His last painting, ***The Transfiguration***, was set up above his body as he lay in state.
- He is buried in the **Pantheon** in Rome.
- In *La Fornarina*, his supposed mistress wears an armband with his **name** on it.

## Titian (c. 1490–1576)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Tiziano_-_Venere_di_Urbino_-_Google_Art_Project.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Titian_-_Venus_of_Urbino_-_Google_Art_Project.jpg?width=480" data-wiki="Venus of Urbino" data-q="Venus of Urbino Titian painting" alt="Titian, Venus of Urbino (1538), Uffizi" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Titian, <em>Venus of Urbino</em> (1538), Uffizi</figcaption></figure>

- **Mark Twain**, visiting the Uffizi, called the *Venus of Urbino* the "foulest, the vilest, the obscenest picture the world possesses". **Manet** based ***Olympia*** on it.
- A story goes that Emperor **Charles V** stooped to pick up Titian's dropped **brush**, an unheard-of honour.
- His ***Assumption*** for the **Frari** church in Venice made him famous in 1518; the friars were at first unsure about its boldness.
- In old age he painted partly with his **fingers**, according to his pupil Palma Giovane.
- He died in the **plague** of **1576**, but was buried in the Frari despite the rules for plague victims.
- "**Titian red**" is a name for auburn hair, after his women.

## Giorgione (c. 1477–1510)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Giorgione_019.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Giorgione_-_La_tempesta.jpg?width=480" data-wiki="The Tempest (Giorgione)" data-q="The Tempest Giorgione painting" alt="Giorgione, The Tempest (c. 1508), Accademia, Venice" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Giorgione, <em>The Tempest</em> (c. 1508), Accademia, Venice</figcaption></figure>

- Only about **six** paintings are agreed to be his. He died of **plague** at about 32.
- ***The Tempest*** has no agreed subject. **X-rays** show that the young man on the left was painted over a **bathing woman**.
- It is often called the first painting where **landscape and weather** are the real subject.
- Titian finished the landscape of his ***Sleeping Venus*** after his death.

## Tintoretto (1518–1594)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Jacopo_Tintoretto_-_The_Last_Supper_-_WGA22649.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Tintoretto_-_The_Last_Supper.jpg?width=480" data-wiki="The Last Supper (Tintoretto)" data-q="The Last Supper Tintoretto painting" alt="Tintoretto, The Last Supper (1592–94), San Giorgio Maggiore" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Tintoretto, <em>The Last Supper</em> (1592–94), San Giorgio Maggiore</figcaption></figure>

- "Tintoretto" means "**little dyer**": his father was a cloth dyer.
- Competing for a commission at the **Scuola di San Rocco**, he did not bring a sketch like the others; he had **secretly installed** a finished painting in the ceiling.
- His studio motto was said to be "the **drawing** of Michelangelo and the **colour** of Titian".
- His ***Paradise*** in the **Doge's Palace** is about **22 m** wide, one of the largest paintings on canvas.
- His daughter **Marietta** worked with him and is said to have dressed as a boy to go with him.
- His ***Last Supper*** turns the table **diagonally** into the room, unlike Leonardo's.

## Paolo Veronese (1528–1588)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/The_Wedding_at_Cana%2C_by_Paolo_Veronese%2C_from_C2RMF_retouched.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Paolo_Veronese_008.jpg?width=480" data-wiki="The Wedding at Cana" data-q="The Wedding at Cana Veronese painting" alt="Veronese, The Wedding at Cana (1563), Louvre" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Veronese, <em>The Wedding at Cana</em> (1563), Louvre</figcaption></figure>

- ***The Wedding at Cana***, about **6.8 m by 9.9 m**, is the **largest painting in the Louvre**, and it hangs **facing the Mona Lisa**.
- **Napoleon**'s troops cut it in **half** to take it from Venice to Paris in **1797**.
- Tradition says the musicians in the middle are portraits of **Titian**, **Tintoretto**, **Veronese** himself and **Jacopo Bassano**.\*
- In **1573** the **Inquisition** questioned him about a *Last Supper* full of dwarfs, drunken German soldiers, a dog and buffoons. Instead of changing it, he **renamed** it ***The Feast in the House of Levi***.

## Albrecht Dürer (1471–1528)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Albrecht_D%C3%BCrer_-_1500_self-portrait_%28High_resolution_and_detail%29.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Selbstportr%C3%A4t_im_Pelzrock.jpg?width=480" data-wiki="Self-Portrait (Dürer, Munich)" data-q="Self-Portrait Dürer painting" alt="Dürer, Self-Portrait (1500), Alte Pinakothek, Munich" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Dürer, <em>Self-Portrait</em> (1500), Alte Pinakothek, Munich</figcaption></figure>

- In his **1500** self-portrait he faces us head-on, a pose then kept for **Christ**.
- His "**AD**" monogram was a trademark. He took the engraver **Marcantonio Raimondi** to court in Venice for copying his prints, an early **copyright** case.
- His ***Rhinoceros*** woodcut (1515) was made **without seeing** the animal, from a sketch and a letter. The real rhino, sent to the Pope, drowned in a shipwreck. Dürer's version, with armour plates and a horn on its back, was copied in books for centuries.
- ***Melencolia I*** includes a **magic square** whose rows add up to 34; the bottom row shows **1514**, the year.
- The ***Young Hare*** has a **window** reflected in its eye.
- In **Brussels** in **1520** he saw the gold treasures sent from Mexico by **Cortés** and wrote that he had never seen anything that so delighted his heart.

## Hans Holbein the Younger (c. 1497–1543)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Hans_Holbein_the_Younger_-_The_Ambassadors_-_Google_Art_Project.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Hans_Holbein_the_Younger_-_The_Ambassadors_-_WGA11526.jpg?width=480" data-wiki="The Ambassadors (Holbein)" data-q="The Ambassadors Holbein painting" alt="Holbein, The Ambassadors (1533), National Gallery, London" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Holbein, <em>The Ambassadors</em> (1533), National Gallery, London</figcaption></figure>

- The smear across the floor of ***The Ambassadors*** is a stretched **skull**. It snaps into shape only when seen from the side, close to the wall: a trick called **anamorphosis**.
- There is a tiny **crucifix** half hidden behind the curtain at top left, and a **lute** with a broken string.
- The men are the French envoys **Jean de Dinteville** and **Georges de Selve**.
- **Henry VIII** agreed to marry **Anne of Cleves** partly after seeing Holbein's portrait of her, and was disappointed in person. The "**Flanders mare**" insult is probably a later story.
- His great mural of Henry VIII at **Whitehall Palace** burned in **1698**; we know it from copies and his drawing.
- He died in **London** in 1543, probably of **plague**.

## Pieter Bruegel the Elder (c. 1525–1569)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_%28Winter%29_-_Google_Art_Project.jpg?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_%28Winter%29_-_WGA3409.jpg?width=480" data-wiki="The Hunters in the Snow" data-q="The Hunters in the Snow Bruegel painting" alt="Bruegel, The Hunters in the Snow (1565), Vienna" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Bruegel, <em>The Hunters in the Snow</em> (1565), Vienna</figcaption></figure>

- ***The Hunters in the Snow*** appears in **Andrei Tarkovsky**'s film ***Solaris*** (1972).
- ***Netherlandish Proverbs*** shows about **100** proverbs at once, from "banging your head against a brick wall" to "big fish eat little fish".
- ***Children's Games*** shows about **80** games.
- His ***Tower of Babel*** is modelled on the **Colosseum** in Rome.
- *Landscape with the Fall of Icarus*, where Icarus is just two legs in the sea while a farmer ploughs on, inspired **W. H. Auden**'s poem "Musée des Beaux Arts". The Brussels painting is now thought to be a **copy**.
- He dropped the "h" from **Brueghel** in 1559; his sons **Pieter the Younger** and **Jan** ("**Velvet**" Brueghel) kept it.

## Giuseppe Arcimboldo (1526–1593)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/Vertumnus_%C3%A5rstidernas_gud_m%C3%A5lad_av_Giuseppe_Arcimboldo_1591_-_Skoklosters_slott_-_91503.tiff?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/Arcimboldo_Vertumnus.jpg?width=480" data-wiki="Vertumnus (painting)" data-q="Vertumnus Arcimboldo painting" alt="Arcimboldo, Vertumnus (c. 1591), Skokloster Castle" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>Arcimboldo, <em>Vertumnus</em> (c. 1591), Skokloster Castle</figcaption></figure>

- ***Vertumnus*** is a portrait of Emperor **Rudolf II** as the Roman god of the seasons, made of fruit, vegetables and flowers. Rudolf loved it.
- **Swedish** troops took it when they sacked **Prague** in **1648**; it is still in **Skokloster Castle**, Sweden.
- *The Librarian* is made of **books**. *The Vegetable Gardener* is a bowl of vegetables that becomes a face **upside down**.
- He also designed **costumes**, festivals and court entertainments for the Habsburgs.

## El Greco (1541–1614)

<figure class="art-fig"><img class="art-img" src="https://en.wikipedia.org/wiki/Special:FilePath/El_Greco_-_The_Burial_of_the_Count_of_Orgaz.JPG?width=480" data-alt="https://en.wikipedia.org/wiki/Special:FilePath/El_Greco_-_El_Entierro_del_Conde_de_Orgaz.JPG?width=480" data-wiki="The Burial of the Count of Orgaz" data-q="The Burial of the Count of Orgaz El Greco painting" alt="El Greco, The Burial of the Count of Orgaz (1586–88), Toledo" loading="lazy" referrerpolicy="no-referrer" onerror="artNext(this)"><figcaption>El Greco, <em>The Burial of the Count of Orgaz</em> (1586–88), Toledo</figcaption></figure>

- He was **Domenikos Theotokopoulos**, from **Crete**, and signed his paintings in **Greek** letters. "El Greco" means "the Greek".
- In ***The Burial of the Count of Orgaz***, the boy pointing in front is his son **Jorge Manuel**; the handkerchief in his pocket bears the boy's birth year, **1578**.
- He is said to have told Rome that Michelangelo was a good man who did not know how to paint, and offered to **repaint** *The Last Judgment*.
- **Philip II** rejected his *Martyrdom of St Maurice* for the Escorial.
- The theory that his long figures came from **astigmatism** is a myth.
- His *Opening of the Fifth Seal* helped inspire Picasso's *Les Demoiselles d'Avignon*.

## Sources

Vasari's *Lives of the Artists*, museum catalogues and general art histories. Details marked \* are from general knowledge and worth checking.
