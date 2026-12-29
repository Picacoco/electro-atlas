/* ELECTRO ATLAS DATA. Edit here.
   CITY  name: [lat, lon]
   ART   id|name|city|first year (about)|scene|start with|note
   Year with ? : first date not found, "on record by" that year (from the source that names them)
   LINK  from>to|weight 1-5|kind|source|why     kind: d = documented, p = same people, blank = editor's reading */
const CITY={"Southern California":[34.1,-117.4],"Colorado":[39.4,-105.2],"Bulgaria":[42.7,25.3],"North Wales":[53.2,-4.1],"Barnsley":[53.55,-1.5],"Belgrade":[44.8,20.5],"Italy":[43,12.4],"Bucharest":[44.4,26.1],"Birmingham":[52.5,-1.9],"Sweden":[59.6,15.5],"Serbia":[44.2,20.8],"Japan":[36.5,138],"Chile":[-35.5,-71.4],"Finland":[62.5,26],"Croatia":[45.6,16.4],"Australia":[-30,145],"Russia":[56,42],"France":[46.6,2.4],"Düsseldorf":[51.2,6.8],"Tokyo":[35.7,139.7],"London":[51.5,-.1],"Detroit":[42.3,-83],"Munich":[48.1,11.6],"Dayton":[39.8,-84.2],"New York":[40.7,-74],"Boston":[42.4,-71.1],"San Francisco":[37.8,-122.4],"Los Angeles":[34,-118.2],"Miami":[25.8,-80.2],"Dallas":[32.8,-96.8],"Seattle":[47.6,-122.3],"Leeds":[53.8,-1.5],"Manchester":[53.5,-2.2],"Cornwall":[50.2,-5.2],"Glasgow":[55.9,-4.3],"Dublin":[53.3,-6.3],"The Hague":[52.1,4.3],"Rotterdam":[51.9,4.5],"Frankfurt":[50.1,8.7],"Jena":[50.9,11.6],"Hamburg":[53.6,10],"Berlin":[52.5,13.4],"Grenoble":[45.2,5.7],"Lyon":[45.8,4.8],"Strasbourg":[48.6,7.8],"Geneva":[46.2,6.1],"Turku":[60.5,22.3],"Helsinki":[60.2,24.9],"Gothenburg":[57.7,12],"Reykjavik":[64.1,-21.9],"Madrid":[40.4,-3.7],"Terrassa":[41.6,2],"Lugo":[43,-7.55],"French Alps":[45.4,6.6],"Lithuania":[55.2,23.9],"Santander":[43.46,-3.8],"Puertollano":[38.7,-4.1],"Huelva":[37.3,-6.9],"Malta":[35.9,14.5],"Medellín":[6.2,-75.6],"Sydney":[-33.9,151.2],"Melbourne":[-37.8,145],"UK":[52.6,-1.6],"Milan":[45.5,9.2],"Washington DC":[38.9,-77],"Florida":[28.2,-81.8],"Germany":[51.3,9.6],"Bognor Regis":[50.8,-.7],"Barcelona":[41.4,2.2],"Granada":[37.2,-3.6],"Málaga":[36.7,-4.4],"Zaragoza":[41.65,-.9],"A Coruña":[43.4,-8.4],"Pamplona":[42.8,-1.6],"León":[42.6,-5.6],"Valencia":[39.5,-.4],"Toronto":[43.7,-79.4],"Vienna":[48.2,16.4],"Ljubljana":[46.1,14.5],"Netherlands":[52.4,5.4],"Cologne":[50.9,7],"Nantes":[47.2,-1.6],"Edinburgh":[55.95,-3.2],"Brighton":[50.8,-.1]};
const SCENE={roots:"Roots",ny:"New York and hip hop",west:"West Coast",south:"Miami bass and the South",detroit:"Detroit",uk:"UK and Ireland",nl:"Netherlands",de:"Germany and France",nordic:"Nordic",spain:"Spain",world:"Elsewhere"};
const SRC={p70:["SoundCloud: Proto 70","https://soundcloud.com/proto70"],ed3:["Discogs: Elektro Domésticos 3","https://www.discogs.com/release/3142954-Various-Alek-Stark-Presents-Elektro-Dom%C3%A9sticos-3"],dvol:["Discogs: Volsoc","https://www.discogs.com/artist/62616-Volsoc"],dman:["Discogs: Skizopolis","https://www.discogs.com/master/300541-MANASYt-Skizopolis"],dmdr:["Dominance Electricity: Mandroid interview","https://www.dominance-electricity.de/releases/dr031/bilder/interview/templeplate-en/Mandroid_Dominance_en.htm"],dgei:["Discogs: Geistform","https://www.discogs.com/artist/109958-Geistform"],wsig:["Word and Sound: Signal Type","https://wordandsound.net/release/156676-CE002-Various-Artists-Cultivated-Electronics-EP-002"],dsol:["Dominance Electricity: Solarni Sistem","https://dominanceelectricity.bandcamp.com/track/solarni-sistem"],fv1:["Discogs: False Vacuum","https://www.discogs.com/release/12570534-Heinrich-Mueller-False-Vacuum"],fv2:["Discogs: False Vacuum Vol 2","https://www.discogs.com/release/28269736-Heinrich-Mueller-False-Vacuum-Vol-2"],gs3:["Dominance Electricity: Global Surveyor Phase 3","https://dominanceelectricity.bandcamp.com/album/global-surveyor-phase-3"],gs4:["Dominance Electricity: Global Surveyor Phase 4","https://dominanceelectricity.bandcamp.com/album/global-surveyor-phase-4"],wiki:["Wikipedia: Electro","https://en.wikipedia.org/wiki/Electro_(music)"],techno:["Wikipedia: Techno","https://en.wikipedia.org/wiki/Techno"],wdrex:["Wikipedia: Drexciya","https://en.wikipedia.org/wiki/Drexciya"],rev:["Reverb: history of electro","https://reverb.com/news/a-not-so-brief-history-of-electro"],revd:["Reverb: Detroit techno city","https://reverb.com/news/how-a-diy-spirit-built-detroit-techno-city"],xlr:["XLR8R: Electro Everlasting","https://xlr8r.com/?p=5018"],ins:["Insomniac","https://www.insomniac.com/?p=11506"],metro:["Detroit Metro Times","https://www.metrotimes.com/arts/music-of-the-future-2172428/"],mix:["Mixmag: rise of electro","https://mixmag.net/feature/the-rise-and-rise-of-electro"],mix20:["Mixmag: 20 pre-00s tracks","https://mixmag.net/feature/the-20-best-pre-00s-electro-tracks"],mixaz:["Mixmag: A-Z of techno","https://mixmag.net/feature/things-you-need-to-know-techno"],hou:["Houston Chronicle","https://www.pressreader.com/usa/houston-chronicle-sunday/20220626/282686165908458"],jun:["Juno: Bass Invaders","https://www.juno.co.uk/reviews/2013/04/29/bass-invaders-the-next-wave-of-electro"],jun15:["Juno: Electro in 2015","https://www.juno.co.uk/junodaily/2015/04/24/separate-mind-state-of-the-nation-electro-in-2015"],junbd:["Juno: Boris Divider review","https://www.juno.co.uk/reviews/2014/05/13/boris-divider-deflectoratractor/"],ss:["Sound Shelter","https://www.soundshelter.net/blog/artists-like-drexciya"],rn:["The Ransom Note","https://www.theransomnote.com/?p=30841"],nts:["NTS: Anthony Rother","https://www.nts.live/artists/12323-anthony-rother"],ntsbd:["NTS: Boris Divider","https://www.nts.live/artists/54623-boris-divider"],msbd:["Boris Divider biography","https://myspace.com/borisdivider/bio"],o909:["909originals","https://909originals.com/2021/02/15/check-out-this-playlist-inspired-by-anthony-rothers-electro-breakdance-memories/"],rbma:["Red Bull Music Academy: I-F","https://www.redbullmusicacademy.com/lectures/i-f-body-language"],wlego:["Wikipedia, older version: Legowelt","https://ipfs.aleph.im/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco/wiki/Legowelt.html"],igl:["Igloo Magazine","https://igloomag.com/reviews/client-03-sense-combiner-cultivated-electronics"],qlego:["Qobuz: Legowelt","https://www.qobuz.com/be-nl/interpreter/legowelt/24190"],lfm:["Last.fm: Luke Eargoggle","https://www.last.fm/music/Luke+Eargoggle"],lfmd:["Last.fm: DynArec","https://www.last.fm/music/DynArec"],ed2:["Elektro Domésticos 2","https://alekstark.bandcamp.com/album/alek-stark-presents-elektro-domesticos-2"],dgd:["Discogs: Gerald Donald","https://www.discogs.com/artist/202454-Gerald-Donald"],djs:["Discogs: James Stinson","https://www.discogs.com/artist/202453-James-Stinson"],dat:["Discogs: Abstract Thought","https://www.discogs.com/artist/91970-Abstract-Thought"],dnr:["Discogs: NRSB-11","https://www.discogs.com/artist/2636267-NRSB-11"],dge:["Discogs: Gedankenexperiment","https://www.discogs.com/artist/2085206-Gedankenexperiment"],dcf:["Discogs: Cisco Ferreira","https://www.discogs.com/artist/14888-Cisco-Ferreira"],dkt:["Discogs: Keith Tucker","https://www.discogs.com/artist/8204-Keith-Tucker"],dax:["Discogs: Aux 88","https://www.discogs.com/artist/786-Aux-88"],raax:["RA: Aux 88","https://ra.co/dj/aux88"],dlc:["Discogs: Little Computer People","https://www.discogs.com/artist/4862-Little-Computer-People"],dlp:["Discogs: Lukas Pettersson","https://www.discogs.com/artist/699100-Lukas-Pettersson"],dam:["Discogs: Adam Lee Miller","https://www.discogs.com/artist/31608-Adam-Lee-Miller"],wlc:["Wikipedia: Le Car","https://en.wikipedia.org/wiki/Le_Car_(band)"],drl:["Drexciya Research Lab","http://drexciyaresearchlab.blogspot.com/2018/10/discography-2018.html"],finb:["Qobuz: Carl Finlow","https://www.qobuz.com/gb-en/interpreter/carl-finlow/597961"],wja:["Wikipedia: Juan Atkins","https://en.wikipedia.org/wiki/Juan_Atkins"],jj:["AllMusic: Jamie Jupitor","https://www.allmusic.com/artist/jamie-jupitor-mn0001349510"],exi:["El Garaje de Frank: The Exaltics","https://elgarajedefrank.es/en/interview-the-exaltics/"],was:["Word and Sound: The Exaltics","https://wordandsound.net/release/148135-SOM54-Das-Heise-Experiment-10-Years-Anniversary"],wdmx:["Wikipedia: DMX Krew","https://en.wikipedia.org/wiki/DMX_Krew"],wif:["Wikipedia: I-F","https://en.wikipedia.org/wiki/I-F"],ama:["AllMusic: The Advent","https://www.allmusic.com/artist/mn0000035093"],ed1:["Discogs: Elektro Domésticos, 1998","https://www.discogs.com/release/154674-Various-Elektro-Dom%C3%A9sticos"],dkoa:["Discogs: Koa","https://www.discogs.com/artist/205034-Koa"],dah:["Discogs: Annie Hall","https://www.discogs.com/artist/857504-Annie-Hall"],peew:["Tecno Pop Dance Disco: Uni-Mate","https://tecnopopymasaragon.blogspot.com/2013/08/uni-mate-ineditos-1999-2005.html"],mars:["Mars Frequency Records","https://marsfrequency.com/"],dbd:["Discogs: Boris Divider","https://www.discogs.com/artist/48555-Boris-Divider"],mic:["Microm Records","https://micromrecords.bandcamp.com/album/mecanizados-colomer-trabajos-de-precisi-n"],asp:["Aspecto Humano: Cuentos Futuros","https://aspectohumano.bandcamp.com/album/ah013-various-cuentos-futuros"],fast:["Fast 01, Melting Pot","https://www.meltingpot-records.net/producto/substrate-foundation-fast-01/"],d91:["Distrito 91 catalogue","https://distrito91.bandcamp.com/music"],eyr:["Electrónica & Roll: Fabio Vinuesa","http://www.electronicaandroll.com/2021/12/fabio-vinuesa-auto-programacion-electro.html"],omb:["Ombra Festival 2025","https://ombrafestival.com/artistes-2025-final/"],rads:["RA: Dani Surco","https://ra.co/dj/danisurco/past-events"],waf:["Word and Sound: KafkaCtrl","https://wordandsound.net/release/149450-D91009-KafkaCtrl-The-Lost-Intruder"],cs:["Contacto Sintético: Spanish producers thread","https://contactosintetico.foroactivo.com/t112-cuantos-producteros-de-electro-hay-en-espana"],csh:["Contacto Sintético: Alek Stark post","https://contactosintetico.foroactivo.com/t283-alek-stark-pre-highway-to-disko-picture-disc"],chain:["Chain D.L.K.: Dark Vektor interview","https://www.chaindlk.com/interviews/dark-vektor/"],en83:["EN83: Electro en España","https://www.en83music.com/electro-en-espana"],hisp:["Hispasonic forum thread","https://www.hispasonic.com/foros/electro/278861"],phinn:["pHinnWeb: Bass Junkie interview","http://phinnweb.org/5HT/interviews/bassjunkie/"],tbd:["Technobass: The Dexorcist","https://technobass.substack.com/p/the-dexorcist"],ukf:["Jackal & Hyde biography","https://www.ukfestivalguides.com/artists/jackal-and-hyde/"],mnt:["Miami New Times: Exzakt","https://www.miaminewtimes.com/music/back-to-school-6347010/"],iv:["Wikipedia: Imatran Voima","https://en.wikipedia.org/wiki/Imatran_Voima_(band)"],igd:["Igloo: Dominance Electricity","https://igloomag.com/profiles/dominance-electricity-energy-of-bass-and-beat-label-profile"],ntspb:["NTS: Paul Blackford","https://www.nts.live/artists/24996-paul-blackford"],coda:["Transparent Sound biography","https://codamusic.me/artists/transparent-sound"],lfso:["Last.fm: Scape One","https://www.last.fm/music/Scape+One/Remix+Non+Stop"],bw:["Wikipedia: Bochum Welt","https://en.wikipedia.org/wiki/Bochum_Welt"],ntsu:["NTS: Univac","https://www.nts.live/artists/47756-univac"],lfdv:["Last.fm: Dark Vektor","https://www.last.fm/music/Dark+Vektor"],und:["Igloo: Undancel","https://igloomag.com/profiles/undancel-records-machined-in-malaga"],bcj:["Bandcamp Daily, July 2026","https://daily.bandcamp.com/best-electronic/the-best-electronic-music-on-bandcamp-july-2026"],mag:["Magnetic: best electro tracks","https://magneticmag.com/2026/12/the-best-electro-tracks-of-all-time/"],hag:["IamExpat: The Hague","https://www.iamexpat.nl/lifestyle/lifestyle-news/how-electronic-music-put-hague-world-map"],pod:["RA Podcast 976","https://podcastrex.com/shows/ra-podcast/ra976-sansibar"]};
const ART=`kraftwerk|Kraftwerk|Düsseldorf|1970|roots|Numbers|The source. Trans-Europe Express and Numbers supplied the melody and the beat that Planet Rock rebuilt.
ymo|Yellow Magic Orchestra|Tokyo|1978|roots|Riot in Lagos (Ryuichi Sakamoto)|Among the first groups to build records around the TR-808. Sakamoto's 1980 solo track already sounds like electro.
numan|Gary Numan|London|1979|roots|Cars|Cold synth lines that crossed over to American radio and breakers.
pfunk|Parliament-Funkadelic|Detroit|1970|roots|Flash Light|Bernie Worrell's synth bass and the Mothership: the funk half of the equation.
moroder|Giorgio Moroder|Munich|1975|roots|I Feel Love (Donna Summer)|Sequenced disco, and the parent of the Italo strand in Dutch electro.
zapp|Zapp|Dayton|1980|roots|More Bounce to the Ounce|Talkbox and slow, heavy synth funk.
flash|Grandmaster Flash & the Furious Five|New York|1979|ny|Scorpio|Scorpio put the vocoder over a drum machine for breakers.
bambaataa|Afrika Bambaataa & Soulsonic Force|New York|1982|ny|Planet Rock|The big bang: Kraftwerk's ideas, an 808 and the Bronx.
baker|Arthur Baker & John Robie|New York|1982|ny|Planet Patrol, Play at Your Own Risk|The producers behind Planet Rock and Planet Patrol.
manparrish|Man Parrish|New York|1982|ny|Hip Hop, Be Bop (Don't Stop)|Downtown studio craft turned into a breakdance staple.
warp9|Warp 9|New York|1982|ny|Nunk|Space-age electro funk by producers Lotti Golden and Richard Scher.
jonzun|The Jonzun Crew|Boston|1982|ny|Pack Jam|Boston's answer to Planet Rock, full of vocoder.
whodini|Whodini|New York|1982|ny|Magic's Wand|Rap songs built on early electro backing.
newcleus|Newcleus|New York|1983|ny|Computer Age (Push the Button)|Brooklyn family band. Jam On It is the cartoon side, Computer Age the dark one.
hashim|Hashim|New York|1983|ny|Al-Naafiysh (The Soul)|Jerry Calliste Jr.'s stripped classic for Cutting Records.
herbie|Herbie Hancock|New York|1983|ny|Rockit|Jazz royalty meets the turntable and takes electro to MTV.
artofnoise|Art of Noise|London|1983|uk|Beat Box|Sampler collage that breakers adopted at once.
twilight22|Twilight 22|San Francisco|1983|west|Electric Kingdom|Bay Area electro with an Arabic-tinged lead line.
mantronix|Mantronix|New York|1985|ny|Bassline|Kurtis Mantronik's edits pushed 808 programming into new detail.
unclejamm|Uncle Jamm's Army|Los Angeles|1983|west|Dial-A-Freak|The party crew that made electro the sound of Los Angeles.
egyptian|Egyptian Lover|Los Angeles|1984|west|Egypt, Egypt|The 808 virtuoso, and still performing on one.
wreckin|World Class Wreckin' Cru|Los Angeles|1984|west|Surgery|Dr. Dre and Yella before N.W.A.
arabian|Arabian Prince|Los Angeles|1984|west|Strange Life|Electro producer first, N.W.A. founder second.
unknowndj|The Unknown DJ|Los Angeles|1984|west|808 Beats|Ran Techno Hop Records.
mcade|MC A.D.E.|Miami|1985|south|Bass Rock Express|The Kraftwerk train arrives in Florida with more low end.
freestyle|Freestyle|Miami|1985|south|Don't Stop the Rock|Vocoder electro that never left the dancefloor.
livecrew|2 Live Crew|Miami|1985|south|Throw the D|The rude, commercial face of Miami bass.
maggotron|Maggotron|Miami|1985|south|Welcome to the Planet of Bass|James McCauley's P-Funk mythology for car stereos.
dynamix|Dynamix II|Miami|1987|south|Just Give the DJ a Break|The bridge between 80s bass and 90s electro.
sharevari|A Number of Names|Detroit|1981|detroit|Sharevari|Detroit's high-school party scene on record.
cybotron|Cybotron|Detroit|1981|detroit|Clear|Juan Atkins (1962-2026) and Rick Davis. Detroit electro begins here.
model500|Model 500|Detroit|1985|detroit|Night Drive (Thru-Babylon)|Juan Atkins (1962-2026) alone, between electro and the new word techno.
ur|Underground Resistance|Detroit|1990|detroit|The Final Frontier|Label, band and attitude. Drexciya's first home.
drexciya|Drexciya|Detroit|1992|detroit|Wavejumper|James Stinson and Gerald Donald, and an underwater myth that reshaped the genre.
aux88|AUX 88|Detroit|1993|detroit|My A.U.X. Mind|Tommy Hamilton and Keith Tucker, flagship of Direct Beat.
elecktroids|Elecktroids|Detroit|1995|detroit|Future Tone|Stinson and Donald's open letter to Kraftwerk, on Warp.
doppler|Dopplereffekt|Detroit|1995|detroit|Scientist|Gerald Donald's cold, clinical project.
ectomorph|Ectomorph|Detroit|1995|detroit|Subsonic Vibrations|Started by Brendan M. Gillen with Gerald Donald.
dijital|DJ Di'jital|Detroit|1996|detroit||Direct Beat regular with a hard, fast touch.
ultradyne|Ultradyne|Detroit|1996|detroit|Antartica (album)|The other outward-bound Detroit duo of the 90s.
lecar|Le Car|Detroit|1996|detroit|Auto-Biographical (album)|Miniature electro-pop by Ian Clark and Adam Lee Miller.
adult|ADULT.|Detroit|1998|detroit|Hand to Phone|Adam Lee Miller again, with Nicola Kuperus: electro as post-punk.
die|Detroit In Effect|Detroit|1996|detroit||D.I.E., where electro meets ghettotech.
godfather|DJ Godfather|Detroit|1993|detroit||Twilight 76 and Databass. Ghettotech at full speed.
transllusion|Transllusion|Detroit|2001|detroit|The Opening of the Cerebral Gate (album)|One of James Stinson's late solo storms.
topp|The Other People Place|Detroit|2001|detroit|It's Your Love|Stinson at his warmest.
arpanet|Arpanet|Detroit|2002|detroit|Wireless Internet (album)|Gerald Donald on networks and communication.
stingray|DJ Stingray 313|Detroit|2007|detroit|Aqua Team (EP)|Sherard Ingram, Drexciya's tour DJ, carrying the torch.
gosub|Gosub|Miami|2000|south|Watchers from the Black Universe (album)|Shad T. Scott's emotive electro.
erp|E.R.P. / Convextion|Dallas|2004|south|Vox Automaton|Gerard Hanson: deep, melodic, patient.
cygnus|Cygnus|Dallas|2010|south|Radical User Interfaces (album)|Phillip Washington's playful machine funk.
r214|214|Seattle|2008|world|North Cascades (album)|Pacific Northwest electro by Chris Roman.
octagon|The Octagon Man|London|1989|uk|The Exciting World Of... (album)|J. Saul Kane, also known as Depth Charge.
lfo|LFO|Leeds|1990|uk|LFO|Bleep techno made by former breakers.
autechre|Autechre|Manchester|1991|uk|Cavity Job|Electro kids who took the rhythms apart.
aphex|Aphex Twin / Rephlex|Cornwall|1991|uk|Polynomial-C|His label Rephlex released Drexciya, DMX Krew and Dopplereffekt.
dmxkrew|DMX Krew|London|1995|uk|You Can't Hide Your Love|Ed Upton, founder of Breakin' Records.
jedi|Jedi Knights|London|1995|uk|New School Science (album)|Tom Middleton and Mark Pritchard's electro funk alias.
tls|Two Lone Swordsmen|London|1996|uk|Tiny Reminders (album)|Andrew Weatherall with Keith Tenniswood.
parker|Andrea Parker|London|1996|uk|The Rocking Chair|Dark low-end electro, and a respected DJ-Kicks mix.
finlow|Carl Finlow|Leeds|1997|uk|Klystron (album)|Precision electro under many names. Born in Liverpool.
radioactive|Radioactive Man|London|2001|uk|Uranium|Keith Tenniswood on his own.
sync24|Sync 24|London|2005|uk|Comfortable Void (album)|Phil Bolland, who runs Cultivated Electronics.
plant43|Plant43|London|2006|uk|Scars of Intransigence (album)|Emile Facey's melodic, wide-screen electro.
galaxian|Galaxian|Glasgow|2011|uk|Blowback (EP)|Mark Kastner's furious, political electro.
defekt|DeFeKT|Dublin|2010|uk||Matt Flanagan's acid-edged hardware tracks.
client03|Client_03|UK|2019|uk|Testbed_Assembly|Anonymous, "neither human nor machine".
unitmoebius|Unit Moebius|The Hague|1992|nl||The squat-party group at the root of Bunker Records.
if|I-F|The Hague|1994|nl|Space Invaders Are Smoking Grass|Viewlexx, Mixed Up in the Hague, and the Italo revival.
legowelt|Legowelt|The Hague|1998|nl|Disco Rout|Danny Wolfers and his dozens of aliases.
overdose|DJ Overdose|The Hague|2000|nl||Jeroen Warmenhoven, raw Hague electro with hip hop bones.
versalife|Versalife|Rotterdam|2009|nl|Vantage Point (album)|Boris Bunnik's deep electro name.
animistic|Animistic Beliefs|Rotterdam|2017|nl||Live hardware electro from the newer Rotterdam scene.
rother|Anthony Rother|Frankfurt|1997|de|Sex with the Machines|The great German heir to Kraftwerk. Ran Psi49net and Datapunk.
exaltics|The Exaltics|Jena|2006|de|The Truth 2008-2013 (compilation)|Robert Witschakowski, co-founder of Solar One Music.
hauff|Helena Hauff|Hamburg|2013|de|Actio Reactio|The DJ who brought raw electro back to the big stages.
objekt|Objekt|Berlin|2011|de|Ganzfeld|Electro rebuilt with bass-music engineering.
privacy|Privacy|Berlin|2014|de|U Can Tell|Lean, sharp Berlin electro.
hacker|Miss Kittin & The Hacker|Grenoble|1998|de|Frank Sinatra|Where electro turned into electroclash.
umwelt|Umwelt|Lyon|2000|de|Days of Dissent (album)|Rave darkness. Runs New Flesh and Rave Or Die.
dynarec|DynArec|Strasbourg|2003|de|User Input (album)|Playful, Drexciya-minded French electro.
velcro|Mr Velcro Fastener|Turku|1999|nordic|Lucky Bastards Living Up North (album)|Finland's electro ambassadors.
luke|Luke Eargoggle|Gothenburg|2000|nordic||Sweden's key electro figure.
blastromen|Blastromen|Helsinki|2005|nordic|Human Beyond (album)|Cinematic vocoder electro.
morphology|Morphology|Helsinki|2009|nordic|Traveller (album)|Matti Turunen and Michael Diekmann.
volruptus|Volruptus|Reykjavik|2016|nordic||Alien humour and fast acid electro from Iceland.
sansibar|Sansibar|Helsinki|2018|nordic||Sunny Seppä, one of the producers who opened electro to trance.
divider|Boris Divider|Madrid|1999|spain|Network Society|Dark, minimal, and head of Drivecom.
alekstark|Alek Stark|Madrid|1998|spain|Mi Forma de Latir (as Khosmaker)|Also Khosmaker, Elektrosher and Afterfuture. Behind Elektro Domésticos, the Headspin sub-label and Fundamental Records.
darkvektor|Dark Vektor|Terrassa|2000|spain|Contactados|Ivan Arnau, a mainstay of electro sung and spoken in Spanish and Catalan. First releases in 2000.
negocius|Negocius Man|Madrid|2010|spain|Dr. Jink|Roberto Rey, who runs Microm Records. Active since 2000, first official track in 2010.
annie|Annie Hall|Madrid|2006|spain|Practical Optimism (EP)|Between electro and IDM. From Madrid, later based by the Detroit border.
filmmaker|Filmmaker|Medellín|2017|world||Prolific Colombian producer of grim, lo-fi electro.
jensen|Jensen Interceptor|Sydney|2013|world|Natural Control (with Assembler Code)|Club-weight electro with ghettotech speed.
reptant|Reptant|Melbourne|2018|world|Lizard Theme|Reptilian acid electro, played live.
soundsynthesis|Sound Synthesis|Malta|2018|world||Melodic, classic-minded electro from Malta.
hermeth|Hermeth|Geneva|2019|world||Electro, ghettotech and breaks from Switzerland.
kano|Kano|Milan|1980|roots|I'm Ready|Italian disco with a vocoder, loved by New York breakers.
packman|The Packman|New York|1982|ny|I'm the Packman (Eat Everything I Can)|Arcade-fever electro, and the opener of Street Sounds Electro 1.
extrat|Extra T's|New York|1982|ny|E.T. Boogie|Film craze turned into a breaker's tune.
brunson|Tyrone Brunson|Washington DC|1982|ny|The Smurf|Bass player's instrumental that named a dance.
mclaren|Malcolm McLaren|London|1982|uk|Buffalo Gals|The ex-Sex Pistols manager, with producer Trevor Horn, brings scratching to British television.
captrock|Captain Rock|New York|1983|ny|Cosmic Blast|Space raps over hard drum machines.
shannon|Shannon|New York|1983|ny|Let the Music Play|The record that turned electro towards freestyle.
freeez|Freeez|London|1983|uk|I.O.U.|A British jazz-funk band taken to New York by Arthur Baker.
prettytony|Pretty Tony|Miami|1983|south|Fix It in the Mix|Tony Butler, the producer behind Freestyle and much of early Miami.
glove|Chris "The Glove" Taylor|Los Angeles|1984|west|Reckless|Made with Dave Storrs and Ice-T for the breakdance film era.
knights|Knights of the Turntables|Los Angeles|1984|west|Techno Scratch|Turntable electro, heard in Britain on Street Sounds Electro 5.
hardcastle|Paul Hardcastle|London|1984|uk|Rain Forest|British electro that crossed over to American radio.
wilson|Greg Wilson / UK Electro|Manchester|1984|uk|Street Sounds UK Electro (compilation)|The Manchester DJ behind nearly every track on the first British electro album.
soundofmind|Sound of Mind|Detroit|1987|detroit||Erik Travis, one of the few Detroit electro names of the late 80s.
debonaire|Debonaire|Miami|1987|south||Claudio Barrella, part of the early Dynamix II story.
suburban|Suburban Knight|Detroit|1990|detroit|The Art of Stalking|James Pennington, a dark voice inside Underground Resistance.
wildplanet|Wild Planet|UK|1992|uk||Simon Hartley, who began on Warp Records.
scan7|Scan 7|Detroit|1993|detroit||Masked crew led by Trackmasta Lou.
rude66|Rude 66|The Hague|1993|nl||From noise and EBM to Bunker Records.
transparent|Transparent Sound|Bognor Regis|1994|uk|No Call from New York|Orson Bramley and Martin Brown, one of Britain's longest-running electro acts.
bochum|Bochum Welt|Milan|1994|world|Scharlach Eingang|Gianluigi Di Costanzo, once rumoured to be Aphex Twin.
advent|The Advent|London|1994|uk|Elektronically Minded (EP)|Cisco Ferreira, at first with Colin McBean (Mr. G). Equally at home in techno and electro.
simulant|Simulant|UK|1995|uk|Optimal Flow|Cult 90s name on the Scopex label.
landstrumm|Neil Landstrumm|Edinburgh|1995|uk||Rough Scottish techno raised on Street Sounds tapes.
electronome|Electronome|The Hague|1995|nl|Een Drumcomputer En Een Synthesizer|A drum machine and a synthesiser, as the title says.
soulodd|Soul Oddity / Phoenecia|Miami|1995|south|Tone Capsule (album)|Bass music bent into abstract electronics.
djclarke|Dave Clarke|Brighton|1996|uk|X-Mix: Electro Boogie (mix)|His Electro Boogie mixes taught techno crowds the genre.
willweb|Will Web|Detroit|1996|detroit||Direct Beat artist.
posatronix|Posatronix|Detroit|1996|detroit||Direct Beat artist.
pametex|Pametex|The Hague|1996|nl|Confectionmen|Minimalist Hague electro by Melvin White.
assault|DJ Assault|Detroit|1996|detroit|Ass-N-Titties|Ghettotech's best-known name.
optic|Optic Nerve|Detroit|1997|detroit|At Twilight|Keith Tucker's deeper solo project.
bassjunkie|Bass Junkie|London|1997|uk|Human Error|Phil Klein, the British keeper of Miami bass. Ran Battle Trax.
urbantribe|Urban Tribe|Detroit|1998|detroit|The Collapse of Modern Culture (album)|Sherard Ingram before DJ Stingray.
jackal|Jackal & Hyde|Florida|1998|south|Get Down to My Technique|Scott Weiser and Todd Walker's hard "electrocore".
dexorcist|The Dexorcist|London|1998|uk|Night Train (EP)|Simon Brown, co-founder of Control Tower.
zyklus|Der Zyklus|Detroit|1998|detroit||Gerald Donald closer to early Juan Atkins.
decal|Decal|Dublin|1998|uk||Ireland's early electro outlier.
solvent|Solvent|Toronto|1998|world|My Radio|Jason Amm's melodic synth electro. Co-ran Suction Records.
lowfish|Lowfish|Toronto|1998|world||Gregory de Rocher, the other half of Suction.
scapeone|Scape One|UK|1998|uk|Former Self (EP)|Kurt Baggaley, from the south of England.
japtel|Japanese Telecom|Detroit|1999|detroit||Gerald Donald in a playful mood.
tyrell|Alden Tyrell|Netherlands|1999|nl|Love Explosion|Italo-minded producer and Clone's mastering engineer.
ibm|I.B.M. (Industrial Bass Machine)|Florida|1999|south||Bass Junkie and Scott Weiser together.
imatran|Imatran Voima|Helsinki|2000|nordic|Welfare State of Mind (album)|Perttu Häkkinen and Jaakko Kestilä, Finnish Miami bass with a wink.
exzakt|Exzakt|Florida|2000|south|Musik Is the Drug|Larry McCormick, head of Monotone.
orgue|Orgue Electronique|The Hague|2000|nl||Frequent partner of Legowelt.
dexter|Dexter|Netherlands|2000|nl|I Don't Care|Remy Verheijen, of the Klakson label.
zeta|Zeta Reticula|Ljubljana|2000|world||Techno DJ Umek's electro alias.
posthuman|Posthuman|London|2000|uk|Gang of 404 (album)|Duo whose 2026 album dives into Detroit and UK electro.
labrat|Lab Rat XL|Detroit|2003|detroit|Mice or Cyborg (album)|The last chapter of James Stinson's work.
abstract|Abstract Thought|Detroit|2002|detroit|Hypothetical Situations|Stinson and Donald under another name, on The Advent's label Kombination Research.
secretfreq|Secret Frequency Crew|Miami|2002|south|Forest of the Echo Downs (album)|Miami electro at half-light.
microthol|Microthol|Vienna|2003|world||Viennese duo on the TRUST label.
djglow|DJ Glow|Vienna|2000|world||Runs TRUST.
blackford|Paul Blackford|London|2003|uk|1991|Fast bass from Surrey. Set up Militant Science.
dbs|Dynamik Bass System|Germany|2004|de|Don't Stop, Compute|Thomas Werner, vocoder purist.
sbassship|Sbassship|Germany|2004?|de||Matthias Weisse, head of Dominance Electricity.
dagobert|Dagobert|Germany|1998|de|Cydonia Region Jam|Launched the Global Surveyor series with Prime Dominance.
alpha606|Alpha 606|Miami|2005|south||Armando Martinez links electro with Cuban rhythm.
gehm|Andreas Gehm|Cologne|2008|de||Acid and electro producer who died in 2016.
novamen|Novamen|The Hague|2009?|nl||Punk-funk electro from the Hague scene.
cosmicforce|Cosmic Force|Netherlands|2009?|nl||Clone and Rotterdam electro.
clatterbox|Clatterbox|UK|2009?|uk|Desolate Void|David Kempston.
univac|Univac|Barcelona|2010|spain|Radiation (EP)|Rafael M. Espinosa, also Geistform, from Rubí. First EP on Bunker.
sbles|Sbles3plex|Terrassa|2000|spain||Ivan Arnau with David Farell. Three records on Djax-Up-Beats.
downrocks|Downrocks / Kapi|Barcelona|1998|spain|Sounds of the Street|Kapi, b-boy and graffiti writer. On the first Elektro Domésticos, then as Downrocks from 2006. Founded Beathazard.
splitdj|Split DJ|Barcelona|1998|spain|Impulso de Electrón|From the late 80s Barcelona hip hop scene and the Electronautas collective.
sdf|Spectrums Data Forces|Granada|2009?|spain|Ten Years On|C-System's electro project.
unimate|Uni-Mate|Zaragoza|2005|spain|Uni-Mate's Connection|Zaragoza crew of producers, DJs and b-boys led by Peewee 808. 808s, vocoders and Miami bass.
djhash|DJ Hash|Zaragoza|2010|spain|Chrome Position|First record in 2010. Also works with Uni-Mate.
replicante|Replicante Norman|Barcelona|2010?|spain|Estado Adverso|Listed with Barcelona by one source, between Valencia and Madrid by another.
synthalien|Synth Alien|Lugo|2010?|spain|Dancing to the Beat|The Galician strand.
boddika|Boddika|London|2010|uk||Drum & bass producer turned electro.
vc118a|VC-118A|Netherlands|2010|nl|International Airlines (album)|Samuel van Dijk.
maelstrom|Maelstrom|Nantes|2012|de||French producer moving between rave and electro.
assembler|Assembler Code|Sydney|2014|world|Natural Control (with Jensen Interceptor)|Jensen Interceptor's regular partner.
cosmic|Robert Cosmic|Madrid|2010|spain|Viajeros|From Cantabria, based in Madrid. Runs Mars Frequency Records since 2010.
zenobi|Zenobite / The Zenobi3|Madrid|2012?|spain||Part of Madrid's sci-fi line.
allumynd|Allumynd|Madrid|2025?|spain|eXistenZ (album)|Linked to Madrid and Navarra. Album on Distrito 91.
aquatrax|DJ Aquatraxx|Madrid|2021|spain|Virtual Sci-Fi (EP)|Second release on Distrito 91. Robotic and acid.
cyberdom|Cyberdom|Barcelona|2026?|spain||Barcelona electro.
gravedad|Gravedad Cinética|Barcelona|2024?|spain|Sunrise|Barcelona electro.
raphlex|Raphlex|Málaga|2024?|spain||Founder of Undancel.
geon|Geon|Málaga|2012?|spain||Málaga electro.
calagad|Calagad 13|Granada|2011?|spain||Granada electro.
korrupted|Korrupted Brothers|Pamplona|2012?|spain||From the Dialecto Periférico circle.
vema|Vema Diodes|Pamplona|2025?|spain||From Cornellà, now tied to Pamplona.
komatssu|Komatssu|Pamplona|2026?|spain||On Undancel's third record.
lefrenk|Lefrenk|A Coruña|2026?|spain||Around the Fanzine Project, and on Undancel.
robotcity|Robot City|A Coruña|2026?|spain||Around the Fanzine Project.
electrogena|DJ Electrogena|León|2026?|spain||León's entry on the map.
wavelet|Wavelet|Valencia|2026?|spain||Valencia's entry on the map.
jarre|Jean-Michel Jarre|Lyon|1976|roots|Oxygène, Part 4|Not electro, but the first synthesiser record many European producers heard.
wunsch|Christian Wünsch / Metal Artefakt|Madrid?|1998|spain|Vacuum|On the first Elektro Domésticos, before turning to techno.
masa|M.A.S.A.|Santander|2000|spain||Christian Wünsch with Ángel de Castro. One 2000 record, still remembered.
koa|KOA / Kenoby|Barcelona|1998|spain|Terminus 79|Making electro rap at home since 1987. Co-founded Underrap with Kapi and Roc 1.
sace2|Sace 2|Madrid?|1998|spain|Alegoric|On the first Elektro Domésticos.
seek|Seek 2012|Terrassa|2009?|spain||Another Ivan Arnau project.
neonwerk|Moockie / Neonwerk|Barcelona|1998|spain|Beat It!|DJ and visual artist of French and Guadeloupean background, based in Barcelona.
meka|M.E.K.A.|Puertollano|2010?|spain|Superdroid|La Mancha's entry on the map.
nfecto|N-Fecto|Huelva|1998|spain|B-Boys (mini-album)|Side project of the hip hop group Punto Final.
spanishrobots|Spanish Robots|Madrid?|2010?|spain||On Elektro Domésticos 2.
groof|Groof|Madrid?|2010?|spain|Nightlife|Worked with Alek Stark on the Khosmaker material.
freezerockers|Freeze Rockers|Madrid?|2010?|spain|La Forma Es El Vacío|On Elektro Domésticos 2.
activist|The Activist|Madrid|2010?|spain|Cross the Dark Side|On Elektro Domésticos 2 and 3.
vagon|Vagon Brei|Madrid?|2010?|spain|Sacred Room|On Elektro Domésticos 2.
fastliner|Fastliner|Madrid?|2010?|spain|Race of Robots|On Elektro Domésticos 2.
zuples|Zuples Fuck|Madrid?|2010?|spain|Premutos Hat!|On Elektro Domésticos 2.
ocp|OCP|Madrid?|2010?|spain|Nuke|On Elektro Domésticos 2.
mokhardo|Deathmann & Meco Mokhardo|Madrid?|2010?|spain|Señales de Otro Mundo|On Elektro Domésticos 2.
atom|Atöm vs Zode 2|Madrid?|2010?|spain|Electronaut|On Elektro Domésticos 2.
jslop|J.S. Lop|Madrid?|2010?|spain|Interacción Gravitatoria|On Elektro Domésticos 2.
gallardo|Helena Gallardo|Madrid|2010?|spain|Mind Games|Sound designer and DJ behind the Silent Signal label.
shorai|Shorai|Madrid?|2010?|spain|Whatsx|On Elektro Domésticos 2.
mauri|Mauri|Barcelona|2006|spain|Rockin' Beats (EP)|On Technoise in 2006. Later recorded with Dark Vektor.
icebreaker|Icebreaker|Madrid?|2010?|spain|Speak & Hell|On Elektro Domésticos 2.
awco|Awco|Madrid?|2011?|spain||Thomas Noel, who ran the Contacto Sintético show and forum.
mcc|Micro Controlled Corporation|Madrid|2002|spain||Boris Divider's robotic side project, on Star Whores Records.
synthesized|Synthesized|Huelva|2012?|spain||Huelva's entry on the map.
mission|Mission Hispana|Madrid?|2012?|spain|Destrucción|Hip hop group with an electro track on its first LP.
vinuesa|Fabio Vinuesa / Protocolo SysEx|Madrid|2020|spain|Self-Programming (EP)|Founder of Distrito 91, the Madrid label and collective. Records concept EPs as Protocolo SysEx.
hoax|Hoax Believers|Madrid|2021|spain|Guerrero (EP)|Third release on Distrito 91.
surco|Dani Surco|Madrid|2021|spain||DJ and record collector, part of the Distrito 91 collective.
grief|Angela Grief / Tekka|Barcelona|2025?|spain||DJ from León with hip hop roots, part of Distrito 91.
hcor|HCOR|Madrid|2026?|spain||DJ on Distrito 91's sixth anniversary bill.
kafka|KafkaCtrl|French Alps|2023|de|Tokyo Kombat|French producer with an album-length record on Distrito 91.
subliminal|Subliminal|Lithuania|2025?|world|Inside the Wave (EP)|Lithuanian producer who debuted on Distrito 91.
colomer|Mecanizados Colomer|Madrid|2022|spain|Corte y Avance|Factory electro made with hardware and modular systems. Trabajos de Precisión came out on Microm in 2022.
florida|Florida Cancer|Barcelona|2022|spain|Defeating Machines|Project by the owners of the Aspecto Humano label.
siarem|Siarem|Madrid?|2024?|spain|Hologram|On Cuentos Futuros.
slit|Slit Observers|A Coruña|2026?|spain||Galician project, on the first Fast release.
clarence|Clarence|Detroit|1991|detroit|Hyperspace Sound Lab|James Stinson's first record, between hip hop and electro.
glassdomain|Glass Domain|Detroit|1991|detroit|Glass Domain (EP)|Gerald Donald's first record, on Pornophonic.
lam|L.A.M.|Detroit|1992|detroit|Balance of Terror (EP)|Life After Mutation: Stinson and Donald just before Drexciya, on Hardwax.
shifted|Shifted Phases|Detroit|2002|detroit|The Cosmic Memoirs of the Late Great Rupert J. Rosinthrope (album)|James Stinson, released on Tresor after his death.
jackpeoples|Jack Peoples|Detroit|2023|detroit|Laptop Cafe|Unheard James Stinson recordings, released long after his death.
mystic|Mystic Tribe A.I.|Detroit|2002|detroit||Sherard Ingram on Clone.
zerkalo|Zerkalo|Detroit|2009|detroit|Stoi Storoni Zerkala|Gerald Donald with Victoria Lukas, on Clone.
gedanken|Gedankenexperiment|Detroit|2010|detroit|Experiment Defined (EP)|Gerald Donald with Brigitte Enzler.
zwischen|Zwischenwelt|Detroit|2011|detroit|Paranormale Aktivität (album)|Gerald Donald's group project for Rephlex.
nrsb|NRSB-11|Detroit|2012|detroit|Commodified (album)|Gerald Donald, Sherard Ingram and Penélope on WéMè.
xorgate|Xor Gate|Detroit|2018|detroit|Conic Sections (album)|Gerald Donald, released on Tresor.
sts|Project STS-31|Jena|2016|de|Spiralgalaxie|Gerald Donald with Robert Witschakowski of The Exaltics.
crota|Crotaphytus|Jena|2007|de|The Bite of the Reptiles (EP)|Robert Witschakowski with Nico Jagiella, Solar One's founders.
channelone|Channel One|Detroit|1986|detroit|Technicolor|Juan Atkins with Doug Craig, on Metroplex.
sight|Sight Beyond Sight|Detroit|1993|detroit||The Hamilton and Tucker project that came just before Aux 88.
alienfm|Alien FM|Detroit|1995|detroit||Aux 88's Tommy Hamilton and Keith Tucker under another name.
djk1|DJ K-1|Detroit|1996|detroit|K-1 Agenda|Keith Tucker solo on Direct Beat.
mikronox|Mikronox|Detroit|2006?|detroit|Robotnix|Aux 88 circle, on Direct Beat.
perspects|Perspects|Detroit|2001|detroit||Ian Clark after Le Car.
jupitor|Jamie Jupitor|Los Angeles|1984|west|Computer Power|Egyptian Lover in disguise.
voice|Voice Stealer|Leeds|1997|uk|The All Electric House (album)|Carl Finlow's first electro alias.
scally|Silicon Scally|Leeds|1998|uk|Electrocide (album)|Carl Finlow's name for his purest electro.
ilektro|Il.Ek.Tro|Leeds|1998|uk||Carl Finlow with Daz Quayle, also as Scarletron.
computor|Computor Rockers|London|2009?|uk|Galaxy Defenders (album)|Ed Upton in full b-boy mode.
kronos|Kronos Device|London|2001|uk|Ravager of Planets|Bass Junkie and The Dexorcist on Battle Trax.
gods|Gods of Technology|London|2005|uk||Bass Junkie and The Dexorcist again.
torai|Torai|UK|2021?|uk||Nephew of The Advent's Cisco Ferreira.
zein|Zein Ferreira|UK|2024|uk|Elektronically Minded (with The Advent)|Cisco Ferreira's son.
lcp|Little Computer People|Frankfurt|1998|de|Electro Pop (album)|Anthony Rother's electro-pop and chip side, named after a 1985 videogame.
netzwerk|Netzwerk Florida|Florida|2001|south|Earth. Wind. Fire|Anthony Rother and Exzakt on Monotone.
parallax|The Parallax Corporation|The Hague|2001|nl|Cocadisco (album)|I-F with Intergalactic Gary, on the Italo side of electro.
catnip|Catnip|The Hague|2008?|nl||Legowelt and Luke Eargoggle.
faceless|Faceless Mind|Gothenburg|2015?|nordic|Data Bara|Luke Eargoggle's group, on Alek Stark's Fundamental in 2015.
electronautas|Electronautas|Barcelona|2005|spain|Emisiones Continuas (compilation)|Barcelona collective around KOA, Split DJ, Kapi and Roc 1.
zetaes|Zeta|Madrid?|1998|spain|Power Moves|Opened the first Elektro Domésticos with Khosmaker. Released on Tu Pierdes.
teen|Teen Marcianas|Madrid?|1998|spain|My Fist the First|On the first Elektro Domésticos.
hippaly|Hippaly|Madrid?|1998|spain|Planeta Hippaly|On the first Elektro Domésticos.
carlitos|Carlito's Circus|Madrid?|1998|spain|Tamagotchi Is Dying Slowly|On the first Elektro Domésticos.
arcade|Arcade|Madrid?|1998|spain|Júpiter (El Lugar Es Fenómeno)|On the first Elektro Domésticos.
supercine|Supercinexcene|Madrid?|1998|spain|Elektro Dos (with Optimus Beat)|On the first Elektro Domésticos, and released on Tu Pierdes.
daughter|Daughter Produkt|Detroit|2017|detroit|Direction Asymmetry|Gerald Donald with Annie Hall: a direct line from Drexciya to Madrid.
ems|E.M.S. (Electro Music Specialists)|New York|2003?|ny|Close Encounters|On the Satamile label, New York.
freezie|Freezie Freekie|New York|2003?|ny|Flow|On the Satamile label, New York.
bolz|Bolz Bolz|Germany|2003?|de||On the Satamile label.
airlock|Airlocktronics|Germany|2003?|de||On the Satamile label.
sirreal|Sir Real|Birmingham|2001?|uk|Distant Sun|Nel Spragg. In Dave Clarke's World Service mix.
blotnik|Blotnik Brothers|Sweden|2005?|nordic|Ergo|On Satamile and in Dave Clarke's World Service 2.
mesak|Mesak|Turku|2010?|nordic|M-Power|One half of Mr Velcro Fastener.
middlemen|Middle Men|London|2010?|uk|Space Quest|Bass Junkie with Jim Kneen.
lektroid|LektroiD|UK|2010?|uk|Modular|Also half of Energy Principle.
keenk|Keen K|Germany|2010?|de|Nozomi|On the Global Surveyor series.
dibuz|Dibu-Z|Germany|2018?|de|Remote View|On the Dominance Electricity label.
kalson|Kalson|Serbia|2010?|world|Waiting in the Valley|On the Dominance Electricity label.
adj|ADJ|UK|2008?|uk|Another Level|Runs Pyramid Transmissions.
junq|Junq|Brighton|2008?|uk|From Below|Acid and electro.
fleck|Fleck E.S.C.|Japan|2018?|world|Phase 4|On Global Surveyor Phase 4.
visonia|Visonia|Chile|2018?|world|Nausicaa|On Global Surveyor Phase 4.
pixl|Pi-xl|Madrid?|2018?|spain|Disciplinary Action (Remix)|On Global Surveyor Phase 4.
amperclap|Amper Clap|Madrid?|2018?|spain|Desolation (Robyrt Hecht Remix)|On Global Surveyor Phase 4.
rauschen|Rauschenmaschine|Finland|2018?|nordic||On Global Surveyor Phase 4.
nter|N-Ter|Croatia|2012?|world|Agram Sunrise|On The Electro Compendium and Global Surveyor Phase 4.
patronen|Patronen|Netherlands|2018?|nl|Zukunft Flug|On Global Surveyor Phase 4.
tekkazula|Tekkazula|UK|2018?|uk|Enya|Mazzula and Tekkas.
wilx|Wilx|UK|2018?|uk|Vengonost|On Global Surveyor Phase 4.
casimir|Blake Casimir|UK|2018?|uk|At the Outer Sector|On Global Surveyor Phase 4.
tyraell|Tyraell|Australia|2018?|world|Paleocontact|On Global Surveyor Phase 4.
lowsat|Low Orbit Satellite|Russia|2018?|world|Projected Memories|On Global Surveyor Phase 4.
heliopause|Heliopause|Germany|2018?|de|Electro City|Dynamik Bass System with Detroit's AUX 88.
kartell|Franck Kartell|France|2013?|de|Electro Music|One of the French Dissidents, with DynArec, Umwelt and Jauzas the Shining.
jauzas|Jauzas the Shining|France|2015?|de|Love Indecent|One of the French Dissidents. Remixed by Heinrich Mueller.
w1b0|w1b0|Netherlands|2013?|nl|Main Squeeze|On the Bass Agenda label and its Dutch electro compilation.
rxmode|RXmode|Netherlands|2015?|nl|Tears|On the Bass Agenda label and its Dutch electro compilation.
proto70|Proto70|Madrid|2010?|spain|Influence|Madrid electro. On Elektro Domésticos 3, and Genealogía for the Ibex808 compilation. Singled out in Electro Empire's Spanish thread in 2010.
volsoc|Volsoc|Southern California|2001|west|Compuphonic Intelligence|Justin Maxwell and Jean-Paul Bondy, out of the Southern California rave scene.
volum|Volum|Southern California|2001?|west|Forced States of Matter|One half of Volsoc.
dvsnme|DVS NME|Colorado|2010?|world|Unobtanium|Hosts the Dark Science Electro mix series, weekly since 2010.
datassette|Datassette|London|2008?|uk|GUI Spew|John Davies.
manasyt|MANASYt|Bulgaria|2003|world|Microwave Mind|Petar Tassev, born in Bulgaria. He later moved to the US and back to Europe.
dez|Dez Williams|North Wales|2002|uk|Elektronik Religion (album)|From Holy Island. Runs Elektronik Religion.
pip|Pip Williams|London|2012?|uk|Mode#7|Phil Ventre, a third of London Modular Alliance.
weedjs|The Wee DJs|Edinburgh|2004?|uk|I Can't Make Up My Mind|Dave Paton, making electronic music since 1992.
mandroid|Mandroid|Barnsley|1999|uk|Machine Made|Old-school electro and vocoder. First known on Breakin' Records.
mas2008|MAS 2008|Germany|1998|de|Straight Into the Future|René Kirchner and Ive Müller.
geistform|Geistform|Barcelona|2003?|spain|Nueva Física|Rafael M. Espinosa, from Rubí, also Univac.
alavux|Alavux|Belgrade|2012?|world|Octagon (EP)|Electro-techno, with the E75 crew.
gabgato|Gab.Gato|Italy|2003?|world|Dominant Race|Gabriel Aquillini, also a comics illustrator.
datacrash|Datacrashrobot|Bucharest|2008|world|Disassembler (album)|Sorin Paun's electro project.
directcontrol|Direct Control|Serbia|2010?|world|Stars|Zoran Lalic, co-founder of E75 Records.
signaltype|Signal Type|London|2007|uk|Future Funked|Sync 24 with Matt Whitehead. Opened the Cultivated Electronics label.
mattw|Matt Whitehead|UK|2007?|uk|Conveyor|The other half of Signal Type.
uhf|UHF|Madrid|2014?|spain|Unstable Isolation|José Castillo and David Aragón. They run Gladio Operations with Elesox.
as1|AS1|Miami|2011?|south|I Suffer|Arnold Steiner, born in Caracas and raised in Miami. Founder of Transient Force.
primedom|Prime Dominance|Germany|1998|de|Rock the Planet 2098|Launched the Global Surveyor series with Dagobert.
supremeja|Supreme.ja|Germany|2004?|de|Dreamless|On the Subsonic Device label.
unn|üNN|Germany|2010?|de||On the Satamile label. Listed among German artists on the Electro Empire forum.
drschmidt|Dr. Schmidt|Germany|2010?|de||Listed among German artists on the Electro Empire forum.
knightz|Knightz of Bass|Germany|2010?|de||Listed among German artists on the Electro Empire forum.
electronation|Electro Nation / The Freeek|Germany|2010?|de||Thomas P. Heckmann. Listed among German artists on the Electro Empire forum.
superlauncher|Superlauncher|Germany|2010?|de||Listed among German artists on the Electro Empire forum.
ozone|Funkmaster Ozone|Germany|2010?|de|Stankface|Listed among German artists on the Electro Empire forum.
morillas|Javier Morillas|Madrid?|2010?|spain|Warrior of the Mind|On Elektro Domésticos 3, and in Electro Empire's list of Spanish artists.
haselbain|Mr. Haselbain|Madrid?|2011?|spain|Desierto de Piedra|On Elektro Domésticos 3, and in Electro Empire's list of Spanish artists.
ideograma|Ideograma|Madrid?|2010?|spain|AFU|On Semántica and Microm. In Electro Empire's list of Spanish artists.
mynationshit|Mynationshit|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists.
nigm|Nigm|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists.
drsmoke|Dr. Smoke|Madrid|2010?|spain||Óscar Mulero, better known for techno. In Electro Empire's list of Spanish artists.
ard2|ArD2|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
basmadrid|B.A.S. Madrid|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
bandit|The Bandit|Madrid?|2010?|spain||On Microm V/A Vol One. In Electro Empire's list of Spanish artists, 2010.
crewbalance|Crew Balance|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
divaxonic|Divaxonic|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
djmuerto|DJ Muerto|Madrid?|2010?|spain||Also Arcanoid. In Electro Empire's list of Spanish artists, 2010.
djpotas|DJ Potas|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
ekis|Ekis|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
eleztrik|Eleztrik Body|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
metalloid|Metalloid Solo Runner|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
mmendoza|Miguel Mendoza|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
modelwave|Modelwave|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
nam|N.A.M.|Madrid?|2013?|spain||In Electro Empire's list of Spanish artists, 2013.
norxprogram|Norxprogram|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
parallaxview|Parallax View|Madrid?|2010?|spain||Also Carmen Electro. In Electro Empire's list of Spanish artists, 2010.
penelope|Penélope|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
psgirl|PSGirl|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
roc1|Roc-1|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
trestristes|Trestristestigres|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
unborn|Unborn|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.
vrobot|V-Robot|Madrid?|2010?|spain||In Electro Empire's list of Spanish artists, 2010.`.split("\n").map(l=>{const[id,name,city,year,scene,track,note]=l.split("|");return{id,name,city:city.replace("?",""),cq:city.endsWith("?"),year:parseInt(year),by:year.endsWith("?"),scene,track,note}});
const LINK=`kraftwerk>ymo|2
kraftwerk>numan|2
moroder>ymo|2
pfunk>zapp|4|p||Bootsy Collins helped produce Zapp's first album
kraftwerk>flash|2
kraftwerk>bambaataa|5|d|wiki|Planet Rock uses Trans-Europe Express and Numbers
ymo>bambaataa|3|d|wiki|Named with Kraftwerk as the genre's immediate forebears
numan>bambaataa|2|d|wiki|Bambaataa called Numan an inspiration
pfunk>bambaataa|3
bambaataa>baker|5|p|rev|Baker and Robie produced both
kraftwerk>manparrish|4|d|ins|The Kraftwerk influence is plain on Man Made
bambaataa>manparrish|3|d|xlr|Listed among the records that followed Planet Rock's blueprint
bambaataa>warp9|4|d|xlr|Nunk followed Planet Rock's blueprint
bambaataa>jonzun|4|d|xlr|Pack Jam followed Planet Rock's blueprint
bambaataa>whodini|3|d|xlr|Magic's Wand followed Planet Rock's blueprint
pfunk>jonzun|3
bambaataa>newcleus|3
pfunk>newcleus|2
bambaataa>hashim|3
manparrish>hashim|2
flash>herbie|2
bambaataa>herbie|2
kraftwerk>artofnoise|2
bambaataa>artofnoise|1
bambaataa>twilight22|4
bambaataa>mantronix|3
hashim>mantronix|2
kraftwerk>unclejamm|3
pfunk>unclejamm|2
unclejamm>egyptian|4|p||Egyptian Lover was one of the Army's DJs
kraftwerk>egyptian|5|d|ins|Egypt, Egypt riffs on Tour de France
bambaataa>egyptian|3
zapp>egyptian|2
bambaataa>wreckin|3
egyptian>wreckin|2
egyptian>arabian|4
kraftwerk>arabian|2
kraftwerk>unknowndj|3
egyptian>unknowndj|2
kraftwerk>mcade|4
bambaataa>mcade|3|d|xlr|Miami bass was built directly on Planet Rock
bambaataa>livecrew|3|d|xlr|Miami bass was built directly on Planet Rock
bambaataa>maggotron|3|d|xlr|Miami bass was built directly on Planet Rock
pfunk>maggotron|3
bambaataa>freestyle|3
mcade>dynamix|2
maggotron>dynamix|3
kraftwerk>dynamix|3
kraftwerk>sharevari|3
moroder>sharevari|2
kraftwerk>cybotron|5|d|revd|Clear carries recognisable Kraftwerk references
pfunk>cybotron|4|d|revd|Bernie Worrell's Minimoog set Atkins off
moroder>cybotron|2|d|techno|Part of the synth mix behind Detroit techno
ymo>cybotron|2|d|techno|Part of the synth mix behind Detroit techno
bambaataa>cybotron|2|d|mixaz|Mixmag ties the project to Planet Rock. The first Cybotron single is earlier
numan>cybotron|2
cybotron>model500|5|p|jun|Juan Atkins in both
kraftwerk>model500|4
model500>ur|3
cybotron>ur|2
kraftwerk>ur|3
pfunk>ur|3
kraftwerk>drexciya|4|d|metro|Named as a direct inspiration
cybotron>drexciya|4|d|metro|Juan Atkins is named as a direct inspiration
model500>drexciya|3|d|metro|Juan Atkins is named as a direct inspiration
ur>drexciya|4|d|wdrex|Three releases on the UR label
aphex>drexciya|1|d|metro|Named as an inspiration, and released them on Rephlex
egyptian>drexciya|2
drexciya>elecktroids|5|p|dat|James Stinson and Gerald Donald in both
kraftwerk>elecktroids|4|d|mix20|Mixmag calls the influence clear
drexciya>doppler|5|p|rev|Gerald Donald in both
kraftwerk>doppler|4
drexciya>transllusion|5|p|rev|James Stinson solo
drexciya>topp|5|p|rev|James Stinson solo
drexciya>arpanet|4|p|rev|Gerald Donald in both
doppler>arpanet|5|p|rev|Gerald Donald in both
kraftwerk>arpanet|3
drexciya>ectomorph|3|p|rev|Gerald Donald co-created Ectomorph
cybotron>ectomorph|3|d|jun|Listed among the acts that followed Clear
kraftwerk>aux88|4|d|hou|Described as post-Kraftwerk rhythms
cybotron>aux88|4|d|jun|Listed among the acts that followed Clear
model500>aux88|3
dynamix>aux88|3
aux88>dijital|4|r|rev|Shared the Direct Beat label
ur>dijital|2
drexciya>ultradyne|3
ur>ultradyne|2
kraftwerk>lecar|3
lecar>adult|5|p||Adam Lee Miller in both
cybotron>adult|2|d|jun|Listed among the acts that followed Clear
numan>adult|3
cybotron>die|2
aux88>die|3
egyptian>die|2
livecrew>godfather|3
mcade>godfather|2
cybotron>godfather|2
drexciya>stingray|5|d|mix|Tour DJ, handed the torch
ur>stingray|3
drexciya>gosub|4|d|ss|Close to the emotive side of Drexciya
dynamix>gosub|2
drexciya>erp|4|d|ss|Builds on the Drexciyan template
model500>erp|3
drexciya>cygnus|3|d|ss|Shares its spirit of experiment
autechre>cygnus|2
egyptian>cygnus|2
drexciya>r214|3
erp>r214|2
bambaataa>octagon|3
kraftwerk>octagon|2
kraftwerk>lfo|4
bambaataa>lfo|3
cybotron>lfo|2
mantronix>autechre|3
hashim>autechre|2
lfo>autechre|2
kraftwerk>autechre|2
kraftwerk>aphex|2
model500>aphex|2
aphex>dmxkrew|3|r|xlr|Released on Rephlex
kraftwerk>dmxkrew|3
egyptian>dmxkrew|3
newcleus>dmxkrew|2
bambaataa>jedi|3
newcleus>jedi|2
pfunk>jedi|2
ur>tls|2
drexciya>tls|2
tls>radioactive|5|p|xlr|Keith Tenniswood in both
kraftwerk>radioactive|4|d|rn|His first wave of electro
hashim>radioactive|3|d|rn|His second wave of electro
drexciya>radioactive|4|d|rn|His third wave of electro
rother>radioactive|3|d|rn|His fourth wave of electro
aux88>radioactive|3|d|xlr|Detroit electro is his favourite era
drexciya>parker|2
kraftwerk>parker|2
autechre>parker|2
elecktroids>finlow|5|d|xlr|Elektroworld made him want to make electro
drexciya>finlow|4|d|rn|Says both Drexciya and Kraftwerk had a huge effect
kraftwerk>finlow|4|d|rn|Says both Drexciya and Kraftwerk had a huge effect
drexciya>sync24|4|d|xlr|Discovered as a teenager
rother>sync24|3|d|xlr|Discovered as a teenager
finlow>sync24|3|d|xlr|Discovered as a teenager
ur>sync24|3|d|xlr|Discovered as a teenager
aphex>sync24|2|d|xlr|Discovered as a teenager
drexciya>plant43|4|d|ss|Heavily influenced by its melodic side
aphex>plant43|2
finlow>plant43|2
drexciya>galaxian|3
ur>galaxian|3
stingray>galaxian|2
ur>defekt|2
if>defekt|2
drexciya>defekt|2
drexciya>client03|3
finlow>client03|2
sync24>client03|2|d|igl|Sense Combiner came out on Cultivated Electronics
ur>unitmoebius|4|d|rbma|I-F: inspired by UR, "huge fans"
unitmoebius>if|5|p|rbma|I-F was a member
ur>if|3|d|rbma|Named as the model for doing it yourself
moroder>if|4
kraftwerk>if|3
drexciya>if|2
unitmoebius>legowelt|4|d|qlego|A formative influence
if>legowelt|4|d|wlego|A mentor around the Bunker office
drexciya>legowelt|3|d|wlego|Part of his growing palette
aphex>legowelt|2|d|wlego|Part of his growing palette
if>overdose|3
egyptian>overdose|2
drexciya>overdose|2
drexciya>versalife|4
doppler>versalife|2
if>versalife|2
drexciya>animistic|2
autechre>animistic|2
versalife>animistic|1
kraftwerk>rother|5|d|nts|A major influence on his music
cybotron>rother|3|d|o909|In his breakdance-era listening
dynamix>rother|2|d|o909|In his breakdance-era listening
whodini>rother|2|d|o909|In his breakdance-era listening
drexciya>exaltics|5|d|xlr|Says he was addicted, and began making music
ur>exaltics|4|d|xlr|Says he was addicted, and began making music
doppler>exaltics|4|d|jun15|Shares the same dystopian feeling
drexciya>hauff|4|d|mix|"My first big discovery was Drexciya"
stingray>hauff|3|d|mix|Found him through Drexciya, around 2009
exaltics>hauff|2|r|jun15|Released on Solar One Music
if>hauff|2
drexciya>objekt|2
autechre>objekt|2
sync24>privacy|2|r|rev|Released on Cultivated Electronics
drexciya>privacy|2
if>privacy|2
kraftwerk>hacker|3
doppler>hacker|3|d|fv1|Gerald Donald remixed Fadin' Away as Heinrich Mueller
moroder>hacker|2
drexciya>umwelt|3
ur>umwelt|3
drexciya>dynarec|4|d|lfmd|Described as Drexciya-esque
lecar>dynarec|2
kraftwerk>velcro|3
bambaataa>velcro|2
model500>velcro|2
egyptian>luke|4|d|lfm|Grew up on it
if>luke|3
legowelt>luke|3|d|qlego|Partners in the duo Catnip
kraftwerk>blastromen|3
rother>blastromen|3
drexciya>morphology|4
model500>morphology|2
sync24>morphology|2|r|rev|Released on Cultivated Electronics
aphex>volruptus|2
rother>volruptus|2
drexciya>volruptus|2
drexciya>sansibar|3
reptant>sansibar|1|d|pod|Joint releases
kraftwerk>divider|4|d|ntsbd|Named influence
rother>divider|4|d|ntsbd|Named influence
bambaataa>divider|2|d|msbd|Old-school electro and hip hop on the streets of Madrid
alekstark>divider|2|d|junbd|Fourth album released on Stark's Fundamental
kraftwerk>alekstark|3
drexciya>alekstark|2
egyptian>alekstark|2
kraftwerk>darkvektor|3
bambaataa>darkvektor|3
dynamix>darkvektor|2
alekstark>darkvektor|2|r|ed2|On Elektro Domésticos 2
bambaataa>negocius|3
egyptian>negocius|2
alekstark>negocius|3|r|ed2|On Elektro Domésticos 2
drexciya>annie|2
autechre>annie|3
alekstark>annie|2|r|ed2|On Elektro Domésticos 2
drexciya>filmmaker|2
hacker>filmmaker|2
godfather>jensen|3
livecrew>jensen|2
mantronix>jensen|2
stingray>jensen|2
drexciya>reptant|3
aphex>reptant|2
egyptian>reptant|2
drexciya>soundsynthesis|3
kraftwerk>soundsynthesis|2
finlow>soundsynthesis|2
godfather>hermeth|3
aux88>hermeth|2
jensen>hermeth|2
moroder>kano|3
kano>bambaataa|1
bambaataa>packman|4|d|xlr|Followed Planet Rock's blueprint
bambaataa>extrat|4|d|xlr|Followed Planet Rock's blueprint
pfunk>brunson|2
bambaataa>captrock|3
bambaataa>mclaren|2
baker>shannon|2
warp9>shannon|2
baker>freeez|5|p|rev|Produced by Arthur Baker
prettytony>freestyle|5|p||Tony Butler produced Freestyle
bambaataa>prettytony|3
prettytony>debonaire|2
bambaataa>glove|3
unclejamm>glove|2
egyptian>knights|2
flash>knights|2
herbie>hardcastle|2
bambaataa>hardcastle|2
bambaataa>wilson|3
warp9>wilson|2
wilson>autechre|2
cybotron>soundofmind|3
debonaire>dynamix|3|p||Barrella and David Noller shared the early Dynamix II name
cybotron>suburban|2
suburban>ur|2|p||Pennington became part of UR
model500>wildplanet|2
lfo>wildplanet|2
ur>scan7|4
unitmoebius>rude66|3
bambaataa>transparent|3|d|coda|Began from a shared love of hip hop and electro
kraftwerk>transparent|2
aphex>bochum|3|d|bw|Signed to Rephlex
kraftwerk>bochum|2
cybotron>advent|2
kraftwerk>advent|2
advent>sync24|2|d|rn|On his short list
model500>simulant|3
kraftwerk>simulant|2
simulant>radioactive|3|d|rn|His fifth wave of electro
bambaataa>landstrumm|3|d|xlr|Raised on the Street Sounds Electro tapes
unitmoebius>electronome|3|d|hag|Same Hague circle
if>electronome|2
maggotron>soulodd|2
autechre>soulodd|3
bambaataa>djclarke|2
aux88>djclarke|2
aux88>willweb|3|r|rev|Shared the Direct Beat label
aux88>posatronix|4|p|dax|William "BJ" Smith, who joined Aux 88 in 1995
if>pametex|2
pametex>legowelt|3|d|wlego|A mentor around the Bunker office
livecrew>assault|3
godfather>assault|2
aux88>optic|5|p|rev|Keith Tucker in both
kraftwerk>optic|2
optic>scapeone|2|d|lfso|Scape One recorded with Keith Tucker
transparent>scapeone|3|d|coda|Recorded together from 1998 to 2000
model500>scapeone|2
dynamix>bassjunkie|5|d|phinn|First on his list of influences
unknowndj>bassjunkie|4|d|phinn|On his list of influences
kraftwerk>bassjunkie|3|d|phinn|On his list of influences
wreckin>bassjunkie|3|d|phinn|On his list of influences
egyptian>bassjunkie|3|d|phinn|On his list of influences
hashim>bassjunkie|3|d|phinn|On his list of influences
prettytony>bassjunkie|2|d|phinn|On his list of influences
glove>bassjunkie|2|d|phinn|On his list of influences
cybotron>bassjunkie|2|d|phinn|Names Juan Atkins
drexciya>urbantribe|2
urbantribe>stingray|5|p|rev|Sherard Ingram in both
dynamix>jackal|5|p|ukf|Scott Weiser in both
bassjunkie>dexorcist|4|p|tbd|Partners in Kronos Device
dynamix>dexorcist|2
dexorcist>radioactive|3|p|tbd|Founded Control Tower together
drexciya>zyklus|4|p|rev|Gerald Donald in both
cybotron>zyklus|3
autechre>decal|2
model500>decal|2
kraftwerk>solvent|3
lecar>solvent|2
kraftwerk>lowfish|2
solvent>lowfish|3|p||Ran Suction Records together
doppler>japtel|4|p|rev|Gerald Donald in both
kraftwerk>japtel|3
moroder>tyrell|4
if>tyrell|3
dynamix>ibm|5|p|phinn|Scott Weiser in both
bassjunkie>ibm|5|p|phinn|Phil Klein in both
livecrew>imatran|3|d|iv|Heavily influenced by Miami bass
maggotron>imatran|3|d|iv|Heavily influenced by Miami bass
bassjunkie>imatran|2|d|phinn|Recorded Quad City together
dynamix>exzakt|4
rother>exzakt|3|d|mnt|Partners in Netzwerk Florida
jackal>exzakt|3|d|mnt|Recorded I Am the Enemy together
exzakt>jensen|2|r||Released on Monotone
if>orgue|3
legowelt>orgue|3|d|qlego|Regular collaborators
if>dexter|2
drexciya>dexter|2
drexciya>zeta|3
rother>zeta|2
drexciya>posthuman|3|d|bcj|An album in the Detroit and UK electro tradition
finlow>posthuman|2
drexciya>labrat|5|p|rev|James Stinson
drexciya>abstract|5|p|dat|James Stinson and Gerald Donald in both
soulodd>secretfreq|3
drexciya>secretfreq|2
ur>djglow|2
djglow>microthol|3
drexciya>microthol|2
aux88>blackford|3|d|ntspb|Inspired by Detroit electro
dmxkrew>blackford|3|d|ntspb|First record came out on Upton's Breakin'
kraftwerk>dbs|4|d|igd|Named among the sound's sources
egyptian>dbs|3|d|igd|Cited for Don't Stop, Compute
arabian>dbs|3|d|igd|Remixed Innovator
dynamix>dbs|2|d|igd|Named among the sound's sources
jonzun>dbs|1|d|igd|Named among the sound's sources
kraftwerk>sbassship|3
bambaataa>sbassship|2
kraftwerk>dagobert|3
sbassship>dagobert|2
sbassship>dbs|2|d|igd|First album came out on Dominance Electricity
drexciya>alpha606|3
gosub>alpha606|2
if>gehm|2
exaltics>gehm|2|r|jun15|Released on Solar One Music
if>novamen|3
if>cosmicforce|2
drexciya>cosmicforce|2
model500>clatterbox|2
autechre>clatterbox|2
if>univac|3|d|ntsu|Follows the "Hague sound"
drexciya>univac|3|d|ntsu|Compared with Drexciya
unitmoebius>univac|2|d|ntsu|First EP on Bunker Records
sbles>darkvektor|5|p|lfdv|Ivan Arnau was a member
kraftwerk>sbles|2
bambaataa>downrocks|3
newcleus>downrocks|3
alekstark>downrocks|3|r|cs|Released on Headspin, the electro sub-label Stark proposed
alekstark>splitdj|1|r|ed1|Shared the first Elektro Domésticos
rother>sdf|2
alekstark>sdf|1|r|ed2|On Elektro Domésticos 2
kraftwerk>unimate|2
alekstark>unimate|1|r|ed2|On Elektro Domésticos 2
unimate>djhash|2
alekstark>djhash|1|r|ed2|On Elektro Domésticos 2
alekstark>replicante|1|r|ed2|On Elektro Domésticos 2
darkvektor>replicante|1
alekstark>synthalien|1|r|ed2|On Elektro Domésticos 2
drexciya>boddika|3
aux88>boddika|1
drexciya>vc118a|3
versalife>vc118a|1
drexciya>maelstrom|2
ur>maelstrom|2
jensen>assembler|4|d|mag|Regular recording partners
divider>cosmic|2
divider>zenobi|2
divider>allumynd|1
divider>aquatrax|1
darkvektor>cyberdom|2
darkvektor>gravedad|1
univac>gravedad|1
aphex>raphlex|1
drexciya>raphlex|1
sdf>geon|1
sdf>calagad|2
darkvektor>korrupted|1
univac>vema|1
raphlex>vema|1|r|und|On the Undancel label
vema>komatssu|1
raphlex>komatssu|1|r|und|On the Undancel label
raphlex>lefrenk|1|r|und|On the Undancel label
synthalien>lefrenk|1
synthalien>robotcity|1
divider>electrogena|1
darkvektor>wavelet|1
jarre>darkvektor|3|d|chain|He got a Jarre tape at the age of eight
wunsch>masa|5|p|cs|Christian Wünsch in both
alekstark>neonwerk|3|r|csh|Released on Headspin, the electro sub-label Stark proposed
alekstark>koa|3|r|csh|Released on Headspin, the electro sub-label Stark proposed
alekstark>sace2|3|r|csh|Released on Headspin, the electro sub-label Stark proposed
alekstark>groof|2|d|cs|Shared a Khosmaker track
darkvektor>seek|5|p|chain|Ivan Arnau in both
downrocks>seek|1|d|chain|Appeared on a Seek 2012 release
darkvektor>awco|2|d|chain|Collaborators
divider>mcc|5|p|dbd|Boris Divider in both
kraftwerk>wunsch|1
sdf>synthesized|1
bambaataa>mission|3
alekstark>nfecto|1|r|ed1|Shared the first Elektro Domésticos
alekstark>spanishrobots|1|r|ed2|On Elektro Domésticos 2
alekstark>freezerockers|1|r|ed2|On Elektro Domésticos 2
alekstark>activist|1|r|ed2|On Elektro Domésticos 2
alekstark>vagon|1|r|ed2|On Elektro Domésticos 2
alekstark>fastliner|1|r|ed2|On Elektro Domésticos 2
alekstark>zuples|1|r|ed2|On Elektro Domésticos 2
alekstark>ocp|1|r|ed2|On Elektro Domésticos 2
alekstark>mokhardo|1|r|ed2|On Elektro Domésticos 2
alekstark>atom|1|r|ed2|On Elektro Domésticos 2
alekstark>jslop|1|r|ed2|On Elektro Domésticos 2
alekstark>gallardo|1|r|ed2|On Elektro Domésticos 2
alekstark>shorai|1|r|ed2|On Elektro Domésticos 2
alekstark>mauri|1|r|ed2|On Elektro Domésticos 2
alekstark>icebreaker|1|r|ed2|On Elektro Domésticos 2
alekstark>meka|1|r|ed2|On Elektro Domésticos 2
drexciya>vinuesa|4|d|eyr|James Stinson is called a lasting inspiration
cybotron>vinuesa|3|d|eyr|Named as a reference
divider>vinuesa|2|r|d91|Released on, and mastered records for, Distrito 91
vinuesa>aquatrax|3|r|d91|Released on Distrito 91
vinuesa>hoax|3|r|d91|Released on Distrito 91
vinuesa>allumynd|3|r|d91|Released on Distrito 91
vinuesa>kafka|2|r|d91|Released on Distrito 91
drexciya>kafka|1
vinuesa>subliminal|2|r|d91|Released on Distrito 91
vinuesa>surco|3|r|rads|Part of the Distrito 91 collective
vinuesa>grief|3|r|omb|Part of the Distrito 91 collective
vinuesa>hcor|2|r|rads|Played the collective's sixth anniversary
negocius>colomer|3|r|mic|Released on Microm, Negocius Man's label
darkvektor>colomer|2|d|asp|Shared Cuentos Futuros, and later Fast 01
kraftwerk>colomer|2
darkvektor>florida|1|d|asp|Shared Cuentos Futuros
florida>siarem|1|r|asp|Released on Aspecto Humano
florida>gravedad|1|r|asp|Released on Aspecto Humano
synthalien>slit|1|d|fast|Shared Fast 01
clarence>drexciya|4|p|djs|James Stinson in both
glassdomain>drexciya|4|p|dgd|Gerald Donald in both
glassdomain>doppler|3|p|dgd|Gerald Donald in both
lam>drexciya|5|p|dat|James Stinson and Gerald Donald in both
drexciya>shifted|5|p|djs|James Stinson
topp>jackpeoples|5|p|djs|James Stinson
drexciya>jackpeoples|3|p|djs|James Stinson
urbantribe>mystic|5|p||Sherard Ingram in both
mystic>stingray|4|p||Sherard Ingram in both
arpanet>zerkalo|4|p|dgd|Gerald Donald in both
doppler>zerkalo|3|p|dgd|Gerald Donald in both
doppler>gedanken|4|p|dge|Gerald Donald in both
doppler>zwischen|4|p|dgd|Gerald Donald in both
zerkalo>zwischen|2|p|dgd|Gerald Donald in both
stingray>nrsb|5|p|dnr|Sherard Ingram in both
drexciya>nrsb|4|p|dnr|Gerald Donald in both
arpanet>xorgate|4|p|dgd|Gerald Donald in both
doppler>xorgate|3|p|dgd|Gerald Donald in both
exaltics>sts|5|p|was|Robert Witschakowski in both
doppler>sts|4|p|dgd|Gerald Donald in both
exaltics>crota|5|p|exi|Robert Witschakowski in both
model500>channelone|5|p|wja|Juan Atkins in both
cybotron>channelone|3|p|wja|Juan Atkins in both
channelone>aux88|2
sight>aux88|5|p|dax|Tommy Hamilton and Keith Tucker in both
cybotron>sight|2
aux88>alienfm|5|p|dkt|Tommy Hamilton and Keith Tucker in both
aux88>djk1|5|p|dkt|Keith Tucker in both
djk1>optic|4|p|dkt|Keith Tucker in both
aux88>mikronox|4|p|raax|Listed among Aux 88's aliases
lecar>perspects|5|p|wlc|Ian Clark in both
egyptian>jupitor|5|p|jj|Greg Broussard in both
finlow>voice|5|p|finb|Carl Finlow
elecktroids>voice|4|d|xlr|Finlow says Elektroworld inspired the project
voice>scally|5|p|finb|Carl Finlow
elecktroids>scally|3|d|xlr|Finlow says Elektroworld inspired the project
finlow>ilektro|5|p|finb|Carl Finlow in both
scally>sync24|3|d|xlr|Discovered as a teenager
dmxkrew>computor|5|p|wdmx|Ed Upton
bambaataa>computor|2
bassjunkie>kronos|5|p|tbd|Phil Klein in both
dexorcist>kronos|5|p|tbd|Simon Brown in both
kronos>gods|4|p|tbd|The same two people
advent>torai|3|p|dcf|Family: Cisco Ferreira's nephew
advent>zein|5|p|ama|Father and son made a record together
advent>abstract|2|r|drl|Released on Kombination Research
rother>lcp|5|p|dlc|Anthony Rother
rother>netzwerk|5|p|mnt|Anthony Rother in both
exzakt>netzwerk|5|p|mnt|Larry McCormick in both
if>parallax|5|p|wif|Ferenc van der Sluijs in both
moroder>parallax|3
legowelt>catnip|5|p|qlego|Danny Wolfers in both
luke>catnip|5|p|dlp|Lukas Pettersson in both
luke>faceless|5|p|dlp|Lukas Pettersson in both
koa>electronautas|5|p|dkoa|Member
splitdj>electronautas|5|p|dkoa|Member
downrocks>electronautas|4|p|dkoa|Member
electronautas>unimate|2|d|peew|First appeared on Emisiones Continuas
bambaataa>koa|3
bambaataa>splitdj|3
bambaataa>nfecto|3
bambaataa>neonwerk|2
doppler>daughter|4|p|dah|Gerald Donald in both
annie>daughter|5|p|dah|Annie Hall in both
darkvektor>mauri|2|d||Recorded We Are Misunderstood together in 2023
cosmic>lefrenk|2|r|mars|Released on Mars Frequency
cosmic>slit|2|r|mars|Released on Mars Frequency
downrocks>splitdj|2|d||Made A Split Hazard together in 2008
bambaataa>zetaes|2
kraftwerk>arcade|1
alekstark>zetaes|1|r|ed1|Shared the first Elektro Domésticos
alekstark>teen|1|r|ed1|Shared the first Elektro Domésticos
alekstark>hippaly|1|r|ed1|Shared the first Elektro Domésticos
alekstark>carlitos|1|r|ed1|Shared the first Elektro Domésticos
alekstark>arcade|1|r|ed1|Shared the first Elektro Domésticos
alekstark>supercine|1|r|ed1|Shared the first Elektro Domésticos
velcro>mesak|4|p|gs3|One half of Mr Velcro Fastener
bassjunkie>middlemen|5|p|gs4|Bass Junkie with Jim Kneen
dbs>heliopause|4|p|gs4|Dynamik Bass System with AUX 88
aux88>heliopause|4|p|gs4|Dynamik Bass System with AUX 88
doppler>alekstark|2|d|fv1|Gerald Donald remixed Halo 8 as Heinrich Mueller
doppler>jauzas|2|d|fv2|Gerald Donald remixed Bohrium 274 as Heinrich Mueller
kraftwerk>proto70|3|d|p70|Their profile says only "Europe Endless", a Kraftwerk title
alekstark>proto70|1|r|ed3|On Elektro Domésticos 3
volsoc>volum|4|p|dvol|Half of Volsoc
drexciya>manasyt|2|d|dman|Named as an influence in a Discogs review
ultradyne>manasyt|2|d|dman|Named as an influence in a Discogs review
dmxkrew>mandroid|2|r|dmdr|First known through Breakin' Records
geistform>univac|5|p|dgei|Rafael M. Espinosa
sync24>signaltype|5|p|wsig|Sync 24 and Matt Whitehead
mattw>signaltype|5|p|wsig|Sync 24 and Matt Whitehead
directcontrol>kalson|2|d|dsol|Played on Solarni Sistem`.split("\n").map(l=>{const[p,w,k,src,why]=l.split("|"),[a,b]=p.split(">");return{a,b,w:+w,w0:+w,k:k||"",src:src||"",why:why||""}});
/* Named in the forums and guides, but city, date or lineage not confirmed yet */
const WAIT="Hydraulix,Letroset,TRV,Bitstream,Mat Carter,Si Begg,Autonomous Bass Heads,Invisibles Rockers Crew,Komarken Electronics,Robodrum,Nail,Andrew Red Hand,Anti Gravity Device,Kosmic Light Force,Nasty Boxes,ReKab,Gesloten Cirkel,Lost Trax,Djedjotronic,Locked Club,Koova,David Pasajero,Óscar LP,Radikal Komcept,Sentex,RTMN,DJ Elektra,Carlos Native,Irrational Language,Promising/Youngster,Pablo León,Aquatech,Black I.C.E.,Classic Decay,Eduardo de la Calle,Electro Garden Conoly,Lezpaziale,Quinientosquince,Ruptur3,Shann X,Syntheticom,Talbot,Varasone,Xpinvert,Systemic,Digitizer,The Beat Club,Le Syndicat Electronique,Nimoy,Imiafan,DJ Technician,Elevator Man,Morphogenetic,Noamm,Transpac,Half Mute,Kalcagni,Big City Lover,DJ Unisex,Self Learning System,TR_9009,ADRI.G,Luska,Marco Bernardi".split(",");
/* Other names, kept as text because they are techno, house, one-offs or not checked */
const AKA={doppler:"Gerald Donald's other names include Heinrich Mueller, Rudolf Klorzeiger, Dataphysix, Black Replica, Daughter Produkt, Dark Body Parameter, Avina Vishnu, Flexitone",drexciya:"James Stinson and Gerald Donald",advent:"G Flame & Mr. G, Soul Destroyaz, Man Made, Innersound, The Subjective, Manuel and Clive, The Cisco Kid (mostly techno)",model500:"Infiniti, X-Ray, Audio Tech, Model 600 (mostly techno)",optic:"KT-19941, Black Tokyo, Frequency",aux88:"Aux Men, and Black Tokyo with Blak Tony",adult:"Plasma Co., Artificial Material",rother:"Psi Performer, Family Lounge, Lord Sheper, Telekraft",dmxkrew:"EDMX, Bass Potato, 101 Force, Chester Louis III, David Michael Cross, House of Brakes",if:"Beverly Hills 808303, HOTT, Interr-Ference, Jungian Archetype",legowelt:"Smackos, Squadra Blanco, Salamandos, Chicago Shags, Macho Cat Garage, and dozens more",luke:"Achilles, Freezy Freeze, Karl Lindh, Dudes 303, Monkeyshop, Stilleben Soundsystem",versalife:"Conforce, Hexagon, Silent Harbour, Vernon Felicity",vc118a:"Mohlao, Multicast Dynamics",finlow:"Random Factor, Scarletron, Black Labs",bassjunkie:"Model Citizens, The Brink, The Resonance Committee",exaltics:"Robert Heise",alekstark:"Khosmaker, Elektrosher, Afterfuture, Invisible Man, and Star Whores with Moockie",divider:"Cage, Psiloc, Shadow Runner, Unknown Driver",darkvektor:"Crew Balance",univac:"Geistform",koa:"DJ Alex, Underrap",sdf:"C-System, 7053M4R14, Shökyo"};
/* Compilations and label rosters, from their track lists: title|label|year|link|artists here|other names on it. They show who shares records and add nothing to influence. */
const COMP=`From Beyond|Interdimensional Transmissions|1998|https://discogs.com/Various-From-Beyond/release/37130|if ectomorph godfather willweb soulodd lecar djk1|Sluts 'n' Strings, Krok, Shake, Synapse, Flexitone, 4E, Mike Paradinas
Elektro Domésticos|Tu Pierdes|1998|https://www.discogs.com/release/154674-Various-Elektro-Dom%C3%A9sticos|alekstark wunsch sace2 zetaes teen hippaly carlitos arcade supercine|
World Service (electro mix)|Mixed by Dave Clarke|2001|https://www.discogs.com/master/4113-Dave-Clarke-World-Service|djclarke rother tyrell adult japtel hacker dexter sirreal velcro djk1 decal zeta mas2008|Atomic Nation, Da Halz, Digitek Intelligence Assassins, G.D. Luxxe
Autobot|Satamile|2003|https://satamile.bandcamp.com/album/sat011-autobot-cd-compilation|ems scally decal scapeone freezie bolz airlock|Satamile
Satamile roster|Satamile, New York||https://satamile.bandcamp.com/artists|ems freezie bolz airlock blotnik divider decal exzakt lowfish sirreal scally umwelt middlemen bassjunkie transparent scapeone unn|A1 People, Bytecon, illektrolab, Metroneem, Heuristic Audio
Global Surveyor Phase 2|Dominance Electricity|2004|https://www.discogs.com/release/325295-Various-Global-Surveyor-Phase-2|dagobert dbs sbassship decal mandroid mas2008 gabgato primedom supremeja|Two Lines, E-Control, Ko Lute
World Service 2 (electro side)|Mixed by Dave Clarke|2005|https://www.discogs.com/master/43769-Dave-Clarke-World-Service-2|djclarke hacker dynarec tyrell advent imatran blotnik rother volsoc|Millimetric, David Carretta, RA-X, GDX, Mr. De'
Cultivated Electronics EP 002|Cultivated Electronics|2008|https://www.discogs.com/release/1339299-Various-Cultivated-Electronics-EP-002|sync24 adj junq mattw|
Cultivated Electronics EP 004|Cultivated Electronics|2009|https://www.discogs.com/Various-Cultivated-Electronics-EP-004/release/1870145|scally sync24 signaltype mattw|
Global Surveyor Phase 3|Dominance Electricity|2010|https://dominanceelectricity.bandcamp.com/album/global-surveyor-phase-3|djk1 dbs middlemen lektroid keenk gosub kalson sbassship blackford exaltics dagobert mesak gabgato directcontrol supremeja|Weltwirtschaft, Audiogenetics, Varia, Phundamental
Elektro Domésticos 2|Fundamental Records|2010|https://www.discogs.com/master/271985-Alek-Stark-Presents-Various-Elektro-Dom%C3%A9sticos-2|alekstark darkvektor negocius annie sdf unimate djhash replicante synthalien spanishrobots freezerockers activist vagon fastliner zuples ocp mokhardo atom jslop gallardo shorai mauri icebreaker meka neonwerk splitdj downrocks nfecto sace2|
Elektro Domésticos 3|Fundamental Records|2011|https://www.discogs.com/release/3710612-Various-Alek-Stark-Presents-Elektro-Dom%C3%A9sticos-3-Digital-Edition|alekstark zerkalo activist scapeone mcc atom synthalien replicante velcro divider meka univac negocius groof sdf dbs nfecto djhash unimate calagad freezerockers mokhardo vagon shorai mauri zuples annie icebreaker fastliner ocp neonwerk as1 proto70 geistform haselbain morillas|Classic Decay, Shann X, Ruptur3, Aquatech, Arkademode, Intranet
The Electro Compendium|Anti-Social Network|2012|https://discogs.com/Various-The-Electro-Compendium/master/470501|scally r214 galaxian plant43 mesak dexorcist landstrumm radioactive sirreal adj clatterbox decal sync24 darkvektor scapeone cosmicforce korrupted blackford luke nter exaltics volsoc dvsnme volum datassette manasyt dez pip datacrash alavux mattw weedjs as1|R21
World Electronix Volume 1|Cultivated Electronics|2012|https://cultivatedelectronics.bandcamp.com/album/world-electronix-volume-1|scally divider sync24 morphology|Deixis
Bass Agenda Vol 1|Bass Agenda|2013|https://www.discogs.com/master/817467-Various-Bass-Agenda-Vol-1-The-Fight-Against-The-Mundane|exaltics kartell middlemen nter korrupted w1b0 scapeone sync24 datacrash alavux|Dexterous Numerics, R21, Romplex, Miotek, illektrolab, Das Muster
Bass Agenda Vol 2|Bass Agenda|2014|https://bassagendarecordings.bandcamp.com/album/bass-agenda-vol-2-the-war-on-error-cd|willweb dynarec darkvektor dagobert|Robodrum, MicroControlUnit, Inkamera, Rogue Frequency
Elektro Diktators Vol 1|New Flesh|2015|https://www.discogs.com/master/787668-Various-Elektro-Diktators-Vol1-The-French-Dissidents|dynarec kartell umwelt jauzas|
Transhumanism|Bass Agenda|2016|https://bassagendarecordings.bandcamp.com/album/transhumanism-a-compilation-of-dutch-electro|w1b0 rxmode|TFHats, Slaves of Sinus
Global Surveyor Phase 4|Dominance Electricity|2018|https://dominanceelectricity.bandcamp.com/album/global-surveyor-phase-4|heliopause dbs aux88 middlemen dibuz kalson rother keenk tekkazula patronen wilx amperclap tyraell scally casimir lowsat nter lektroid fleck adj pixl rauschen visonia|Robyrt Hecht, Hardfloor, Obsolete Robotics
False Vacuum|Heinrich Mueller remixes, WéMè|2018|https://www.discogs.com/release/12570534-Heinrich-Mueller-False-Vacuum|doppler hacker advent stingray alekstark|Duplex, Tuxedomoon, Station Rose, Albert van Abbe
Our Own Algorithm Vol 1|Distrito 91|2022|https://distrito91.bandcamp.com/album/our-own-algorithm-vol-1|soundsynthesis darkvektor uhf|TR_9009
Our Own Algorithm Vol 2|Distrito 91|2023|https://distrito91.bandcamp.com/album/our-own-algorithm-vol-2|vinuesa kafka hoax|DJ Unisex, Self Learning System
False Vacuum Vol 2|Heinrich Mueller remixes, WéMè|2023|https://www.discogs.com/release/28269736-Heinrich-Mueller-False-Vacuum-Vol-2|doppler ultradyne exaltics jauzas advent|Duplex, Fasenuova, As One, White Car, Albert van Abbe
Theme of Electro Empire|12-inch|2003|https://technobass.substack.com/p/gabgato|gabgato splitdj blackford|
Cuentos Futuros|Aspecto Humano|2024|https://aspectohumano.bandcamp.com/album/ah013-various-cuentos-futuros|darkvektor colomer siarem gravedad|
Microm V/A Vol One|Microm|2025|https://www.meltingpot-records.net/producto/v-a-vol-one-microm-records-48/|negocius colomer allumynd vema ideograma bandit|Virtual Management
Global Surveyor Phase 1|Dominance Electricity|1998|https://dominanceelectricity.bandcamp.com/album/global-surveyor-phase-1|primedom dagobert|`.split("\n").map(l=>{const[title,label,year,url,ids,rest]=l.split("|");return{title,label,year:+year,url,ids:ids.split(" "),rest:rest?rest.split(", "):[]}});
