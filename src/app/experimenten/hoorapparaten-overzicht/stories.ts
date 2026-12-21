import {devices} from "./selection-data";
const names=["Pure Charge&Go MaX 7","Oticon Intent 1 miniRITE","Phonak Audéo EON Sphere E90","ReSound Vivia 960","Silk Charge&Go IX 7","Bernafon Encanta 400 Pro miniRITE","Phonak Audéo EON E90","Phonak Audéo Fit L90","Insio Charge&Go CIC IX 7","Active Mini IX 7","Styletto IX 7","Oticon Zeal 1","Starkey Signature Series 24 CIC R NW","Pure Charge&Go BCT IX 7","Insio IX 7 - IIC"];
type Story={title:string;intro:string;test:string;entries:[number,string,string][]};
export const stories:Record<string,Story>={
 allround:{title:"De 5 beste allround hoorapparaten van 2026",intro:"Van een rustig ontbijt tot een etentje met vrienden: een allround hoorapparaat moet soepel meebewegen. De Signia MaX 7 staat bovenaan vanwege de manier waarop het gesprekken met meerdere sprekers volgt.",test:"Probeer hetzelfde toestel thuis, op straat en in een druk restaurant. Let op hoeveel moeite het kost om de draad van een gesprek vast te houden.",entries:[
 [0,"Gesprekken in gezelschap","Aan een volle tafel wisselt de spreker voortdurend. Vier neurale netwerken verwerken onder meer spraak, achtergrondgeluid en uw eigen stem. Dat maakt dit model interessant als u in de loop van de dag vaak van luisteromgeving wisselt."],
 [1,"Aandacht voor uw omgeving","De Intent 1 houdt rekening met spraak én met bewegingen van uw hoofd en lichaam. Draait u zich tijdens een wandeling naar uw gesprekspartner, dan gebruikt het toestel die informatie om in te schatten waar uw aandacht ligt."],
 [2,"Spraak boven het rumoer","In een rumoerig café komen stemmen van verschillende kanten. De Sphere-chip helpt spraak van achtergrondgeluid te onderscheiden. De instellingen veranderen automatisch wanneer u het café uitloopt."],
 [3,"Klein achter het oor","De Vivia combineert een compacte behuizing met een aparte chip die spraak van storende geluiden helpt scheiden. Een interessante combinatie als u een klein toestel wilt en regelmatig in drukke ruimtes komt."],
 [4,"Discreet in het oor","Draagt u een bril of wilt u liever niets achter uw oren? De Silk zit in de gehoorgang met een zacht dopje. Probeer ook even hoe uw eigen stem klinkt en of het dopje na een lange dag nog prettig zit."]]},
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
 return story.entries.map(([id,reason,description])=>({device:devices.find(d=>d.label===names[id])!,reason,description}));
}
