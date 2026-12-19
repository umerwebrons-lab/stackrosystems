/** Examples of processes Stackro can automate, by department. Illustrative, not client results. */
export const departments = [
  { name: "Sales", today: "Enquiries sit in a shared inbox until someone has time to reply.", system: "Each enquiry is read, matched to the CRM and answered with a next step. Unusual ones go to a person." },
  { name: "Finance", today: "Invoices are typed in by hand and checked against orders one at a time.", system: "Invoices are read and matched automatically. Finance sees only the ones that disagree." },
  { name: "Operations", today: "Orders are copied between a shop, a spreadsheet and a courier portal.", system: "One order updates stock, books the courier and tells the customer." },
  { name: "Customer support", today: "The same five questions take up most of the day.", system: "Routine questions are answered from live order data. Judgement calls reach the team with context attached." },
  { name: "People", today: "Every new starter means a checklist, nine emails and a forgotten login.", system: "One approval creates accounts, documents and first-week tasks." },
  { name: "Management", today: "Monday’s report takes until Wednesday to assemble.", system: "A dashboard reads from the source systems and writes the summary itself." },
];
