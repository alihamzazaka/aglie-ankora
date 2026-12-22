// Documents a student may need. Steps refer to them by id, so each one is listed only once
// on the documents page, however many steps need it (PB-10).
const L = (it, de, en) => ({ it, de, en });

export const documents = {
  passport: L('Passaporto o carta d’identità validi', 'Gültiger Reisepass oder Personalausweis', 'Valid passport or ID card'),
  visa: L('Visto d’ingresso nel passaporto, se previsto', 'Einreisevisum im Reisepass, falls erforderlich', 'Entry visa in your passport, if required'),
  passportCopy: L('Copia completa del passaporto', 'Vollständige Kopie des Reisepasses', 'Full copy of your passport'),
  formAA48: L('Modulo AA4/8 compilato', 'Ausgefülltes Formular AA4/8', 'Completed form AA4/8'),
  taxCode: L('Codice fiscale', 'Steuernummer (codice fiscale)', 'Tax code (codice fiscale)'),
  ehic: L('Tessera europea di assicurazione malattia (TEAM)', 'Europäische Krankenversicherungskarte (EHIC)', 'European Health Insurance Card (EHIC)'),
  insurance: L('Certificato dell’assicurazione sanitaria', 'Bescheinigung der Krankenversicherung', 'Health insurance certificate'),
  housing: L('Contratto d’affitto o dichiarazione di ospitalità', 'Mietvertrag oder Unterkunftserklärung', 'Housing contract or hosting declaration'),
  kit: L('Kit postale (busta con striscia gialla)', 'Post-Kit (Umschlag mit gelbem Streifen)', 'Post office kit (envelope with a yellow stripe)'),
  stamp: L('Marca da bollo da 16 €', 'Stempelmarke zu 16 €', '€16 duty stamp (marca da bollo)'),
  enrolment: L('Conferma di iscrizione unibz', 'Immatrikulationsbestätigung der unibz', 'unibz enrolment confirmation'),
  receipt: L('Ricevuta dell’ufficio postale', 'Beleg des Postamts', 'Post office receipt'),
  photos: L('4 fototessere identiche, sfondo chiaro', '4 identische Passbilder, heller Hintergrund', '4 identical passport photos, light background'),
  permit: L('Permesso di soggiorno', 'Aufenthaltsgenehmigung', 'Residence permit'),
  presenceForm: L('Modulo di dichiarazione di presenza', 'Formular der Anwesenheitserklärung', 'Declaration of presence form'),
  studentCard: L('Student Card unibz', 'unibz Student Card', 'unibz Student Card'),
};
