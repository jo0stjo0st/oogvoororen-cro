import {devices} from "./selection-data";
const names=["Pure Charge&Go MaX 7","Oticon Intent 1 miniRITE","Phonak Audéo EON Sphere E90","ReSound Vivia 960","Silk Charge&Go IX 7","Bernafon Encanta 400 Pro miniRITE","Phonak Audéo EON E90","Phonak Audéo Fit L90","Insio Charge&Go CIC IX 7","Active Mini IX 7","Styletto IX 7","Oticon Zeal 1","Starkey Signature Series 24 CIC R NW","Pure Charge&Go BCT IX 7","Insio IX 7 - IIC"];
type Story={title:string;intro:string;test:string;entries:[model:number,reason:string,description:string,technology?:string,rankReason?:string][]};
export const stories:Record<string,Story>={
 allround:{title:"De 5 beste allround hoorapparaten van 2026",intro:"De Signia MaX 7 staat bovenaan omdat hij gesprekken met wisselende sprekers ondersteunt en automatisch galm vermindert. Voor uw eigen keuze telt vooral waar ú moeite hebt met horen. Bij elk toestel leest u daarom wat de doorslag gaf voor zijn plek in de top vijf.",test:"Denk aan één moment waarop u onlangs iets miste. Bijvoorbeeld: ‘Aan tafel versta ik de persoon naast me goed, maar zodra iemand aan de overkant iets zegt, raak ik de draad kwijt.’ Met zo’n voorbeeld, uw gehoormeting en uw budget kan de audioloog gericht één toestel adviseren.",entries:[
  [
    0,
    "Als het gesprek steeds van spreker wisselt",
    "Tijdens een familiediner vertelt iemand tegenover u een verhaal. Halverwege vult uw buurvrouw iets aan en even later reageert iemand aan het andere uiteinde van de tafel. Juist dat heen en weer schakelen maakt een groepsgesprek vermoeiend.",
    "De MaX 7 gebruikt vier samenwerkende netwerken om onder meer stemmen, omgevingsgeluid en uw eigen stem afzonderlijk te verwerken. Het toestel past de ondersteuning aan terwijl het gesprek verandert.",
    "Voor de eerste plaats telt voor ons vooral hoe veelzijdig het toestel is. De MaX 7 helpt u een gesprek te volgen als de spreker wisselt én vermindert automatisch galm. Dat komt zowel aan een volle eettafel als in een grote zaal van pas."
  ],
  [
    1,
    "Als u ook wilt horen wat er om u heen gebeurt",
    "U wandelt met een vriend langs een drukke straat. U wilt hem verstaan, maar ook horen dat er achter u een fiets aankomt. Zodra u bij een etalage stilstaat en naar hem toe draait, verandert waar u naar luistert.",
    "De sensoren van de Intent 1 nemen mee hoe u uw hoofd en lichaam beweegt, of u zelf praat en welke geluiden er om u heen zijn. Daarmee schat het toestel in waar uw aandacht ligt. Het geeft spraak extra nadruk en laat tegelijk ruimte voor de omgeving.",
    "De Intent 1 blinkt uit als u een gesprek wilt volgen én wilt blijven horen wat er om u heen gebeurt. Voor onze allroundkeuze weegt het volgen van meerdere sprekers aan één tafel net iets zwaarder."
  ],
  [
    2,
    "Als achtergrondlawaai stemmen overstemt",
    "In een rustig café verstaat u uw tafelgenoot prima. Een uur later zit de zaak vol en moet u steeds vragen wat diezelfde persoon zei. U hoort nog steeds dat er iemand praat, maar de woorden gaan op in het geroezemoes.",
    "De Sphere heeft een aparte chip die spraak uit het achtergrondgeluid helpt halen, ook als stemmen van verschillende kanten komen. Het toestel herkent bovendien wanneer u van een drukke ruimte naar een rustige omgeving gaat en past de instellingen automatisch aan.",
    "De Sphere verdient zijn plek vooral op momenten waarop stemmen wegvallen in het lawaai. Als een druk restaurant voor u de lastigste omgeving is, kan die sterke kant belangrijker zijn dan de plek in deze lijst."
  ],
  [
    3,
    "Als u een klein toestel achter het oor wilt",
    "Een hoorapparaat draagt u vaak van ’s morgens tot ’s avonds. Zeker als u ook een bril draagt, kan een paar millimeter achter het oor verschil maken. De Vivia combineert een kleine behuizing met extra ondersteuning voor gesprekken in rumoer.",
    "Een aparte chip helpt stemmen van storende geluiden te onderscheiden. Het doel is dat u uw gesprekspartner makkelijker kunt volgen en tegelijk de sfeer van de ruimte blijft horen, zoals de muziek op de achtergrond.",
    "De Vivia combineert twee wensen die vaak samengaan: weinig ruimte innemen achter het oor en toch ondersteuning bieden in druk gezelschap. Vooral voor brildragers kan dat kleine formaat de doorslag geven."
  ],
  [
    4,
    "Als u liever niets achter uw oor draagt",
    "Bij de Silk zit het hele hoorapparaat in uw gehoorgang. Dat laat de ruimte achter uw oor vrij voor een bril of zonnebril. Ook als u graag een zo onopvallend mogelijk toestel draagt, is dit model het proberen waard.",
    "De audioloog kiest samen met u een zacht dopje dat bij uw gehoorgang past. Er hoeft dus niet eerst een behuizing op maat gemaakt te worden. U kunt de Silk meteen passen, via de Signia-app bedienen en onderweg in het doosje opladen.",
    "De Silk is de enige in deze top vijf die volledig in uw oor zit. Dat is een groot voordeel als u niets achter uw oor wilt dragen. De vorm van uw gehoorgang bepaalt wel hoe prettig hij zit. Daarom is hij minder breed inzetbaar als allroundkeuze."
  ]
]},
 sociaal:{title:"5 hoorapparaten voor gesprekken in gezelschap",intro:"In een restaurant wilt u uw tafelgenoten horen zonder elk gesprek om u heen te hoeven volgen. Deze vijf modellen pakken die uitdaging verschillend aan.",test:"Ga met drie mensen aan tafel zitten. Laat de sprekers afwisselen en let op of u ook iemand naast u verstaat.",entries:[
 [0,"Wisselende sprekers","De MaX 7 ondersteunt meerdere stemmen in een groep. Dat komt van pas wanneer een gesprek van de ene naar de andere kant van de tafel verschuift."],
 [1,"Meedraaien met uw aandacht","Sensoren registreren uw bewegingen en spraakactiviteit. Zo kan het toestel reageren wanneer u zich naar iemand anders in de groep richt."],
 [2,"Een rumoerig restaurant","De aparte Sphere-chip richt zich op het onderscheiden van spraak en achtergrondgeluid, ook bij stemmen uit verschillende richtingen."],
 [3,"Drukke ontvangsten","De Vivia gebruikt een neuraal netwerk om stemmen van omgevingsgeluid te onderscheiden. Test dit eens op een receptie met muziek op de achtergrond."],
 [8,"Aan tafel met een bril","Dit toestel zit op maat in uw gehoorgang. U houdt ruimte achter het oor voor uw bril en kunt tijdens de proef ervaren hoe goed u tafelgenoten volgt."]]},
 muziek:{title:"5 hoorapparaten voor muziekliefhebbers",intro:"Muziek heeft andere accenten dan spraak. Een piano moet zacht kunnen beginnen, terwijl een vol orkest niet scherp mag klinken. Daarom kijken we hier naar klank en instelmogelijkheden.",test:"Neem een vertrouwd muziekstuk mee. Luister naar zang, bas en hoge tonen en vergelijk het gewone programma met de muziekinstelling.",entries:[
 [5,"Klank van instrumenten","Het muziekprogramma van de Encanta is ontwikkeld met aandacht voor muziekweergave. Luister of u in een druk arrangement de afzonderlijke instrumenten blijft herkennen."],
 [1,"Van gesprek naar concert","Met MyMusic kunt u een aparte muziekinstelling gebruiken. Vergelijk bij een liveoptreden de klank van de stemmen met die van de begeleiding."],
 [0,"Afstellen op uw smaak","Het brede frequentiebereik biedt ruimte voor persoonlijke afstelling. Bespreek met uw audioloog of u vooral thuis muziek draait of zelf een instrument bespeelt."],
 [13,"Muziek vanaf uw telefoon","Bluetooth Classic biedt een manier om muziek rechtstreeks te beluisteren. Controleer met uw eigen telefoon hoe de verbinding en volumeregeling werken."],
 [2,"Zang en achtergrondgeluid","Wie afwisselt tussen praten en luisteren kan dit model in beide situaties testen. Vergelijk vooral of de muziek tijdens stiltes in het gesprek natuurlijk blijft klinken."]]},
 natuur:{title:"5 hoorapparaten voor buiten en in de natuur",intro:"Tijdens een wandeling wilt u zachte vogelgeluiden opmerken én een gesprek kunnen voeren. Wind, voetstappen en verkeer maken die combinatie lastig.",test:"Loop een deel van uw vaste route met en zonder gezelschap. Let op windruis, zachte omgevingsgeluiden en de stem naast u.",entries:[
 [1,"Zachte en harde geluiden","De Intent verwerkt informatie over uw beweging en omgeving. Probeer of u tijdens een gesprek ook de geluiden van het bos blijft opmerken."],
 [0,"Praten tijdens het wandelen","De MaX 7 biedt ondersteuning bij gesprekken onderweg. Let op de stem naast u als u zelf recht vooruit kijkt."],
 [2,"Van park naar straat","Automatische aanpassing aan de luisteromgeving is handig als u vanuit een rustig park langs een drukke weg loopt."],
 [5,"Samen op pad","De Encanta houdt rekening met beweging. Vergelijk de verstaanbaarheid wanneer u naast elkaar loopt en wanneer u stilstaat om te praten."],
 [4,"Ruimte voor een zonnebril","Met de Silk blijft de plek achter uw oren vrij. Test de pasvorm met een zonnebril en een pet tijdens een lange wandeling."]]},
 sport:{title:"5 hoorapparaten voor wie graag beweegt",intro:"Bij het sporten tellen pasvorm, wind en verstaanbaarheid onderweg. Wat prettig zit tijdens een wandeling kan met een helm heel anders aanvoelen.",test:"Neem uw sportbril of helm mee en controleer de pasvorm tijdens beweging. Vraag ook hoe u de toestellen na het sporten droogt.",entries:[
 [6,"Veel onderweg","Probeer hoe de behuizing achter uw oor blijft zitten wanneer u beweegt en van richting verandert."],
 [0,"Wandelen met een groep","Test de ondersteuning voor gesprekken onderweg wanneer iemand afwisselend naast en achter u loopt."],
 [7,"Bewegen en meten","De Fit combineert horen met hartslagregistratie. Laat tijdens uw afspraak zien welke functies u op uw telefoon wilt gebruiken."],
 [9,"Een vertrouwde oordopvorm","De Active Mini lijkt op een draadloos oortje. Controleer of het dopje ook bij bukken goed blijft zitten."],
 [4,"Onder een helm","De Silk laat ruimte achter het oor. Probeer uw helm op en af te zetten zonder het toestel te verplaatsen."]]},
 gadget:{title:"5 hoorapparaten voor technologieliefhebbers",intro:"De slimste functie is er een die u dagelijks gebruikt. Vergelijk bediening, verbindingen, automatische geluidsverwerking en ontwerp.",test:"Neem uw telefoon mee en probeer een oproep, het wisselen van programma en het aanpassen van het volume.",entries:[
 [8,"Techniek op maat","De Insio combineert een op maat gemaakte behuizing met opladen. Bekijk hoe u het toestel in de lader plaatst en bedient."],
 [2,"Een aparte chip voor spraak","De Sphere-chip helpt spraak en ruis uit elkaar te halen. Vergelijk het effect in een omgeving met veel pratende mensen."],
 [9,"De uitstraling van oordopjes","Dit model lijkt op een draadloos oortje. Bekijk welke bedieningsmogelijkheden u zelf prettig vindt."],
 [10,"Slank ontwerp","De langwerpige behuizing valt achter uw oor. Probeer hoe deze past naast de poot van uw bril."],
 [13,"Verbinden via Bluetooth Classic","Interessant als u rechtstreeks wilt bellen en muziek wilt streamen. Test de koppeling met uw eigen apparaten."]]},
 discreet:{title:"5 kleine hoorapparaten voor in het oor",intro:"Hoe zichtbaar een hoorapparaat is, hangt ook af van uw gehoorgang. Vergelijk een zacht dopje met maatwerk en let op het gemak van inzetten en uitnemen.",test:"Zet het toestel zelf in, praat hardop en probeer het weer uit te nemen. Kijk ook of u de kleine onderdelen goed kunt hanteren.",entries:[
 [4,"Zacht dopje","De Silk wordt met een passend dopje in uw gehoorgang gedragen. Probeer verschillende maten voor een comfortabele afsluiting."],
 [11,"Compact en oplaadbaar","De Zeal combineert een klein formaat met opladen. Controleer of u het toestel gemakkelijk uit de lader kunt pakken."],
 [12,"Een vorm voor uw oor","Een CIC-model zit in de gehoorgang. Laat beoordelen hoeveel ruimte er in uw oor is en hoe de pasvorm aanvoelt."],
 [9,"Zichtbaar als oortje","De Active Mini heeft de vorm van een draadloos oortje. Een alternatief als u geen behuizing achter uw oor wilt."],
 [8,"Oplaadbaar maatwerk","Dit model wordt voor uw gehoorgang gemaakt. Handig als u geen losse batterijtjes wilt verwisselen."]]},
 charge:{title:"5 oplaadbare hoorapparaten",intro:"Wilt u geen kleine batterijen verwisselen? Let naast de gebruiksduur ook op het gemak van de lader en de manier waarop u het toestel vastpakt.",test:"Plaats beide toestellen zelf in de lader. Controleer of u duidelijk kunt zien wanneer ze laden en vraag naar de gebruiksduur bij veel streamen.",entries:[
 [0,"Een dag met veel gesprekken","Bespreek uw dagritme en laat zien hoeveel u belt of streamt. Zo kunt u beoordelen of de gebruiksduur bij u past."],
 [4,"Klein en zonder losse batterij","De Silk zit in het oor. Probeer of u de kleine toestellen ook zonder bril in de juiste laadopening krijgt."],
 [1,"Laden op een vaste plek","Test of u het toestel gemakkelijk achter uw oor vandaan haalt en in de lader op uw nachtkastje zet."],
 [3,"Compact achter het oor","Vergelijk de grip op deze kleine behuizing en de zichtbaarheid van de laadindicator."],
 [8,"Op maat gemaakt","Bij deze Insio combineert u een persoonlijke pasvorm met opladen. Bekijk hoe u links en rechts uit elkaar houdt."]]}
};
export function picks(story:Story){
 return story.entries.map(([id,reason,description,technology,rankReason])=>({device:devices.find(d=>d.label===names[id])!,reason,description,technology,rankReason}));
}
