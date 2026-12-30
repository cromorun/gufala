/* PAPO COM O TAMANDUA: roteiro. Conteudo pronto; quem programa a tela nao muda as frases.
   @id|nome|temas que preparam|situacao
   >no|fala do tamandua      (no sem respostas = despedida, fim do papo)
   <proximo no|resposta      (o jogador diz uma delas)
   Frase: "u.i" usa a de dados.js; senao pt|en|es|it|fr|de|tr. Terminada em … = o jogador completa (o nome dele).
   Como em dados.js, quem joga fala no masculino. Conversa 1 usa "tu" (informal); as outras, tratamento formal. */
const ROTEIRO=`
@apresentar|Fazer um amigo|0,1|O tamanduá quer te conhecer.
>a|Oi! Tudo bem?|Hi! How are you?|¡Hola! ¿Cómo estás?|Ciao! Come stai?|Salut ! Comment ça va ?|Hallo! Wie geht's?|Merhaba! Nasılsın?
<b|0.7
<c|Mais ou menos. Estou cansado.|So-so. I'm tired.|Más o menos. Estoy cansado.|Così così. Sono stanco.|Ça va moyen. Je suis fatigué.|Es geht so. Ich bin müde.|Şöyle böyle. Yorgunum.
>b|Que bom! Qual é o seu nome?|Great! What is your name?|¡Qué bien! ¿Cómo te llamas?|Bene! Come ti chiami?|Super ! Comment tu t'appelles ?|Schön! Wie heißt du?|Ne güzel! Adın ne?
<d|Meu nome é…|My name is…|Me llamo…|Mi chiamo…|Je m'appelle…|Ich heiße…|Benim adım…
<e|E você, qual é o seu nome?|And you, what is your name?|¿Y tú, cómo te llamas?|E tu, come ti chiami?|Et toi, comment tu t'appelles ?|Und du, wie heißt du?|Ya senin adın ne?
>c|Então vamos devagar. Qual é o seu nome?|Then let's take it slow. What is your name?|Entonces vamos despacio. ¿Cómo te llamas?|Allora andiamo piano. Come ti chiami?|Alors, allons-y doucement. Comment tu t'appelles ?|Dann machen wir langsam. Wie heißt du?|O zaman acele etmeyelim. Adın ne?
<d|Meu nome é…|My name is…|Me llamo…|Mi chiamo…|Je m'appelle…|Ich heiße…|Benim adım…
<e|E você, qual é o seu nome?|And you, what is your name?|¿Y tú, cómo te llamas?|E tu, come ti chiami?|Et toi, comment tu t'appelles ?|Und du, wie heißt du?|Ya senin adın ne?
>e|Eu sou o tamanduá do GuFala!|I'm the GuFala anteater!|¡Soy el oso hormiguero de GuFala!|Sono il formichiere di GuFala!|Je suis le tamanoir de GuFala !|Ich bin der Ameisenbär von GuFala!|Ben GuFala'nın karıncayiyeniyim!
<d|0.10
<d|Meu nome é…|My name is…|Me llamo…|Mi chiamo…|Je m'appelle…|Ich heiße…|Benim adım…
>d|Prazer! De onde você é?|Nice to meet you! Where are you from?|¡Mucho gusto! ¿De dónde eres?|Piacere! Da dove vieni?|Enchanté ! Tu viens d'où ?|Freut mich! Woher kommst du?|Memnun oldum! Nerelisin?
<f|1.6
<g|Sou do Brasil e falo português.|I'm from Brazil and I speak Portuguese.|Soy de Brasil y hablo portugués.|Vengo dal Brasile e parlo portoghese.|Je viens du Brésil et je parle portugais.|Ich komme aus Brasilien und spreche Portugiesisch.|Brezilyalıyım ve Portekizce konuşuyorum.
>f|Que legal! Você fala português?|How nice! Do you speak Portuguese?|¡Qué bueno! ¿Hablas portugués?|Che bello! Parli portoghese?|C'est super ! Tu parles portugais ?|Wie schön! Sprichst du Portugiesisch?|Ne güzel! Portekizce konuşuyor musun?
<h|Sim, eu falo português.|Yes, I speak Portuguese.|Sí, hablo portugués.|Sì, parlo portoghese.|Oui, je parle portugais.|Ja, ich spreche Portugiesisch.|Evet, Portekizce konuşuyorum.
<h|Sim, e estou aprendendo outra língua.|Yes, and I'm learning another language.|Sí, y estoy aprendiendo otro idioma.|Sì, e sto imparando un'altra lingua.|Oui, et j'apprends une autre langue.|Ja, und ich lerne noch eine Sprache.|Evet, bir dil daha öğreniyorum.
>g|Que legal! No que você trabalha?|How nice! What do you do for work?|¡Qué bueno! ¿En qué trabajas?|Che bello! Che lavoro fai?|C'est super ! Tu fais quoi comme travail ?|Wie schön! Was machst du beruflich?|Ne güzel! Ne iş yapıyorsun?
<h|1.9
<h|Estou procurando trabalho.|I'm looking for a job.|Estoy buscando trabajo.|Sto cercando lavoro.|Je cherche du travail.|Ich suche Arbeit.|İş arıyorum.
>h|Foi bom falar com você! Até amanhã!|It was nice talking to you! See you tomorrow!|¡Me ha gustado hablar contigo! ¡Hasta mañana!|È stato bello parlare con te! A domani!|C'était sympa de parler avec toi ! À demain !|Es war schön, mit dir zu sprechen! Bis morgen!|Seninle konuşmak güzeldi! Yarın görüşürüz!
@restaurante|Jantar fora|3,9|Tu entrou num restaurante. O tamanduá é o garçom.
>a|Boa noite! Mesa para quantos?|Good evening! A table for how many?|¡Buenas noches! ¿Mesa para cuántos?|Buonasera! Un tavolo per quanti?|Bonsoir ! Une table pour combien ?|Guten Abend! Ein Tisch für wie viele?|İyi akşamlar! Kaç kişilik masa?
<b|9.6
<b|Só para mim, por favor.|Just for me, please.|Solo para mí, por favor.|Solo per me, per favore.|Juste pour moi, s'il vous plaît.|Nur für mich, bitte.|Tek kişilik, lütfen.
>b|Por aqui. O que deseja beber?|This way. What would you like to drink?|Por aquí. ¿Qué desea beber?|Da questa parte. Cosa desidera da bere?|Par ici. Que voulez-vous boire ?|Hier entlang. Was möchten Sie trinken?|Buyurun. Ne içmek istersiniz?
<c|Água, por favor.|Water, please.|Agua, por favor.|Acqua, per favore.|De l'eau, s'il vous plaît.|Wasser, bitte.|Su, lütfen.
<d|Nada, só o cardápio.|Nothing, just the menu.|Nada, solo la carta.|Niente, solo il menù.|Rien, juste la carte.|Nichts, nur die Speisekarte.|Bir şey istemem, sadece menü.
>c|Com gelo?|With ice?|¿Con hielo?|Con ghiaccio?|Avec des glaçons ?|Mit Eis?|Buzlu mu?
<d|9.10
<d|Sim, com gelo.|Yes, with ice.|Sí, con hielo.|Sì, con ghiaccio.|Oui, avec des glaçons.|Ja, mit Eis.|Evet, buzlu.
>d|Aqui está o cardápio. O que deseja comer?|Here is the menu. What would you like to eat?|Aquí está la carta. ¿Qué desea comer?|Ecco il menù. Cosa desidera mangiare?|Voici la carte. Que voulez-vous manger ?|Hier ist die Speisekarte. Was möchten Sie essen?|İşte menü. Ne yemek istersiniz?
<e|O frango, por favor.|The chicken, please.|El pollo, por favor.|Il pollo, per favore.|Le poulet, s'il vous plaît.|Das Hähnchen, bitte.|Tavuk, lütfen.
<f|9.9
<g|3.10
>f|O peixe de hoje está ótimo.|Today's fish is great.|El pescado de hoy está buenísimo.|Il pesce di oggi è ottimo.|Le poisson du jour est excellent.|Der Fisch ist heute sehr gut.|Bugünkü balık çok güzel.
<e|Então vou querer o peixe.|Then I'll have the fish.|Entonces quiero el pescado.|Allora prendo il pesce.|Alors, je prends le poisson.|Dann nehme ich den Fisch.|O zaman balık alayım.
<e|Prefiro o frango.|I prefer the chicken.|Prefiero el pollo.|Preferisco il pollo.|Je préfère le poulet.|Ich nehme lieber das Hähnchen.|Tavuğu tercih ederim.
>g|Temos uma sopa de legumes.|We have a vegetable soup.|Tenemos una sopa de verduras.|Abbiamo una zuppa di verdure.|Nous avons une soupe de légumes.|Wir haben eine Gemüsesuppe.|Sebze çorbamız var.
<e|Perfeito. Quero a sopa.|Perfect. I'll have the soup.|Perfecto. Quiero la sopa.|Perfetto. Prendo la zuppa.|Parfait. Je prends la soupe.|Perfekt. Ich nehme die Suppe.|Harika. Çorbayı alayım.
<e|Só uma salada, por favor.|Just a salad, please.|Solo una ensalada, por favor.|Solo un'insalata, per favore.|Juste une salade, s'il vous plaît.|Nur einen Salat, bitte.|Sadece bir salata, lütfen.
>e|Aqui está! Bom apetite. Tudo certo?|Here you are! Enjoy your meal. Is everything all right?|¡Aquí tiene! Buen provecho. ¿Todo bien?|Ecco a lei! Buon appetito. Tutto bene?|Voilà ! Bon appétit. Tout va bien ?|Bitte sehr! Guten Appetit. Ist alles in Ordnung?|Buyurun! Afiyet olsun. Her şey yolunda mı?
<h|3.11
<i|Sim. A conta, por favor.|Yes. The check, please.|Sí. La cuenta, por favor.|Sì. Il conto, per favore.|Oui. L'addition, s'il vous plaît.|Ja. Die Rechnung, bitte.|Evet. Hesap, lütfen.
>h|Muito obrigado! Volte sempre!|Thank you very much! Come again soon!|¡Muchas gracias! ¡Vuelva pronto!|Grazie mille! Torni presto!|Merci beaucoup ! À bientôt !|Vielen Dank! Bis bald!|Çok teşekkürler! Yine bekleriz!
>i|Aqui está a conta. Muito obrigado!|Here is the check. Thank you very much!|Aquí está la cuenta. ¡Muchas gracias!|Ecco il conto. Grazie mille!|Voici l'addition. Merci beaucoup !|Hier ist die Rechnung. Vielen Dank!|Buyurun, hesabınız. Çok teşekkürler!
@hotel|Chegar no hotel|8|É de noite e tu acabou de chegar. O tamanduá está na recepção.
>a|Boa noite! Posso ajudar?|Good evening! Can I help you?|¡Buenas noches! ¿Puedo ayudarle?|Buonasera! Posso aiutarla?|Bonsoir ! Je peux vous aider ?|Guten Abend! Kann ich Ihnen helfen?|İyi akşamlar! Yardımcı olabilir miyim?
<b|8.6
<c|8.7
>b|Em que nome?|Under what name?|¿A nombre de quién?|A che nome?|À quel nom ?|Auf welchen Namen?|Kimin adına?
<d|Meu nome é…|My name is…|Me llamo…|Mi chiamo…|Je m'appelle…|Ich heiße…|Benim adım…
<d|Aqui está o meu passaporte.|Here is my passport.|Aquí está mi pasaporte.|Ecco il mio passaporto.|Voici mon passeport.|Hier ist mein Reisepass.|İşte pasaportum.
>c|Sim, temos. Por quantas noites?|Yes, we do. For how many nights?|Sí, tenemos. ¿Para cuántas noches?|Sì, certo. Per quante notti?|Oui, bien sûr. Pour combien de nuits ?|Ja, haben wir. Für wie viele Nächte?|Evet, var. Kaç gece için?
<d|Duas noites, por favor.|Two nights, please.|Dos noches, por favor.|Due notti, per favore.|Deux nuits, s'il vous plaît.|Zwei Nächte, bitte.|İki gece, lütfen.
<f|8.8
>f|Oitenta por noite.|Eighty per night.|Ochenta por noche.|Ottanta a notte.|Quatre-vingts par nuit.|Achtzig pro Nacht.|Geceliği seksen.
<d|Tudo bem, vou ficar com o quarto.|All right, I'll take the room.|Está bien, me quedo con la habitación.|Va bene, prendo la camera.|D'accord, je prends la chambre.|Gut, ich nehme das Zimmer.|Tamam, odayı tutuyorum.
<g|10.7
>g|O café da manhã está incluído.|Breakfast is included.|El desayuno está incluido.|La colazione è inclusa.|Le petit-déjeuner est compris.|Das Frühstück ist inbegriffen.|Kahvaltı dahil.
<d|Então vou ficar com o quarto.|Then I'll take the room.|Entonces me quedo con la habitación.|Allora prendo la camera.|Alors, je prends la chambre.|Dann nehme ich das Zimmer.|O zaman odayı tutuyorum.
<h|Não, obrigado.|No, thank you.|No, gracias.|No, grazie.|Non, merci.|Nein, danke.|Hayır, teşekkürler.
>d|Perfeito. Aqui está a chave. Mais alguma coisa?|Perfect. Here is your key. Anything else?|Perfecto. Aquí tiene la llave. ¿Algo más?|Perfetto. Ecco la chiave. Altro?|Parfait. Voici la clé. Autre chose ?|Perfekt. Hier ist der Schlüssel. Noch etwas?|Harika. İşte anahtarınız. Başka bir şey var mı?
<i|8.9
<j|A que horas é o café da manhã?|What time is breakfast?|¿A qué hora es el desayuno?|A che ora è la colazione?|À quelle heure est le petit-déjeuner ?|Um wie viel Uhr gibt es Frühstück?|Kahvaltı saat kaçta?
<k|Não, obrigado.|No, thank you.|No, gracias.|No, grazie.|Non, merci.|Nein, danke.|Hayır, teşekkürler.
>h|Sem problema. Boa viagem!|No problem. Have a good trip!|No hay problema. ¡Buen viaje!|Nessun problema. Buon viaggio!|Pas de problème. Bon voyage !|Kein Problem. Gute Reise!|Sorun değil. İyi yolculuklar!
>i|A senha está no quarto. Boa noite!|The password is in the room. Good night!|La contraseña está en la habitación. ¡Buenas noches!|La password è in camera. Buonanotte!|Le mot de passe est dans la chambre. Bonne nuit !|Das Passwort finden Sie im Zimmer. Gute Nacht!|Şifre odada. İyi geceler!
>j|Às sete horas. Boa noite!|At seven o'clock. Good night!|A las siete. ¡Buenas noches!|Alle sette. Buonanotte!|À sept heures. Bonne nuit !|Um sieben Uhr. Gute Nacht!|Saat yedide. İyi geceler!
>k|Boa estadia!|Enjoy your stay!|¡Feliz estancia!|Buon soggiorno!|Bon séjour !|Einen schönen Aufenthalt!|İyi konaklamalar!
@rua|Achar o caminho|6|Tu parou na rua com cara de perdido. O tamanduá mora ali perto.
>a|Olá! Precisa de ajuda?|Hello! Do you need help?|¡Hola! ¿Necesita ayuda?|Buongiorno! Ha bisogno di aiuto?|Bonjour ! Vous avez besoin d'aide ?|Hallo! Brauchen Sie Hilfe?|Merhaba! Yardıma ihtiyacınız var mı?
<b|6.10
<c|6.6
>b|Para onde quer ir?|Where do you want to go?|¿Adónde quiere ir?|Dove vuole andare?|Où voulez-vous aller ?|Wohin möchten Sie?|Nereye gitmek istiyorsunuz?
<d|Quero ir para a praça.|I want to go to the square.|Quiero ir a la plaza.|Voglio andare in piazza.|Je veux aller sur la place.|Ich möchte zum Platz.|Meydana gitmek istiyorum.
<d|Para o meu hotel, por favor.|To my hotel, please.|A mi hotel, por favor.|Al mio hotel, per favore.|À mon hôtel, s'il vous plaît.|Zu meinem Hotel, bitte.|Otelime, lütfen.
>c|Fica na praça. Siga em frente.|It's in the square. Go straight ahead.|Está en la plaza. Siga todo recto.|È in piazza. Vada sempre dritto.|C'est sur la place. Allez tout droit.|Sie ist am Platz. Gehen Sie geradeaus.|Meydanda. Düz gidin.
<e|6.9
<f|6.11
<g|11.10
>d|Siga em frente e vire à esquerda.|Go straight ahead and turn left.|Siga todo recto y gire a la izquierda.|Vada sempre dritto e giri a sinistra.|Allez tout droit et tournez à gauche.|Gehen Sie geradeaus und biegen Sie links ab.|Düz gidin ve sola dönün.
<e|6.9
<f|6.11
<g|11.10
>e|Não, fica perto. Cinco minutos.|No, it's nearby. Five minutes.|No, está cerca. Cinco minutos.|No, è vicino. Cinque minuti.|Non, c'est tout près. Cinq minutes.|Nein, es ist nah. Fünf Minuten.|Hayır, yakın. Beş dakika.
<h|Muito obrigado!|Thank you very much!|¡Muchas gracias!|Grazie mille!|Merci beaucoup !|Vielen Dank!|Çok teşekkür ederim!
<h|Que bom! Obrigado.|Great! Thank you.|¡Qué bien! Gracias.|Benissimo! Grazie.|Super ! Merci.|Schön! Danke.|Ne güzel! Teşekkürler.
>f|Claro. O senhor está aqui.|Of course. You are here.|Claro. Usted está aquí.|Certo. Lei è qui.|Bien sûr. Vous êtes ici.|Natürlich. Sie sind hier.|Tabii. Siz buradasınız.
<e|6.9
<h|Muito obrigado!|Thank you very much!|¡Muchas gracias!|Grazie mille!|Merci beaucoup !|Vielen Dank!|Çok teşekkür ederim!
>g|Desculpe! Eu mostro no mapa. O senhor está aqui.|Sorry! I'll show you on the map. You are here.|¡Perdón! Se lo muestro en el mapa. Usted está aquí.|Mi scusi! Glielo mostro sulla mappa. Lei è qui.|Pardon ! Je vous montre sur la carte. Vous êtes ici.|Entschuldigung! Ich zeige es Ihnen auf der Karte. Sie sind hier.|Pardon! Haritada göstereyim. Siz buradasınız.
<e|6.9
<h|Agora entendi. Obrigado.|Now I understand. Thank you.|Ahora entiendo. Gracias.|Ora capisco. Grazie.|Maintenant je comprends. Merci.|Jetzt verstehe ich. Danke.|Şimdi anladım. Teşekkürler.
>h|De nada. Boa viagem!|You're welcome. Have a good trip!|De nada. ¡Buen viaje!|Prego. Buon viaggio!|De rien. Bon voyage !|Gern geschehen. Gute Reise!|Rica ederim. İyi yolculuklar!
@compras|Comprar uma camisa|10|Tu entrou numa loja. O tamanduá é o vendedor.
>a|Olá! Posso ajudar?|Hello! Can I help you?|¡Hola! ¿Puedo ayudarle?|Buongiorno! Posso aiutarla?|Bonjour ! Je peux vous aider ?|Hallo! Kann ich Ihnen helfen?|Merhaba! Yardımcı olabilir miyim?
<b|10.10
<c|Estou procurando uma camisa.|I'm looking for a shirt.|Estoy buscando una camisa.|Sto cercando una camicia.|Je cherche une chemise.|Ich suche ein Hemd.|Bir gömlek arıyorum.
>b|Fique à vontade. As camisas estão em promoção.|Take your time. The shirts are on sale.|Mire con calma. Las camisas están en oferta.|Faccia con calma. Le camicie sono in offerta.|Prenez votre temps. Les chemises sont en promotion.|Schauen Sie sich in Ruhe um. Die Hemden sind im Angebot.|Rahatça bakın. Gömlekler indirimde.
<c|Quero ver uma camisa.|I want to see a shirt.|Quiero ver una camisa.|Voglio vedere una camicia.|Je veux voir une chemise.|Ich möchte ein Hemd sehen.|Bir gömlek görmek istiyorum.
<z|Não, obrigado.|No, thank you.|No, gracias.|No, grazie.|Non, merci.|Nein, danke.|Hayır, teşekkürler.
>c|Temos esta. É muito bonita.|We have this one. It's very nice.|Tenemos esta. Es muy bonita.|Abbiamo questa. È molto bella.|Nous avons celle-ci. Elle est très belle.|Wir haben dieses hier. Es ist sehr schön.|Bu var. Çok güzel.
<d|Posso experimentar?|Can I try it on?|¿Puedo probármela?|Posso provarla?|Je peux l'essayer ?|Kann ich es anprobieren?|Deneyebilir miyim?
<e|10.6
<f|10.8
>d|Claro. Serviu?|Of course. Does it fit?|Claro. ¿Le queda bien?|Certo. Le sta bene?|Bien sûr. Elle vous va ?|Natürlich. Passt es?|Tabii. Oldu mu?
<e|Sim. Quanto custa?|Yes. How much is it?|Sí. ¿Cuánto cuesta?|Sì. Quanto costa?|Oui. Combien ça coûte ?|Ja. Was kostet das?|Evet. Ne kadar?
<f|10.8
>f|Sim, aqui está uma maior.|Yes, here is a bigger one.|Sí, aquí tiene una más grande.|Sì, eccone una più grande.|Oui, en voici une plus grande.|Ja, hier ist ein größeres.|Evet, işte daha büyüğü.
<e|10.6
<g|Vou levar esta.|I'll take this one.|Me llevo esta.|Prendo questa.|Je prends celle-ci.|Ich nehme das hier.|Bunu alıyorum.
>e|São trinta.|It's thirty.|Son treinta.|Sono trenta.|Ça fait trente.|Das macht dreißig.|Otuz.
<g|Vou levar esta.|I'll take this one.|Me llevo esta.|Prendo questa.|Je prends celle-ci.|Ich nehme das hier.|Bunu alıyorum.
<h|10.7
>h|Posso fazer por vinte e cinco.|I can do twenty-five.|Se la dejo en veinticinco.|Gliela lascio a venticinque.|Je peux vous la faire à vingt-cinq.|Ich kann es Ihnen für fünfundzwanzig geben.|Yirmi beşe olur.
<g|Então vou levar.|Then I'll take it.|Entonces me la llevo.|Allora la prendo.|Alors, je la prends.|Dann nehme ich es.|O zaman alıyorum.
<z|Não, obrigado.|No, thank you.|No, gracias.|No, grazie.|Non, merci.|Nein, danke.|Hayır, teşekkürler.
>g|Ótimo! Como deseja pagar?|Great! How would you like to pay?|¡Muy bien! ¿Cómo desea pagar?|Ottimo! Come vuole pagare?|Très bien ! Comment voulez-vous payer ?|Sehr gut! Wie möchten Sie zahlen?|Harika! Nasıl ödemek istersiniz?
<y|Com cartão, por favor.|By card, please.|Con tarjeta, por favor.|Con la carta, per favore.|Par carte, s'il vous plaît.|Mit Karte, bitte.|Kartla, lütfen.
<y|Em dinheiro.|In cash.|En efectivo.|In contanti.|En espèces.|Bar, bitte.|Nakit.
>y|Obrigado e até logo!|Thank you and goodbye!|¡Gracias y hasta luego!|Grazie e arrivederci!|Merci et au revoir !|Danke und auf Wiedersehen!|Teşekkürler, güle güle!
>z|Tudo bem. Até logo!|All right. Goodbye!|Está bien. ¡Hasta luego!|Va bene. Arrivederci!|Très bien. Au revoir !|In Ordnung. Auf Wiedersehen!|Tamam. Güle güle!
@farmacia|Pedir ajuda na farmácia|11|Tu não está bem. O tamanduá é o farmacêutico.
>a|O que o senhor tem?|What's wrong?|¿Qué le pasa?|Cosa si sente?|Qu'est-ce qui ne va pas ?|Was fehlt Ihnen?|Neyiniz var?
<b|11.8
<c|Estou com dor de cabeça.|I have a headache.|Me duele la cabeza.|Ho mal di testa.|J'ai mal à la tête.|Ich habe Kopfschmerzen.|Başım ağrıyor.
>b|Precisa de um médico?|Do you need a doctor?|¿Necesita un médico?|Ha bisogno di un medico?|Vous avez besoin d'un médecin ?|Brauchen Sie einen Arzt?|Doktora ihtiyacınız var mı?
<e|Sim, por favor.|Yes, please.|Sí, por favor.|Sì, per favore.|Oui, s'il vous plaît.|Ja, bitte.|Evet, lütfen.
<c|Não, só estou com dor de cabeça.|No, I just have a headache.|No, solo me duele la cabeza.|No, ho solo mal di testa.|Non, j'ai juste mal à la tête.|Nein, ich habe nur Kopfschmerzen.|Hayır, sadece başım ağrıyor.
>c|O senhor tem alergia a alguma coisa?|Are you allergic to anything?|¿Es alérgico a algo?|È allergico a qualcosa?|Vous êtes allergique à quelque chose ?|Sind Sie gegen etwas allergisch?|Bir şeye alerjiniz var mı?
<k|11.11
<f|Não, a nada.|No, nothing.|No, a nada.|No, a niente.|Non, à rien.|Nein, gegen nichts.|Hayır, yok.
>e|Vou chamar um médico. Onde dói?|I'll call a doctor. Where does it hurt?|Voy a llamar a un médico. ¿Dónde le duele?|Chiamo un medico. Dove le fa male?|J'appelle un médecin. Où avez-vous mal ?|Ich rufe einen Arzt. Wo tut es weh?|Bir doktor çağırıyorum. Nereniz ağrıyor?
<g|Aqui, na barriga.|Here, in my stomach.|Aquí, en la barriga.|Qui, alla pancia.|Ici, au ventre.|Hier, am Bauch.|Burası, karnım.
<g|A cabeça.|My head.|La cabeza.|La testa.|À la tête.|Am Kopf.|Başım.
>f|Tome um comprimido com água.|Take one pill with water.|Tome una pastilla con agua.|Prenda una compressa con acqua.|Prenez un comprimé avec de l'eau.|Nehmen Sie eine Tablette mit Wasser.|Suyla bir hap alın.
<h|11.10
<i|Está bem, obrigado.|All right, thank you.|Está bien, gracias.|Va bene, grazie.|D'accord, merci.|In Ordnung, danke.|Tamam, teşekkürler.
>k|Este não tem amendoim. Tome um comprimido com água.|This one has no peanuts. Take one pill with water.|Este no lleva cacahuete. Tome una pastilla con agua.|Questo non contiene arachidi. Prenda una compressa con acqua.|Celui-ci ne contient pas d'arachide. Prenez un comprimé avec de l'eau.|Dieses hier enthält keine Erdnüsse. Nehmen Sie eine Tablette mit Wasser.|Bunda yer fıstığı yok. Suyla bir hap alın.
<h|11.10
<i|Está bem, obrigado.|All right, thank you.|Está bien, gracias.|Va bene, grazie.|D'accord, merci.|In Ordnung, danke.|Tamam, teşekkürler.
>g|O médico já vem. Sente-se, por favor.|The doctor is coming. Please sit down.|El médico ya viene. Siéntese, por favor.|Il medico sta arrivando. Si sieda, per favore.|Le médecin arrive. Asseyez-vous, s'il vous plaît.|Der Arzt kommt gleich. Setzen Sie sich, bitte.|Doktor geliyor. Oturun, lütfen.
<i|Muito obrigado!|Thank you very much!|¡Muchas gracias!|Grazie mille!|Merci beaucoup !|Vielen Dank!|Çok teşekkür ederim!
<i|Está bem, eu espero.|All right, I'll wait.|Está bien, espero.|Va bene, aspetto.|D'accord, j'attends.|In Ordnung, ich warte.|Tamam, beklerim.
>h|Um comprimido. Com água.|One pill. With water.|Una pastilla. Con agua.|Una compressa. Con acqua.|Un comprimé. Avec de l'eau.|Eine Tablette. Mit Wasser.|Bir hap. Suyla.
<i|Agora entendi. Obrigado.|Now I understand. Thank you.|Ahora entiendo. Gracias.|Ora capisco. Grazie.|Maintenant je comprends. Merci.|Jetzt verstehe ich. Danke.|Şimdi anladım. Teşekkürler.
<j|Pode escrever, por favor?|Can you write it down, please?|¿Puede escribirlo, por favor?|Può scriverlo, per favore?|Vous pouvez l'écrire, s'il vous plaît ?|Können Sie das bitte aufschreiben?|Yazabilir misiniz, lütfen?
>i|Melhoras!|Get well soon!|¡Que se mejore!|Si rimetta presto!|Bon rétablissement !|Gute Besserung!|Geçmiş olsun!
>j|Claro, aqui está. Melhoras!|Of course, here you are. Get well soon!|Claro, aquí tiene. ¡Que se mejore!|Certo, ecco a lei. Si rimetta presto!|Bien sûr, voilà. Bon rétablissement !|Natürlich, bitte sehr. Gute Besserung!|Tabii, buyurun. Geçmiş olsun!
`;
/* CONVERSAS[n] = {id,nome,temas:[u],sit,nos:{a:{f:frase,r:[{f:frase,v:no,livre}]}}}; comeca no no "a".
   frase = {pt,en,es,it,fr,de,tr} e, quando vem de dados.js, tambem k ('8.6') */
const CONVERSAS=[];
ROTEIRO.trim().split('\n').forEach(l=>{const m=l[0],p=l.slice(1).split('|');if(m=='@')return CONVERSAS.push({id:p[0],nome:p[1],temas:p[2].split(',').map(Number),sit:p[3],nos:{}});
 let f;if(p.length==2){const[u,i]=p[1].split('.');f=UNIDADES[u].itens[i]}else{f={};COLS.forEach((c,i)=>f[c]=p[i+1])}
 const c=CONVERSAS[CONVERSAS.length-1];if(m=='>'){c.nos[p[0]]={f,r:[]};c.ult=p[0]}else c.nos[c.ult].r.push({f,v:p[0],livre:/…$/.test(f.pt)})});

/* RESPONDE (exercicio dialogo das licoes): resposta certa -> pergunta (q) ou situacao (s), e as tres erradas (x) */
const DIALOGOS={
'0.7':{q:'0.6',x:['0.11', '1.8', '0.9']},
'0.9':{q:'0.8',x:['0.11', '1.11', '0.7']},
'0.11':{s:'Tu vai embora e volta amanhã.',x:['0.10', '0.8', '0.7']},
'1.11':{q:'1.10',x:['1.8', '1.6', '1.9']},
'1.6':{s:'Perguntam de que país tu é.',x:['1.8', '1.11', '1.9']},
'3.6':{s:'Tu não come nada desde cedo.',x:['3.7', '3.11', '3.10']},
'3.10':{s:'Te oferecem um bife, mas tu é vegetariano.',x:['3.11', '3.8', '3.7']},
'4.9':{s:'Perguntam se tu é solteiro. Tu não é.',x:['4.7', '4.10', '4.6']},
'5.7':{q:'5.6',x:['5.8', '5.10', '5.11']},
'5.10':{s:'Tu devia ter chegado faz meia hora.',x:['5.7', '5.8', '5.9']},
'6.10':{s:'Tu não sabe mais onde está.',x:['6.7', '6.8', '4.7']},
'7.8':{s:'Tu desceu do avião e a tua mala não apareceu.',x:['7.9', '7.11', '7.7']},
'7.9':{s:'Na imigração, perguntam o motivo da viagem.',x:['7.8', '7.11', '7.7']},
'8.6':{s:'Tu chega no hotel. O quarto já está reservado.',x:['8.11', '8.9', '8.10']},
'8.11':{s:'Tu quer tomar banho, mas não sai água.',x:['8.6', '8.10', '8.9']},
'9.6':{s:'Tu chega com um amigo pra jantar.',x:['9.8', '9.10', '9.11']},
'9.8':{s:'Tu terminou de comer e quer pagar.',x:['9.7', '9.6', '9.10']},
'10.7':{s:'O preço é bem mais alto do que tu esperava.',x:['10.11', '10.9', '10.8']},
'10.10':{s:'O vendedor vem ajudar, mas tu não quer comprar nada.',x:['10.8', '10.9', '10.11']},
'11.10':{s:'A pessoa fala rápido demais.',x:['11.8', '11.11', '11.7']},
'11.11':{s:'O bolo tem amendoim e tu não pode comer.',x:['11.9', '11.10', '11.7']}};
