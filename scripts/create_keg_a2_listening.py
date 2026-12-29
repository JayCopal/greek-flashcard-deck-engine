# -*- coding: utf-8 -*-
"""KEG A2 Listening (Κατανόηση Προφορικού Λόγου): 6 units, 20 clips each."""
from deck_builder import build, listening_card, rows

UNITS = []


def unit(number, title, description, tip, kind, function, block):
    cards = [
        listening_card(f"A2-LS{number:02d}-{i:03d}", parts, kind, function)
        for i, parts in enumerate(rows(block, 5), start=1)
    ]
    UNITS.append({
        "id": f"unit-ls-{number:02d}",
        "order": f"KEG-A2-LS-{number:02d}-A",
        "title": title,
        "description": description,
        "notes": "How to use: read the question, play the clip twice, answer aloud, then flip.\n" + tip,
        "cards": cards,
    })


unit(1, "Ακρόαση 1: Ανακοινώσεις (Public Announcements)",
     "Station, airport, port, shop and school announcements.",
     "Listen for: where, what time, which platform or gate, and what you must do.",
     "announcement", "Understanding short public announcements", """
Το τρένο για τη Θεσσαλονίκη θα φύγει στις εφτά και μισή από την αποβάθρα δύο.|The train to Thessaloniki will leave at half past seven from platform two.|What time does the train leave?|At 7:30.|αποβάθρα = platform.
Προσοχή, παρακαλώ. Η πτήση για το Λονδίνο έχει καθυστέρηση σαράντα λεπτά.|Attention, please. The flight to London is delayed by forty minutes.|How long is the delay?|40 minutes.|καθυστέρηση = delay.
Οι επιβάτες για τη Ρόδο παρακαλούνται να πάνε στην έξοδο οχτώ.|Passengers for Rhodes are asked to go to gate eight.|Which gate should passengers go to?|Gate 8.|έξοδος = gate at an airport.
Το πλοίο για τη Νάξο δεν θα φύγει σήμερα, γιατί φυσάει πολύ.|The ferry to Naxos will not leave today, because it is very windy.|Why is the ferry not leaving?|Because of strong wind.|φυσάει = it is windy.
Αγαπητοί πελάτες, το κατάστημα κλείνει σε δέκα λεπτά. Παρακαλούμε πηγαίνετε στο ταμείο.|Dear customers, the shop closes in ten minutes. Please go to the checkout.|What should customers do?|Go to the checkout; the shop closes in 10 minutes.|ταμείο = checkout.
Σήμερα στο σούπερ μάρκετ μας τα φρούτα έχουν έκπτωση είκοσι τοις εκατό.|Today in our supermarket fruit is twenty percent off.|What is discounted today?|Fruit, by 20%.|έκπτωση = discount.
Η επόμενη στάση είναι Σύνταγμα. Αλλαγή για την κόκκινη γραμμή.|The next stop is Syntagma. Change for the red line.|What can you do at the next stop?|Change to the red line.|αλλαγή = change of line.
Το μουσείο θα είναι κλειστό τη Δευτέρα λόγω εργασιών.|The museum will be closed on Monday because of works.|When is the museum closed?|On Monday.|λόγω = because of.
Παρακαλείται ο οδηγός του άσπρου αυτοκινήτου να το μετακινήσει από την είσοδο.|Would the driver of the white car please move it from the entrance.|Who is being called?|The driver of the white car.|μετακινώ = to move something.
Χάθηκε ένα μικρό αγόρι με μπλε μπλούζα. Η μητέρα του περιμένει στην πληροφορία.|A little boy in a blue top is lost. His mother is waiting at the information desk.|Where is the mother waiting?|At the information desk.|χάθηκε = got lost.
Λόγω απεργίας, το μετρό δεν θα λειτουργήσει αύριο από τις δώδεκα ως τις τέσσερις.|Because of a strike, the metro will not run tomorrow from twelve to four.|Why will the metro stop?|Because of a strike.|απεργία = strike.
Η βιβλιοθήκη ανοίγει κάθε μέρα από τις εννιά το πρωί ως τις οχτώ το βράδυ.|The library opens every day from nine in the morning until eight in the evening.|When does the library close?|At 8 in the evening.|
Παρακαλούμε να κλείσετε τα κινητά σας. Η παράσταση αρχίζει σε πέντε λεπτά.|Please switch off your mobiles. The performance starts in five minutes.|What are people asked to do?|Switch off their mobile phones.|παράσταση = performance.
Το λεωφορείο αριθμός δεκαπέντε δεν περνάει σήμερα από το κέντρο.|Bus number fifteen is not going through the centre today.|Which bus is affected?|Number 15.|περνάει = passes through.
Οι γονείς των μαθητών της πρώτης τάξης να έρθουν στο σχολείο την Τετάρτη στις έξι.|Parents of first-year pupils should come to the school on Wednesday at six.|Which day is the meeting?|Wednesday, at 6.|τάξη = class, year.
Αύριο δεν θα υπάρχει νερό στην οδό Αθηνάς από τις οχτώ ως τη μία.|Tomorrow there will be no water on Athinas Street from eight until one.|What will be cut off?|The water.|
Στον δεύτερο όροφο θα βρείτε παιδικά ρούχα και παιχνίδια.|On the second floor you will find children's clothes and toys.|What is on the second floor?|Children's clothes and toys.|όροφος = floor.
Η πτήση από τη Λάρνακα έφτασε. Οι αποσκευές βγαίνουν στον ιμάντα τρία.|The flight from Larnaca has arrived. Luggage is coming out on belt three.|Where do you collect the luggage?|On belt 3.|ιμάντας = baggage belt.
Το γυμναστήριο θα μείνει κλειστό από την Παρασκευή ως την Κυριακή.|The gym will stay closed from Friday to Sunday.|How many days is the gym closed?|Three: Friday, Saturday, Sunday.|
Προσοχή στο κενό μεταξύ του συρμού και της αποβάθρας.|Mind the gap between the train and the platform.|What are you told to watch out for?|The gap between the train and the platform.|συρμός = metro train.
""")

unit(2, "Ακρόαση 2: Καιρός & Ραδιόφωνο (Weather and Radio)",
     "Weather forecasts, radio adverts and short radio notices.",
     "Listen for: the day, the place, the temperature and the advice.",
     "radio", "Understanding forecasts and radio adverts", """
Αύριο στην Αθήνα θα έχει ήλιο και η θερμοκρασία θα φτάσει τους τριάντα βαθμούς.|Tomorrow in Athens it will be sunny and the temperature will reach thirty degrees.|What will the weather be like in Athens?|Sunny, up to 30 degrees.|βαθμοί = degrees.
Το Σάββατο θα βρέχει όλη μέρα στη βόρεια Ελλάδα.|On Saturday it will rain all day in northern Greece.|Where will it rain?|In northern Greece.|βόρειος = northern.
Στα βουνά θα χιονίσει από το απόγευμα. Πάρτε αλυσίδες μαζί σας.|It will snow in the mountains from the afternoon. Take chains with you.|What should drivers take?|Snow chains.|αλυσίδες = chains.
Σήμερα ο καιρός θα είναι συννεφιασμένος, αλλά δεν θα βρέξει.|Today the weather will be cloudy, but it will not rain.|Will it rain today?|No, it will only be cloudy.|
Στο Αιγαίο οι άνεμοι θα είναι πολύ δυνατοί, έως οχτώ μποφόρ.|In the Aegean the winds will be very strong, up to eight Beaufort.|How strong will the wind be?|Up to 8 Beaufort.|μποφόρ = Beaufort scale.
Ζέστη αναμένεται όλη την εβδομάδα. Πίνετε πολύ νερό και αποφεύγετε τον ήλιο το μεσημέρι.|Heat is expected all week. Drink plenty of water and avoid the sun at midday.|When should you avoid the sun?|At midday.|αποφεύγω = to avoid.
Το βράδυ η θερμοκρασία θα πέσει στους πέντε βαθμούς. Ντυθείτε ζεστά.|At night the temperature will drop to five degrees. Dress warmly.|What is the advice?|Dress warmly.|
Την Κυριακή ο καιρός θα βελτιωθεί και θα βγει ο ήλιος.|On Sunday the weather will improve and the sun will come out.|What happens on Sunday?|The weather improves and it is sunny.|βελτιώνομαι = to improve.
Καινούρια πιτσαρία στη γειτονιά σας! Κάθε Τρίτη, δύο πίτσες στην τιμή της μίας.|A new pizzeria in your neighbourhood! Every Tuesday, two pizzas for the price of one.|What is the Tuesday offer?|Two pizzas for the price of one.|τιμή = price.
Θέλετε να μάθετε αγγλικά; Τα μαθήματα στο κέντρο μας αρχίζουν την πρώτη Οκτωβρίου.|Do you want to learn English? Lessons at our centre start on the first of October.|When do lessons start?|1 October.|
Μόνο αυτή την εβδομάδα, όλα τα κινητά με τριάντα τοις εκατό έκπτωση.|This week only, all mobile phones thirty percent off.|How long does the offer last?|Only this week.|
Το φαρμακείο μας είναι ανοιχτό και τις Κυριακές, απέναντι από τον σταθμό.|Our pharmacy is also open on Sundays, opposite the station.|Where is the pharmacy?|Opposite the station.|απέναντι από = opposite.
Ζητείται σερβιτόρος για τα βράδια. Τηλεφωνήστε μετά τις πέντε.|Waiter wanted for evenings. Call after five.|What job is advertised?|An evening waiter.|ζητείται = wanted.
Ενοικιάζεται διαμέρισμα με δύο υπνοδωμάτια κοντά στη θάλασσα, πεντακόσια ευρώ τον μήνα.|Two-bedroom flat to let near the sea, five hundred euros a month.|How much is the rent?|500 euros a month.|ενοικιάζεται = to let.
Το φεστιβάλ μουσικής θα γίνει στο πάρκο και η είσοδος είναι ελεύθερη.|The music festival will take place in the park and entry is free.|How much does entry cost?|Nothing, it is free.|ελεύθερη είσοδος = free entry.
Στην εθνική οδό έχει πολλή κίνηση λόγω ατυχήματος. Προτιμήστε άλλο δρόμο.|There is heavy traffic on the national road because of an accident. Choose another road.|Why is there traffic?|Because of an accident.|κίνηση = traffic.
Ο δήμος μας ζητάει εθελοντές για να καθαρίσουμε την παραλία το Σάββατο το πρωί.|Our municipality is asking for volunteers to clean the beach on Saturday morning.|What will the volunteers do?|Clean the beach.|εθελοντής = volunteer.
Απόψε στις εννιά, στο κανάλι ένα, μην χάσετε τον τελικό του μπάσκετ.|Tonight at nine, on channel one, don't miss the basketball final.|What is on tonight at nine?|The basketball final.|τελικός = final.
Την Πέμπτη το πρωί θα έχει ομίχλη. Οδηγείτε αργά και με προσοχή.|On Thursday morning there will be fog. Drive slowly and carefully.|What should drivers do?|Drive slowly and carefully.|ομίχλη = fog.
Δωρεάν παγωτό για τα παιδιά με κάθε οικογενειακό γεύμα, μόνο το Σαββατοκύριακο.|Free ice cream for children with every family meal, weekends only.|When do children get free ice cream?|At weekends, with a family meal.|δωρεάν = free of charge.
""")

unit(3, "Ακρόαση 3: Τηλεφωνικά Μηνύματα (Phone Messages)",
     "Voicemails about appointments, changes of plan and requests.",
     "Listen for: who is calling, why, and what you must do next.",
     "voicemail", "Understanding messages and requests", """
Γεια σου Μαρία, ο Νίκος είμαι. Θα αργήσω μισή ώρα, περίμενέ με στο καφέ.|Hi Maria, it's Nikos. I'll be half an hour late, wait for me at the café.|What should Maria do?|Wait for Nikos at the café.|θα αργήσω = I'll be late.
Καλημέρα σας, τηλεφωνώ από το ιατρείο. Το ραντεβού σας άλλαξε για την Πέμπτη στις έντεκα.|Good morning, I'm calling from the surgery. Your appointment has moved to Thursday at eleven.|When is the new appointment?|Thursday at 11.|ιατρείο = doctor's surgery.
Ελένη, πάρε γάλα και ψωμί όταν γυρίσεις, γιατί δεν έχουμε τίποτα.|Eleni, get milk and bread on your way back, because we have nothing.|What should Eleni buy?|Milk and bread.|
Κύριε Γεωργίου, το αυτοκίνητό σας είναι έτοιμο. Μπορείτε να το πάρετε μέχρι τις εφτά.|Mr Georgiou, your car is ready. You can collect it until seven.|By when can he collect the car?|By 7.|έτοιμο = ready.
Σου τηλεφωνώ για το πάρτι του Σαββάτου. Θα γίνει στο σπίτι της Άννας και όχι στο δικό μου.|I'm calling about Saturday's party. It will be at Anna's house and not at mine.|Where is the party?|At Anna's house.|
Γεια σας, έχετε ένα δέμα στο ταχυδρομείο. Φέρτε μαζί σας την ταυτότητά σας.|Hello, you have a parcel at the post office. Bring your identity card with you.|What must you bring?|Your identity card.|δέμα = parcel.
Μαμά, ξέχασα τα κλειδιά μου. Θα είσαι σπίτι στις τρεις;|Mum, I forgot my keys. Will you be home at three?|What has the child forgotten?|Their keys.|
Παύλο, το μάθημα των ελληνικών δεν θα γίνει σήμερα, γιατί η καθηγήτρια είναι άρρωστη.|Pavlos, the Greek lesson is not happening today, because the teacher is ill.|Why is there no lesson?|The teacher is ill.|
Καλησπέρα, η κράτησή σας για τέσσερα άτομα στις εννιά είναι εντάξει.|Good evening, your booking for four people at nine is confirmed.|How many people is the booking for?|Four.|κράτηση = booking.
Σοφία, δεν μπορώ να έρθω στο σινεμά, πρέπει να δουλέψω ως αργά. Πάμε αύριο;|Sofia, I can't come to the cinema, I have to work late. Shall we go tomorrow?|Why can't the caller come?|They have to work late.|
Σας καλούμε από την τράπεζα. Η καινούρια σας κάρτα είναι έτοιμη στο κατάστημα της οδού Ερμού.|We're calling from the bank. Your new card is ready at the Ermou Street branch.|What is ready?|A new bank card.|κατάστημα = branch, shop.
Γιώργο, όταν φύγεις, κλείσε τα παράθυρα και δώσε φαγητό στη γάτα.|Giorgo, when you leave, close the windows and feed the cat.|Name two things Giorgos must do.|Close the windows and feed the cat.|
Ο τεχνικός είμαι. Θα περάσω αύριο ανάμεσα στις δέκα και τις δώδεκα για το πλυντήριο.|It's the technician. I'll come by tomorrow between ten and twelve about the washing machine.|What will the technician look at?|The washing machine.|ανάμεσα σε = between.
Χρόνια πολλά, Δημήτρη! Θα σε δω το βράδυ, θα φέρω εγώ την τούρτα.|Happy birthday, Dimitri! I'll see you tonight, I'll bring the cake.|What will the caller bring?|The birthday cake.|
Η παραγγελία σας θα φτάσει την Τρίτη. Αν λείπετε, θα την αφήσουμε στον γείτονα.|Your order will arrive on Tuesday. If you're out, we'll leave it with your neighbour.|What happens if nobody is home?|It is left with a neighbour.|παραγγελία = order.
Κατερίνα, το πάρκινγκ κοντά στο γραφείο είναι γεμάτο. Έλα καλύτερα με το λεωφορείο.|Katerina, the car park near the office is full. You'd better come by bus.|How should Katerina travel?|By bus.|γεμάτο = full.
Γεια, είμαι στον φούρνο. Θέλεις τυρόπιτα ή σπανακόπιτα; Πάρε με γρήγορα.|Hi, I'm at the bakery. Do you want cheese pie or spinach pie? Call me quickly.|What does the caller want to know?|Cheese pie or spinach pie.|
Σας θυμίζουμε ότι ο λογαριασμός του ρεύματος λήγει στις είκοσι του μήνα.|A reminder that your electricity bill is due on the twentieth of the month.|Which bill is due?|The electricity bill.|λήγει = expires, is due.
Ανδρέα, έχασα το τρένο. Θα πάρω το επόμενο και θα φτάσω στις οχτώ και τέταρτο.|Andrea, I missed the train. I'll take the next one and arrive at quarter past eight.|What time will the caller arrive?|At 8:15.|και τέταρτο = quarter past.
Το σχολείο τελειώνει νωρίς την Παρασκευή. Μπορείτε να πάρετε τα παιδιά στη μία;|School finishes early on Friday. Can you collect the children at one?|What time should the children be collected?|At 1.|
""")

unit(4, "Ακρόαση 4: Διάλογοι στην Καθημερινότητα (Everyday Dialogues)",
     "Two-person exchanges in shops, cafés, surgeries and offices.",
     "Listen for: where the speakers are and what is decided at the end.",
     "dialogue", "Following short transactional conversations", """
Τι θα πάρετε; / Έναν φραπέ μέτριο και ένα νερό, παρακαλώ.|What will you have? / A medium-sweet frappé and a water, please.|Where is this conversation?|In a café.|μέτριο = medium sweet.
Πόσο κάνουν οι ντομάτες; / Δύο ευρώ το κιλό. / Δώστε μου μισό κιλό.|How much are the tomatoes? / Two euros a kilo. / Give me half a kilo.|How much will the customer pay?|1 euro.|μισό κιλό = half a kilo.
Μπορώ να δοκιμάσω αυτό το παντελόνι; / Βεβαίως, τα δοκιμαστήρια είναι στο βάθος δεξιά.|May I try on these trousers? / Of course, the fitting rooms are at the back on the right.|Where are the fitting rooms?|At the back, on the right.|δοκιμαστήριο = fitting room.
Πού πονάτε; / Στον λαιμό, και έχω και λίγο πυρετό.|Where does it hurt? / My throat, and I also have a slight fever.|What are the symptoms?|Sore throat and a slight fever.|πυρετός = fever.
Θα ήθελα ένα εισιτήριο για την Πάτρα. / Απλό ή με επιστροφή; / Με επιστροφή.|I'd like a ticket to Patras. / Single or return? / Return.|What kind of ticket?|A return.|με επιστροφή = return.
Συγγνώμη, πού είναι η τράπεζα; / Θα πάτε ευθεία και θα στρίψετε αριστερά στο φανάρι.|Excuse me, where is the bank? / Go straight on and turn left at the lights.|Which way do you turn at the lights?|Left.|φανάρι = traffic light.
Θέλετε σακούλα; / Όχι, ευχαριστώ, έχω τη δική μου.|Would you like a bag? / No, thank you, I have my own.|Why does the customer refuse a bag?|They have their own.|σακούλα = carrier bag.
Έχετε δωμάτιο για απόψε; / Μόνο ένα δίκλινο, εβδομήντα ευρώ με πρωινό.|Do you have a room for tonight? / Only a double, seventy euros with breakfast.|What is included in the price?|Breakfast.|δίκλινο = double room.
Τι ώρα αρχίζει η ταινία; / Στις δέκα και τέταρτο. / Ωραία, δύο εισιτήρια.|What time does the film start? / At quarter past ten. / Great, two tickets.|What time does the film start?|10:15.|
Αυτά τα παπούτσια μου είναι μικρά. / Μήπως θέλετε ένα νούμερο μεγαλύτερο;|These shoes are too small for me. / Would you like one size bigger?|What is the problem?|The shoes are too small.|νούμερο = size.
Θα πληρώσετε με κάρτα ή μετρητά; / Με κάρτα, αν γίνεται.|Will you pay by card or cash? / By card, if possible.|How does the customer pay?|By card.|μετρητά = cash.
Θέλω να στείλω αυτό το γράμμα στην Κύπρο. / Θα κοστίσει δύο ευρώ.|I want to send this letter to Cyprus. / It will cost two euros.|Where is the letter going?|To Cyprus.|
Ο λογαριασμός, παρακαλώ. / Αμέσως. Είναι τριάντα δύο ευρώ.|The bill, please. / Right away. It's thirty-two euros.|How much is the bill?|32 euros.|
Πότε μπορώ να δω τον γιατρό; / Έχουμε κενό την Τετάρτη το πρωί. / Δυστυχώς δουλεύω. / Τότε την Πέμπτη το απόγευμα.|When can I see the doctor? / We have a slot on Wednesday morning. / Unfortunately I'm working. / Then Thursday afternoon.|When will the patient probably go?|Thursday afternoon.|κενό = free slot.
Πόσο συχνά περνάει το λεωφορείο; / Κάθε είκοσι λεπτά.|How often does the bus come? / Every twenty minutes.|How often does the bus run?|Every 20 minutes.|
Έχετε αυτή την μπλούζα σε άλλο χρώμα; / Την έχουμε σε κόκκινο και σε πράσινο.|Do you have this top in another colour? / We have it in red and green.|Which colours are available?|Red and green.|
Θα ήθελα να ανοίξω έναν λογαριασμό. / Χρειάζομαι την ταυτότητά σας και έναν λογαριασμό ρεύματος.|I'd like to open an account. / I need your ID and an electricity bill.|Which two documents are needed?|ID and an electricity bill.|
Πάμε για μπάνιο την Κυριακή; / Πολύ θα ήθελα, αλλά έχω τη μητέρα μου για φαγητό.|Shall we go swimming on Sunday? / I'd love to, but I have my mother over for a meal.|Does the second speaker accept?|No, their mother is coming to eat.|μπάνιο = a swim.
Το ίντερνετ δεν λειτουργεί από το πρωί. / Θα στείλουμε έναν τεχνικό αύριο.|The internet hasn't worked since this morning. / We'll send a technician tomorrow.|What will the company do?|Send a technician tomorrow.|
Τι δουλειά κάνεις τώρα; / Δουλεύω σε ένα ξενοδοχείο στη ρεσεψιόν. / Σου αρέσει; / Ναι, αλλά τα ωράρια είναι δύσκολα.|What work do you do now? / I work on reception at a hotel. / Do you like it? / Yes, but the hours are hard.|What does the second speaker dislike?|The working hours.|ωράριο = working hours.
""")

unit(5, "Ακρόαση 5: Αριθμοί, Ώρα & Τιμές (Numbers, Times and Prices)",
     "Catching times, prices, dates, phone numbers and addresses by ear.",
     "Write the number down as you hear it, then check the second play.",
     "numbers", "Catching numerical details", """
Η ώρα είναι τρεις παρά τέταρτο.|It is quarter to three.|What time is it?|2:45.|παρά = to (before the hour).
Θα συναντηθούμε στις πέντε και είκοσι.|We will meet at twenty past five.|What time will they meet?|5:20.|
Το μάθημα τελειώνει στη μία παρά δέκα.|The lesson finishes at ten to one.|When does the lesson finish?|12:50.|
Αυτή η τσάντα κοστίζει σαράντα εφτά ευρώ και πενήντα λεπτά.|This bag costs forty-seven euros fifty.|How much is the bag?|€47.50.|λεπτό = cent, and also minute.
Το τηλέφωνό μου είναι ενενήντα εννιά, δεκατέσσερα, εξήντα τρία, είκοσι πέντε.|My number is ninety-nine, fourteen, sixty-three, twenty-five.|Write down the number.|99 14 63 25.|
Μένω στην οδό Σολωμού, αριθμός εκατόν δώδεκα.|I live at number one hundred and twelve, Solomou Street.|What is the house number?|112.|
Γεννήθηκα στις δεκαεφτά Μαρτίου του χίλια εννιακόσια ενενήντα.|I was born on the seventeenth of March, nineteen ninety.|What is the date of birth?|17 March 1990.|
Το ενοίκιο είναι εξακόσια πενήντα ευρώ τον μήνα, χωρίς τα κοινόχρηστα.|The rent is six hundred and fifty euros a month, without service charges.|How much is the rent?|€650, service charges extra.|κοινόχρηστα = shared building charges.
Το κατάστημα ανοίγει στις οχτώ και μισή και κλείνει στις δυόμισι.|The shop opens at half past eight and closes at half past two.|When does the shop close?|2:30.|δυόμισι = half past two.
Η πτήση μας είναι στις έξι και πέντε το πρωί.|Our flight is at five past six in the morning.|What time is the flight?|6:05 a.m.|
Θα λείψω από τις τρεις ως τις δεκατρείς Αυγούστου.|I'll be away from the third to the thirteenth of August.|Until which date?|13 August.|Do not confuse τρεις and δεκατρείς.
Είμαστε δεκαπέντε άτομα και όχι πενήντα.|We are fifteen people, not fifty.|How many people?|15.|δεκαπέντε vs πενήντα.
Το λεωφορείο για το αεροδρόμιο είναι το τετρακόσια δεκαοχτώ.|The airport bus is the four hundred and eighteen.|Which bus goes to the airport?|418.|
Τα εισιτήρια κάνουν δώδεκα ευρώ για τους μεγάλους και έξι για τα παιδιά.|Tickets are twelve euros for adults and six for children.|What do two adults and one child pay?|€30.|
Ο κωδικός της πόρτας είναι εφτά, δύο, μηδέν, εννιά.|The door code is seven, two, zero, nine.|What is the door code?|7209.|μηδέν = zero.
Η θερμοκρασία σήμερα στη Λεμεσό είναι τριάντα εννέα βαθμοί.|The temperature in Limassol today is thirty-nine degrees.|What is the temperature?|39 degrees.|
Το διαμέρισμα είναι ογδόντα πέντε τετραγωνικά στον τέταρτο όροφο.|The flat is eighty-five square metres on the fourth floor.|Which floor is the flat on?|The fourth.|
Η προσφορά ισχύει μέχρι τις τριάντα Νοεμβρίου.|The offer is valid until the thirtieth of November.|When does the offer end?|30 November.|ισχύει = is valid.
Θέλω διακόσια γραμμάρια φέτα και ένα κιλό πορτοκάλια.|I want two hundred grams of feta and a kilo of oranges.|How much feta?|200 grams.|
Το τρένο κάνει τέσσερις ώρες και σαράντα πέντε λεπτά.|The train takes four hours and forty-five minutes.|How long is the journey?|4 hours 45 minutes.|
""")

unit(6, "Ακρόαση 6: Παγίδες & Αλλαγές (Traps and Changes of Plan)",
     "Corrections, negatives and changes of plan where the first detail you hear is wrong.",
     "Wait for αλλά, όχι, τελικά and μόνο: the answer often comes after them.",
     "traps", "Separating the final information from distractors", """
Θα ερχόμουν το πρωί, αλλά τελικά θα έρθω το απόγευμα.|I was going to come in the morning, but in the end I'll come in the afternoon.|When is the speaker coming?|In the afternoon.|τελικά = in the end.
Η συνάντηση δεν είναι την Τρίτη, είναι την Τετάρτη.|The meeting isn't on Tuesday, it's on Wednesday.|Which day is the meeting?|Wednesday.|
Ήθελα να πάρω καφέ, αλλά ήπια τσάι γιατί πονούσε το στομάχι μου.|I wanted a coffee, but I had tea because my stomach hurt.|What did the speaker drink?|Tea.|
Παλιά έμενα στην Πάτρα, τώρα όμως μένω στον Βόλο.|I used to live in Patras, but now I live in Volos.|Where does the speaker live now?|In Volos.|παλιά = in the past.
Όλοι πήγαν στην εκδρομή εκτός από τον Κώστα.|Everyone went on the trip except Kostas.|Who did not go?|Kostas.|εκτός από = except.
Το μαγαζί δεν ανοίγει ποτέ τις Κυριακές, μόνο τον Δεκέμβριο.|The shop never opens on Sundays, only in December.|When does it open on Sundays?|Only in December.|
Πρώτα θα πάμε στην τράπεζα και μετά για ψώνια.|First we'll go to the bank and then shopping.|What do they do first?|Go to the bank.|
Πριν φάμε, θα κάνουμε μια βόλτα.|Before we eat, we'll go for a walk.|What happens first?|The walk.|πριν = before.
Αφού τελειώσω τη δουλειά, θα περάσω από το γυμναστήριο.|After I finish work, I'll drop by the gym.|What comes first, work or the gym?|Work.|αφού = after.
Ο αδελφός μου δεν είναι δάσκαλος, η γυναίκα του είναι.|My brother isn't a teacher, his wife is.|Who is the teacher?|The brother's wife.|
Δεν πήγαμε με το αυτοκίνητο. Πήραμε το λεωφορείο, γιατί δεν βρίσκεις να παρκάρεις.|We didn't go by car. We took the bus, because you can't find parking.|How did they travel?|By bus.|
Η φούστα έκανε πενήντα ευρώ, αλλά με την έκπτωση την πήρα τριάντα πέντε.|The skirt cost fifty euros, but with the discount I got it for thirty-five.|How much did the speaker pay?|€35.|
Θα σου τηλεφωνούσα, αλλά δεν είχα μπαταρία.|I would have called you, but I had no battery.|Did the speaker call?|No, the battery was flat.|
Μου αρέσει το ποδόσφαιρο, αλλά προτιμώ το κολύμπι.|I like football, but I prefer swimming.|What does the speaker prefer?|Swimming.|προτιμώ = I prefer.
Το ραντεβού ήταν στις δέκα, όμως ο γιατρός με είδε στις έντεκα.|The appointment was at ten, but the doctor saw me at eleven.|When did the doctor see the patient?|At 11.|
Σχεδόν όλοι ήρθαν, έλειπαν μόνο δύο.|Almost everyone came, only two were missing.|How many were absent?|Two.|
Κανένας δεν ήξερε την απάντηση, ούτε ο καθηγητής.|Nobody knew the answer, not even the teacher.|Who knew the answer?|Nobody.|ούτε = not even.
Δεν θέλω ούτε κρέας ούτε ψάρι. Θα πάρω μια σαλάτα.|I want neither meat nor fish. I'll have a salad.|What will the speaker order?|A salad.|
Αν βρέξει, θα μείνουμε σπίτι. Αλλιώς θα πάμε στην παραλία.|If it rains, we'll stay home. Otherwise we'll go to the beach.|Where will they go if it stays dry?|To the beach.|αλλιώς = otherwise.
Το κλειδί δεν είναι πια κάτω από τη γλάστρα. Το έδωσα στη γειτόνισσα.|The key is no longer under the flowerpot. I gave it to the neighbour.|Who has the key?|The neighbour.|όχι πια = no longer.
""")

if __name__ == "__main__":
    build(UNITS)
