/** Sample processes for the live system. Every scenario shares one shape:
 *  trigger → understand → check → decide → (act alone | ask a person) → record. */
export type IconName = "mail" | "form" | "chat" | "read" | "search" | "branch" | "send" | "person" | "record";
export interface SysNode { title: string; where: string; icon: IconName }
export interface Run {
  subject: string;
  fields: [string, string][];
  auto: boolean;
  log: string[]; // one line per step on the path
  ask?: { question: string; yes: string; no: string; held: string };
}
export interface Scenario { id: string; tab: string; nodes: SysNode[]; runs: Run[] }

export const scenarios: Scenario[] = [
  {
    id: "invoices",
    tab: "Supplier invoices",
    nodes: [
      { title: "Invoice arrives", where: "Accounts inbox", icon: "mail" },
      { title: "Read the document", where: "AI extraction", icon: "read" },
      { title: "Match order", where: "Accounting", icon: "search" },
      { title: "Do they agree?", where: "Your rules", icon: "branch" },
      { title: "Schedule it", where: "Accounting", icon: "send" },
      { title: "Ask a person", where: "Finance approval", icon: "person" },
      { title: "File and notify", where: "Records", icon: "record" },
    ],
    runs: [
      {
        subject: "Invoice 4471 from Calder Paper", auto: true,
        fields: [["Supplier", "Calder Paper"], ["Amount", "$1,284.00"], ["Order", "PO-2093"], ["Due", "30 days"]],
        log: ["PDF received by email", "4 fields read from the document", "PO-2093 found for $1,284.00", "Amounts agree, inside tolerance", "Payment scheduled for the due date", "Filed against PO-2093"],
      },
      {
        subject: "Invoice 0982 from Marlow Freight", auto: false,
        fields: [["Supplier", "Marlow Freight"], ["Amount", "$3,910.00"], ["Order", "PO-2101"], ["Due", "14 days"]],
        log: ["PDF received by email", "4 fields read from the document", "PO-2101 found for $3,460.00", "$450.00 over the order, outside tolerance", "Sent to a person with both documents", "Decision recorded with the invoice"],
        ask: { question: "This invoice is $450.00 over its purchase order. Pay it?", yes: "Approve payment", no: "Query supplier", held: "Supplier asked to explain the difference" },
      },
    ],
  },
  {
    id: "enquiries",
    tab: "Sales enquiries",
    nodes: [
      { title: "Enquiry arrives", where: "Website form", icon: "form" },
      { title: "Understand the need", where: "AI classification", icon: "read" },
      { title: "Check history", where: "CRM", icon: "search" },
      { title: "Clear next step?", where: "Your rules", icon: "branch" },
      { title: "Offer a call", where: "Calendar, email", icon: "send" },
      { title: "Ask a person", where: "Sales lead", icon: "person" },
      { title: "Update the CRM", where: "Deal and tasks", icon: "record" },
    ],
    runs: [
      {
        subject: "Enquiry from Priya, Alder Clinics", auto: true,
        fields: [["Company", "Alder Clinics"], ["Need", "Booking system"], ["Size", "6 locations"], ["Timing", "This quarter"]],
        log: ["Form submitted on the website", "Need identified: booking system", "No existing deal, new contact", "Matches a service, timing is clear", "Three call times sent to Priya", "Deal created and assigned"],
      },
      {
        subject: "Enquiry from Tom, Westbrook Foods", auto: false,
        fields: [["Company", "Westbrook Foods"], ["Need", "ERP replacement"], ["Size", "240 staff"], ["Timing", "Not stated"]],
        log: ["Form submitted on the website", "Need identified: ERP replacement", "Past client, last project 2023", "Larger than usual, no fixed rule applies", "Sent to the sales lead with a summary", "Deal updated with the decision"],
        ask: { question: "A past client wants something larger than usual. Take the call?", yes: "Book the call", no: "Ask for detail", held: "Tom asked for scope before a call" },
      },
    ],
  },
  {
    id: "support",
    tab: "Customer support",
    nodes: [
      { title: "Message arrives", where: "Email, chat", icon: "chat" },
      { title: "Find the issue", where: "AI classification", icon: "read" },
      { title: "Look up the order", where: "Store, courier", icon: "search" },
      { title: "Covered by policy?", where: "Your rules", icon: "branch" },
      { title: "Resolve and reply", where: "Store, email", icon: "send" },
      { title: "Ask a person", where: "Support team", icon: "person" },
      { title: "Close the ticket", where: "Help desk", icon: "record" },
    ],
    runs: [
      {
        subject: "“Where is my order?” from Dana", auto: true,
        fields: [["Order", "#58210"], ["Issue", "Late delivery"], ["Status", "At local depot"], ["Value", "$64.00"]],
        log: ["Message received by chat", "Issue identified: late delivery", "Parcel is at the local depot", "Covered: send tracking and date", "Reply sent with tracking link", "Ticket closed, order tagged"],
      },
      {
        subject: "Refund request from Lewis", auto: false,
        fields: [["Order", "#57744"], ["Issue", "Refund, day 34"], ["Policy", "30 days"], ["Value", "$212.00"]],
        log: ["Message received by email", "Issue identified: refund request", "Delivered 34 days ago", "Four days outside the refund policy", "Sent to the team with order history", "Customer told, ticket closed"],
        ask: { question: "This refund is four days outside policy. Make an exception?", yes: "Refund $212.00", no: "Offer store credit", held: "Store credit offered to Lewis" },
      },
    ],
  },
];
