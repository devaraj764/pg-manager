
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqItems = [
  {
    question: "How do I add a new tenant to my property?",
    answer: "To add a new tenant, navigate to the Tenants page and click on the 'Add Tenant' button. Fill in the required details in the form and submit. You can also assign them to a specific room from the same interface."
  },
  {
    question: "How can I generate monthly invoices for my tenants?",
    answer: "You can generate invoices by going to the Finances page and selecting 'Generate Invoices' from the top menu. You can choose to generate for all tenants or select specific ones. The system also supports automatic generation on a scheduled basis, which can be configured in Settings."
  },
  {
    question: "Can I track maintenance requests from tenants?",
    answer: "Yes, all maintenance requests can be tracked from the Maintenance page. You can view, assign, and update the status of each request. Tenants can submit these through their portal, or you can add them manually on their behalf."
  },
  {
    question: "How do I set up room amenities and pricing?",
    answer: "Room amenities and pricing can be configured from the Rooms page. Select a room and click 'Edit Details' to modify amenities, pricing, and other attributes. These changes will be reflected in tenant agreements and invoices automatically."
  },
  {
    question: "What payment methods are supported?",
    answer: "The system currently supports bank transfers, cash payments, and digital wallets. You can enable or disable these methods from the Settings page under 'Payment Options'. Each payment can be recorded and tracked in the system for accurate financial reporting."
  },
  {
    question: "How do I view occupancy reports?",
    answer: "Occupancy reports are available in the Dashboard under the 'Reports' section. You can view current occupancy rates, historical trends, and forecasts. These reports can be exported as CSV or PDF files for further analysis."
  },
  {
    question: "Can I customize tenant agreements?",
    answer: "Yes, tenant agreement templates can be customized in the Settings page under 'Agreement Templates'. You can modify the terms, add clauses, and set default durations. These templates will be used when creating new tenant profiles."
  },
  {
    question: "How do I reset my password?",
    answer: "To reset your password, click on the 'Forgot Password' link on the login page. Follow the instructions sent to your registered email address. If you're already logged in, you can change your password from the Settings page under 'Account Security'."
  }
];

const SupportFAQ = () => {
  return (
    <Card className="border shadow-sm">
      <CardHeader>
        <CardTitle>Frequently Asked Questions</CardTitle>
        <CardDescription>
          Find quick answers to common questions about using the platform
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
};

export default SupportFAQ;
