// Textos de la web. Cada fila lleva siempre los seis idiomas, en este orden.
const ORDEN = ['es', 'fr', 'it', 'en', 'nl', 'pt'];

const textos = {
  // General
  'meta.titulo': ["Oro 18KT", "Or 18 carats", "Oro 18 carati", "18-carat gold", "18-karaats goud", "Ouro de 18 quilates"],
  'meta.descripcion': ["Joyería de piezas de oro 18K", "Bijoux en or 18 carats", "Gioielli in oro 18 carati", "18-carat gold jewellery", "Sieraden van 18-karaats goud", "Joias em ouro de 18 quilates"],
  'coleccion': ["Colección", "Collection", "Collezione", "Collection", "Collectie", "Coleção"],
  'idioma.cambiar': ["Cambiar idioma", "Changer de langue", "Cambia lingua", "Change language", "Taal wijzigen", "Mudar de idioma"],
  'idioma.panel': ["Idioma", "Langue", "Lingua", "Language", "Taal", "Idioma"],
  'cerrar': ["Cerrar", "Fermer", "Chiudi", "Close", "Sluiten", "Fechar"],

  // Pie
  'pie.atencion': ["Atención al cliente", "Service client", "Servizio clienti", "Customer service", "Klantenservice", "Apoio ao cliente"],
  'pie.pago': ["El pago se realiza en la página de Stripe", "Le paiement s'effectue sur la page de Stripe", "Il pagamento si effettua sulla pagina di Stripe", "Payment is made on Stripe's page", "De betaling verloopt via de pagina van Stripe", "O pagamento é efetuado na página da Stripe"],
  'pie.derechos': ["Todos los derechos reservados", "Tous droits réservés", "Tutti i diritti riservati", "All rights reserved", "Alle rechten voorbehouden", "Todos os direitos reservados"],
  'pago': ["Pago", "Paiement", "Pagamento", "Payment", "Betaling", "Pagamento"],

  // Portada
  'hero.subtitulo': ["Joyería de piezas de oro 18K", "Bijoux en or 18 carats", "Gioielli in oro 18 carati", "18-carat gold jewellery", "Sieraden van 18-karaats goud", "Joias em ouro de 18 quilates"],
  'hero.titulo': ["Elegancia", "Élégance", "Eleganza", "Timeless", "Tijdloze", "Elegância"],
  'hero.titulo2': ["Atemporal", "Intemporelle", "Senza tempo", "Elegance", "Elegantie", "Intemporal"],
  'hero.descripcion': ["Descubre nuestras pulseras", "Découvrez nos bracelets", "Scopri i nostri bracciali", "Discover our bracelets", "Ontdek onze armbanden", "Descubra as nossas pulseiras"],
  'hero.boton': ["Descubrir la colección", "Découvrir la collection", "Scopri la collezione", "Discover the collection", "Ontdek de collectie", "Descobrir a coleção"],
  'hero.imagen': ["Imagen ilustrativa de portada", "Image d'illustration", "Immagine illustrativa", "Illustrative image", "Sfeerbeeld", "Imagem ilustrativa"],
  'oro.intro': ["De cada mil partes…", "Sur mille parties…", "Su mille parti…", "Out of every thousand parts…", "Van elke duizend delen…", "Em cada mil partes…"],
  'oro.contador': ["partes de oro puro por cada mil", "parties d'or pur sur mille", "parti di oro puro su mille", "parts of pure gold in every thousand", "delen puur goud per duizend", "partes de ouro puro em cada mil"],
  'oro.final': ["Eso es 18 quilates", "C'est cela, l'or 18 carats", "Questo è l'oro 18 carati", "That is 18 carats", "Dat is 18 karaat", "Isso são 18 quilates"],
  'manifiesto': ["Pulseras de oro de 18 quilates", "Bracelets en or 18 carats", "Bracciali in oro 18 carati", "18-carat gold bracelets", "Armbanden van 18-karaats goud", "Pulseiras em ouro de 18 quilates"],
  'portada.colecciones': ["Nuestras colecciones", "Nos collections", "Le nostre collezioni", "Our collections", "Onze collecties", "As nossas coleções"],
  'portada.elige': ["Elige tu pieza", "Choisissez votre bijou", "Scegli il tuo gioiello", "Choose your piece", "Kies je sieraad", "Escolha a sua joia"],
  'portada.cadenas': ["Cadenas de oro de 18 quilates", "Chaînes en or 18 carats", "Catene in oro 18 carati", "18-carat gold chains", "Kettingen van 18-karaats goud", "Correntes em ouro de 18 quilates"],
  'portada.pulseras': ["Elegancia en cada movimiento", "L'élégance à chaque movimiento", "Eleganza in ogni movimento", "Elegance in every movement", "Elegantie in elke beweging", "Elegância em cada movimento"],
  'portada.descubrir': ["Descubrir", "Découvrir", "Scopri", "Discover", "Ontdekken", "Descobrir"],
  'proximamente': ["Próximamente", "Prochainement", "Prossimamente", "Coming soon", "Binnenkort", "Em breve"],
  'info.oro': ["Oro 18K", "Or 18 carats", "Oro 18K", "18ct gold", "18K goud", "Ouro 18K"],
  'info.oro.texto': ["750 milésimas de oro", "750 millièmes d'or", "750 millesimi d'oro", "750 parts of gold per thousand", "750 duizendste delen goud", "750 milésimas de ouro"],
  'info.envios': ["Envíos", "Livraison", "Spedizioni", "Delivery", "Verzending", "Envios"],
  'info.envios.texto': [
    "Envío gratuito en pedidos superiores a 100 € en España y Portugal (y desde 250 € en la UE)",
    "Livraison offerte dès 100 € en Espagne et au Portugal (et dès 250 € dans l'UE)",
    "Spedizione gratuita per ordini superiori a 100 € in Spagna e Portogallo (e da 250 € nell'UE)",
    "Free shipping on orders over €100 in Spain & Portugal (and over €250 in the EU)",
    "Gratis verzending bij bestellingen boven € 100 in Spanje en Portugal (en vanaf € 250 in de EU)",
    "Envio gratuito em encomendas superiores a 100 € em Espanha e Portugal (e a partir de 250 € na UE)"
  ],
  'info.dias': ["14 días", "14 jours", "14 giorni", "14 days", "14 dagen", "14 dias"],
  'info.dias.texto': ["Tienes 14 días naturales desde la recepción para desistir", "Vous disposez de 14 jours calendaires après réception pour vous rétracter", "Hai 14 giorni di calendario dalla ricezione per recedere", "You have 14 calendar days from receipt to withdraw from the contract", "Je hebt na ontvangst 14 kalenderdagen om de aankoop te herroepen", "Tem 14 dias de calendário após a receção para exercer o direito de livre resolução"],
  'info.pago.texto': ["El pago se realizará en la página de Stripe", "Le paiement s'effectuera sur la page de Stripe", "Il pagamento si effettuerà sulla pagina di Stripe", "Payment will be made on Stripe's page", "De betaling zal via de pagina van Stripe verlopen", "O pagamento será efetuado na página da Stripe"],

  // Colección y fichas. Las categorías y los nombres nuevos sin traducir salen como en productos.json
  'catalogo.titulo': ["Pulseras", "Bracelets", "Bracciali", "Bracelets", "Armbanden", "Pulseiras"],
  'catalogo.texto': ["Pulseras de oro de 18k", "Bracelets en or 18k", "Bracciali in oro 18k", "18k gold bracelets", "18k gouden armbanden", "Pulseiras em ouro 18k"],
  'catalogo.filtrar': ["Filtrar la colección", "Filtrer la collection", "Filtra la collezione", "Filter the collection", "Collectie filteren", "Filtrar a coleção"],
  'catalogo.todo': ["Todo", "Tout", "Tutto", "All", "Alles", "Tudo"],
  'categoria.Cadenas': ["Cadenas", "Chaînes", "Catene", "Chains", "Kettingen", "Correntes"],
  'categoria.Pulseras': ["Pulseras", "Bracelets", "Bracciali", "Bracelets", "Armbanden", "Pulseiras"],
  'producto.cadena-oro-malla-18k': ["Cadena de oro 18K 45 cm", "Chaîne en or 18 carats 45 cm", "Catena in oro 18K 45 cm", "18ct gold chain 45 cm", "18K gouden ketting 45 cm", "Corrente em ouro 18K 45 cm"],
  'producto.pulsera-de-bolas': ["Pulsera de oro 18K con bolitas", "Bracelet en or 18 carats avec petites boules", "Bracciale in oro 18K con palline", "18ct gold bracelet with small beads", "18K gouden armband met bolletjes", "Pulseira em ouro 18K com bolinhas"],
  'producto.pulsera-cordon-oro': ["Pulsera de oro 18K cordón de soga", "Bracelet corde en or 18 carats", "Bracciale a corda in oro 18K", "18ct gold rope bracelet", "18K gouden koordarmband", "Pulseira de corda em ouro 18K"],
  'joya.detalle': ["Ver detalle", "Voir le détail", "Vedi dettagli", "View details", "Bekijk details", "Ver detalhes"],
  'joya.sinfoto': ["Fotografía próximamente", "Photo à venir", "Foto in arrivo", "Photo coming soon", "Foto volgt binnenkort", "Fotografia em breve"],
  'ficha.descripcion': ["Pieza de oro 18K", "Bijou en or 18K", "Gioiello in oro 18K", "18K gold piece", "18K gouden sieraad", "Joia em ouro 18K"],
  'ficha.material': ["Material", "Matière", "Materiale", "Material", "Materiaal", "Material"],
  'ficha.oro': ["Oro 18K", "Or 18K", "Oro 18K", "18K gold", "18K goud", "Ouro 18K"],
  'ficha.desistir': [
    "14 días para cambios o devoluciones",
    "14 jours pour échanger ou retourner",
    "14 giorni per cambi o resi",
    "14 days for exchanges or returns",
    "14 dagen voor ruilen of retourneren",
    "14 dias para trocas ou devoluções"
  ],
  'ficha.stripe': [
    "Pago 100 % seguro · Tarjeta y Apple Pay",
    "Paiement 100 % sécurisé · Carte et Apple Pay",
    "Pagamento 100% sicuro · Carta e Apple Pay",
    "100% secure payment · Card & Apple Pay",
    "100% veilig betalen · Kaart & Apple Pay",
    "Pagamento 100% seguro · Cartão e Apple Pay"
  ],
  'ficha.comprar': ["Comprar ahora", "Acheter maintenant", "Acquista ora", "Buy now", "Nu kopen", "Comprar agora"],
  'ficha.abriendo': ["Abriendo la página de pago…", "Ouverture de la page de paiement…", "Apertura della pagina di pagamento…", "Opening the payment page…", "De betaalpagina wordt geopend…", "A abrir a página de pagamento…"],
  'ficha.error': ["Error: inténtalo de nuevo", "Erreur : veuillez réessayer", "Errore: riprova", "Error: please try again", "Fout: probeer het opnieuw", "Erro: tente novamente"],
  'ficha.proximamente': ["Próximamente", "Prochainement", "Prossimamente", "Coming soon", "Binnenkort", "Em breve"],

  // Cesta lateral y envío gratuito
 // Cesta lateral y envío gratuito
  'cesta': ["Cesta", "Panier", "Carrello", "Cart", "Winkelwagen", "Cesto"],
  'cesta.cerrar': ["Cerrar cesta", "Fermer le panier", "Chiudi carrello", "Close cart", "Winkelwagen sluiten", "Fechar cesto"],
  'cesta.vacia': ["Tu cesta está vacía.", "Votre panier est vide.", "Il tuo carrello è vuoto.", "Your cart is empty.", "Je winkelwagen is leeg.", "O seu cesto está vazio."],
  'cesta.banner.info': ["Envío gratis en pedidos superiores a 100 € (ES/PT) o 250 € (UE)", "Livraison offerte dès 100 € d'achat (ES/PT) ou 250 € (UE)", "Spedizione gratuita per ordini superiori a 100 € (ES/PT) o 250 € (UE)", "Free shipping on orders over €100 (ES/PT) or €250 (EU)", "Gratis verzending bij bestellingen boven € 100 (ES/PT) of € 250 (EU)", "Envio gratuito em encomendas superiores a 100 € (ES/PT) ou 250 € (UE)"],
  'cesta.banner.gratis_es': ["✓ Envío gratuito aplicado (pedido superior a 100 €)", "✓ Livraison offerte appliquée (commande supérieure à 100 €)", "✓ Spedizione gratuita applicata (ordine superiore a 100 €)", "✓ Free shipping applied (order over €100)", "✓ Gratis verzending toegepast (bestelling boven € 100)", "✓ Envio gratuito aplicado (encomenda superior a 100 €)"],
  'cesta.banner.gratis_eu': ["✓ Envío gratuito en Europa aplicado (pedido superior a 250 €)", "✓ Livraison offerte en Europe appliquée (commande supérieure à 250 €)", "✓ Spedizione gratuita in Europa applicata (ordine superiore a 250 €)", "✓ Free European shipping applied (order over €250)", "✓ Gratis Europese verzending toegepast (bestelling boven € 250)", "✓ Envio gratuito na Europa aplicado (encomenda superior a 250 €)"],
  'cesta.banner.falta': ["Añade {monto} más para conseguir envío gratuito", "Ajoutez {monto} pour bénéficier de la livraison offerte", "Aggiungi {monto} per ottenere la spedizione gratuita", "Add {monto} more for free shipping", "Voeg nog {monto} toe voor gratis verzending", "Adicione mais {monto} para obter envio gratuito"],
  'cesta.destino': ["Destino de envío", "Destination de livraison", "Destinazione di spedizione", "Shipping destination", "Verzendbestemming", "Destino de envio"],
  'cesta.zona.es': ["España y Portugal — Gratis desde 100 €", "Espagne et Portugal — Offerte dès 100 €", "Spagna e Portogallo — Gratuita da 100 €", "Spain & Portugal — Free over €100", "Spanje en Portugal — Gratis vanaf € 100", "Espanha e Portugal — Grátis desde 100 €"],
  'cesta.zona.eu': ["Resto de Europa (UE) — 7,95 € · Gratis desde 250 €", "Reste de l'Europe (UE) — 7,95 € · Offerte dès 250 €", "Resto d'Europa (UE) — 7,95 € · Gratuita da 250 €", "Rest of Europe (EU) — €7.95 · Free over €250", "Rest van Europa (EU) — € 7,95 · Gratis vanaf € 250", "Resto da Europa (UE) — 7,95 € · Grátis desde 250 €"],
  'cesta.subtotal': ["Subtotal", "Sous-total", "Subtotale", "Subtotal", "Subtotaal", "Subtotal"],
  'cesta.envio': ["Envío", "Livraison", "Spedizione", "Shipping", "Verzending", "Envio"],
  'cesta.gratis': ["GRATIS", "GRATUIT", "GRATIS", "FREE", "GRATIS", "GRÁTIS"],
  'cesta.total': ["Total", "Total", "Totale", "Total", "Totaal", "Total"],
  'cesta.impuestos': ["Incluye {monto} de impuestos", "Dont {monto} de taxes", "Include {monto} di imposte", "Includes {monto} in taxes", "Inclusief {monto} belasting", "Inclui {monto} de impostos"],
  'cesta.iva': ["IVA 21%", "TVA 21 %", "IVA 21%", "VAT 21%", "Btw 21%", "IVA 21%"],
  'cesta.finalizar': ["FINALIZAR COMPRA", "FINALISER LA COMMANDE", "COMPLETA L'ACQUISTO", "CHECKOUT", "AFREKENEN", "FINALIZAR COMPRA"],
  'cesta.redirigiendo': ["REDIRIGIENDO A PAGO...", "REDIRECTION VERS LE PAIEMENT...", "REINDIRIZZAMENTO AL PAGAMENTO...", "REDIRECTING TO PAYMENT...", "DOORVERWIJZEN NAAR BETALING...", "A REDIRECIONAR PARA O PAGAMENTO..."],
  'cesta.max_unidad': ["Máx. {max} ud. por pedido", "Max. {max} u. par commande", "Max. {max} pz. per ordine", "Max. {max} per order", "Max. {max} st. per bestelling", "Máx. {max} un. por encomenda"],
  'cesta.eliminar': ["Eliminar", "Supprimer", "Rimuovi", "Remove", "Verwijderen", "Remover"],
 'ficha.envio_gratis': [
    "Envío asegurado con seguimiento",
    "Livraison assurée avec suivi",
    "Spedizione assicurata tracciabile",
    "Insured tracked shipping",
    "Verzekerde verzending met tracking",
    "Envio seguro com seguimento"
  ],
  
  // Contacto
  'contacto': ["Contacto", "Contact", "Contatti", "Contact", "Contact", "Contacto"],
  'contacto.antetitulo': ["Asesoramiento", "Conseils", "Consulenza", "Advice", "Advies", "Aconselhamento"],
  'contacto.texto': ["¿Tienes dudas sobre los quilates, el peso o la longitud de alguna de nuestras cadenas o pulseras? Estamos aquí para asesorarte.", "Vous avez une question sur les carats, le poids ou la longueur de l'un de nos bijoux ? Nous sommes là pour vous conseiller.", "Hai domande sui carati, sul peso o sulla lunghezza di una delle nostre catene o di uno dei nostri bracciali? Siamo qui per aiutarti.", "Do you have questions about the carats, weight or length of any of our chains or bracelets? We are here to help.", "Heb je vragen over het karaat, het gewicht of de lengte van een van onze kettingen of armbanden? We adviseren je graag.", "Tem dúvidas sobre os quilates, o peso ou o comprimento de alguma das nossas correntes ou pulseiras? Estamos aqui para ajudar."],
  'contacto.email': ["Email", "E-mail", "E-mail", "Email", "E-mail", "E-mail"],
  'contacto.sede': ["Sede central", "Siège", "Sede centrale", "Head office", "Hoofdkantoor", "Sede"],
  'contacto.pais': ["España", "Espagne", "Spagna", "Spain", "Spanje", "Espanha"],
  'contacto.online': ["(Atención exclusivamente online)", "(Service exclusivement en ligne)", "(Assistenza esclusivamente online)", "(Online service only)", "(Uitsluitend onlineservice)", "(Atendimento exclusivamente online)"],
  'contacto.horario': ["Horario", "Horaires", "Orari", "Opening hours", "Openingstijden", "Horário"],
  'contacto.dias': ["Lunes a viernes", "Du lundi au vendredi", "Dal lunedì al venerdì", "Monday to Friday", "Maandag t/m vrijdag", "Segunda a sexta-feira"],
  'contacto.escribenos': ["Escríbenos", "Écrivez-nous", "Scrivici", "Write to us", "Schrijf ons", "Escreva-nos"],
  'contacto.duda': ["Cuéntanos tu duda por correo electrónico.", "Posez-nous votre question par e-mail.", "Inviaci la tua domanda via e-mail.", "Send us your question by email.", "Stel je vraag per e-mail.", "Envie-nos a sua dúvida por e-mail."],
  'contacto.boton': ["Enviar un correo", "Envoyer un e-mail", "Invia un'e-mail", "Send an email", "E-mail sturen", "Enviar um e-mail"],

  // Envíos (textos legales: revisar con un profesional antes de publicar)
  'envios': ["Envíos y Devoluciones", "Livraison et retours", "Spedizioni e resi", "Delivery and returns", "Verzending en retour", "Envios e devoluções"],
  'envios.seguros': ["Envíos seguros", "Livraison sécurisée", "Spedizioni sicure", "Secure delivery", "Veilige verzending", "Envios seguros"],
  'envios.intro': ["Una joya de oro de 18 quilates merece el máximo cuidado. Por eso enviamos todos los pedidos por mensajería urgente asegurada.", "Un bijou en or 18 carats mérite le plus grand soin. C'est pourquoi toutes nos commandes sont expédiées par transporteur express, avec assurance.", "Un gioiello in oro 18 carati merita la massima cura. Per questo spediamo tutti gli ordini con corriere espresso assicurato.", "An 18-carat gold piece deserves the greatest care. That is why we send every order by insured express courier.", "Een sieraad van 18-karaats goud verdient de grootst mogelijke zorg. Daarom versturen we alle bestellingen verzekerd per spoedkoerier.", "Uma joia em ouro de 18 quilates merece o máximo cuidado. Por isso, enviamos todas as encomendas por transportadora expresso, com seguro."],
  'envios.embalaje': ["Cada pieza viaja en nuestro estuche premium, dentro de un embalaje exterior discreto, para que llegue segura a tus manos.", "Chaque pièce voyage dans notre écrin premium, placé dans un emballage extérieur discret, afin d'arriver en toute sécurité entre vos mains.", "Ogni pezzo viaggia nel nostro astuccio premium, all'interno di un imballaggio esterno discreto, per arrivare in sicurezza nelle tue mani.", "Each piece travels in our premium case, inside discreet outer packaging, so that it reaches you safely.", "Elk sieraad reist in ons premium etui, in een discrete buitenverpakking, zodat het veilig bij je aankomt.", "Cada peça viaja no nosso estojo premium, dentro de uma embalagem exterior discreta, para chegar em segurança às suas mãos."],
  'envios.peninsula': ["Península y Baleares", "Espagne péninsulaire et Baléares", "Spagna peninsulare e Baleari", "Mainland Spain and Balearic Islands", "Spaanse vasteland en Balearen", "Espanha continental e Baleares"],
  'envios.peninsula.plazo': ["Entrega en 24/48 horas laborables", "Livraison sous 24/48 heures ouvrées", "Consegna in 24/48 ore lavorative", "Delivery in 24/48 working hours", "Levering binnen 24/48 uur op werkdagen", "Entrega em 24/48 horas úteis"],
  'envios.internacional': ["Internacional", "International", "Internazionale", "International", "Internationaal", "Internacional"],
  'envios.internacional.plazo': ["Consulta el plazo en el proceso de pago", "Délai à consulter lors du paiement", "Consulta i tempi durante il pagamento", "Check delivery times at checkout", "Bekijk de levertijd bij het afrekenen", "Consulte o prazo durante o pagamento"],
  'envios.politica': ["Política de devoluciones", "Politique de retour", "Politica di reso", "Returns policy", "Retourbeleid", "Política de devoluções"],
  'envios.plazo': ["Tu satisfacción es lo primero. Dispones de 14 días naturales desde la recepción del pedido para solicitar un cambio o una devolución.", "Votre satisfaction est notre priorité. Vous disposez de 14 jours calendaires après réception de la commande pour demander un échange ou un retour.", "La tua soddisfazione è la nostra priorità. Hai 14 giorni di calendario dalla ricezione dell'ordine per richiedere un cambio o un reso.", "Your satisfaction comes first. You have 14 calendar days from receipt of your order to request an exchange or a return.", "Jouw tevredenheid staat voorop. Je hebt na ontvangst van je bestelling 14 kalenderdagen om een omruiling of retour aan te vragen.", "A sua satisfação é a nossa prioridade. Tem 14 dias de calendário após a receção da encomenda para pedir uma troca ou devolução."],
  'envios.estado': ["La pieza debe devolverse en su estado original, sin signos de uso y con el precinto de garantía y el embalaje intactos.", "La pièce doit être retournée dans son état d'origine, sans trace d'usure, avec son sceau de garantie et son emballage intacts.", "Il gioiello deve essere restituito nello stato originale, senza segni d'uso e con il sigillo di garanzia e l'imballaggio intatti.", "The piece must be returned in its original condition, with no signs of wear and with its guarantee seal and packaging intact.", "Het sieraad moet in de oorspronkelijke staat worden teruggestuurd, zonder gebruikssporen en met het garantiezegel en de verpakking intact.", "A peça deve ser devolvida no seu estado original, sem sinais de uso e com o selo de garantia e a embalagem intactos."],

  // Cuidado del oro
  'cuidado': ["Cuidado del Oro", "Entretien de l'or", "Cura dell'oro", "Gold care", "Onderhoud van goud", "Cuidados com o ouro"],
  'cuidado.titulo': ["El Cuidado del Oro 18K", "L'entretien de l'or 18 carats", "La cura dell'oro 18K", "Caring for 18-carat gold", "Onderhoud van 18-karaats goud", "Cuidados com o ouro 18K"],
  'cuidado.texto': ["El oro de 18 quilates requiere ciertos cuidados. Estos son nuestros consejos.", "L'or 18 carats demande quelques soins. Voici nos conseils.", "L'oro 18 carati richiede alcune attenzioni. Ecco i nostri consigli.", "18-carat gold needs some care. Here are our tips.", "18-karaats goud heeft wat zorg nodig. Dit zijn onze tips.", "O ouro de 18 quilates requer alguns cuidados. Estes são os nossos conselhos."],
  'cuidado.1': ["Uso diario", "Au quotidien", "Uso quotidiano", "Everyday wear", "Dagelijks gebruik", "Uso diário"],
  'cuidado.1.texto': ["Evita el contacto directo con productos químicos abrasivos, perfumes, lacas o cloro de piscinas. Te recomendamos ponerte tus joyas como último paso al arreglarte y quitártelas al hacer deporte o tareas domésticas pesadas.", "Évitez le contact direct avec les produits chimiques abrasifs, les parfums, les laques et le chlore des piscines. Nous vous conseillons de mettre vos bijoux en dernier lorsque vous vous préparez et de les retirer pour faire du sport ou de gros travaux ménagers.", "Evita il contatto diretto con prodotti chimici abrasivi, profumi, lacche o cloro delle piscine. Ti consigliamo di indossare i gioielli per ultimi quando ti prepari e di toglierli per fare sport o lavori domestici pesanti.", "Avoid direct contact with abrasive chemicals, perfume, hairspray or swimming pool chlorine. We recommend putting your jewellery on last when getting ready and taking it off for sport or heavy housework.", "Vermijd direct contact met schurende chemische middelen, parfum, haarlak of zwembadchloor. We raden je aan je sieraden als laatste om te doen en ze af te doen bij het sporten of bij zwaar huishoudelijk werk.", "Evite o contacto direto com produtos químicos abrasivos, perfumes, lacas ou cloro de piscinas. Recomendamos que coloque as joias em último lugar ao arranjar-se e que as retire para praticar desporto ou realizar tarefas domésticas pesadas."],
  'cuidado.2': ["Limpieza", "Nettoyage", "Pulizia", "Cleaning", "Reiniging", "Limpeza"],
  'cuidado.2.texto': ["Para devolverle el brillo a tu pieza, sumérgela en agua tibia con unas gotas de jabón neutro durante unos minutos. Frota suavemente con un cepillo de cerdas muy suaves y sécala minuciosamente con una gamuza de microfibra.", "Pour raviver l'éclat de votre bijou, plongez-le quelques minutes dans de l'eau tiède avec quelques gouttes de savon neutre. Frottez délicatement avec une brosse à poils très souples, puis séchez-le soigneusement avec un chiffon en microfibre.", "Per ridare lucentezza al tuo gioiello, immergilo per alcuni minuti in acqua tiepida con qualche goccia di sapone neutro. Strofinalo delicatamente con uno spazzolino a setole molto morbide e asciugalo con cura con un panno in microfibra.", "To restore your piece's shine, soak it for a few minutes in lukewarm water with a few drops of mild soap. Gently rub it with a very soft-bristled brush and dry it thoroughly with a microfibre cloth.", "Wil je je sieraad weer laten glanzen? Leg het een paar minuten in lauw water met enkele druppels neutrale zeep. Borstel het voorzichtig met een heel zachte borstel en droog het zorgvuldig met een microvezeldoek.", "Para devolver o brilho à sua joia, mergulhe-a durante alguns minutos em água morna com algumas gotas de sabão neutro. Esfregue suavemente com uma escova de cerdas muito macias e seque-a bem com um pano de microfibra."],
  'cuidado.3': ["Almacenaje", "Rangement", "Conservazione", "Storage", "Opbergen", "Armazenamento"],
  'cuidado.3.texto': ["Guarda tus cadenas y pulseras de forma individual en un joyero o en bolsitas de terciopelo. Así evitarás que los eslabones se enreden o se rayen al rozar con otras joyas.", "Rangez vos chaînes et vos bracelets séparément dans une boîte à bijoux ou dans des pochettes en velours. Vous éviterez ainsi que les maillons s'emmêlent ou se rayent au contact d'autres bijoux.", "Riponi catene e bracciali separatamente in un portagioie o in sacchetti di velluto. Eviterai così che le maglie si aggroviglino o si graffino a contatto con altri gioielli.", "Store your chains and bracelets separately in a jewellery box or velvet pouches. This helps prevent the links from tangling or being scratched by other jewellery.", "Bewaar je kettingen en armbanden apart in een sieradendoos of in fluwelen zakjes. Zo voorkom je dat de schakels in de knoop raken of krassen door andere sieraden.", "Guarde as correntes e pulseiras separadamente num guarda-joias ou em bolsas de veludo. Assim evita que os elos se enredem ou risquem em contacto com outras joias."],

  // Estado del pago
  'exito.ok': ["Pago confirmado", "Paiement confirmé", "Pagamento confermato", "Payment confirmed", "Betaling bevestigd", "Pagamento confirmado"],
  'exito.estado': ["Estado del pago", "État du paiement", "Stato del pagamento", "Payment status", "Betaalstatus", "Estado do pagamento"],
  'exito.ok.1': ["Pago", "Paiement", "Pagamento", "Payment", "Betaling", "Pagamento"],
  'exito.ok.2': ["recibido", "reçu", "ricevuto", "received", "ontvangen", "recebido"],
  'exito.no.1': ["Pago sin", "Paiement", "Pagamento", "Payment", "Betaling", "Pagamento"],
  'exito.no.2': ["confirmar", "non confirmé", "non confermato", "not confirmed", "niet bevestigd", "não confirmado"],
  'exito.ok.texto': ["Hemos recibido tu pago. Te enviaremos la confirmación de tu pedido por correo electrónico.", "Nous avons bien reçu votre paiement. Nous vous enverrons la confirmation de votre commande par e-mail.", "Abbiamo ricevuto il tuo pagamento. Ti invieremo la conferma dell'ordine via e-mail.", "We have received your payment. We will send your order confirmation by email.", "We hebben je betaling ontvangen. We sturen je de bevestiging van je bestelling per e-mail.", "Recebemos o seu pagamento. Enviaremos a confirmação da sua encomenda por e-mail."],
  'exito.no.texto': ["Desde esta página no podemos confirmar ningún pago ni pedido. Si crees que has pagado, consúltanos antes de volver a intentarlo.", "Cette page ne nous permet de confirmer aucun paiement ni aucune commande. Si vous pensez avoir payé, contactez-nous avant de réessayer.", "Da questa pagina non possiamo confermare alcun pagamento o ordine. Se pensi di aver pagato, contattaci prima di riprovare.", "We cannot confirm any payment or order from this page. If you think you have paid, please contact us before trying again.", "Via deze pagina kunnen we geen betaling of bestelling bevestigen. Denk je dat je hebt betaald? Neem dan contact met ons op voordat je het opnieuw probeert.", "Não podemos confirmar nenhum pagamento ou encomenda a partir desta página. Se acha que pagou, contacte-nos antes de tentar novamente."],
  'exito.duda': ["¿Alguna duda? Escríbenos a", "Une question ? Écrivez-nous à", "Hai domande? Scrivici a", "Any questions? Write to us at", "Vragen? Mail ons via", "Tem dúvidas? Escreva-nos para"],
  'exito.volver': ["Volver a la tienda", "Retour à la boutique", "Torna al negozio", "Back to the shop", "Terug naar de winkel", "Voltar à loja"],
};

for (const [clave, fila] of Object.entries(textos)) {
  if (fila.length !== ORDEN.length || fila.some((texto) => !texto)) throw new Error(`Faltan traducciones de "${clave}"`);
}

/** t(clave) exige que el texto exista. Con t(clave, alternativa) se usa la alternativa si no existe. */
export function useTranslations(lang) {
  const i = Math.max(0, ORDEN.indexOf(lang));
  return function t(clave, alternativa) {
    const texto = textos[clave]?.[i] ?? alternativa;
    if (texto === undefined) throw new Error(`No existe el texto "${clave}"`);
    return texto;
  };
}

const FORMATOS = { en: 'en-GB', pt: 'pt-PT' };

/** Precio en euros con el formato de cada idioma: 145,00 € o €145.00. */
export function formatearPrecio(precio, lang) {
  return new Intl.NumberFormat(FORMATOS[lang] ?? lang, { style: 'currency', currency: 'EUR' }).format(precio);
}