# -*- coding: utf-8 -*-
"""KEG B1 for Cyprus naturalisation: 8 language units (30 cards) and 2 listening units (20 clips)."""
from deck_builder import build, listening_card, rows, vocabulary_card

UNITS = []


def unit(number, title, description, notes, function, block):
    cards = [
        vocabulary_card(f"B1-U{number:02d}-{i:03d}", parts, function)
        for i, parts in enumerate(rows(block, 7), start=1)
    ]
    _add(number, title, description, notes, cards)


def listening(number, title, description, tip, kind, function, block):
    cards = [
        listening_card(f"B1-U{number:02d}-{i:03d}", parts, kind, function)
        for i, parts in enumerate(rows(block, 5), start=1)
    ]
    notes = "How to use: read the question, play the clip twice, answer aloud, then flip.\n" + tip
    _add(number, title, description, notes, cards)


def _add(number, title, description, notes, cards):
    UNITS.append({
        "id": f"unit-b1-{number:02d}",
        "order": f"KEG-B1-{number:02d}-A",
        "title": title,
        "description": description,
        "notes": notes,
        "cards": cards,
    })


unit(1, "Β1 Μάθημα 1: Εργασία & Επάγγελμα (Work and Employment)",
     "Jobs, contracts, rights and workplace talk, with the perfect tense.",
     "Grammar focus: Παρακείμενος (έχω + -σει): έχω δουλέψει, έχεις τελειώσει. Use it for experience up to now.",
     "Talking about work experience and conditions", """
η απασχόληση|employment|noun (feminine)|οι απασχολήσεις;την απασχόληση|Η πλήρης απασχόληση είναι σαράντα ώρες την εβδομάδα.|Full-time employment is forty hours a week.|
η σύμβαση|contract|noun (feminine)|οι συμβάσεις;τη σύμβαση|Υπέγραψα σύμβαση για έναν χρόνο.|I signed a one-year contract.|
ο μισθός|salary|noun (masculine)|οι μισθοί;τον μισθό|Ο μισθός μου αυξήθηκε τον Ιανουάριο.|My salary went up in January.|
ο εργοδότης|employer|noun (masculine)|οι εργοδότες;τον εργοδότη|Ο εργοδότης πληρώνει τις κοινωνικές ασφαλίσεις.|The employer pays the social insurance.|
ο υπάλληλος|employee, clerk|noun (masculine)|οι υπάλληλοι;τον υπάλληλο|Η εταιρεία έχει είκοσι υπαλλήλους.|The company has twenty employees.|
η άδεια|leave, permit|noun (feminine)|οι άδειες;την άδεια|Θα πάρω άδεια τον Αύγουστο.|I'll take leave in August.|άδεια εργασίας = work permit.
η υπερωρία|overtime|noun (feminine)|οι υπερωρίες;την υπερωρία|Αυτή την εβδομάδα έκανα πολλές υπερωρίες.|I did a lot of overtime this week.|
η ανεργία|unemployment|noun (feminine)|οι ανεργίες;την ανεργία|Η ανεργία στους νέους έχει μειωθεί.|Youth unemployment has fallen.|
η συνέντευξη|interview|noun (feminine)|οι συνεντεύξεις;τη συνέντευξη|Έχω συνέντευξη για δουλειά την Παρασκευή.|I have a job interview on Friday.|
το βιογραφικό|CV|noun (neuter)|τα βιογραφικά;το βιογραφικό|Έστειλα το βιογραφικό μου σε τρεις εταιρείες.|I sent my CV to three companies.|
η εμπειρία|experience|noun (feminine)|οι εμπειρίες;την εμπειρία|Έχω πέντε χρόνια εμπειρία στην πληροφορική.|I have five years' experience in IT.|
η προϋπόθεση|requirement, condition|noun (feminine)|οι προϋποθέσεις;την προϋπόθεση|Η γνώση ελληνικών είναι απαραίτητη προϋπόθεση.|Knowledge of Greek is a necessary condition.|
η σύνταξη|pension|noun (feminine)|οι συντάξεις;τη σύνταξη|Ο πατέρας μου βγήκε στη σύνταξη πέρσι.|My father retired last year.|βγαίνω στη σύνταξη = retire.
προσλαμβάνω|to hire|verb|προσλαμβάνει;προσλαμβάνουμε;irregular (aorist προσέλαβα)|Η εταιρεία προσέλαβε δύο καινούριους μηχανικούς.|The company hired two new engineers.|
απολύω|to dismiss, to fire|verb|απολύει;απολύουμε;Type A|Τον απέλυσαν χωρίς προειδοποίηση.|They dismissed him without notice.|
παραιτούμαι|to resign|verb|παραιτείται;παραιτούμαστε;passive form|Παραιτήθηκα για να βρω καλύτερη δουλειά.|I resigned to find a better job.|
διεκδικώ|to claim, to fight for|verb|διεκδικεί;διεκδικούμε;Type B|Οι εργαζόμενοι διεκδικούν καλύτερες συνθήκες.|The workers are demanding better conditions.|
συνεργάζομαι|to collaborate|verb|συνεργάζεται;συνεργαζόμαστε;passive form|Συνεργάζομαι με συναδέλφους από πολλές χώρες.|I work with colleagues from many countries.|
εξυπηρετώ|to serve, to help|verb|εξυπηρετεί;εξυπηρετούμε;Type B|Εξυπηρετούμε πελάτες από τις εννιά ως τις πέντε.|We serve customers from nine to five.|
υπεύθυνος|responsible, in charge|adjective|υπεύθυνος, υπεύθυνη, υπεύθυνο|Είμαι υπεύθυνη για τις πωλήσεις.|I am responsible for sales.|
μόνιμος|permanent|adjective|μόνιμος, μόνιμη, μόνιμο|Ψάχνω μόνιμη δουλειά.|I'm looking for a permanent job.|
προσωρινός|temporary|adjective|προσωρινός, προσωρινή, προσωρινό|Η θέση είναι προσωρινή, για έξι μήνες.|The post is temporary, for six months.|
η μερική απασχόληση|part-time work|phrase||Δουλεύω με μερική απασχόληση γιατί σπουδάζω.|I work part time because I'm studying.|
οι κοινωνικές ασφαλίσεις|social insurance|phrase||Πληρώνω κοινωνικές ασφαλίσεις εδώ και έξι χρόνια.|I have been paying social insurance for six years.|
έχω δουλέψει|I have worked|phrase||Έχω δουλέψει σε ξενοδοχείο και σε τράπεζα.|I have worked in a hotel and in a bank.|Perfect tense.
δεν έχω ξανακάνει|I have never done before|phrase||Δεν έχω ξανακάνει αυτή τη δουλειά.|I have never done this job before.|
με ενδιαφέρει η θέση|I'm interested in the position|phrase||Με ενδιαφέρει η θέση του λογιστή.|I'm interested in the accountant position.|
θα ήθελα να κάνω αίτηση|I would like to apply|phrase||Θα ήθελα να κάνω αίτηση για τη θέση.|I would like to apply for the position.|
εδώ και|for, since (ongoing)|phrase||Δουλεύω σε αυτή την εταιρεία εδώ και τρία χρόνια.|I have been working at this company for three years.|Use the present tense in Greek.
από τότε που|ever since|phrase||Από τότε που άλλαξα δουλειά, κοιμάμαι καλύτερα.|Ever since I changed jobs, I've slept better.|
""")

unit(2, "Β1 Μάθημα 2: Κατοικία & Γειτονιά (Housing and Neighbourhood)",
     "Renting, bills, repairs and complaints, with relative clauses.",
     "Grammar focus: που for most relative clauses; ο οποίος / η οποία / το οποίο in formal writing.",
     "Arranging housing and making complaints", """
ο ενοικιαστής|tenant|noun (masculine)|οι ενοικιαστές;τον ενοικιαστή|Ο ενοικιαστής πρέπει να πληρώνει στην ώρα του.|The tenant must pay on time.|
ο ιδιοκτήτης|owner, landlord|noun (masculine)|οι ιδιοκτήτες;τον ιδιοκτήτη|Τηλεφώνησα στον ιδιοκτήτη για τη βλάβη.|I phoned the landlord about the fault.|
το ενοικιαστήριο|tenancy agreement|noun (neuter)|τα ενοικιαστήρια;το ενοικιαστήριο|Το ενοικιαστήριο λήγει τον Ιούνιο.|The tenancy agreement expires in June.|
η εγγύηση|deposit, guarantee|noun (feminine)|οι εγγυήσεις;την εγγύηση|Δώσαμε εγγύηση ίση με δύο ενοίκια.|We paid a deposit equal to two months' rent.|
ο λογαριασμός ρεύματος|electricity bill|phrase||Ο λογαριασμός ρεύματος ήταν πολύ ψηλός.|The electricity bill was very high.|
η υδατοπρομήθεια|water supply|noun (feminine)|οι υδατοπρομήθειες;την υδατοπρομήθεια|Η υδατοπρομήθεια διακόπηκε για λίγες ώρες.|The water supply was cut off for a few hours.|
η βλάβη|fault, breakdown|noun (feminine)|οι βλάβες;τη βλάβη|Υπάρχει βλάβη στον θερμοσίφωνα.|There is a fault in the water heater.|
η υγρασία|damp, humidity|noun (feminine)|οι υγρασίες;την υγρασία|Στο υπνοδωμάτιο έχει πολλή υγρασία.|There is a lot of damp in the bedroom.|
ο θόρυβος|noise|noun (masculine)|οι θόρυβοι;τον θόρυβο|Δεν μπορώ να κοιμηθώ από τον θόρυβο.|I can't sleep because of the noise.|
η ανακαίνιση|renovation|noun (feminine)|οι ανακαινίσεις;την ανακαίνιση|Το σπίτι χρειάζεται ανακαίνιση.|The house needs renovating.|
η μετακόμιση|house move|noun (feminine)|οι μετακομίσεις;τη μετακόμιση|Η μετακόμιση κράτησε δύο μέρες.|The move took two days.|
το προάστιο|suburb|noun (neuter)|τα προάστια;το προάστιο|Μένουμε σε ένα ήσυχο προάστιο της Λευκωσίας.|We live in a quiet suburb of Nicosia.|
η κοινότητα|community|noun (feminine)|οι κοινότητες;την κοινότητα|Η κοινότητά μας οργανώνει ένα πανηγύρι.|Our community is organising a festival.|
το πεζοδρόμιο|pavement|noun (neuter)|τα πεζοδρόμια;το πεζοδρόμιο|Τα αυτοκίνητα παρκάρουν στο πεζοδρόμιο.|Cars park on the pavement.|
νοικιάζω|to rent|verb|νοικιάζει;νοικιάζουμε;Type A|Νοικιάζουμε ένα διαμέρισμα κοντά στο κέντρο.|We rent a flat near the centre.|
μετακομίζω|to move house|verb|μετακομίζει;μετακομίζουμε;Type A|Θα μετακομίσουμε στη Λάρνακα τον Μάιο.|We will move to Larnaca in May.|
επισκευάζω|to repair|verb|επισκευάζει;επισκευάζουμε;Type A|Ο τεχνικός επισκεύασε το κλιματιστικό.|The technician repaired the air conditioner.|
διαμαρτύρομαι|to complain, to protest|verb|διαμαρτύρεται;διαμαρτυρόμαστε;passive form|Οι κάτοικοι διαμαρτύρονται για τα σκουπίδια.|Residents are complaining about the rubbish.|
ανέχομαι|to tolerate|verb|ανέχεται;ανεχόμαστε;passive form|Δεν μπορώ να ανεχτώ άλλο τον θόρυβο.|I can't put up with the noise any longer.|
ευρύχωρος|spacious|adjective|ευρύχωρος, ευρύχωρη, ευρύχωρο|Το σαλόνι είναι φωτεινό και ευρύχωρο.|The living room is bright and spacious.|
επιπλωμένος|furnished|adjective|επιπλωμένος, επιπλωμένη, επιπλωμένο|Νοικιάζεται πλήρως επιπλωμένο στούντιο.|Fully furnished studio to let.|
το σπίτι στο οποίο|the house in which|phrase||Το σπίτι στο οποίο μεγάλωσα ήταν μικρό.|The house I grew up in was small.|Formal relative.
η γειτόνισσα που|the (female) neighbour who|phrase||Η γειτόνισσα που μένει απέναντι είναι γιατρός.|The neighbour who lives opposite is a doctor.|
θα ήθελα να αναφέρω ένα πρόβλημα|I would like to report a problem|phrase||Θα ήθελα να αναφέρω ένα πρόβλημα με τον δρόμο μας.|I would like to report a problem with our road.|
σας παρακαλώ να φροντίσετε|please see to it|phrase||Σας παρακαλώ να φροντίσετε να διορθωθεί η βλάβη.|Please see that the fault is fixed.|
εδώ και μέρες|for days now|phrase||Η λάμπα του δρόμου είναι χαλασμένη εδώ και μέρες.|The street light has been broken for days.|
πότε λήγει το συμβόλαιο;|when does the contract expire?|phrase||Πότε λήγει το συμβόλαιο του διαμερίσματος;|When does the flat contract expire?|
συμπεριλαμβάνονται στο ενοίκιο|are included in the rent|phrase||Το νερό και το ίντερνετ συμπεριλαμβάνονται στο ενοίκιο.|Water and internet are included in the rent.|
αν δεν κάνω λάθος|if I'm not mistaken|phrase||Αν δεν κάνω λάθος, η εγγύηση επιστρέφεται.|If I'm not mistaken, the deposit is returned.|
με αποτέλεσμα να|with the result that|phrase||Έσπασε ένας σωλήνας, με αποτέλεσμα να πλημμυρίσει η κουζίνα.|A pipe burst, with the result that the kitchen flooded.|
""")

unit(3, "Β1 Μάθημα 3: Υγεία & Ευεξία (Health and Wellbeing)",
     "Appointments, the health system, symptoms and advice.",
     "Grammar focus: advice with πρέπει να, καλό θα ήταν να, and the imperative (πάρτε, αποφύγετε).",
     "Describing health problems and giving advice", """
το Γενικό Σύστημα Υγείας|General Healthcare System (GeSY)|phrase||Οι περισσότεροι κάτοικοι είναι γραμμένοι στο Γενικό Σύστημα Υγείας.|Most residents are registered with the General Healthcare System.|Cyprus: ΓεΣΥ.
ο προσωπικός γιατρός|personal doctor, GP|phrase||Ο προσωπικός γιατρός μου με παρέπεμψε σε καρδιολόγο.|My GP referred me to a cardiologist.|
το παραπεμπτικό|referral note|noun (neuter)|τα παραπεμπτικά;το παραπεμπτικό|Χρειάζομαι παραπεμπτικό για την εξέταση.|I need a referral for the test.|
η συνταγή|prescription, recipe|noun (feminine)|οι συνταγές;τη συνταγή|Το φάρμακο δίνεται μόνο με συνταγή.|The medicine is given only on prescription.|
η εξέταση αίματος|blood test|phrase||Έκανα εξέταση αίματος το πρωί.|I had a blood test this morning.|
τα πρώτα βοηθήματα|A&E, casualty department|phrase||Πήγαμε στα πρώτα βοηθήματα του νοσοκομείου.|We went to the hospital's casualty department.|Cypriot usage for emergency department.
το ασθενοφόρο|ambulance|noun (neuter)|τα ασθενοφόρα;το ασθενοφόρο|Καλέστε αμέσως ασθενοφόρο.|Call an ambulance immediately.|
η πίεση|blood pressure, pressure|noun (feminine)|οι πιέσεις;την πίεση|Η πίεσή μου είναι λίγο ψηλή.|My blood pressure is a bit high.|
η αλλεργία|allergy|noun (feminine)|οι αλλεργίες;την αλλεργία|Έχω αλλεργία στην πενικιλίνη.|I'm allergic to penicillin.|
ο εμβολιασμός|vaccination|noun (masculine)|οι εμβολιασμοί;τον εμβολιασμό|Ο εμβολιασμός των παιδιών είναι σημαντικός.|Vaccinating children is important.|
η διατροφή|diet, nutrition|noun (feminine)|οι διατροφές;τη διατροφή|Η μεσογειακή διατροφή είναι υγιεινή.|The Mediterranean diet is healthy.|
το άγχος|stress, anxiety|noun (neuter)|τα άγχη;το άγχος|Η άσκηση μειώνει το άγχος.|Exercise reduces stress.|
το κάπνισμα|smoking|noun (neuter)|τα καπνίσματα;το κάπνισμα|Το κάπνισμα απαγορεύεται στους κλειστούς χώρους.|Smoking is banned indoors.|
αναρρώνω|to recover|verb|αναρρώνει;αναρρώνουμε;Type A|Ο παππούς αναρρώνει μετά την εγχείρηση.|Grandpa is recovering after the operation.|
εξετάζω|to examine|verb|εξετάζει;εξετάζουμε;Type A|Η γιατρός με εξέτασε προσεκτικά.|The doctor examined me carefully.|
νοσηλεύομαι|to be hospitalised|verb|νοσηλεύεται;νοσηλευόμαστε;passive form|Νοσηλεύτηκε για τρεις μέρες.|They were in hospital for three days.|
αποφεύγω|to avoid|verb|αποφεύγει;αποφεύγουμε;Type A|Πρέπει να αποφεύγετε τα λιπαρά φαγητά.|You should avoid fatty food.|
γυμνάζομαι|to exercise|verb|γυμνάζεται;γυμναζόμαστε;passive form|Γυμνάζομαι τρεις φορές την εβδομάδα.|I exercise three times a week.|
κρυολογώ|to catch a cold|verb|κρυολογεί;κρυολογούμε;Type B|Κρυολόγησα και έχω βήχα.|I caught a cold and have a cough.|
υγιεινός|healthy (food, habits)|adjective|υγιεινός, υγιεινή, υγιεινό|Προσπαθώ να τρώω υγιεινό φαγητό.|I try to eat healthy food.|υγιής = healthy (person).
χρόνιος|chronic|adjective|χρόνιος, χρόνια, χρόνιο|Έχει ένα χρόνιο πρόβλημα στη μέση.|They have a chronic back problem.|
νιώθω ζαλάδα|I feel dizzy|phrase||Από το πρωί νιώθω ζαλάδα.|I've felt dizzy since this morning.|
με πονάει η πλάτη μου|my back hurts|phrase||Με πονάει η πλάτη μου όταν κάθομαι πολλή ώρα.|My back hurts when I sit for a long time.|
θα ήθελα να κλείσω ραντεβού|I'd like to make an appointment|phrase||Θα ήθελα να κλείσω ραντεβού με τον οδοντίατρο.|I'd like to make an appointment with the dentist.|
καλό θα ήταν να|it would be a good idea to|phrase||Καλό θα ήταν να κόψετε το κάπνισμα.|It would be a good idea to stop smoking.|
πόσες φορές την ημέρα;|how many times a day?|phrase||Πόσες φορές την ημέρα πρέπει να παίρνω το χάπι;|How many times a day should I take the pill?|
πριν από το φαγητό|before meals|phrase||Πάρτε το φάρμακο πριν από το φαγητό.|Take the medicine before meals.|
περαστικά|get well soon|phrase||Περαστικά, και να προσέχεις.|Get well soon, and take care.|
για καλό και για κακό|just in case|phrase||Για καλό και για κακό, έκανα και δεύτερη εξέταση.|Just in case, I had a second test.|
όσο πιο γρήγορα, τόσο το καλύτερο|the sooner the better|phrase||Να δεις γιατρό, όσο πιο γρήγορα, τόσο το καλύτερο.|See a doctor, the sooner the better.|
""")

unit(4, "Β1 Μάθημα 4: Δημόσιες Υπηρεσίες & Πολιτογράφηση (Public Services and Citizenship)",
     "Applications, documents and official language for naturalisation and residency.",
     "Grammar focus: the passive voice in official Greek (υποβάλλεται, εγκρίνεται, απαιτείται).",
     "Dealing with public services and official procedures", """
η πολιτογράφηση|naturalisation|noun (feminine)|οι πολιτογραφήσεις;την πολιτογράφηση|Έκανα αίτηση για πολιτογράφηση.|I applied for naturalisation.|
η υπηκοότητα|citizenship, nationality|noun (feminine)|οι υπηκοότητες;την υπηκοότητα|Θέλω να αποκτήσω την κυπριακή υπηκοότητα.|I want to acquire Cypriot citizenship.|
η άδεια διαμονής|residence permit|phrase||Η άδεια διαμονής μου λήγει τον Μάρτιο.|My residence permit expires in March.|
η αίτηση|application|noun (feminine)|οι αιτήσεις;την αίτηση|Η αίτηση υποβάλλεται μαζί με όλα τα έγγραφα.|The application is submitted with all the documents.|
ο αιτητής|applicant|noun (masculine)|οι αιτητές;τον αιτητή|Ο αιτητής πρέπει να παρουσιαστεί προσωπικά.|The applicant must attend in person.|Cypriot official usage; in Greece: ο αιτών.
το έγγραφο|document|noun (neuter)|τα έγγραφα;το έγγραφο|Όλα τα έγγραφα πρέπει να είναι μεταφρασμένα.|All documents must be translated.|
το πιστοποιητικό γέννησης|birth certificate|phrase||Χρειάζεται πρόσφατο πιστοποιητικό γέννησης.|A recent birth certificate is required.|
το λευκό ποινικό μητρώο|clean criminal record|phrase||Πρέπει να προσκομίσετε λευκό ποινικό μητρώο.|You must provide a clean criminal record certificate.|
το διαβατήριο|passport|noun (neuter)|τα διαβατήρια;το διαβατήριο|Το διαβατήριό μου ισχύει μέχρι το τέλος του χρόνου.|My passport is valid until the end of the year.|
η νόμιμη διαμονή|legal residence|phrase||Ζητούνται αρκετά χρόνια νόμιμης διαμονής.|Several years of legal residence are required.|
η προθεσμία|deadline|noun (feminine)|οι προθεσμίες;την προθεσμία|Η προθεσμία λήγει στο τέλος του μήνα.|The deadline is at the end of the month.|
το τέλος|fee, end|noun (neuter)|τα τέλη;το τέλος|Πληρώσατε το τέλος της αίτησης;|Have you paid the application fee?|
η απόδειξη|receipt, proof|noun (feminine)|οι αποδείξεις;την απόδειξη|Κρατήστε την απόδειξη πληρωμής.|Keep the payment receipt.|
ο πολίτης|citizen|noun (masculine)|οι πολίτες;τον πολίτη|Κάθε πολίτης έχει δικαιώματα και υποχρεώσεις.|Every citizen has rights and obligations.|
το δικαίωμα|right|noun (neuter)|τα δικαιώματα;το δικαίωμα|Το δικαίωμα ψήφου είναι σημαντικό.|The right to vote is important.|
η υποχρέωση|obligation|noun (feminine)|οι υποχρεώσεις;την υποχρέωση|Η πληρωμή των φόρων είναι υποχρέωση όλων.|Paying taxes is everyone's obligation.|
υποβάλλω|to submit|verb|υποβάλλει;υποβάλλουμε;irregular (aorist υπέβαλα)|Υπέβαλα την αίτηση την περασμένη εβδομάδα.|I submitted the application last week.|
εγκρίνω|to approve|verb|εγκρίνει;εγκρίνουμε;irregular (aorist ενέκρινα)|Η αίτησή μου εγκρίθηκε.|My application was approved.|
απορρίπτω|to reject|verb|απορρίπτει;απορρίπτουμε;irregular (aorist απέρριψα)|Η αίτηση απορρίφθηκε λόγω ελλιπών εγγράφων.|The application was rejected because of missing documents.|
ανανεώνω|to renew|verb|ανανεώνει;ανανεώνουμε;Type A|Πρέπει να ανανεώσω την άδειά μου.|I need to renew my permit.|
επισυνάπτω|to attach|verb|επισυνάπτει;επισυνάπτουμε;Type A|Σας επισυνάπτω αντίγραφο του διαβατηρίου μου.|I attach a copy of my passport.|
απαιτείται|is required|phrase||Απαιτείται πιστοποιητικό γλωσσομάθειας.|A language certificate is required.|Passive.
θα ειδοποιηθείτε|you will be notified|phrase||Θα ειδοποιηθείτε με επιστολή.|You will be notified by letter.|
σε εκκρεμότητα|pending|phrase||Η υπόθεσή μου είναι ακόμη σε εκκρεμότητα.|My case is still pending.|
με την παρούσα επιστολή|with this letter|phrase||Με την παρούσα επιστολή ζητώ πληροφορίες για την αίτησή μου.|With this letter I am asking about my application.|Formal opening.
με εκτίμηση|yours faithfully|phrase||Ευχαριστώ εκ των προτέρων. Με εκτίμηση.|Thank you in advance. Yours faithfully.|
σε ποιο γραφείο πρέπει να απευθυνθώ;|which office should I go to?|phrase||Συγγνώμη, σε ποιο γραφείο πρέπει να απευθυνθώ;|Excuse me, which office should I go to?|
ποια δικαιολογητικά χρειάζονται;|which supporting documents are needed?|phrase||Ποια δικαιολογητικά χρειάζονται για την ανανέωση;|Which documents are needed for the renewal?|
μένω στην Κύπρο εδώ και χρόνια|I have lived in Cyprus for years|phrase||Μένω στην Κύπρο εδώ και οχτώ χρόνια.|I have lived in Cyprus for eight years.|
θέλω να γίνω μέρος της κοινωνίας|I want to be part of society|phrase||Μαθαίνω ελληνικά γιατί θέλω να γίνω μέρος της κοινωνίας.|I am learning Greek because I want to be part of society.|
""")

unit(5, "Β1 Μάθημα 5: Περιβάλλον & Κοινωνία (Environment and Society)",
     "Environment, city life and social issues, with conditionals.",
     "Grammar focus: αν + ενεστώτας → θα (real); αν + παρατατικός → θα + παρατατικός (unreal).",
     "Discussing problems, causes and solutions", """
το περιβάλλον|environment|noun (neuter)|τα περιβάλλοντα;το περιβάλλον|Όλοι πρέπει να προστατεύουμε το περιβάλλον.|We must all protect the environment.|
η ρύπανση|pollution|noun (feminine)|οι ρυπάνσεις;τη ρύπανση|Η ρύπανση του αέρα είναι πρόβλημα στις πόλεις.|Air pollution is a problem in cities.|
η ανακύκλωση|recycling|noun (feminine)|οι ανακυκλώσεις;την ανακύκλωση|Η ανακύκλωση μειώνει τα σκουπίδια.|Recycling reduces rubbish.|
η λειψυδρία|water shortage|noun (feminine)|οι λειψυδρίες;τη λειψυδρία|Η λειψυδρία είναι σοβαρό πρόβλημα στην Κύπρο.|Water shortage is a serious problem in Cyprus.|
η πυρκαγιά|wildfire, fire|noun (feminine)|οι πυρκαγιές;την πυρκαγιά|Η πυρκαγιά κατέστρεψε μεγάλη δασική έκταση.|The fire destroyed a large area of forest.|
η κλιματική αλλαγή|climate change|phrase||Η κλιματική αλλαγή φέρνει πιο ζεστά καλοκαίρια.|Climate change is bringing hotter summers.|
η ηλιακή ενέργεια|solar energy|phrase||Η Κύπρος μπορεί να αξιοποιήσει την ηλιακή ενέργεια.|Cyprus can make use of solar energy.|
οι δημόσιες συγκοινωνίες|public transport|phrase||Αν υπήρχαν καλύτερες δημόσιες συγκοινωνίες, θα άφηνα το αυτοκίνητο.|If public transport were better, I would leave the car.|
η κυκλοφοριακή συμφόρηση|traffic congestion|phrase||Η κυκλοφοριακή συμφόρηση είναι έντονη το πρωί.|Traffic congestion is bad in the morning.|
η κοινωνία|society|noun (feminine)|οι κοινωνίες;την κοινωνία|Ζούμε σε μια πολυπολιτισμική κοινωνία.|We live in a multicultural society.|
ο κάτοικος|resident|noun (masculine)|οι κάτοικοι;τον κάτοικο|Οι κάτοικοι ζήτησαν ένα καινούριο πάρκο.|Residents asked for a new park.|
ο εθελοντής|volunteer|noun (masculine)|οι εθελοντές;τον εθελοντή|Εκατοντάδες εθελοντές καθάρισαν τις παραλίες.|Hundreds of volunteers cleaned the beaches.|
η φτώχεια|poverty|noun (feminine)|οι φτώχειες;τη φτώχεια|Η φτώχεια αυξάνεται σε πολλές χώρες.|Poverty is rising in many countries.|
η λύση|solution|noun (feminine)|οι λύσεις;τη λύση|Πρέπει να βρούμε μια μόνιμη λύση.|We must find a permanent solution.|
προστατεύω|to protect|verb|προστατεύει;προστατεύουμε;Type A|Ο νόμος προστατεύει τα δάση.|The law protects the forests.|
εξοικονομώ|to save (energy, water)|verb|εξοικονομεί;εξοικονομούμε;Type B|Εξοικονομούμε νερό όταν κάνουμε σύντομο ντους.|We save water by taking short showers.|
ανακυκλώνω|to recycle|verb|ανακυκλώνει;ανακυκλώνουμε;Type A|Ανακυκλώνουμε χαρτί, γυαλί και πλαστικό.|We recycle paper, glass and plastic.|
μολύνω|to pollute|verb|μολύνει;μολύνουμε;Type A|Τα εργοστάσια μολύνουν τα ποτάμια.|Factories pollute the rivers.|
συμμετέχω|to take part|verb|συμμετέχει;συμμετέχουμε;Type A|Συμμετέχω σε μια περιβαλλοντική οργάνωση.|I take part in an environmental organisation.|
επιβαρύνω|to burden, to harm|verb|επιβαρύνει;επιβαρύνουμε;Type A|Η σπατάλη επιβαρύνει το περιβάλλον.|Waste harms the environment.|
σοβαρός|serious|adjective|σοβαρός, σοβαρή, σοβαρό|Είναι ένα σοβαρό κοινωνικό ζήτημα.|It is a serious social issue.|
απαραίτητος|essential|adjective|απαραίτητος, απαραίτητη, απαραίτητο|Η συνεργασία όλων είναι απαραίτητη.|Everyone's cooperation is essential.|
αν συνεχίσουμε έτσι|if we carry on like this|phrase||Αν συνεχίσουμε έτσι, δεν θα έχουμε αρκετό νερό.|If we carry on like this, we won't have enough water.|
αν ήμουν δήμαρχος|if I were mayor|phrase||Αν ήμουν δήμαρχος, θα έφτιαχνα ποδηλατόδρομους.|If I were mayor, I would build cycle paths.|
οφείλεται σε|is due to|phrase||Η κίνηση οφείλεται στα πολλά αυτοκίνητα.|The traffic is due to the number of cars.|
έχει ως συνέπεια|results in|phrase||Η ξηρασία έχει ως συνέπεια την αύξηση των τιμών.|Drought results in higher prices.|
από τη μία πλευρά|on the one hand|phrase||Από τη μία πλευρά ο τουρισμός βοηθάει την οικονομία.|On the one hand tourism helps the economy.|
από την άλλη πλευρά|on the other hand|phrase||Από την άλλη πλευρά, επιβαρύνει το περιβάλλον.|On the other hand, it harms the environment.|
αξίζει να αναφερθεί|it is worth mentioning|phrase||Αξίζει να αναφερθεί ότι πολλοί νέοι είναι εθελοντές.|It is worth mentioning that many young people volunteer.|
όσο περνάει ο καιρός|as time goes by|phrase||Όσο περνάει ο καιρός, το πρόβλημα μεγαλώνει.|As time goes by, the problem grows.|
""")

unit(6, "Β1 Μάθημα 6: Μέσα Ενημέρωσης & Τεχνολογία (Media and Technology)",
     "News, internet and technology, with reported speech.",
     "Grammar focus: reported speech with ότι / πως; reported requests and orders with να.",
     "Reporting news and discussing technology", """
η είδηση|news item|noun (feminine)|οι ειδήσεις;την είδηση|Άκουσα την είδηση στο ραδιόφωνο.|I heard the news on the radio.|
η εφημερίδα|newspaper|noun (feminine)|οι εφημερίδες;την εφημερίδα|Διαβάζω την εφημερίδα στο διαδίκτυο.|I read the newspaper online.|
ο δημοσιογράφος|journalist|noun (masculine)|οι δημοσιογράφοι;τον δημοσιογράφο|Ο δημοσιογράφος πήρε συνέντευξη από τον υπουργό.|The journalist interviewed the minister.|
η εκπομπή|broadcast, programme|noun (feminine)|οι εκπομπές;την εκπομπή|Αυτή η εκπομπή μιλάει για την υγεία.|This programme is about health.|
η διαφήμιση|advertisement|noun (feminine)|οι διαφημίσεις;τη διαφήμιση|Η τηλεόραση έχει πάρα πολλές διαφημίσεις.|Television has far too many adverts.|
το διαδίκτυο|internet|noun (neuter)|τα διαδίκτυα;το διαδίκτυο|Στο διαδίκτυο βρίσκεις πολλές πληροφορίες.|You find a lot of information on the internet.|
τα μέσα κοινωνικής δικτύωσης|social media|phrase||Περνάω πολλή ώρα στα μέσα κοινωνικής δικτύωσης.|I spend a lot of time on social media.|
η ιστοσελίδα|website|noun (feminine)|οι ιστοσελίδες;την ιστοσελίδα|Η αίτηση βρίσκεται στην ιστοσελίδα του υπουργείου.|The application is on the ministry's website.|
ο κωδικός πρόσβασης|password|phrase||Ξέχασα τον κωδικό πρόσβασης.|I forgot the password.|
ο υπολογιστής|computer|noun (masculine)|οι υπολογιστές;τον υπολογιστή|Ο υπολογιστής μου δεν ανοίγει.|My computer won't turn on.|
η συσκευή|device, appliance|noun (feminine)|οι συσκευές;τη συσκευή|Κλείστε τις συσκευές που δεν χρησιμοποιείτε.|Switch off the devices you aren't using.|
η πληροφορία|piece of information|noun (feminine)|οι πληροφορίες;την πληροφορία|Πρέπει να ελέγχουμε κάθε πληροφορία.|We must check every piece of information.|
η παραπληροφόρηση|misinformation|noun (feminine)|οι παραπληροφορήσεις;την παραπληροφόρηση|Η παραπληροφόρηση διαδίδεται γρήγορα.|Misinformation spreads fast.|
δημοσιεύω|to publish|verb|δημοσιεύει;δημοσιεύουμε;Type A|Η εφημερίδα δημοσίευσε το άρθρο χθες.|The newspaper published the article yesterday.|
ενημερώνω|to inform|verb|ενημερώνει;ενημερώνουμε;Type A|Θα σας ενημερώσουμε με ηλεκτρονικό μήνυμα.|We will inform you by email.|
κατεβάζω|to download|verb|κατεβάζει;κατεβάζουμε;Type A|Κατέβασα την εφαρμογή στο κινητό.|I downloaded the app on my mobile.|
συνδέομαι|to connect, to log in|verb|συνδέεται;συνδεόμαστε;passive form|Δεν μπορώ να συνδεθώ στο ίντερνετ.|I can't connect to the internet.|
ανακοινώνω|to announce|verb|ανακοινώνει;ανακοινώνουμε;Type A|Η κυβέρνηση ανακοίνωσε νέα μέτρα.|The government announced new measures.|
ισχυρίζομαι|to claim|verb|ισχυρίζεται;ισχυριζόμαστε;passive form|Ισχυρίζεται ότι δεν ήξερε τίποτα.|They claim they knew nothing.|
αξιόπιστος|reliable|adjective|αξιόπιστος, αξιόπιστη, αξιόπιστο|Ψάχνω αξιόπιστες πηγές.|I look for reliable sources.|
εθισμένος|addicted|adjective|εθισμένος, εθισμένη, εθισμένο|Πολλοί νέοι είναι εθισμένοι στο κινητό.|Many young people are addicted to their phones.|
σύμφωνα με|according to|phrase||Σύμφωνα με τις ειδήσεις, αύριο θα έχει απεργία.|According to the news, there will be a strike tomorrow.|
μου είπε ότι|told me that|phrase||Μου είπε ότι θα αργήσει.|They told me they would be late.|
μου ζήτησε να|asked me to|phrase||Μου ζήτησε να της στείλω τα έγγραφα.|She asked me to send her the documents.|
ρώτησε αν|asked whether|phrase||Ρώτησε αν έχουμε ίντερνετ.|They asked whether we have internet.|
λέγεται ότι|it is said that|phrase||Λέγεται ότι οι τιμές θα ανέβουν.|It is said that prices will rise.|
κατά τη γνώμη μου|in my opinion|phrase||Κατά τη γνώμη μου, η τεχνολογία βοηθάει πολύ.|In my opinion, technology helps a lot.|
έχει και τα θετικά και τα αρνητικά του|it has both pros and cons|phrase||Το διαδίκτυο έχει και τα θετικά και τα αρνητικά του.|The internet has both pros and cons.|
μείναμε χωρίς σήμα|we were left with no signal|phrase||Στο βουνό μείναμε χωρίς σήμα.|In the mountains we had no signal.|
έγινε της μόδας|it became fashionable|phrase||Η τηλεργασία έγινε της μόδας.|Remote work became fashionable.|
""")

unit(7, "Β1 Μάθημα 7: Εκπαίδευση & Επιχειρηματολογία (Education and Argument)",
     "Studies, opinions and the connectors that build an argument.",
     "Grammar focus: connectors of cause (επειδή, αφού), contrast (ενώ, αν και, ωστόσο) and purpose (για να, ώστε να).",
     "Giving and supporting an opinion", """
η εκπαίδευση|education|noun (feminine)|οι εκπαιδεύσεις;την εκπαίδευση|Η δημόσια εκπαίδευση είναι δωρεάν.|State education is free.|
το νηπιαγωγείο|nursery school|noun (neuter)|τα νηπιαγωγεία;το νηπιαγωγείο|Ο γιος μου πηγαίνει στο νηπιαγωγείο.|My son goes to nursery school.|
το δημοτικό σχολείο|primary school|phrase||Το δημοτικό σχολείο διαρκεί έξι χρόνια.|Primary school lasts six years.|
το λύκειο|upper secondary school|noun (neuter)|τα λύκεια;το λύκειο|Τελείωσε το λύκειο με άριστα.|They finished upper secondary with top marks.|
το πανεπιστήμιο|university|noun (neuter)|τα πανεπιστήμια;το πανεπιστήμιο|Σπούδασα οικονομικά στο πανεπιστήμιο.|I studied economics at university.|
το πτυχίο|degree|noun (neuter)|τα πτυχία;το πτυχίο|Πήρα το πτυχίο μου πριν από πέντε χρόνια.|I got my degree five years ago.|
η υποτροφία|scholarship|noun (feminine)|οι υποτροφίες;την υποτροφία|Κέρδισε υποτροφία για μεταπτυχιακό.|They won a scholarship for a master's.|
τα δίδακτρα|tuition fees|phrase||Τα δίδακτρα στα ιδιωτικά σχολεία είναι ακριβά.|Fees at private schools are expensive.|
η γλωσσομάθεια|knowledge of languages|noun (feminine)|οι γλωσσομάθειες;τη γλωσσομάθεια|Η γλωσσομάθεια ανοίγει πόρτες.|Knowing languages opens doors.|
η επιμόρφωση|further training|noun (feminine)|οι επιμορφώσεις;την επιμόρφωση|Η εταιρεία προσφέρει προγράμματα επιμόρφωσης.|The company offers training programmes.|
η άποψη|view, opinion|noun (feminine)|οι απόψεις;την άποψη|Σέβομαι την άποψή σας.|I respect your view.|
το πλεονέκτημα|advantage|noun (neuter)|τα πλεονεκτήματα;το πλεονέκτημα|Το βασικό πλεονέκτημα είναι το κόστος.|The main advantage is the cost.|
το μειονέκτημα|disadvantage|noun (neuter)|τα μειονεκτήματα;το μειονέκτημα|Το μόνο μειονέκτημα είναι η απόσταση.|The only disadvantage is the distance.|
φοιτώ|to attend (a course, university)|verb|φοιτά;φοιτούμε;Type B|Η κόρη μου φοιτά στο Πανεπιστήμιο Κύπρου.|My daughter attends the University of Cyprus.|
αποφοιτώ|to graduate|verb|αποφοιτά;αποφοιτούμε;Type B|Αποφοίτησα το δύο χιλιάδες δεκαπέντε.|I graduated in 2015.|
παρακολουθώ|to attend, to follow|verb|παρακολουθεί;παρακολουθούμε;Type B|Παρακολουθώ μαθήματα ελληνικών δύο φορές την εβδομάδα.|I attend Greek lessons twice a week.|
υποστηρίζω|to support, to argue|verb|υποστηρίζει;υποστηρίζουμε;Type A|Υποστηρίζω την άποψη ότι η γλώσσα είναι απαραίτητη.|I support the view that the language is essential.|
διαφωνώ|to disagree|verb|διαφωνεί;διαφωνούμε;Type B|Με όλο τον σεβασμό, διαφωνώ.|With all respect, I disagree.|
συμφωνώ|to agree|verb|συμφωνεί;συμφωνούμε;Type B|Συμφωνώ απόλυτα μαζί σας.|I completely agree with you.|
υποχρεωτικός|compulsory|adjective|υποχρεωτικός, υποχρεωτική, υποχρεωτικό|Το σχολείο είναι υποχρεωτικό μέχρι τα δεκαπέντε.|School is compulsory until fifteen.|
χρήσιμος|useful|adjective|χρήσιμος, χρήσιμη, χρήσιμο|Ήταν ένα πολύ χρήσιμο σεμινάριο.|It was a very useful seminar.|
αν και|although|phrase||Αν και δουλεύω πολύ, βρίσκω χρόνο για διάβασμα.|Although I work a lot, I find time to study.|
ωστόσο|however|adverb||Τα μαθήματα είναι δύσκολα, ωστόσο μου αρέσουν.|The lessons are hard; however, I like them.|
επομένως|therefore|adverb||Μένω εδώ μόνιμα, επομένως χρειάζομαι τη γλώσσα.|I live here permanently, therefore I need the language.|
παρόλο που|even though|phrase||Παρόλο που ήμουν κουρασμένος, πήγα στο μάθημα.|Even though I was tired, I went to class.|
όχι μόνο, αλλά και|not only, but also|phrase||Η γλώσσα βοηθάει όχι μόνο στη δουλειά, αλλά και στην καθημερινότητα.|The language helps not only at work but also in daily life.|
με σκοπό να|with the aim of|phrase||Διαβάζω κάθε μέρα με σκοπό να περάσω την εξέταση.|I study every day with the aim of passing the exam.|
αρχικά|firstly, initially|adverb||Αρχικά, θα ήθελα να εξηγήσω τη θέση μου.|Firstly, I would like to explain my position.|
συμπερασματικά|in conclusion|adverb||Συμπερασματικά, τα θετικά είναι περισσότερα.|In conclusion, the positives outweigh.|
θα ήθελα να προσθέσω ότι|I would like to add that|phrase||Θα ήθελα να προσθέσω ότι το θέμα αφορά όλους.|I would like to add that the matter concerns everyone.|
""")

unit(8, "Β1 Μάθημα 8: Πολιτισμός, Ταξίδια & Εμπειρίες (Culture and Experiences)",
     "Traditions, celebrations and narrating experiences, with the past perfect.",
     "Grammar focus: Υπερσυντέλικος (είχα + -σει) for an action before another past action.",
     "Narrating experiences and describing traditions", """
η παράδοση|tradition|noun (feminine)|οι παραδόσεις;την παράδοση|Το χωριό κρατάει ζωντανή την παράδοση.|The village keeps the tradition alive.|
το έθιμο|custom|noun (neuter)|τα έθιμα;το έθιμο|Στον γάμο υπάρχουν πολλά έθιμα.|There are many customs at a wedding.|
το πανηγύρι|village festival|noun (neuter)|τα πανηγύρια;το πανηγύρι|Το καλοκαίρι κάθε χωριό έχει το πανηγύρι του.|In summer every village has its festival.|
η γιορτή|celebration, name day|noun (feminine)|οι γιορτές;τη γιορτή|Στη γιορτή μου κέρασα γλυκά.|On my name day I treated people to sweets.|
το μνημείο|monument|noun (neuter)|τα μνημεία;το μνημείο|Η Πάφος έχει σημαντικά αρχαία μνημεία.|Paphos has important ancient monuments.|
η έκθεση|exhibition, essay|noun (feminine)|οι εκθέσεις;την έκθεση|Επισκεφθήκαμε μια έκθεση ζωγραφικής.|We visited a painting exhibition.|
ο προορισμός|destination|noun (masculine)|οι προορισμοί;τον προορισμό|Το Τρόοδος είναι αγαπημένος προορισμός.|Troodos is a favourite destination.|
η φιλοξενία|hospitality|noun (feminine)|οι φιλοξενίες;τη φιλοξενία|Η κυπριακή φιλοξενία είναι γνωστή.|Cypriot hospitality is well known.|
η κουλτούρα|culture|noun (feminine)|οι κουλτούρες;την κουλτούρα|Θέλω να γνωρίσω καλύτερα την κουλτούρα του τόπου.|I want to get to know the local culture better.|
η ανάμνηση|memory|noun (feminine)|οι αναμνήσεις;την ανάμνηση|Έχω όμορφες αναμνήσεις από εκείνο το ταξίδι.|I have lovely memories of that trip.|
ο πρόσφυγας|refugee|noun (masculine)|οι πρόσφυγες;τον πρόσφυγα|Ο παππούς της ήταν πρόσφυγας από την Κερύνεια.|Her grandfather was a refugee from Kyrenia.|
ξεναγώ|to guide, to show around|verb|ξεναγεί;ξεναγούμε;Type B|Ένας φίλος μάς ξενάγησε στην παλιά πόλη.|A friend showed us around the old town.|
γιορτάζω|to celebrate|verb|γιορτάζει;γιορτάζουμε;Type A|Το Πάσχα γιορτάζουμε με όλη την οικογένεια.|At Easter we celebrate with the whole family.|
φιλοξενώ|to host|verb|φιλοξενεί;φιλοξενούμε;Type B|Μας φιλοξένησαν στο σπίτι τους.|They put us up in their home.|
διηγούμαι|to narrate, to tell|verb|διηγείται;διηγούμαστε;passive form|Η γιαγιά διηγείται ιστορίες από τα παλιά.|Grandma tells stories from the old days.|
εντυπωσιάζομαι|to be impressed|verb|εντυπωσιάζεται;εντυπωσιαζόμαστε;passive form|Εντυπωσιάστηκα από την ομορφιά του τοπίου.|I was impressed by the beauty of the landscape.|
συνηθίζω|to get used to, to usually do|verb|συνηθίζει;συνηθίζουμε;Type A|Συνήθισα γρήγορα τη ζωή στο νησί.|I quickly got used to island life.|
παραδοσιακός|traditional|adjective|παραδοσιακός, παραδοσιακή, παραδοσιακό|Δοκιμάσαμε παραδοσιακό φαγητό.|We tried traditional food.|
αξέχαστος|unforgettable|adjective|αξέχαστος, αξέχαστη, αξέχαστο|Ήταν μια αξέχαστη εμπειρία.|It was an unforgettable experience.|
φιλόξενος|hospitable|adjective|φιλόξενος, φιλόξενη, φιλόξενο|Οι άνθρωποι εδώ είναι πολύ φιλόξενοι.|People here are very hospitable.|
είχα ήδη φύγει|I had already left|phrase||Όταν τηλεφώνησες, είχα ήδη φύγει.|When you called, I had already left.|Past perfect.
δεν είχα ξαναδεί|I had never seen before|phrase||Δεν είχα ξαναδεί τόσο όμορφο ηλιοβασίλεμα.|I had never seen such a beautiful sunset.|
την πρώτη φορά που|the first time that|phrase||Την πρώτη φορά που ήρθα στην Κύπρο, ήταν καλοκαίρι.|The first time I came to Cyprus, it was summer.|
ενώ περπατούσαμε|while we were walking|phrase||Ενώ περπατούσαμε, άρχισε να βρέχει.|While we were walking, it started to rain.|
μόλις φτάσαμε|as soon as we arrived|phrase||Μόλις φτάσαμε, πήγαμε για φαγητό.|As soon as we arrived, we went to eat.|
στο τέλος|in the end|phrase||Στο τέλος όλα πήγαν καλά.|In the end everything went well.|
μου έκανε εντύπωση|it struck me|phrase||Μου έκανε εντύπωση η ηρεμία του χωριού.|The calm of the village struck me.|
χρόνια πολλά|many happy returns|phrase||Χρόνια πολλά και καλή χρονιά!|Many happy returns and happy new year!|
να ζήσετε|long life to you (to newlyweds)|phrase||Να ζήσετε, να είστε πάντα ευτυχισμένοι!|Long may you live and always be happy!|
καλή συνέχεια|enjoy the rest of your day|phrase||Ευχαριστώ για όλα. Καλή συνέχεια!|Thanks for everything. Enjoy the rest of your day!|
""")

listening(9, "Β1 Ακρόαση 9: Ειδήσεις & Συνεντεύξεις (News and Interviews)",
          "News items and interview answers at B1 speed and length.",
          "Catch the topic first, then the reason and the consequence.",
          "news", "Understanding news items and interview answers", """
Από τον επόμενο μήνα τα λεωφορεία στη Λευκωσία θα περνούν πιο συχνά, ώστε να μειωθεί η κίνηση στο κέντρο.|From next month buses in Nicosia will run more often, to reduce traffic in the centre.|Why will buses run more often?|To reduce traffic in the centre.|ώστε να = so that.
Λόγω της λειψυδρίας, οι αρχές ζητούν από τους πολίτες να μην πλένουν τα αυτοκίνητα με λάστιχο.|Because of the water shortage, the authorities ask citizens not to wash cars with a hosepipe.|What are citizens asked not to do?|Wash cars with a hosepipe.|λάστιχο = hosepipe.
Σύμφωνα με νέα έρευνα, ένας στους τρεις νέους δυσκολεύεται να βρει σπίτι που να μπορεί να πληρώσει.|According to new research, one in three young people struggles to find a home they can afford.|What do one in three young people struggle with?|Finding affordable housing.|
Η πυρκαγιά στην επαρχία Λεμεσού τέθηκε υπό έλεγχο, αφού έκαψε πολλά στρέμματα δάσους.|The fire in Limassol district has been brought under control, after burning a large area of forest.|What is the state of the fire now?|It is under control.|τίθεμαι υπό έλεγχο = be brought under control.
Οι τιμές του ρεύματος αναμένεται να μειωθούν κατά πέντε τοις εκατό από τον Ιούλιο.|Electricity prices are expected to fall by five percent from July.|What will happen to electricity prices?|They will fall by 5% from July.|αναμένεται να = is expected to.
Οι εργαζόμενοι στα νοσοκομεία ανακοίνωσαν στάση εργασίας για την Πέμπτη, από τις έντεκα ως τη μία.|Hospital staff announced a work stoppage on Thursday, from eleven to one.|What is planned for Thursday?|A two-hour stoppage by hospital staff.|στάση εργασίας = work stoppage.
Ο δήμος θα δώσει δωρεάν κάδους ανακύκλωσης σε όσα νοικοκυριά κάνουν αίτηση μέχρι το τέλος του μήνα.|The municipality will give free recycling bins to households that apply by the end of the month.|Who gets a free bin?|Households that apply by the end of the month.|νοικοκυριό = household.
Όταν ήρθα στην Κύπρο δεν ήξερα λέξη ελληνικά, ενώ τώρα δουλεύω όλη μέρα στα ελληνικά.|When I came to Cyprus I didn't know a word of Greek, whereas now I work all day in Greek.|What has changed for the speaker?|They now work in Greek.|
Ξεκίνησα την επιχείρηση με μια φίλη μου, επειδή και οι δύο είχαμε μείνει χωρίς δουλειά.|I started the business with a friend, because we had both been left without work.|Why did they start a business?|Both had lost their jobs.|
Το πιο δύσκολο δεν ήταν η δουλειά, αλλά το ότι ήμουν μακριά από την οικογένειά μου.|The hardest part was not the work, but being far from my family.|What was hardest?|Being away from family.|
Αν και βρέχει από το πρωί, η συναυλία θα γίνει κανονικά, αλλά σε κλειστό χώρο.|Although it has been raining since morning, the concert will go ahead, but indoors.|Is the concert cancelled?|No, it moves indoors.|κανονικά = as normal.
Το υπουργείο υπενθυμίζει ότι οι αιτήσεις για τις υποτροφίες κλείνουν στις δεκαπέντε Ιουνίου.|The ministry reminds applicants that scholarship applications close on the fifteenth of June.|What closes on 15 June?|Scholarship applications.|
Εμείς οι εθελοντές μαζευόμαστε κάθε δεύτερο Σάββατο και μοιράζουμε φαγητό σε ηλικιωμένους.|We volunteers meet every other Saturday and hand out food to elderly people.|How often do they meet?|Every other Saturday.|κάθε δεύτερο = every other.
Περισσότεροι τουρίστες επισκέφθηκαν το νησί φέτος, όμως ξόδεψαν λιγότερα χρήματα από πέρσι.|More tourists visited the island this year, but they spent less money than last year.|What fell compared with last year?|Spending.|
Η καινούρια εφαρμογή σας επιτρέπει να κλείνετε ραντεβού με τον γιατρό χωρίς να τηλεφωνείτε.|The new app lets you book doctor's appointments without phoning.|What is the advantage of the app?|Booking without phoning.|
Ο δρόμος προς το Τρόοδος θα παραμείνει κλειστός για τα φορτηγά μέχρι να καθαριστεί το χιόνι.|The road to Troodos will remain closed to lorries until the snow is cleared.|Who cannot use the road?|Lorries.|φορτηγό = lorry.
Κόψαμε το πλαστικό στο εστιατόριό μας και, προς έκπληξή μας, οι πελάτες το στήριξαν αμέσως.|We cut out plastic in our restaurant and, to our surprise, customers supported it straight away.|How did customers react?|They supported it.|προς έκπληξή μας = to our surprise.
Δεν θα έλεγα ότι μετανιώνω, αλλά αν ξεκινούσα σήμερα, θα σπούδαζα κάτι διαφορετικό.|I wouldn't say I regret it, but if I were starting today, I would study something different.|What would the speaker change?|What they studied.|μετανιώνω = to regret.
Η βιβλιοθήκη της περιοχής θα ανοίγει και τις Κυριακές, μετά από αίτημα των φοιτητών.|The local library will also open on Sundays, following a request from students.|Who asked for Sunday opening?|The students.|αίτημα = request.
Οι γιατροί συμβουλεύουν τους ηλικιωμένους να μένουν σε δροσερούς χώρους όσο διαρκεί ο καύσωνας.|Doctors advise elderly people to stay somewhere cool while the heatwave lasts.|Who is the advice for?|Elderly people.|καύσωνας = heatwave.
""")

listening(10, "Β1 Ακρόαση 10: Υπηρεσίες & Συζητήσεις (Services and Discussions)",
          "Two-person conversations at public services, work and home.",
          "Listen for what is missing, what is decided and who disagrees.",
          "dialogue", "Following longer two-person conversations", """
Ήρθα να υποβάλω την αίτησή μου. / Λείπει το πιστοποιητικό γέννησης. Πρέπει να είναι μεταφρασμένο.|I've come to submit my application. / The birth certificate is missing. It must be translated.|What is missing?|A translated birth certificate.|
Πότε θα έχω απάντηση για την άδεια διαμονής; / Συνήθως χρειάζονται τρεις μήνες, αλλά θα σας ειδοποιήσουμε.|When will I get an answer about the residence permit? / It usually takes three months, but we'll notify you.|How long does it usually take?|Three months.|
Μπορώ να πληρώσω το τέλος με κάρτα; / Ναι, ή και ηλεκτρονικά, μέσω της ιστοσελίδας.|Can I pay the fee by card? / Yes, or online through the website.|How can the fee be paid?|By card or online.|μέσω = through.
Σκέφτομαι να κάνω αίτηση για πολιτογράφηση. / Έχεις το πιστοποιητικό ελληνικών; / Όχι ακόμα, θα δώσω εξετάσεις τον Μάιο.|I'm thinking of applying for naturalisation. / Do you have the Greek certificate? / Not yet, I'm taking the exam in May.|What is the first speaker still missing?|The Greek language certificate.|δίνω εξετάσεις = sit an exam.
Γιατί θέλετε να αλλάξετε δουλειά; / Η τωρινή μου θέση είναι καλή, αλλά δεν έχει προοπτικές.|Why do you want to change jobs? / My current post is good, but it has no prospects.|Why does the candidate want to leave?|No prospects.|προοπτικές = prospects.
Θα μπορούσα να πάρω άδεια την επόμενη εβδομάδα; / Δύσκολα, έχουμε πολλή δουλειά. Τι θα λέγατε για τη μεθεπόμενη;|Could I take leave next week? / That's difficult, we're very busy. How about the week after?|What does the manager suggest?|Taking leave the week after next.|μεθεπόμενη = the one after next.
Ο θερμοσίφωνας χάλασε ξανά. / Λυπάμαι. Θα στείλω υδραυλικό σήμερα και θα πληρώσω εγώ.|The water heater has broken again. / I'm sorry. I'll send a plumber today and I'll pay.|Who will pay for the repair?|The landlord.|υδραυλικός = plumber.
Νομίζω ότι η τηλεργασία είναι ιδανική. / Διαφωνώ. Εγώ νιώθω απομονωμένος όταν δουλεύω από το σπίτι.|I think remote working is ideal. / I disagree. I feel isolated when I work from home.|Why does the second speaker disagree?|They feel isolated at home.|απομονωμένος = isolated.
Γιατρέ, μπορώ να ξαναρχίσω το τρέξιμο; / Καλύτερα να περιμένετε δύο εβδομάδες και να ξεκινήσετε με περπάτημα.|Doctor, can I start running again? / You'd better wait two weeks and start with walking.|What should the patient do first?|Wait two weeks, then walk.|
Πώς τα πάει ο γιος μου στο σχολείο; / Πολύ καλά στα μαθηματικά, όμως χρειάζεται βοήθεια στην ορθογραφία.|How is my son doing at school? / Very well in maths, but he needs help with spelling.|What does the child need help with?|Spelling.|
Θα ήθελα να επιστρέψω αυτό το πλυντήριο. / Έχετε την απόδειξη; / Την έχασα, αλλά πλήρωσα με κάρτα.|I'd like to return this washing machine. / Do you have the receipt? / I lost it, but I paid by card.|What proof can the customer offer?|The card payment.|
Θα πάμε με το αυτοκίνητο στη Λεμεσό; / Όχι, θα δυσκολευτούμε να παρκάρουμε. Ας πάρουμε το λεωφορείο.|Shall we drive to Limassol? / No, we'll struggle to park. Let's take the bus.|Why do they choose the bus?|Parking is difficult.|
Έμαθες ότι ο Αντρέας παραιτήθηκε; / Σοβαρά; Νόμιζα ότι είχε πάρει προαγωγή.|Did you hear Andreas resigned? / Really? I thought he had been promoted.|Why is the second speaker surprised?|They thought Andreas had been promoted.|προαγωγή = promotion.
Το σεμινάριο ακυρώθηκε. / Κρίμα, γιατί είχα ήδη πληρώσει. / Θα σας επιστρέψουμε τα χρήματα.|The seminar has been cancelled. / Pity, I had already paid. / We'll refund your money.|What will happen to the payment?|It will be refunded.|
Πρέπει να φέρω τα πρωτότυπα; / Ναι, και από ένα αντίγραφο. Τα πρωτότυπα θα σας τα δώσουμε πίσω.|Do I need to bring the originals? / Yes, plus one copy of each. We'll give you the originals back.|What should the applicant bring?|The originals and a copy of each.|πρωτότυπο = original.
Γιατί δεν ήρθες στη συνέλευση των κατοίκων; / Δούλευα. Τι αποφασίσατε; / Να ζητήσουμε από τον δήμο περισσότερα φώτα.|Why didn't you come to the residents' meeting? / I was working. What did you decide? / To ask the municipality for more lights.|What did residents decide?|To ask for more street lights.|συνέλευση = meeting, assembly.
Ψάχνω μαθήματα ελληνικών για το επίπεδο Β1. / Έχουμε τμήμα Δευτέρα και Τετάρτη, από τις έξι ως τις οχτώ.|I'm looking for B1 Greek lessons. / We have a class Monday and Wednesday, from six to eight.|How many hours a week is the class?|Four.|τμήμα = class group.
Αν μου το είχες πει νωρίτερα, θα σε είχα βοηθήσει. / Το ξέρω, αλλά δεν ήθελα να σε ενοχλήσω.|If you had told me earlier, I would have helped you. / I know, but I didn't want to bother you.|Why didn't the second speaker ask for help?|They didn't want to be a bother.|ενοχλώ = to bother.
Η αίτησή σας εγκρίθηκε. Θα λάβετε επιστολή για την ορκωμοσία. / Επιτέλους! Περίμενα τόσο καιρό.|Your application has been approved. You will receive a letter about the oath ceremony. / At last! I've waited so long.|What happens next?|A letter about the oath ceremony.|ορκωμοσία = swearing-in.
Πόσο καιρό μένετε στην Κύπρο; / Σχεδόν εννιά χρόνια. Τα παιδιά μου γεννήθηκαν εδώ.|How long have you lived in Cyprus? / Almost nine years. My children were born here.|How long has the speaker lived in Cyprus?|Almost nine years.|
""")

if __name__ == "__main__":
    build(UNITS)
