const IDIOMAS=[
{id:'en',nome:'Inglês',oi:'Hello',loc:'en-US',cor:'#2C5F8D',corE:'#264E73',luz:'#93C3E8'},
{id:'es',nome:'Espanhol',oi:'Hola',loc:'es-ES',cor:'#A0483F',corE:'#7D3C37',luz:'#EBA79D'},
{id:'it',nome:'Italiano',oi:'Ciao',loc:'it-IT',cor:'#3D7052',corE:'#325A44',luz:'#9FCDAC'},
{id:'fr',nome:'Francês',oi:'Bonjour',loc:'fr-FR',cor:'#5D5893',corE:'#4A467A',luz:'#BFB9EC'},
{id:'de',nome:'Alemão',oi:'Hallo',loc:'de-DE',cor:'#85612A',corE:'#6A4F26',luz:'#DFBE82'},
{id:'tr',nome:'Turco',oi:'Merhaba',loc:'tr-TR',cor:'#25706F',corE:'#205A5E',luz:'#86CBC9'}];
const BRUTO=`
#Saudações|Greetings|Saludos|Saluti|Salutations|Begrüßung|Selamlaşma
oi|hi|hola|ciao|salut|hallo|merhaba
tchau|bye|adiós|arrivederci|au revoir|tschüss|hoşça kal
bom dia|good morning|buenos días|buongiorno|bonjour|guten Morgen|günaydın
boa noite (ao chegar)|good evening|buenas noches|buonasera|bonsoir|guten Abend|iyi akşamlar
obrigado|thank you|gracias|grazie|merci|danke|teşekkür ederim
por favor|please|por favor|per favore|s'il vous plaît|bitte|lütfen
Tudo bem?|How are you?|¿Cómo estás?|Come stai?|Comment ça va ?|Wie geht's?|Nasılsın?
Estou bem, obrigado.|I'm fine, thank you.|Estoy bien, gracias.|Sto bene, grazie.|Je vais bien, merci.|Mir geht es gut, danke.|İyiyim, teşekkürler.
Qual é o seu nome?|What is your name?|¿Cómo te llamas?|Come ti chiami?|Comment tu t'appelles ?|Wie heißt du?|Adın ne?
Meu nome é Ana.|My name is Ana.|Me llamo Ana.|Mi chiamo Ana.|Je m'appelle Ana.|Ich heiße Ana.|Benim adım Ana.
Prazer em conhecer você.|Nice to meet you.|Mucho gusto.|Piacere di conoscerti.|Enchanté.|Freut mich.|Memnun oldum.
Até amanhã!|See you tomorrow!|¡Hasta mañana!|A domani!|À demain !|Bis morgen!|Yarın görüşürüz!
#Sobre mim|About me|Sobre mí|Su di me|À propos de moi|Über mich|Hakkımda
sim|yes|sí|sì|oui|ja|evet
não|no|no|no|non|nein|hayır
eu|I|yo|io|je|ich|ben
você|you|tú|tu|tu|du|sen
amigo|friend|amigo|amico|ami|Freund|arkadaş
trabalho|work|trabajo|lavoro|travail|Arbeit|iş
Eu sou do Brasil.|I am from Brazil.|Soy de Brasil.|Vengo dal Brasile.|Je viens du Brésil.|Ich komme aus Brasilien.|Brezilyalıyım.
Eu moro no Brasil.|I live in Brazil.|Vivo en Brasil.|Vivo in Brasile.|J'habite au Brésil.|Ich wohne in Brasilien.|Brezilya'da yaşıyorum.
Eu falo português.|I speak Portuguese.|Hablo portugués.|Parlo portoghese.|Je parle portugais.|Ich spreche Portugiesisch.|Portekizce konuşuyorum.
Eu trabalho numa loja.|I work in a store.|Trabajo en una tienda.|Lavoro in un negozio.|Je travaille dans un magasin.|Ich arbeite in einem Geschäft.|Bir mağazada çalışıyorum.
Quantos anos você tem?|How old are you?|¿Cuántos años tienes?|Quanti anni hai?|Quel âge as-tu ?|Wie alt bist du?|Kaç yaşındasın?
Tenho trinta anos.|I am thirty years old.|Tengo treinta años.|Ho trent'anni.|J'ai trente ans.|Ich bin dreißig Jahre alt.|Otuz yaşındayım.
#Números|Numbers|Números|Numeri|Nombres|Zahlen|Sayılar
um|one|uno|uno|un|eins|bir
dois|two|dos|due|deux|zwei|iki
três|three|tres|tre|trois|drei|üç
quatro|four|cuatro|quattro|quatre|vier|dört
cinco|five|cinco|cinque|cinq|fünf|beş
seis|six|seis|sei|six|sechs|altı
sete|seven|siete|sette|sept|sieben|yedi
oito|eight|ocho|otto|huit|acht|sekiz
nove|nine|nueve|nove|neuf|neun|dokuz
dez|ten|diez|dieci|dix|zehn|on
vinte|twenty|veinte|venti|vingt|zwanzig|yirmi
cem|one hundred|cien|cento|cent|hundert|yüz
#Comida e bebida|Food and drink|Comida y bebida|Cibo e bevande|À table|Essen und Trinken|Yemek ve içecek
água|water|agua|acqua|eau|Wasser|su
café|coffee|café|caffè|café|Kaffee|kahve
pão|bread|pan|pane|pain|Brot|ekmek
leite|milk|leche|latte|lait|Milch|süt
carne|meat|carne|carne|viande|Fleisch|et
fruta|fruit|fruta|frutta|fruit|Obst|meyve
Estou com fome.|I'm hungry.|Tengo hambre.|Ho fame.|J'ai faim.|Ich habe Hunger.|Acıktım.
Estou com sede.|I'm thirsty.|Tengo sed.|Ho sete.|J'ai soif.|Ich habe Durst.|Susadım.
Eu quero um café.|I want a coffee.|Quiero un café.|Voglio un caffè.|Je veux un café.|Ich möchte einen Kaffee.|Bir kahve istiyorum.
Eu gosto de frango.|I like chicken.|Me gusta el pollo.|Mi piace il pollo.|J'aime le poulet.|Ich mag Hähnchen.|Tavuk severim.
Eu não como carne.|I don't eat meat.|No como carne.|Non mangio carne.|Je ne mange pas de viande.|Ich esse kein Fleisch.|Et yemiyorum.
Está muito gostoso!|It's delicious!|¡Está muy rico!|È buonissimo!|C'est délicieux !|Das schmeckt sehr gut!|Çok lezzetli!
#Família|Family|Familia|Famiglia|Famille|Familie|Aile
mãe|mother|madre|madre|mère|Mutter|anne
pai|father|padre|padre|père|Vater|baba
irmão|brother|hermano|fratello|frère|Bruder|erkek kardeş
irmã|sister|hermana|sorella|sœur|Schwester|kız kardeş
filho|son|hijo|figlio|fils|Sohn|oğul
filha|daughter|hija|figlia|fille|Tochter|kız
Esta é a minha mãe.|This is my mother.|Esta es mi madre.|Questa è mia madre.|Voici ma mère.|Das ist meine Mutter.|Bu benim annem.
Tenho dois irmãos.|I have two brothers.|Tengo dos hermanos.|Ho due fratelli.|J'ai deux frères.|Ich habe zwei Brüder.|İki erkek kardeşim var.
Você tem filhos?|Do you have children?|¿Tienes hijos?|Hai figli?|Tu as des enfants ?|Hast du Kinder?|Çocuğun var mı?
Eu sou casado.|I am married.|Estoy casado.|Sono sposato.|Je suis marié.|Ich bin verheiratet.|Evliyim.
Minha família é grande.|My family is big.|Mi familia es grande.|La mia famiglia è grande.|Ma famille est grande.|Meine Familie ist groß.|Ailem büyük.
Sinto saudade de você.|I miss you.|Te echo de menos.|Mi manchi.|Tu me manques.|Ich vermisse dich.|Seni özlüyorum.
#Dias e horas|Days and time|Días y horas|Giorni e ore|Jours et heures|Tage und Zeit|Günler ve saat
hoje|today|hoy|oggi|aujourd'hui|heute|bugün
amanhã|tomorrow|mañana|domani|demain|morgen|yarın
ontem|yesterday|ayer|ieri|hier|gestern|dün
agora|now|ahora|adesso|maintenant|jetzt|şimdi
dia|day|día|giorno|jour|Tag|gün
semana|week|semana|settimana|semaine|Woche|hafta
Que horas são?|What time is it?|¿Qué hora es?|Che ore sono?|Quelle heure est-il ?|Wie spät ist es?|Saat kaç?
São três horas.|It's three o'clock.|Son las tres.|Sono le tre.|Il est trois heures.|Es ist drei Uhr.|Saat üç.
Hoje é segunda-feira.|Today is Monday.|Hoy es lunes.|Oggi è lunedì.|Aujourd'hui, c'est lundi.|Heute ist Montag.|Bugün pazartesi.
A que horas abre?|What time does it open?|¿A qué hora abre?|A che ora apre?|À quelle heure ça ouvre ?|Wann öffnet es?|Saat kaçta açılıyor?
Estou atrasado.|I am late.|Llego tarde.|Sono in ritardo.|Je suis en retard.|Ich bin spät dran.|Geç kaldım.
Vejo você na sexta.|See you on Friday.|Nos vemos el viernes.|Ci vediamo venerdì.|On se voit vendredi.|Wir sehen uns am Freitag.|Cuma günü görüşürüz.
#Na rua|On the street|En la calle|Per strada|Dans la rue|Auf der Straße|Sokakta
rua|street|calle|strada|rue|Straße|sokak
esquerda|left|izquierda|sinistra|gauche|links|sol
direita|right|derecha|destra|droite|rechts|sağ
perto|near|cerca|vicino|près|nah|yakın
longe|far|lejos|lontano|loin|weit|uzak
praça|square|plaza|piazza|place|Platz|meydan
Onde fica o banheiro?|Where is the bathroom?|¿Dónde está el baño?|Dov'è il bagno?|Où sont les toilettes ?|Wo ist die Toilette?|Tuvalet nerede?
Vire à esquerda.|Turn left.|Gire a la izquierda.|Giri a sinistra.|Tournez à gauche.|Biegen Sie links ab.|Sola dönün.
Siga em frente.|Go straight ahead.|Siga todo recto.|Vada sempre dritto.|Allez tout droit.|Gehen Sie geradeaus.|Düz gidin.
É longe daqui?|Is it far from here?|¿Está lejos de aquí?|È lontano da qui?|C'est loin d'ici ?|Ist es weit von hier?|Buradan uzak mı?
Estou perdido.|I am lost.|Estoy perdido.|Mi sono perso.|Je suis perdu.|Ich habe mich verlaufen.|Kayboldum.
Pode me mostrar no mapa?|Can you show me on the map?|¿Puede mostrármelo en el mapa?|Può mostrarmelo sulla mappa?|Pouvez-vous me montrer sur la carte ?|Können Sie es mir auf der Karte zeigen?|Haritada gösterebilir misiniz?
#Viagem|Travel|Viajes|Viaggi|Voyage|Reisen|Seyahat
aeroporto|airport|aeropuerto|aeroporto|aéroport|Flughafen|havalimanı
trem|train|tren|treno|train|Zug|tren
ônibus|bus|autobús|autobus|bus|Bus|otobüs
passagem|ticket|billete|biglietto|billet|Fahrkarte|bilet
mala|suitcase|maleta|valigia|valise|Koffer|bavul
passaporte|passport|pasaporte|passaporto|passeport|Reisepass|pasaport
Quanto custa a passagem?|How much is the ticket?|¿Cuánto cuesta el billete?|Quanto costa il biglietto?|Combien coûte le billet ?|Wie viel kostet die Fahrkarte?|Bilet ne kadar?
De onde sai o trem?|Where does the train leave from?|¿De dónde sale el tren?|Da dove parte il treno?|D'où part le train ?|Wo fährt der Zug ab?|Tren nereden kalkıyor?
Perdi a minha mala.|I lost my suitcase.|He perdido mi maleta.|Ho perso la mia valigia.|J'ai perdu ma valise.|Ich habe meinen Koffer verloren.|Bavulumu kaybettim.
Estou aqui de férias.|I'm here on vacation.|Estoy aquí de vacaciones.|Sono qui in vacanza.|Je suis ici en vacances.|Ich bin hier im Urlaub.|Burada tatildeyim.
Me leve a este endereço, por favor.|Take me to this address, please.|Lléveme a esta dirección, por favor.|Mi porti a questo indirizzo, per favore.|Emmenez-moi à cette adresse, s'il vous plaît.|Bringen Sie mich bitte zu dieser Adresse.|Beni bu adrese götürün, lütfen.
Uma passagem para o centro.|One ticket to downtown.|Un billete para el centro.|Un biglietto per il centro.|Un billet pour le centre-ville.|Eine Fahrkarte in die Innenstadt.|Şehir merkezine bir bilet.
#Hotel|Hotel|Hotel|Albergo|Hôtel|Hotel|Otel
quarto|room|habitación|camera|chambre|Zimmer|oda
chave|key|llave|chiave|clé|Schlüssel|anahtar
cama|bed|cama|letto|lit|Bett|yatak
toalha|towel|toalla|asciugamano|serviette|Handtuch|havlu
chuveiro|shower|ducha|doccia|douche|Dusche|duş
noite|night|noche|notte|nuit|Nacht|gece
Tenho uma reserva.|I have a reservation.|Tengo una reserva.|Ho una prenotazione.|J'ai une réservation.|Ich habe eine Reservierung.|Rezervasyonum var.
Tem quarto livre?|Do you have a room available?|¿Tiene una habitación libre?|Avete una camera libera?|Vous avez une chambre libre ?|Haben Sie ein Zimmer frei?|Boş odanız var mı?
Quanto é por noite?|How much is it per night?|¿Cuánto es por noche?|Quanto costa a notte?|C'est combien par nuit ?|Was kostet es pro Nacht?|Geceliği ne kadar?
Qual é a senha do wi-fi?|What is the Wi-Fi password?|¿Cuál es la contraseña del wifi?|Qual è la password del wifi?|Quel est le mot de passe du wifi ?|Wie ist das WLAN-Passwort?|Wifi şifresi nedir?
O café da manhã está incluído?|Is breakfast included?|¿El desayuno está incluido?|La colazione è inclusa?|Le petit-déjeuner est compris ?|Ist das Frühstück inbegriffen?|Kahvaltı dahil mi?
O chuveiro não funciona.|The shower doesn't work.|La ducha no funciona.|La doccia non funziona.|La douche ne marche pas.|Die Dusche funktioniert nicht.|Duş çalışmıyor.
#Restaurante|Restaurant|Restaurante|Ristorante|Restaurant|Restaurant|Restoran
cardápio|menu|menú|menù|carte|Speisekarte|menü
mesa|table|mesa|tavolo|table|Tisch|masa
conta|bill|cuenta|conto|addition|Rechnung|hesap
garçom|waiter|camarero|cameriere|serveur|Kellner|garson
prato|plate|plato|piatto|assiette|Teller|tabak
copo|glass|vaso|bicchiere|verre|Glas|bardak
Uma mesa para dois, por favor.|A table for two, please.|Una mesa para dos, por favor.|Un tavolo per due, per favore.|Une table pour deux, s'il vous plaît.|Einen Tisch für zwei, bitte.|İki kişilik bir masa, lütfen.
O cardápio, por favor.|The menu, please.|El menú, por favor.|Il menù, per favore.|La carte, s'il vous plaît.|Die Speisekarte, bitte.|Menü, lütfen.
A conta, por favor.|The bill, please.|La cuenta, por favor.|Il conto, per favore.|L'addition, s'il vous plaît.|Die Rechnung, bitte.|Hesap, lütfen.
O que você recomenda?|What do you recommend?|¿Qué recomienda?|Cosa consiglia?|Qu'est-ce que vous recommandez ?|Was empfehlen Sie?|Ne önerirsiniz?
Sem gelo, por favor.|No ice, please.|Sin hielo, por favor.|Senza ghiaccio, per favore.|Sans glaçons, s'il vous plaît.|Ohne Eis, bitte.|Buzsuz, lütfen.
Posso pagar com cartão?|Can I pay by card?|¿Puedo pagar con tarjeta?|Posso pagare con la carta?|Je peux payer par carte ?|Kann ich mit Karte zahlen?|Kartla ödeyebilir miyim?
#Compras|Shopping|Compras|Acquisti|Achats|Einkaufen|Alışveriş
loja|store|tienda|negozio|magasin|Geschäft|mağaza
dinheiro|money|dinero|soldi|argent|Geld|para
barato|cheap|barato|economico|bon marché|billig|ucuz
caro|expensive|caro|caro|cher|teuer|pahalı
camisa|shirt|camisa|camicia|chemise|Hemd|gömlek
sapato|shoe|zapato|scarpa|chaussure|Schuh|ayakkabı
Quanto custa?|How much is it?|¿Cuánto cuesta?|Quanto costa?|Combien ça coûte ?|Was kostet das?|Ne kadar?
É caro demais.|It's too expensive.|Es demasiado caro.|È troppo caro.|C'est trop cher.|Das ist zu teuer.|Çok pahalı.
Tem um tamanho maior?|Do you have a bigger size?|¿Tiene una talla más grande?|Avete una taglia più grande?|Vous avez une taille plus grande ?|Haben Sie das eine Nummer größer?|Daha büyük bedeni var mı?
Posso experimentar?|Can I try it on?|¿Puedo probármelo?|Posso provarlo?|Je peux l'essayer ?|Kann ich es anprobieren?|Deneyebilir miyim?
Só estou olhando.|I'm just looking.|Solo estoy mirando.|Sto solo guardando.|Je regarde seulement.|Ich schaue mich nur um.|Sadece bakıyorum.
Vou levar este.|I'll take this one.|Me llevo este.|Prendo questo.|Je prends celui-ci.|Ich nehme das hier.|Bunu alıyorum.
#Ajuda e saúde|Help and health|Ayuda y salud|Aiuto e salute|Aide et santé|Hilfe und Gesundheit|Yardım ve sağlık
ajuda|help|ayuda|aiuto|aide|Hilfe|yardım
médico|doctor|médico|medico|médecin|Arzt|doktor
hospital|hospital|hospital|ospedale|hôpital|Krankenhaus|hastane
farmácia|pharmacy|farmacia|farmacia|pharmacie|Apotheke|eczane
polícia|police|policía|polizia|police|Polizei|polis
dor|pain|dolor|dolore|douleur|Schmerz|ağrı
Preciso de ajuda.|I need help.|Necesito ayuda.|Ho bisogno di aiuto.|J'ai besoin d'aide.|Ich brauche Hilfe.|Yardıma ihtiyacım var.
Chame uma ambulância!|Call an ambulance!|¡Llame a una ambulancia!|Chiami un'ambulanza!|Appelez une ambulance !|Rufen Sie einen Krankenwagen!|Ambulans çağırın!
Não me sinto bem.|I don't feel well.|No me siento bien.|Non mi sento bene.|Je ne me sens pas bien.|Ich fühle mich nicht gut.|Kendimi iyi hissetmiyorum.
Não entendo.|I don't understand.|No entiendo.|Non capisco.|Je ne comprends pas.|Ich verstehe nicht.|Anlamıyorum.
Fale mais devagar, por favor.|Speak more slowly, please.|Hable más despacio, por favor.|Parli più lentamente, per favore.|Parlez plus lentement, s'il vous plaît.|Sprechen Sie bitte langsamer.|Daha yavaş konuşun, lütfen.
Tenho alergia a amendoim.|I'm allergic to peanuts.|Soy alérgico a los cacahuetes.|Sono allergico alle arachidi.|Je suis allergique aux arachides.|Ich bin allergisch gegen Erdnüsse.|Yer fıstığına alerjim var.
`;
const COLS=['pt','en','es','it','fr','de','tr'],UNIDADES=[];
BRUTO.trim().split('\n').forEach(l=>{const t=l[0]=='#',v=(t?l.slice(1):l).split('|'),o={};COLS.forEach((c,i)=>o[c]=v[i]);
 if(t)UNIDADES.push({nome:o,itens:[]});else{const u=UNIDADES[UNIDADES.length-1];o.k=(UNIDADES.length-1)+'.'+u.itens.length;o.frase=u.itens.length>5;u.itens.push(o)}});
const NUM={en:'one two three four five six seven eight nine ten twenty thirty hundred',es:'uno dos tres cuatro cinco seis siete ocho nueve diez veinte treinta cien',it:'uno due tre quattro cinque sei sette otto nove dieci venti trent cento',fr:'un deux trois quatre cinq six sept huit neuf dix vingt trente cent',de:'eins zwei drei vier funf sechs sieben acht neun zehn zwanzig dreissig hundert',tr:'bir iki uc dort bes alti yedi sekiz dokuz on yirmi otuz yuz'};
const NV=[1,2,3,4,5,6,7,8,9,10,20,30,100];
