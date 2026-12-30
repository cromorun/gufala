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
cardápio|menu|carta|menù|carte|Speisekarte|menü
mesa|table|mesa|tavolo|table|Tisch|masa
conta|check|cuenta|conto|addition|Rechnung|hesap
garçom|waiter|camarero|cameriere|serveur|Kellner|garson
prato|plate|plato|piatto|assiette|Teller|tabak
copo|glass|vaso|bicchiere|verre|Glas|bardak
Uma mesa para dois, por favor.|A table for two, please.|Una mesa para dos, por favor.|Un tavolo per due, per favore.|Une table pour deux, s'il vous plaît.|Einen Tisch für zwei, bitte.|İki kişilik bir masa, lütfen.
O cardápio, por favor.|The menu, please.|La carta, por favor.|Il menù, per favore.|La carte, s'il vous plaît.|Die Speisekarte, bitte.|Menü, lütfen.
A conta, por favor.|The check, please.|La cuenta, por favor.|Il conto, per favore.|L'addition, s'il vous plaît.|Die Rechnung, bitte.|Hesap, lütfen.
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
#Rotina|Daily routine|Rutina|Vita quotidiana|Routine|Alltag|Günlük hayat
manhã|morning|mañana|mattina|matin|Morgen|sabah
tarde|afternoon|tarde|pomeriggio|après-midi|Nachmittag|öğleden sonra
escola|school|escuela|scuola|école|Schule|okul
café da manhã|breakfast|desayuno|colazione|petit-déjeuner|Frühstück|kahvaltı
almoço|lunch|almuerzo|pranzo|déjeuner|Mittagessen|öğle yemeği
jantar|dinner|cena|cena|dîner|Abendessen|akşam yemeği
Eu acordo cedo.|I wake up early.|Me despierto temprano.|Mi sveglio presto.|Je me réveille tôt.|Ich wache früh auf.|Erken uyanırım.
Vou trabalhar de ônibus.|I go to work by bus.|Voy al trabajo en autobús.|Vado al lavoro in autobus.|Je vais au travail en bus.|Ich fahre mit dem Bus zur Arbeit.|İşe otobüsle giderim.
Eu almoço em casa.|I have lunch at home.|Almuerzo en casa.|Pranzo a casa.|Je déjeune à la maison.|Ich esse zu Hause zu Mittag.|Öğle yemeğini evde yerim.
Chego em casa à noite.|I get home at night.|Llego a casa por la noche.|Arrivo a casa la sera.|Je rentre à la maison le soir.|Ich komme abends nach Hause.|Akşam eve gelirim.
Eu vou dormir tarde.|I go to bed late.|Me acuesto tarde.|Vado a letto tardi.|Je me couche tard.|Ich gehe spät ins Bett.|Geç yatarım.
Aos domingos eu descanso.|I rest on Sundays.|Los domingos descanso.|La domenica mi riposo.|Je me repose le dimanche.|Sonntags ruhe ich mich aus.|Pazar günleri dinlenirim.
#Casa|Home|Casa|Casa|Maison|Zuhause|Ev
casa|house|casa|casa|maison|Haus|ev
cozinha|kitchen|cocina|cucina|cuisine|Küche|mutfak
banheiro|bathroom|baño|bagno|salle de bains|Badezimmer|banyo
porta|door|puerta|porta|porte|Tür|kapı
janela|window|ventana|finestra|fenêtre|Fenster|pencere
cadeira|chair|silla|sedia|chaise|Stuhl|sandalye
Minha casa é pequena.|My house is small.|Mi casa es pequeña.|La mia casa è piccola.|Ma maison est petite.|Mein Haus ist klein.|Evim küçük.
Abra a janela, por favor.|Open the window, please.|Abra la ventana, por favor.|Apra la finestra, per favore.|Ouvrez la fenêtre, s'il vous plaît.|Öffnen Sie bitte das Fenster.|Pencereyi açın, lütfen.
Feche a porta, por favor.|Close the door, please.|Cierre la puerta, por favor.|Chiuda la porta, per favore.|Fermez la porte, s'il vous plaît.|Schließen Sie bitte die Tür.|Kapıyı kapatın, lütfen.
A chave está na mesa.|The key is on the table.|La llave está en la mesa.|La chiave è sul tavolo.|La clé est sur la table.|Der Schlüssel liegt auf dem Tisch.|Anahtar masanın üzerinde.
Pode entrar!|Come in!|¡Adelante!|Avanti!|Entrez !|Herein!|Buyurun, girin!
Moro com a minha família.|I live with my family.|Vivo con mi familia.|Vivo con la mia famiglia.|J'habite avec ma famille.|Ich wohne mit meiner Familie zusammen.|Ailemle yaşıyorum.
#Tempo e clima|Weather|El tiempo|Il tempo|La météo|Wetter|Hava durumu
sol|sun|sol|sole|soleil|Sonne|güneş
chuva|rain|lluvia|pioggia|pluie|Regen|yağmur
frio|cold|frío|freddo|froid|kalt|soğuk
quente|hot|caliente|caldo|chaud|heiß|sıcak
vento|wind|viento|vento|vent|Wind|rüzgâr
neve|snow|nieve|neve|neige|Schnee|kar
Está chovendo.|It's raining.|Está lloviendo.|Sta piovendo.|Il pleut.|Es regnet.|Yağmur yağıyor.
Hoje está frio.|It's cold today.|Hoy hace frío.|Oggi fa freddo.|Il fait froid aujourd'hui.|Heute ist es kalt.|Bugün hava soğuk.
Está muito quente.|It's very hot.|Hace mucho calor.|Fa molto caldo.|Il fait très chaud.|Es ist sehr heiß.|Hava çok sıcak.
Como está o tempo?|What's the weather like?|¿Qué tiempo hace?|Che tempo fa?|Quel temps fait-il ?|Wie ist das Wetter?|Hava nasıl?
Vai chover amanhã?|Will it rain tomorrow?|¿Va a llover mañana?|Domani pioverà?|Il va pleuvoir demain ?|Wird es morgen regnen?|Yarın yağmur yağacak mı?
Leve um guarda-chuva.|Take an umbrella.|Lleve un paraguas.|Porti un ombrello.|Prenez un parapluie.|Nehmen Sie einen Regenschirm mit.|Yanınıza bir şemsiye alın.
#Corpo|Body|El cuerpo|Il corpo|Le corps|Körper|Vücut
cabeça|head|cabeza|testa|tête|Kopf|baş
mão|hand|mano|mano|main|Hand|el
pé|foot|pie|piede|pied|Fuß|ayak
olho|eye|ojo|occhio|œil|Auge|göz
dente|tooth|diente|dente|dent|Zahn|diş
barriga|stomach|barriga|pancia|ventre|Bauch|karın
Estou com dor de cabeça.|I have a headache.|Me duele la cabeza.|Ho mal di testa.|J'ai mal à la tête.|Ich habe Kopfschmerzen.|Başım ağrıyor.
Dói aqui.|It hurts here.|Me duele aquí.|Mi fa male qui.|J'ai mal ici.|Es tut hier weh.|Burası ağrıyor.
Estou com febre.|I have a fever.|Tengo fiebre.|Ho la febbre.|J'ai de la fièvre.|Ich habe Fieber.|Ateşim var.
Estou com dor de dente.|I have a toothache.|Me duele un diente.|Ho mal di denti.|J'ai mal aux dents.|Ich habe Zahnschmerzen.|Dişim ağrıyor.
Machuquei o pé.|I hurt my foot.|Me he hecho daño en el pie.|Mi sono fatto male al piede.|Je me suis fait mal au pied.|Ich habe mir den Fuß verletzt.|Ayağımı incittim.
Estou resfriado.|I have a cold.|Estoy resfriado.|Sono raffreddato.|Je suis enrhumé.|Ich bin erkältet.|Nezleyim.
#Cores e roupas|Colors and clothes|Colores y ropa|Colori e vestiti|Couleurs et habits|Farben und Kleidung|Renkler ve giysiler
vermelho|red|rojo|rosso|rouge|rot|kırmızı
azul|blue|azul|blu|bleu|blau|mavi
verde|green|verde|verde|vert|grün|yeşil
preto|black|negro|nero|noir|schwarz|siyah
branco|white|blanco|bianco|blanc|weiß|beyaz
calça|pants|pantalones|pantaloni|pantalon|Hose|pantolon
Eu gosto de azul.|I like blue.|Me gusta el azul.|Mi piace il blu.|J'aime le bleu.|Ich mag Blau.|Maviyi severim.
Tem em preto?|Do you have it in black?|¿Lo tiene en negro?|Ce l'ha in nero?|Vous l'avez en noir ?|Haben Sie das in Schwarz?|Siyahı var mı?
A camisa é branca.|The shirt is white.|La camisa es blanca.|La camicia è bianca.|La chemise est blanche.|Das Hemd ist weiß.|Gömlek beyaz.
Esta calça é grande.|These pants are big.|Estos pantalones son grandes.|Questi pantaloni sono grandi.|Ce pantalon est grand.|Diese Hose ist groß.|Bu pantolon büyük.
Preciso de um casaco.|I need a coat.|Necesito un abrigo.|Ho bisogno di un cappotto.|J'ai besoin d'un manteau.|Ich brauche einen Mantel.|Bir paltoya ihtiyacım var.
Fica bem em você.|It looks good on you.|Te queda bien.|Ti sta bene.|Ça te va bien.|Das steht dir gut.|Sana yakışıyor.
#Na estrada|On the road|En la carretera|Sulla strada|Sur la route|Unterwegs|Yolda
carro|car|coche|macchina|voiture|Auto|araba
caminhão|truck|camión|camion|camion|Lkw|kamyon
estrada|road|carretera|strada|route|Landstraße|yol
posto de gasolina|gas station|gasolinera|distributore|station-service|Tankstelle|benzin istasyonu
pneu|tire|neumático|gomma|pneu|Reifen|lastik
motorista|driver|conductor|autista|chauffeur|Fahrer|şoför
Eu dirijo um caminhão.|I drive a truck.|Conduzco un camión.|Guido un camion.|Je conduis un camion.|Ich fahre einen Lkw.|Kamyon kullanıyorum.
Onde fica o posto de gasolina?|Where is the gas station?|¿Dónde está la gasolinera?|Dov'è il distributore?|Où est la station-service ?|Wo ist die Tankstelle?|Benzin istasyonu nerede?
Encha o tanque, por favor.|Fill it up, please.|Llénelo, por favor.|Il pieno, per favore.|Le plein, s'il vous plaît.|Einmal volltanken, bitte.|Depoyu doldurun, lütfen.
O pneu furou.|I have a flat tire.|Se me ha pinchado una rueda.|Ho bucato una gomma.|J'ai un pneu crevé.|Ich habe einen Platten.|Lastik patladı.
Posso estacionar aqui?|Can I park here?|¿Puedo aparcar aquí?|Posso parcheggiare qui?|Je peux me garer ici ?|Kann ich hier parken?|Buraya park edebilir miyim?
Quantos quilômetros faltam?|How many kilometers are left?|¿Cuántos kilómetros faltan?|Quanti chilometri mancano?|Il reste combien de kilomètres ?|Wie viele Kilometer sind es noch?|Kaç kilometre kaldı?
#No trabalho|At work|En el trabajo|Al lavoro|Au travail|Bei der Arbeit|İş yerinde
chefe|boss|jefe|capo|patron|Chef|patron
colega|coworker|compañero|collega|collègue|Kollege|iş arkadaşı
reunião|meeting|reunión|riunione|réunion|Besprechung|toplantı
empresa|company|empresa|azienda|entreprise|Firma|şirket
salário|salary|sueldo|stipendio|salaire|Gehalt|maaş
cliente|customer|cliente|cliente|client|Kunde|müşteri
Em que você trabalha?|What do you do for work?|¿En qué trabajas?|Che lavoro fai?|Tu travailles dans quoi ?|Was machst du beruflich?|Ne iş yapıyorsun?
Estou procurando trabalho.|I'm looking for a job.|Estoy buscando trabajo.|Sto cercando lavoro.|Je cherche du travail.|Ich suche Arbeit.|İş arıyorum.
Começo às oito.|I start at eight.|Empiezo a las ocho.|Comincio alle otto.|Je commence à huit heures.|Ich fange um acht an.|Sekizde başlıyorum.
Hoje estou de folga.|I'm off today.|Hoy tengo el día libre.|Oggi ho il giorno libero.|Je suis en congé aujourd'hui.|Heute habe ich frei.|Bugün izinliyim.
Tenho uma reunião agora.|I have a meeting now.|Tengo una reunión ahora.|Ho una riunione adesso.|J'ai une réunion maintenant.|Ich habe jetzt eine Besprechung.|Şimdi bir toplantım var.
Pode me ajudar com isto?|Can you help me with this?|¿Puedes ayudarme con esto?|Puoi aiutarmi con questo?|Tu peux m'aider avec ça ?|Kannst du mir dabei helfen?|Bana bu konuda yardım eder misin?
#Celular e internet|Phone and internet|Móvil e internet|Cellulare e internet|Portable et internet|Handy und Internet|Telefon ve internet
celular|cell phone|móvil|cellulare|portable|Handy|cep telefonu
mensagem|message|mensaje|messaggio|message|Nachricht|mesaj
senha|password|contraseña|password|mot de passe|Passwort|şifre
foto|photo|foto|foto|photo|Foto|fotoğraf
carregador|charger|cargador|caricabatterie|chargeur|Ladegerät|şarj aleti
tela|screen|pantalla|schermo|écran|Bildschirm|ekran
Qual é o seu número?|What's your number?|¿Cuál es tu número?|Qual è il tuo numero?|Quel est ton numéro ?|Wie ist deine Nummer?|Numaran ne?
Estou sem bateria.|My battery is dead.|Me he quedado sin batería.|Ho la batteria scarica.|Je n'ai plus de batterie.|Mein Akku ist leer.|Şarjım bitti.
Me mande uma mensagem.|Send me a message.|Mándame un mensaje.|Mandami un messaggio.|Envoie-moi un message.|Schick mir eine Nachricht.|Bana mesaj at.
Posso carregar o celular aqui?|Can I charge my phone here?|¿Puedo cargar el móvil aquí?|Posso caricare il cellulare qui?|Je peux charger mon portable ici ?|Kann ich hier mein Handy laden?|Telefonumu burada şarj edebilir miyim?
Pode tirar uma foto nossa?|Can you take a photo of us?|¿Puede hacernos una foto?|Può farci una foto?|Vous pouvez nous prendre en photo ?|Können Sie ein Foto von uns machen?|Fotoğrafımızı çeker misiniz?
A internet não funciona.|The internet doesn't work.|Internet no funciona.|Internet non funziona.|Internet ne marche pas.|Das Internet funktioniert nicht.|İnternet çalışmıyor.
#Tempo livre|Free time|Tiempo libre|Tempo libero|Temps libre|Freizeit|Boş zaman
música|music|música|musica|musique|Musik|müzik
filme|movie|película|film|film|Film|film
jogo|game|juego|gioco|jeu|Spiel|oyun
livro|book|libro|libro|livre|Buch|kitap
futebol|soccer|fútbol|calcio|football|Fußball|futbol
praia|beach|playa|spiaggia|plage|Strand|plaj
O que você gosta de fazer?|What do you like to do?|¿Qué te gusta hacer?|Cosa ti piace fare?|Qu'est-ce que tu aimes faire ?|Was machst du gern?|Ne yapmayı seversin?
Eu gosto de correr.|I like running.|Me gusta correr.|Mi piace correre.|J'aime courir.|Ich laufe gern.|Koşmayı severim.
Vamos ao cinema?|Shall we go to the movies?|¿Vamos al cine?|Andiamo al cinema?|On va au cinéma ?|Gehen wir ins Kino?|Sinemaya gidelim mi?
Eu jogo futebol.|I play soccer.|Juego al fútbol.|Gioco a calcio.|Je joue au football.|Ich spiele Fußball.|Futbol oynuyorum.
Que música você ouve?|What music do you listen to?|¿Qué música escuchas?|Che musica ascolti?|Tu écoutes quelle musique ?|Welche Musik hörst du?|Ne tür müzik dinliyorsun?
Foi muito divertido!|It was a lot of fun!|¡Fue muy divertido!|È stato molto divertente!|C'était très amusant !|Es hat viel Spaß gemacht!|Çok eğlenceliydi!
#Sentimentos|Feelings|Sentimientos|Emozioni|Émotions|Gefühle|Duygular
feliz|happy|feliz|felice|heureux|glücklich|mutlu
triste|sad|triste|triste|triste|traurig|üzgün
cansado|tired|cansado|stanco|fatigué|müde|yorgun
bravo|angry|enfadado|arrabbiato|en colère|wütend|kızgın
calmo|calm|tranquilo|calmo|calme|ruhig|sakin
medo|fear|miedo|paura|peur|Angst|korku
Estou muito feliz.|I'm very happy.|Estoy muy feliz.|Sono molto felice.|Je suis très heureux.|Ich bin sehr glücklich.|Çok mutluyum.
Estou cansado.|I'm tired.|Estoy cansado.|Sono stanco.|Je suis fatigué.|Ich bin müde.|Yorgunum.
Estou preocupado.|I'm worried.|Estoy preocupado.|Sono preoccupato.|Je suis inquiet.|Ich mache mir Sorgen.|Endişeliyim.
Não se preocupe.|Don't worry.|No te preocupes.|Non ti preoccupare.|Ne t'inquiète pas.|Mach dir keine Sorgen.|Merak etme.
Parabéns!|Congratulations!|¡Felicidades!|Congratulazioni!|Félicitations !|Herzlichen Glückwunsch!|Tebrikler!
Sinto muito.|I'm sorry.|Lo siento.|Mi dispiace.|Je suis désolé.|Es tut mir leid.|Üzgünüm.
#Natureza|Nature|Naturaleza|Natura|Nature|Natur|Doğa
cachorro|dog|perro|cane|chien|Hund|köpek
gato|cat|gato|gatto|chat|Katze|kedi
pássaro|bird|pájaro|uccello|oiseau|Vogel|kuş
árvore|tree|árbol|albero|arbre|Baum|ağaç
rio|river|río|fiume|rivière|Fluss|nehir
montanha|mountain|montaña|montagna|montagne|Berg|dağ
Eu tenho um cachorro.|I have a dog.|Tengo un perro.|Ho un cane.|J'ai un chien.|Ich habe einen Hund.|Bir köpeğim var.
Como se chama o seu gato?|What's your cat's name?|¿Cómo se llama tu gato?|Come si chiama il tuo gatto?|Comment s'appelle ton chat ?|Wie heißt deine Katze?|Kedinin adı ne?
O cachorro morde?|Does the dog bite?|¿El perro muerde?|Il cane morde?|Le chien mord ?|Beißt der Hund?|Köpek ısırır mı?
Que lugar bonito!|What a beautiful place!|¡Qué lugar tan bonito!|Che bel posto!|Quel bel endroit !|Was für ein schöner Ort!|Ne güzel bir yer!
O rio é perigoso?|Is the river dangerous?|¿El río es peligroso?|Il fiume è pericoloso?|La rivière est dangereuse ?|Ist der Fluss gefährlich?|Nehir tehlikeli mi?
Olhe as estrelas!|Look at the stars!|¡Mira las estrellas!|Guarda le stelle!|Regarde les étoiles !|Schau dir die Sterne an!|Yıldızlara bak!
#Planos|Plans|Planes|Progetti|Projets|Pläne|Planlar
ano|year|año|anno|année|Jahr|yıl
mês|month|mes|mese|mois|Monat|ay
futuro|future|futuro|futuro|avenir|Zukunft|gelecek
sonho|dream|sueño|sogno|rêve|Traum|hayal
férias|vacation|vacaciones|vacanze|vacances|Urlaub|tatil
aniversário|birthday|cumpleaños|compleanno|anniversaire|Geburtstag|doğum günü
O que você vai fazer amanhã?|What are you going to do tomorrow?|¿Qué vas a hacer mañana?|Cosa farai domani?|Qu'est-ce que tu vas faire demain ?|Was machst du morgen?|Yarın ne yapacaksın?
Quero viajar este ano.|I want to travel this year.|Quiero viajar este año.|Voglio viaggiare quest'anno.|Je veux voyager cette année.|Ich möchte dieses Jahr reisen.|Bu yıl seyahat etmek istiyorum.
Vou visitar meus amigos.|I'm going to visit my friends.|Voy a visitar a mis amigos.|Vado a trovare i miei amici.|Je vais rendre visite à mes amis.|Ich besuche meine Freunde.|Arkadaşlarımı ziyaret edeceğim.
Ontem fui à praia.|Yesterday I went to the beach.|Ayer fui a la playa.|Ieri sono andato in spiaggia.|Hier, je suis allé à la plage.|Gestern war ich am Strand.|Dün plaja gittim.
Quando é o seu aniversário?|When is your birthday?|¿Cuándo es tu cumpleaños?|Quando è il tuo compleanno?|C'est quand, ton anniversaire ?|Wann hast du Geburtstag?|Doğum günün ne zaman?
Nos vemos de novo em breve.|See you again soon.|Nos vemos pronto.|Ci rivediamo presto.|On se revoit bientôt.|Wir sehen uns bald wieder.|Yakında tekrar görüşürüz.
#O que eu fiz|What I did|Lo que hice|Cosa ho fatto|Ce que j'ai fait|Was ich gemacht habe|Neler yaptım
ano passado|last year|el año pasado|l'anno scorso|l'année dernière|letztes Jahr|geçen yıl
semana passada|last week|la semana pasada|la settimana scorsa|la semaine dernière|letzte Woche|geçen hafta
antes|before|antes|prima|avant|vorher|önce
depois|after|después|dopo|après|danach|sonra
já|already|ya|già|déjà|schon|zaten
nunca|never|nunca|mai|jamais|nie|asla
Eu comi muito ontem.|I ate a lot yesterday.|Ayer comí mucho.|Ieri ho mangiato molto.|J'ai beaucoup mangé hier.|Ich habe gestern viel gegessen.|Dün çok yedim.
Nós vimos um filme.|We watched a movie.|Vimos una película.|Abbiamo visto un film.|Nous avons vu un film.|Wir haben einen Film gesehen.|Bir film izledik.
Eu trabalhei no sábado.|I worked on Saturday.|Trabajé el sábado.|Ho lavorato sabato.|J'ai travaillé samedi.|Ich habe am Samstag gearbeitet.|Cumartesi günü çalıştım.
Você já foi à Itália?|Have you ever been to Italy?|¿Has estado alguna vez en Italia?|Sei mai stato in Italia?|Tu es déjà allé en Italie ?|Warst du schon mal in Italien?|Hiç İtalya'ya gittin mi?
O que você fez ontem?|What did you do yesterday?|¿Qué hiciste ayer?|Cosa hai fatto ieri?|Qu'est-ce que tu as fait hier ?|Was hast du gestern gemacht?|Dün ne yaptın?
Eu esqueci o meu celular.|I forgot my phone.|He olvidado el móvil.|Ho dimenticato il cellulare.|J'ai oublié mon portable.|Ich habe mein Handy vergessen.|Telefonumu unuttum.
#O que eu vou fazer|What I'll do|Lo que voy a hacer|Cosa farò|Ce que je vais faire|Was ich machen werde|Neler yapacağım
ano que vem|next year|el año que viene|l'anno prossimo|l'année prochaine|nächstes Jahr|gelecek yıl
semana que vem|next week|la semana que viene|la settimana prossima|la semaine prochaine|nächste Woche|gelecek hafta
logo|soon|pronto|presto|bientôt|bald|yakında
talvez|maybe|quizás|forse|peut-être|vielleicht|belki
sempre|always|siempre|sempre|toujours|immer|her zaman
às vezes|sometimes|a veces|a volte|parfois|manchmal|bazen
Eu te ligo mais tarde.|I'll call you later.|Te llamo más tarde.|Ti chiamo più tardi.|Je t'appelle plus tard.|Ich rufe dich später an.|Seni sonra ararım.
Vamos chegar às dez.|We'll arrive at ten.|Llegaremos a las diez.|Arriveremo alle dieci.|Nous arriverons à dix heures.|Wir kommen um zehn an.|Saat onda varacağız.
Vou pensar nisso.|I'll think about it.|Lo voy a pensar.|Ci penserò.|Je vais y réfléchir.|Ich denke darüber nach.|Bunu düşüneceğim.
Talvez eu vá amanhã.|Maybe I'll go tomorrow.|Quizás vaya mañana.|Forse ci vado domani.|J'irai peut-être demain.|Vielleicht gehe ich morgen.|Belki yarın giderim.
Quando você vai voltar?|When will you be back?|¿Cuándo vas a volver?|Quando torni?|Quand est-ce que tu reviens ?|Wann kommst du zurück?|Ne zaman döneceksin?
Vai dar tudo certo.|Everything will be fine.|Todo va a salir bien.|Andrà tutto bene.|Tout va bien se passer.|Alles wird gut.|Her şey yoluna girecek.
#Convites|Invitations|Invitaciones|Inviti|Invitations|Einladungen|Davetler
festa|party|fiesta|festa|fête|Party|parti
convite|invitation|invitación|invito|invitation|Einladung|davet
presente|gift|regalo|regalo|cadeau|Geschenk|hediye
vizinho|neighbor|vecino|vicino di casa|voisin|Nachbar|komşu
casamento|wedding|boda|matrimonio|mariage|Hochzeit|düğün
juntos|together|juntos|insieme|ensemble|zusammen|birlikte
Quer jantar comigo?|Do you want to have dinner with me?|¿Quieres cenar conmigo?|Vuoi cenare con me?|Tu veux dîner avec moi ?|Möchtest du mit mir zu Abend essen?|Benimle akşam yemeği yemek ister misin?
Venha para a minha festa!|Come to my party!|¡Ven a mi fiesta!|Vieni alla mia festa!|Viens à ma fête !|Komm zu meiner Party!|Partime gel!
Claro, eu adoraria.|Sure, I'd love to.|Claro, me encantaría.|Certo, mi piacerebbe molto.|Bien sûr, avec plaisir.|Klar, sehr gern.|Tabii, çok isterim.
Desculpe, hoje não posso.|Sorry, I can't today.|Lo siento, hoy no puedo.|Mi dispiace, oggi non posso.|Désolé, je ne peux pas aujourd'hui.|Tut mir leid, heute kann ich nicht.|Üzgünüm, bugün gelemem.
Onde a gente se encontra?|Where shall we meet?|¿Dónde quedamos?|Dove ci vediamo?|On se retrouve où ?|Wo treffen wir uns?|Nerede buluşalım?
Trouxe um presente para você.|I brought you a gift.|Te he traído un regalo.|Ti ho portato un regalo.|Je t'ai apporté un cadeau.|Ich habe dir ein Geschenk mitgebracht.|Sana bir hediye getirdim.
#Na cozinha|In the kitchen|En la cocina|In cucina|En cuisine|In der Küche|Mutfakta
sal|salt|sal|sale|sel|Salz|tuz
açúcar|sugar|azúcar|zucchero|sucre|Zucker|şeker
ovo|egg|huevo|uovo|œuf|Ei|yumurta
queijo|cheese|queso|formaggio|fromage|Käse|peynir
faca|knife|cuchillo|coltello|couteau|Messer|bıçak
panela|pot|olla|pentola|casserole|Topf|tencere
O jantar está pronto.|Dinner is ready.|La cena está lista.|La cena è pronta.|Le dîner est prêt.|Das Abendessen ist fertig.|Akşam yemeği hazır.
Falta sal.|It needs salt.|Le falta sal.|Manca il sale.|Il manque du sel.|Es fehlt Salz.|Tuzu eksik.
Você sabe cozinhar?|Can you cook?|¿Sabes cocinar?|Sai cucinare?|Tu sais cuisiner ?|Kannst du kochen?|Yemek yapmayı biliyor musun?
Está muito apimentado.|It's very spicy.|Está muy picante.|È molto piccante.|C'est très épicé.|Das ist sehr scharf.|Çok acı.
Corte o pão, por favor.|Cut the bread, please.|Corta el pan, por favor.|Taglia il pane, per favore.|Coupe le pain, s'il te plaît.|Schneide bitte das Brot.|Ekmeği kes, lütfen.
Eu não como queijo.|I don't eat cheese.|No como queso.|Non mangio formaggio.|Je ne mange pas de fromage.|Ich esse keinen Käse.|Peynir yemiyorum.
#No médico|At the doctor's|En el médico|Dal medico|Chez le médecin|Beim Arzt|Doktorda
remédio|medicine|medicamento|medicina|médicament|Medikament|ilaç
receita médica|prescription|receta médica|ricetta medica|ordonnance|Rezept|reçete
consulta|appointment|cita|visita|rendez-vous|Termin|randevu
febre|fever|fiebre|febbre|fièvre|Fieber|ateş
tosse|cough|tos|tosse|toux|Husten|öksürük
alergia|allergy|alergia|allergia|allergie|Allergie|alerji
Preciso marcar uma consulta.|I need to make an appointment.|Necesito pedir una cita.|Devo prenotare una visita.|Je dois prendre rendez-vous.|Ich muss einen Termin machen.|Randevu almam gerekiyor.
Estou doente desde ontem.|I've been sick since yesterday.|Estoy enfermo desde ayer.|Sto male da ieri.|Je suis malade depuis hier.|Ich bin seit gestern krank.|Dünden beri hastayım.
Quantas vezes por dia?|How many times a day?|¿Cuántas veces al día?|Quante volte al giorno?|Combien de fois par jour ?|Wie oft am Tag?|Günde kaç kez?
Tome com água.|Take it with water.|Tómelo con agua.|La prenda con acqua.|Prenez-le avec de l'eau.|Nehmen Sie es mit Wasser.|Suyla alın.
É grave?|Is it serious?|¿Es grave?|È grave?|C'est grave ?|Ist es schlimm?|Ciddi mi?
Já me sinto melhor.|I already feel better.|Ya me siento mejor.|Mi sento già meglio.|Je me sens déjà mieux.|Ich fühle mich schon besser.|Şimdiden daha iyiyim.
#Banco e dinheiro|Bank and money|Banco y dinero|Banca e soldi|Banque et argent|Bank und Geld|Banka ve para
banco|bank|banco|banca|banque|Bank|banka
cartão|card|tarjeta|carta di credito|carte bancaire|Karte|kart
troco|change|cambio|resto|monnaie|Wechselgeld|para üstü
moeda|coin|moneda|moneta|pièce|Münze|madeni para
recibo|receipt|recibo|ricevuta|reçu|Quittung|makbuz
desconto|discount|descuento|sconto|réduction|Rabatt|indirim
Onde tem um caixa eletrônico?|Where can I find an ATM?|¿Dónde hay un cajero automático?|Dove trovo un bancomat?|Où y a-t-il un distributeur ?|Wo gibt es einen Geldautomaten?|Nerede bankamatik var?
Preciso trocar dinheiro.|I need to exchange money.|Necesito cambiar dinero.|Devo cambiare dei soldi.|Je dois changer de l'argent.|Ich muss Geld wechseln.|Para bozdurmam gerekiyor.
O cartão não passou.|The card didn't go through.|La tarjeta no ha pasado.|La carta non è passata.|La carte n'est pas passée.|Die Karte hat nicht funktioniert.|Kart geçmedi.
Pode me dar um recibo?|Can I have a receipt?|¿Me puede dar un recibo?|Può darmi una ricevuta?|Je peux avoir un reçu ?|Kann ich eine Quittung haben?|Makbuz alabilir miyim?
Tem desconto?|Is there a discount?|¿Hay descuento?|C'è uno sconto?|Il y a une réduction ?|Gibt es einen Rabatt?|İndirim var mı?
O troco está errado.|The change is wrong.|El cambio está mal.|Il resto è sbagliato.|La monnaie n'est pas bonne.|Das Wechselgeld stimmt nicht.|Para üstü yanlış.
#Procurar casa|Finding a home|Buscar casa|Cercare casa|Chercher un logement|Wohnungssuche|Ev aramak
aluguel|rent|alquiler|affitto|loyer|Miete|kira
apartamento|apartment|piso|appartamento|appartement|Wohnung|daire
andar|floor|planta|piano|étage|Stock|kat
elevador|elevator|ascensor|ascensore|ascenseur|Aufzug|asansör
contrato|contract|contrato|contratto|contrat|Vertrag|sözleşme
móveis|furniture|muebles|mobili|meubles|Möbel|mobilya
Procuro um apartamento.|I'm looking for an apartment.|Busco un piso.|Cerco un appartamento.|Je cherche un appartement.|Ich suche eine Wohnung.|Bir daire arıyorum.
Quanto é o aluguel?|How much is the rent?|¿Cuánto es el alquiler?|Quant'è l'affitto?|Le loyer est de combien ?|Wie hoch ist die Miete?|Kira ne kadar?
Posso ver o quarto?|Can I see the room?|¿Puedo ver la habitación?|Posso vedere la camera?|Je peux voir la chambre ?|Kann ich das Zimmer sehen?|Odayı görebilir miyim?
A luz está incluída?|Is electricity included?|¿La luz está incluida?|La luce è inclusa?|L'électricité est comprise ?|Ist der Strom inklusive?|Elektrik dahil mi?
Este é um bairro tranquilo.|This is a quiet neighborhood.|Este es un barrio tranquilo.|Questo è un quartiere tranquillo.|C'est un quartier calme.|Das ist eine ruhige Gegend.|Burası sakin bir mahalle.
Posso me mudar em março.|I can move in March.|Puedo mudarme en marzo.|Posso trasferirmi a marzo.|Je peux déménager en mars.|Ich kann im März umziehen.|Martta taşınabilirim.
#No aeroporto|At the airport|En el aeropuerto|In aeroporto|À l'aéroport|Am Flughafen|Havalimanında
voo|flight|vuelo|volo|vol|Flug|uçuş
portão de embarque|boarding gate|puerta de embarque|uscita d'imbarco|porte d'embarquement|Flugsteig|biniş kapısı
bagagem|luggage|equipaje|bagaglio|bagages|Gepäck|bagaj
atraso|delay|retraso|ritardo|retard|Verspätung|gecikme
assento|seat|asiento|posto|siège|Sitzplatz|koltuk
alfândega|customs|aduana|dogana|douane|Zoll|gümrük
Qual é o portão de embarque?|What is the boarding gate?|¿Cuál es la puerta de embarque?|Qual è l'uscita d'imbarco?|Quelle est la porte d'embarquement ?|Welcher Flugsteig ist es?|Biniş kapısı hangisi?
Meu voo está atrasado.|My flight is delayed.|Mi vuelo está retrasado.|Il mio volo è in ritardo.|Mon vol est retardé.|Mein Flug hat Verspätung.|Uçuşum gecikti.
Perdi o meu voo.|I missed my flight.|He perdido el vuelo.|Ho perso il volo.|J'ai raté mon vol.|Ich habe meinen Flug verpasst.|Uçağımı kaçırdım.
Prefiro um lugar na janela.|I prefer a window seat.|Prefiero un asiento de ventanilla.|Preferisco un posto al finestrino.|Je préfère une place côté hublot.|Ich möchte lieber einen Fensterplatz.|Pencere kenarını tercih ederim.
Vou ficar dez dias.|I'm staying for ten days.|Me quedo diez días.|Resto dieci giorni.|Je reste dix jours.|Ich bleibe zehn Tage.|On gün kalacağım.
Minha mala não chegou.|My suitcase didn't arrive.|Mi maleta no ha llegado.|La mia valigia non è arrivata.|Ma valise n'est pas arrivée.|Mein Koffer ist nicht angekommen.|Bavulum gelmedi.
#Opiniões|Opinions|Opiniones|Opinioni|Opinions|Meinungen|Görüşler
bom|good|bueno|buono|bon|gut|iyi
ruim|bad|malo|cattivo|mauvais|schlecht|kötü
verdade|truth|verdad|verità|vérité|Wahrheit|gerçek
importante|important|importante|importante|important|wichtig|önemli
difícil|difficult|difícil|difficile|difficile|schwierig|zor
fácil|easy|fácil|facile|facile|einfach|kolay
Eu acho que sim.|I think so.|Creo que sí.|Penso di sì.|Je pense que oui.|Ich glaube schon.|Sanırım öyle.
Eu não concordo.|I don't agree.|No estoy de acuerdo.|Non sono d'accordo.|Je ne suis pas d'accord.|Da bin ich anderer Meinung.|Katılmıyorum.
Você tem razão.|You're right.|Tienes razón.|Hai ragione.|Tu as raison.|Du hast recht.|Haklısın.
O que você acha?|What do you think?|¿Qué te parece?|Cosa ne pensi?|Qu'est-ce que tu en penses ?|Was meinst du?|Ne düşünüyorsun?
Tanto faz para mim.|It's all the same to me.|Me da igual.|Per me è uguale.|Ça m'est égal.|Das ist mir egal.|Benim için fark etmez.
É uma boa ideia.|That's a good idea.|Es una buena idea.|È una buona idea.|C'est une bonne idée.|Das ist eine gute Idee.|Bu iyi bir fikir.
#Comparar|Comparing|Comparar|Confrontare|Comparer|Vergleichen|Karşılaştırma
grande|big|grande|grande|grand|groß|büyük
pequeno|small|pequeño|piccolo|petit|klein|küçük
novo|new|nuevo|nuovo|nouveau|neu|yeni
velho|old|viejo|vecchio|vieux|alt|eski
rápido|fast|rápido|veloce|rapide|schnell|hızlı
bonito|beautiful|bonito|bello|beau|schön|güzel
Este é melhor.|This one is better.|Este es mejor.|Questo è migliore.|Celui-ci est meilleur.|Dieser hier ist besser.|Bu daha iyi.
É mais barato aqui.|It's cheaper here.|Aquí es más barato.|Qui costa meno.|C'est moins cher ici.|Hier ist es billiger.|Burası daha ucuz.
Ele é mais alto que eu.|He is taller than me.|Él es más alto que yo.|Lui è più alto di me.|Il est plus grand que moi.|Er ist größer als ich.|O benden daha uzun.
É a cidade mais bonita.|It's the most beautiful city.|Es la ciudad más bonita.|È la città più bella.|C'est la plus belle ville.|Es ist die schönste Stadt.|En güzel şehir burası.
É igual ao meu.|It's the same as mine.|Es igual que el mío.|È uguale al mio.|C'est le même que le mien.|Das ist genau wie meins.|Benimkiyle aynı.
Como ele é?|What is he like?|¿Cómo es él?|Com'è lui?|Il est comment ?|Wie ist er?|O nasıl biri?
#Resolver problemas|Solving problems|Resolver problemas|Risolvere problemi|Régler un problème|Probleme lösen|Sorun çözmek
problema|problem|problema|problema|problème|Problem|sorun
erro|mistake|error|errore|erreur|Fehler|hata
quebrado|broken|roto|rotto|cassé|kaputt|bozuk
conserto|repair|reparación|riparazione|réparation|Reparatur|tamir
garantia|warranty|garantía|garanzia|garantie|Garantie|garanti
solução|solution|solución|soluzione|solution|Lösung|çözüm
Tem um problema aqui.|There's a problem here.|Hay un problema aquí.|C'è un problema qui.|Il y a un problème ici.|Hier gibt es ein Problem.|Burada bir sorun var.
Isto está quebrado.|This is broken.|Esto está roto.|Questo è rotto.|C'est cassé.|Das ist kaputt.|Bu bozuk.
Quero falar com o gerente.|I want to speak to the manager.|Quiero hablar con el gerente.|Voglio parlare con il direttore.|Je veux parler au responsable.|Ich möchte mit dem Chef sprechen.|Müdürle konuşmak istiyorum.
Não foi isso que eu pedi.|That's not what I ordered.|Eso no es lo que pedí.|Non è quello che ho ordinato.|Ce n'est pas ce que j'ai commandé.|Das habe ich nicht bestellt.|Ben bunu sipariş etmedim.
Quero meu dinheiro de volta.|I want my money back.|Quiero que me devuelvan el dinero.|Rivoglio i miei soldi.|Je veux être remboursé.|Ich möchte mein Geld zurück.|Paramı geri istiyorum.
Quanto tempo demora?|How long does it take?|¿Cuánto tiempo tarda?|Quanto tempo ci vuole?|Ça prend combien de temps ?|Wie lange dauert es?|Ne kadar sürer?
#Aprender idiomas|Learning languages|Aprender idiomas|Imparare le lingue|Apprendre les langues|Sprachen lernen|Dil öğrenmek
palavra|word|palabra|parola|mot|Wort|kelime
língua|language|idioma|lingua|langue|Sprache|dil
pergunta|question|pregunta|domanda|question|Frage|soru
resposta|answer|respuesta|risposta|réponse|Antwort|cevap
exemplo|example|ejemplo|esempio|exemple|Beispiel|örnek
professor|teacher|profesor|insegnante|professeur|Lehrer|öğretmen
Como se diz isto?|How do you say this?|¿Cómo se dice esto?|Come si dice questo?|Comment on dit ça ?|Wie sagt man das?|Bu nasıl söylenir?
O que significa esta palavra?|What does this word mean?|¿Qué significa esta palabra?|Cosa significa questa parola?|Que veut dire ce mot ?|Was bedeutet dieses Wort?|Bu kelime ne demek?
Estou aprendendo a sua língua.|I'm learning your language.|Estoy aprendiendo tu idioma.|Sto imparando la tua lingua.|J'apprends ta langue.|Ich lerne deine Sprache.|Senin dilini öğreniyorum.
Pode repetir, por favor?|Can you repeat that, please?|¿Puede repetir, por favor?|Può ripetere, per favore?|Vous pouvez répéter, s'il vous plaît ?|Können Sie das bitte wiederholen?|Tekrar eder misiniz, lütfen?
Eu falo só um pouco.|I only speak a little.|Solo hablo un poco.|Parlo solo un po'.|Je parle seulement un peu.|Ich spreche nur ein bisschen.|Sadece biraz konuşuyorum.
Quantas línguas você fala?|How many languages do you speak?|¿Cuántos idiomas hablas?|Quante lingue parli?|Tu parles combien de langues ?|Wie viele Sprachen sprichst du?|Kaç dil konuşuyorsun?
#Juntar ideias|Linking ideas|Unir ideas|Collegare le idee|Relier ses idées|Ideen verbinden|Fikirleri bağlamak
porque|because|porque|perché|parce que|weil|çünkü
mas|but|pero|ma|mais|aber|ama
se|if|si|se|si|wenn|eğer
ou|or|o|o|ou|oder|veya
por isso|that's why|por eso|per questo|c'est pourquoi|deshalb|bu yüzden
por exemplo|for example|por ejemplo|per esempio|par exemple|zum Beispiel|örneğin
Não fui porque estava doente.|I didn't go because I was sick.|No fui porque estaba enfermo.|Non sono andato perché stavo male.|Je n'y suis pas allé parce que j'étais malade.|Ich bin nicht hingegangen, weil ich krank war.|Hasta olduğum için gitmedim.
Quero ir, mas não tenho tempo.|I want to go, but I don't have time.|Quiero ir, pero no tengo tiempo.|Voglio andarci, ma non ho tempo.|Je veux y aller, mais je n'ai pas le temps.|Ich möchte hingehen, aber ich habe keine Zeit.|Gitmek istiyorum ama vaktim yok.
Se chover, eu fico em casa.|If it rains, I'll stay home.|Si llueve, me quedo en casa.|Se piove, resto a casa.|S'il pleut, je reste à la maison.|Wenn es regnet, bleibe ich zu Hause.|Yağmur yağarsa evde kalırım.
Me ligue quando você chegar.|Call me when you arrive.|Llámame cuando llegues.|Chiamami quando arrivi.|Appelle-moi quand tu arrives.|Ruf mich an, wenn du ankommst.|Varınca beni ara.
Você prefere chá ou café?|Do you prefer tea or coffee?|¿Prefieres té o café?|Preferisci tè o caffè?|Tu préfères le thé ou le café ?|Möchtest du lieber Tee oder Kaffee?|Çay mı, kahve mi tercih edersin?
É caro, por isso não comprei.|It's expensive, so I didn't buy it.|Es caro, por eso no lo compré.|È caro, per questo non l'ho comprato.|C'est cher, alors je ne l'ai pas acheté.|Es ist teuer, deshalb habe ich es nicht gekauft.|Pahalı, bu yüzden almadım.
#Verbos do dia a dia|Everyday verbs|Verbos cotidianos|Verbi di ogni giorno|Verbes du quotidien|Alltagsverben|Günlük fiiller
comer|to eat|comer|mangiare|manger|essen|yemek
beber|to drink|beber|bere|boire|trinken|içmek
esperar|to wait|esperar|aspettare|attendre|warten|beklemek
procurar|to look for|buscar|cercare|chercher|suchen|aramak
pagar|to pay|pagar|pagare|payer|bezahlen|ödemek
ajudar|to help|ayudar|aiutare|aider|helfen|yardım etmek
Estou esperando o ônibus.|I'm waiting for the bus.|Estoy esperando el autobús.|Sto aspettando l'autobus.|J'attends le bus.|Ich warte auf den Bus.|Otobüs bekliyorum.
Vou fazer compras depois do trabalho.|I'm going shopping after work.|Voy a hacer la compra después del trabajo.|Vado a fare la spesa dopo il lavoro.|Je vais faire les courses après le travail.|Ich gehe nach der Arbeit einkaufen.|İşten sonra alışverişe gideceğim.
Não consigo abrir esta porta.|I can't open this door.|No puedo abrir esta puerta.|Non riesco ad aprire questa porta.|Je n'arrive pas à ouvrir cette porte.|Ich bekomme diese Tür nicht auf.|Bu kapıyı açamıyorum.
Pode me esperar um minuto?|Can you wait for me a minute?|¿Puedes esperarme un minuto?|Puoi aspettarmi un minuto?|Tu peux m'attendre une minute ?|Kannst du eine Minute auf mich warten?|Beni bir dakika bekler misin?
Eu sempre lavo a louça.|I always do the dishes.|Siempre lavo los platos.|Lavo sempre i piatti.|Je fais toujours la vaisselle.|Ich spüle immer das Geschirr.|Bulaşıkları hep ben yıkarım.
Preciso limpar a casa hoje.|I need to clean the house today.|Hoy tengo que limpiar la casa.|Oggi devo pulire la casa.|Je dois faire le ménage aujourd'hui.|Ich muss heute die Wohnung putzen.|Bugün evi temizlemem lazım.
#Perguntas|Questions|Preguntas|Domande|Questions|Fragen|Sorular
quem|who|quién|chi|qui|wer|kim
onde|where|dónde|dove|où|wo|nerede
quando|when|cuándo|quando|quand|wann|ne zaman
como|how|cómo|come|comment|wie|nasıl
qual|which|cuál|quale|quel|welcher|hangi
por quê|why|por qué|perché|pourquoi|warum|neden
Quem é aquela pessoa?|Who is that person?|¿Quién es esa persona?|Chi è quella persona?|Qui est cette personne ?|Wer ist diese Person?|Şu kişi kim?
Por que você está rindo?|Why are you laughing?|¿Por qué te ríes?|Perché ridi?|Pourquoi tu ris ?|Warum lachst du?|Neden gülüyorsun?
De quem é este casaco?|Whose coat is this?|¿De quién es este abrigo?|Di chi è questo cappotto?|À qui est ce manteau ?|Wem gehört dieser Mantel?|Bu palto kimin?
Com quem você mora?|Who do you live with?|¿Con quién vives?|Con chi vivi?|Tu habites avec qui ?|Mit wem wohnst du zusammen?|Kiminle yaşıyorsun?
Qual dos dois você prefere?|Which of the two do you prefer?|¿Cuál de los dos prefieres?|Quale dei due preferisci?|Tu préfères lequel des deux ?|Welches von beiden gefällt dir besser?|İkisinden hangisini tercih edersin?
Há quanto tempo você mora aqui?|How long have you lived here?|¿Cuánto tiempo llevas viviendo aquí?|Da quanto tempo vivi qui?|Tu habites ici depuis combien de temps ?|Wie lange wohnst du schon hier?|Ne zamandır burada yaşıyorsun?
#Contar uma história|Telling a story|Contar una historia|Raccontare una storia|Raconter une histoire|Geschichten erzählen|Hikâye anlatmak
história|story|historia|storia|histoire|Geschichte|hikâye
um dia|one day|un día|un giorno|un jour|eines Tages|bir gün
no começo|at first|al principio|all'inizio|au début|am Anfang|başta
de repente|suddenly|de repente|all'improvviso|soudain|plötzlich|aniden
no fim|in the end|al final|alla fine|à la fin|am Ende|sonunda
segredo|secret|secreto|segreto|secret|Geheimnis|sır
Vou te contar uma história.|I'm going to tell you a story.|Te voy a contar una historia.|Ti racconto una storia.|Je vais te raconter une histoire.|Ich erzähle dir eine Geschichte.|Sana bir hikâye anlatacağım.
Era de noite e chovia muito.|It was night and raining hard.|Era de noche y llovía mucho.|Era notte e pioveva forte.|C'était la nuit et il pleuvait beaucoup.|Es war Nacht und es regnete stark.|Geceydi ve çok yağmur yağıyordu.
De repente, a luz apagou.|Suddenly, the lights went out.|De repente, se fue la luz.|All'improvviso è andata via la luce.|Soudain, la lumière s'est éteinte.|Plötzlich ging das Licht aus.|Aniden ışıklar söndü.
E o que aconteceu depois?|And what happened next?|¿Y qué pasó después?|E poi cos'è successo?|Et qu'est-ce qui s'est passé après ?|Und was ist dann passiert?|Peki sonra ne oldu?
Não acreditei nos meus olhos.|I couldn't believe my eyes.|No podía creer lo que veía.|Non credevo ai miei occhi.|Je n'en croyais pas mes yeux.|Ich traute meinen Augen nicht.|Gözlerime inanamadım.
No fim, tudo deu certo.|In the end, everything worked out.|Al final, todo salió bien.|Alla fine è andato tutto bene.|À la fin, tout s'est bien passé.|Am Ende ging alles gut.|Sonunda her şey yolunda gitti.
#Infância|Childhood|Infancia|Infanzia|Enfance|Kindheit|Çocukluk
brinquedo|toy|juguete|giocattolo|jouet|Spielzeug|oyuncak
bola|ball|pelota|palla|ballon|Ball|top
boneca|doll|muñeca|bambola|poupée|Puppe|oyuncak bebek
bicicleta|bicycle|bicicleta|bicicletta|vélo|Fahrrad|bisiklet
desenho animado|cartoon|dibujos animados|cartone animato|dessin animé|Zeichentrickfilm|çizgi film
lembrança|memory|recuerdo|ricordo|souvenir|Erinnerung|anı
Eu cresci no interior.|I grew up in the countryside.|Crecí en el campo.|Sono cresciuto in campagna.|J'ai grandi à la campagne.|Ich bin auf dem Land aufgewachsen.|Ben kırsalda büyüdüm.
Quando criança, eu jogava bola.|As a child, I played soccer.|De niño jugaba al fútbol.|Da bambino giocavo a calcio.|Quand j'étais petit, je jouais au foot.|Als Kind habe ich Fußball gespielt.|Çocukken futbol oynardım.
Minha avó fazia bolo para nós.|My grandmother used to bake us cakes.|Mi abuela nos hacía pasteles.|Mia nonna ci faceva le torte.|Ma grand-mère nous faisait des gâteaux.|Meine Oma hat uns Kuchen gebacken.|Büyükannem bize kek yapardı.
Eu ia a pé para a escola.|I used to walk to school.|Iba a la escuela a pie.|Andavo a scuola a piedi.|J'allais à l'école à pied.|Ich bin zu Fuß zur Schule gegangen.|Okula yürüyerek giderdim.
Como você era quando criança?|What were you like as a child?|¿Cómo eras de niño?|Com'eri da bambino?|Tu étais comment, enfant ?|Wie warst du als Kind?|Çocukken nasıldın?
Sinto saudade daquele tempo.|I miss those days.|Echo de menos aquellos tiempos.|Mi mancano quei tempi.|Cette époque me manque.|Ich vermisse diese Zeit.|O günleri özlüyorum.
#Entrevista de emprego|Job interview|Entrevista de trabajo|Colloquio di lavoro|Entretien d'embauche|Bewerbung|İş görüşmesi
entrevista|interview|entrevista|colloquio|entretien|Jobinterview|mülakat
currículo|résumé|currículum|curriculum|CV|Lebenslauf|özgeçmiş
experiência|experience|experiencia|esperienza|expérience|Erfahrung|deneyim
vaga de emprego|job opening|vacante|posto vacante|poste à pourvoir|offene Stelle|açık pozisyon
horário de trabalho|working hours|horario de trabajo|orario di lavoro|horaires de travail|Arbeitszeit|çalışma saatleri
carteira de motorista|driver's license|carné de conducir|patente|permis de conduire|Führerschein|ehliyet
Eu aprendo rápido.|I'm a fast learner.|Aprendo rápido.|Imparo in fretta.|J'apprends vite.|Ich lerne schnell.|Çabuk öğrenirim.
Tenho dois anos de experiência.|I have two years of experience.|Tengo dos años de experiencia.|Ho due anni di esperienza.|J'ai deux ans d'expérience.|Ich habe zwei Jahre Erfahrung.|İki yıllık deneyimim var.
Por que você quer trabalhar aqui?|Why do you want to work here?|¿Por qué quiere trabajar aquí?|Perché vuole lavorare qui?|Pourquoi voulez-vous travailler ici ?|Warum möchten Sie hier arbeiten?|Neden burada çalışmak istiyorsunuz?
Quando eu posso começar?|When can I start?|¿Cuándo puedo empezar?|Quando posso iniziare?|Quand est-ce que je peux commencer ?|Wann kann ich anfangen?|Ne zaman başlayabilirim?
Gosto de trabalhar em equipe.|I like working in a team.|Me gusta trabajar en equipo.|Mi piace lavorare in squadra.|J'aime travailler en équipe.|Ich arbeite gern im Team.|Ekip hâlinde çalışmayı severim.
Ainda não tenho experiência.|I don't have any experience yet.|Todavía no tengo experiencia.|Non ho ancora esperienza.|Je n'ai pas encore d'expérience.|Ich habe noch keine Erfahrung.|Henüz deneyimim yok.
#Esporte e corrida|Sports and running|Deporte y carreras|Sport e corsa|Sport et course|Sport und Laufen|Spor ve koşu
corrida|race|carrera|gara|course|Rennen|yarış
tênis de corrida|running shoes|zapatillas de correr|scarpe da corsa|chaussures de course|Laufschuhe|koşu ayakkabısı
time|team|equipo|squadra|équipe|Mannschaft|takım
treino|training|entrenamiento|allenamento|entraînement|Training|antrenman
perna|leg|pierna|gamba|jambe|Bein|bacak
ganhar|to win|ganar|vincere|gagner|gewinnen|kazanmak
Corro cinco quilômetros por dia.|I run five kilometers a day.|Corro cinco kilómetros al día.|Corro cinque chilometri al giorno.|Je cours cinq kilomètres par jour.|Ich laufe fünf Kilometer am Tag.|Günde beş kilometre koşuyorum.
Quer correr comigo amanhã?|Do you want to run with me tomorrow?|¿Quieres correr conmigo mañana?|Vuoi correre con me domani?|Tu veux courir avec moi demain ?|Willst du morgen mit mir laufen?|Yarın benimle koşmak ister misin?
Quem ganhou o jogo?|Who won the game?|¿Quién ganó el partido?|Chi ha vinto la partita?|Qui a gagné le match ?|Wer hat das Spiel gewonnen?|Maçı kim kazandı?
Estou treinando para uma maratona.|I'm training for a marathon.|Estoy entrenando para un maratón.|Mi sto allenando per una maratona.|Je m'entraîne pour un marathon.|Ich trainiere für einen Marathon.|Bir maraton için antrenman yapıyorum.
Minhas pernas estão doendo.|My legs hurt.|Me duelen las piernas.|Mi fanno male le gambe.|J'ai mal aux jambes.|Mir tun die Beine weh.|Bacaklarım ağrıyor.
Não desista, falta pouco!|Don't give up, you're almost there!|¡No te rindas, falta poco!|Non mollare, manca poco!|N'abandonne pas, tu y es presque !|Gib nicht auf, du bist fast da!|Vazgeçme, az kaldı!
#Notícias e cidade|News and city|Noticias y ciudad|Notizie e città|Actualités et ville|Nachrichten und Stadt|Haberler ve şehir
notícias|news|noticias|notizie|actualités|Nachrichten|haberler
jornal|newspaper|periódico|giornale|journal|Zeitung|gazete
prefeito|mayor|alcalde|sindaco|maire|Bürgermeister|belediye başkanı
trânsito|traffic|tráfico|traffico|circulation|Verkehr|trafik
ponte|bridge|puente|ponte|pont|Brücke|köprü
acidente|accident|accidente|incidente|accident|Unfall|kaza
Você viu as notícias hoje?|Did you see the news today?|¿Has visto las noticias hoy?|Hai visto le notizie oggi?|Tu as vu les infos aujourd'hui ?|Hast du heute die Nachrichten gesehen?|Bugün haberleri izledin mi?
O que aconteceu na cidade?|What happened in the city?|¿Qué ha pasado en la ciudad?|Cos'è successo in città?|Qu'est-ce qui s'est passé en ville ?|Was ist in der Stadt passiert?|Şehirde ne oldu?
A ponte está fechada.|The bridge is closed.|El puente está cerrado.|Il ponte è chiuso.|Le pont est fermé.|Die Brücke ist gesperrt.|Köprü kapalı.
Houve um acidente na estrada.|There was an accident on the road.|Hubo un accidente en la carretera.|C'è stato un incidente sulla strada.|Il y a eu un accident sur la route.|Auf der Straße gab es einen Unfall.|Yolda bir kaza oldu.
A cidade mudou muito.|The city has changed a lot.|La ciudad ha cambiado mucho.|La città è cambiata molto.|La ville a beaucoup changé.|Die Stadt hat sich sehr verändert.|Şehir çok değişti.
Dizem que vai ter greve.|They say there will be a strike.|Dicen que va a haber huelga.|Dicono che ci sarà uno sciopero.|On dit qu'il va y avoir une grève.|Es heißt, es gibt einen Streik.|Grev olacağını söylüyorlar.
#Festas e cultura|Holidays and culture|Fiestas y cultura|Feste e cultura|Fêtes et culture|Feste und Kultur|Bayramlar ve kültür
Natal|Christmas|Navidad|Natale|Noël|Weihnachten|Noel
Ano-Novo|New Year|Año Nuevo|Capodanno|Nouvel An|Neujahr|yılbaşı
feriado|public holiday|día festivo|giorno festivo|jour férié|Feiertag|resmî tatil
costume|custom|costumbre|usanza|coutume|Brauch|gelenek
dança|dance|baile|ballo|danse|Tanz|dans
museu|museum|museo|museo|musée|Museum|müze
Feliz Natal para todos!|Merry Christmas, everyone!|¡Feliz Navidad a todos!|Buon Natale a tutti!|Joyeux Noël à tous !|Frohe Weihnachten euch allen!|Herkese mutlu Noeller!
Feliz Ano-Novo!|Happy New Year!|¡Feliz Año Nuevo!|Buon anno!|Bonne année !|Frohes neues Jahr!|Mutlu yıllar!
O que vocês comem no Natal?|What do you eat at Christmas?|¿Qué coméis en Navidad?|Cosa mangiate a Natale?|Vous mangez quoi à Noël ?|Was esst ihr an Weihnachten?|Noel'de ne yersiniz?
No Brasil é diferente.|It's different in Brazil.|En Brasil es diferente.|In Brasile è diverso.|Au Brésil, c'est différent.|In Brasilien ist das anders.|Brezilya'da durum farklı.
A festa dura a noite toda.|The party lasts all night.|La fiesta dura toda la noche.|La festa dura tutta la notte.|La fête dure toute la nuit.|Die Party dauert die ganze Nacht.|Parti bütün gece sürer.
Este prato é típico daqui?|Is this a typical dish here?|¿Este plato es típico de aquí?|Questo piatto è tipico di qui?|Ce plat est typique d'ici ?|Ist dieses Gericht typisch für hier?|Bu yemek buraya mı özgü?
#Conselhos|Advice|Consejos|Consigli|Conseils|Ratschläge|Tavsiyeler
conselho|advice|consejo|consiglio|conseil|Ratschlag|tavsiye
descansar|to rest|descansar|riposare|se reposer|sich ausruhen|dinlenmek
tentar|to try|intentar|provare|essayer|versuchen|denemek
escolha|choice|elección|scelta|choix|Wahl|seçim
hábito|habit|hábito|abitudine|habitude|Gewohnheit|alışkanlık
paciência|patience|paciencia|pazienza|patience|Geduld|sabır
Você deveria descansar um pouco.|You should get some rest.|Deberías descansar un poco.|Dovresti riposarti un po'.|Tu devrais te reposer un peu.|Du solltest dich ein bisschen ausruhen.|Biraz dinlenmelisin.
O que eu deveria fazer?|What should I do?|¿Qué debería hacer?|Cosa dovrei fare?|Qu'est-ce que je devrais faire ?|Was sollte ich tun?|Ne yapmalıyım?
Você deveria falar com ele.|You should talk to him.|Deberías hablar con él.|Dovresti parlare con lui.|Tu devrais lui parler.|Du solltest mit ihm reden.|Onunla konuşmalısın.
É melhor chegar cedo.|It's better to arrive early.|Es mejor llegar temprano.|È meglio arrivare presto.|Il vaut mieux arriver tôt.|Es ist besser, früh zu kommen.|Erken gelmek daha iyi.
No seu lugar, eu esperaria.|If I were you, I'd wait.|Yo en tu lugar esperaría.|Al posto tuo aspetterei.|À ta place, j'attendrais.|An deiner Stelle würde ich warten.|Yerinde olsam beklerdim.
Não trabalhe tanto!|Don't work so much!|¡No trabajes tanto!|Non lavorare così tanto!|Ne travaille pas autant !|Arbeite nicht so viel!|Bu kadar çok çalışma!
#Pedidos educados|Polite requests|Pedir con educación|Richieste cortesi|Demandes polies|Höflich bitten|Kibar ricalar
favor|favor|favor|favore|service|Gefallen|iyilik
permissão|permission|permiso|permesso|permission|Erlaubnis|izin
barulho|noise|ruido|rumore|bruit|Lärm|gürültü
emprestar|to lend|prestar|prestare|prêter|leihen|ödünç vermek
caneta|pen|bolígrafo|penna|stylo|Stift|kalem
fila|line|cola|fila|file d'attente|Schlange|sıra
Pode me fazer um favor?|Can you do me a favor?|¿Puede hacerme un favor?|Può farmi un favore?|Vous pouvez me rendre un service ?|Können Sie mir einen Gefallen tun?|Bana bir iyilik yapar mısınız?
Você me empresta uma caneta?|Can you lend me a pen?|¿Me prestas un bolígrafo?|Mi presti una penna?|Tu me prêtes un stylo ?|Leihst du mir einen Stift?|Bana bir kalem ödünç verir misin?
Posso me sentar aqui?|May I sit here?|¿Puedo sentarme aquí?|Posso sedermi qui?|Je peux m'asseoir ici ?|Darf ich mich hier hinsetzen?|Buraya oturabilir miyim?
Poderia falar mais baixo?|Could you speak more quietly?|¿Podría hablar más bajo?|Potrebbe parlare più piano?|Vous pourriez parler moins fort ?|Könnten Sie bitte leiser sprechen?|Daha alçak sesle konuşabilir misiniz?
Eu gostaria de fazer uma pergunta.|I'd like to ask a question.|Me gustaría hacer una pregunta.|Vorrei fare una domanda.|J'aimerais poser une question.|Ich würde gern eine Frage stellen.|Bir soru sormak istiyorum.
Se importa se eu abrir a janela?|Do you mind if I open the window?|¿Le importa si abro la ventana?|Le dispiace se apro la finestra?|Ça vous dérange si j'ouvre la fenêtre ?|Stört es Sie, wenn ich das Fenster öffne?|Pencereyi açmamın sakıncası var mı?
#Sonhos|Dreams|Sueños|Sogni|Rêves|Träume|Hayaller
livre|free|libre|libero|libre|frei|özgür
rico|rich|rico|ricco|riche|reich|zengin
mundo|world|mundo|mondo|monde|Welt|dünya
sorte|luck|suerte|fortuna|chance|Glück|şans
coragem|courage|valor|coraggio|courage|Mut|cesaret
possível|possible|posible|possibile|possible|möglich|mümkün
Se eu pudesse, viajaria mais.|If I could, I would travel more.|Si pudiera, viajaría más.|Se potessi, viaggerei di più.|Si je pouvais, je voyagerais plus.|Wenn ich könnte, würde ich mehr reisen.|İmkânım olsa daha çok seyahat ederdim.
Se eu fosse rico, compraria uma casa.|If I were rich, I'd buy a house.|Si fuera rico, compraría una casa.|Se fossi ricco, comprerei una casa.|Si j'étais riche, j'achèterais une maison.|Wenn ich reich wäre, würde ich ein Haus kaufen.|Zengin olsam bir ev alırdım.
Meu sonho é morar na Europa.|My dream is to live in Europe.|Mi sueño es vivir en Europa.|Il mio sogno è vivere in Europa.|Mon rêve est de vivre en Europe.|Mein Traum ist es, in Europa zu leben.|Hayalim Avrupa'da yaşamak.
O que você faria no meu lugar?|What would you do in my place?|¿Qué harías en mi lugar?|Cosa faresti al posto mio?|Qu'est-ce que tu ferais à ma place ?|Was würdest du an meiner Stelle tun?|Benim yerimde olsan ne yapardın?
Um dia vou falar cinco línguas.|One day I'll speak five languages.|Un día hablaré cinco idiomas.|Un giorno parlerò cinque lingue.|Un jour, je parlerai cinq langues.|Eines Tages werde ich fünf Sprachen sprechen.|Bir gün beş dil konuşacağım.
Espero que dê tudo certo.|I hope everything goes well.|Espero que todo salga bien.|Spero che vada tutto bene.|J'espère que tout ira bien.|Ich hoffe, dass alles gut geht.|Umarım her şey yolunda gider.
`;
const COLS=['pt','en','es','it','fr','de','tr'],UNIDADES=[];
BRUTO.trim().split('\n').forEach(l=>{const t=l[0]=='#',v=(t?l.slice(1):l).split('|'),o={};COLS.forEach((c,i)=>o[c]=v[i]);
 if(t)UNIDADES.push({nome:o,itens:[]});else{const u=UNIDADES[UNIDADES.length-1];o.k=(UNIDADES.length-1)+'.'+u.itens.length;o.frase=u.itens.length>5;u.itens.push(o)}});
const NUM={en:'one two three four five six seven eight nine ten twenty thirty hundred',es:'uno dos tres cuatro cinco seis siete ocho nueve diez veinte treinta cien',it:'uno due tre quattro cinque sei sette otto nove dieci venti trent cento',fr:'un deux trois quatre cinq six sept huit neuf dix vingt trente cent',de:'eins zwei drei vier funf sechs sieben acht neun zehn zwanzig dreissig hundert',tr:'bir iki uc dort bes alti yedi sekiz dokuz on yirmi otuz yuz'};
const NV=[1,2,3,4,5,6,7,8,9,10,20,30,100];
