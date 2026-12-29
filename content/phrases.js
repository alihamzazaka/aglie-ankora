// Phrases for the first weeks, in the two languages spoken at the counter. The meaning is shown in the student's language.
// Wording still needs a check by an Italian and a German native speaker.
const P = (it, de, en) => ({ it, de, en });
export const phraseGroups = [
  { id: 'office', name: P('In ufficio', 'Im Amt', 'At the office'), phrases: [
    P('Buongiorno, ho un appuntamento.', 'Guten Tag, ich habe einen Termin.', 'Good morning, I have an appointment.'),
    P('Vorrei chiedere il codice fiscale.', 'Ich möchte die Steuernummer beantragen.', 'I would like to apply for a tax code.'),
    P('Quali documenti servono?', 'Welche Unterlagen brauche ich?', 'Which documents do I need?'),
    P('Può scrivermelo, per favore?', 'Können Sie mir das bitte aufschreiben?', 'Could you write that down for me, please?'),
    P('Può parlare più lentamente?', 'Können Sie bitte langsamer sprechen?', 'Could you speak more slowly?'),
  ] },
  { id: 'post', name: P('Alla posta', 'Auf der Post', 'At the post office'), phrases: [
    P('Vorrei il kit per il permesso di soggiorno.', 'Ich möchte das Kit für die Aufenthaltsgenehmigung.', 'I would like the residence permit kit.'),
    P('Vorrei spedire questa busta.', 'Ich möchte diesen Umschlag abschicken.', 'I would like to send this envelope.'),
    P('Mi può dare la ricevuta?', 'Können Sie mir die Quittung geben?', 'Can you give me the receipt?'),
  ] },
  { id: 'home', name: P('Casa', 'Wohnen', 'Housing'), phrases: [
    P('La stanza è ancora libera?', 'Ist das Zimmer noch frei?', 'Is the room still available?'),
    P('Le spese sono incluse nell’affitto?', 'Sind die Nebenkosten in der Miete enthalten?', 'Are the bills included in the rent?'),
    P('Posso avere una copia del contratto?', 'Kann ich eine Kopie des Vertrags bekommen?', 'Can I have a copy of the contract?'),
  ] },
  { id: 'health', name: P('Salute', 'Gesundheit', 'Health'), phrases: [
    P('Non mi sento bene.', 'Mir geht es nicht gut.', 'I don’t feel well.'),
    P('Ho bisogno di un medico.', 'Ich brauche einen Arzt.', 'I need a doctor.'),
    P('Dov’è la farmacia più vicina?', 'Wo ist die nächste Apotheke?', 'Where is the nearest pharmacy?'),
  ] },
  { id: 'town', name: P('In città', 'In der Stadt', 'Around town'), phrases: [
    P('A che ora parte il prossimo autobus?', 'Wann fährt der nächste Bus?', 'What time does the next bus leave?'),
    P('Un caffè, per favore.', 'Einen Kaffee, bitte.', 'A coffee, please.'),
    P('Parla inglese?', 'Sprechen Sie Englisch?', 'Do you speak English?'),
  ] },
];
