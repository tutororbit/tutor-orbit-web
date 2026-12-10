// DRAFT – needs legal review. Text from the approved design canvas; "For the lawyer" notes are shown on the page until a lawyer signs off.
import type { LegalDoc } from "./types";

export const privacyPolicy: LegalDoc = {
  "sections": [
    {
      "id": "who-we-are",
      "title": "1. Who we are",
      "blocks": [
        {
          "type": "p",
          "text": "Tutor Orbit (\"we\", \"us\") is run by [Registered business name], [registered address], India. We run a website that helps students and parents find tutors, and helps tutors find students."
        },
        {
          "type": "p",
          "text": "For the purposes of India's Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, we are the Data Fiduciary for the personal data described here."
        },
        {
          "type": "note",
          "text": "Confirm the legal entity, and whether we may also qualify as an intermediary under the IT Act, 2000 and IT Rules, 2021."
        }
      ]
    },
    {
      "id": "what-we-collect",
      "title": "2. What we collect",
      "blocks": [
        {
          "type": "h3",
          "text": "From students and parents"
        },
        {
          "type": "ul",
          "items": [
            "Name, mobile number and (optional) email",
            "Class or level, subject, board, mode, area and preferred time",
            "Anything you write in the message box",
            "A record that you verified your mobile with a one-time code"
          ]
        },
        {
          "type": "h3",
          "text": "From teachers"
        },
        {
          "type": "p",
          "text": "Name, mobile, email and password (stored only as a secure hash)"
        },
        {
          "type": "ul",
          "items": [
            "Profile details: subjects, classes, areas, experience, qualifications, fees, availability, bio and photo"
          ]
        },
        {
          "type": "p",
          "text": "Verification documents such as ID and certificates. These are seen only by our admin team and never shown publicly."
        },
        {
          "type": "p",
          "text": "Coin purchases and unlock history. Card or UPI details are handled by our payment partner, not stored by us."
        },
        {
          "type": "h3",
          "text": "From everyone"
        },
        {
          "type": "ul",
          "items": [
            "Device and log data: IP address, browser, pages visited and time",
            "Cookies needed to keep you logged in and to keep the site secure"
          ]
        },
        {
          "type": "p",
          "text": "[Analytics cookies, only if we use them and with your choice — confirm]"
        }
      ]
    },
    {
      "id": "why-we-use-it",
      "title": "3. Why we use it",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "To show teacher profiles and let students search them"
          ]
        },
        {
          "type": "p",
          "text": "To check each enquiry and send it to the teacher you chose and to matching teachers (see section 4)"
        },
        {
          "type": "ul",
          "items": [
            "To verify teachers before their profile is approved",
            "To process coin purchases and keep payment records",
            "To send one-time codes, enquiry alerts and account messages by SMS and email",
            "To prevent spam, fraud and misuse, and to keep the site secure",
            "To meet our legal obligations"
          ]
        },
        {
          "type": "p",
          "text": "We do not sell your personal data."
        },
        {
          "type": "note",
          "text": "Map each purpose to consent or a \"legitimate use\" under section 7 of the DPDP Act. Draft the itemised notice the Rules require at the point of collection."
        }
      ]
    },
    {
      "id": "how-enquiries-are-shared",
      "title": "4. How enquiries are shared",
      "blocks": [
        {
          "type": "p",
          "text": "When you send an enquiry or post a requirement, our team checks it first. We then share it with the teacher you chose (if any) and with other teachers whose subjects, classes and areas match."
        },
        {
          "type": "p",
          "text": "Teachers first see only the class, subject, area, mode and your message. They do not see your name or number."
        },
        {
          "type": "p",
          "text": "A teacher sees your name and mobile only after they \"unlock\" the enquiry."
        },
        {
          "type": "p",
          "text": "At most 5 teachers can unlock one enquiry. After that, nobody else can."
        },
        {
          "type": "p",
          "text": "When you or a teacher marks the enquiry as hired, we close it and stop sharing it."
        },
        {
          "type": "p",
          "text": "You agree to this sharing when you tick the consent box on the enquiry form. You can ask us to stop sharing an open enquiry at any time."
        },
        {
          "type": "note",
          "text": "Confirm the consent wording on the enquiry form is \"free, specific, informed, unconditional and unambiguous\" as section 6 requires, and that a separate tick is not needed for sharing."
        }
      ]
    },
    {
      "id": "children",
      "title": "5. Children",
      "blocks": [
        {
          "type": "p",
          "text": "Many of our students are under 18. If the student is a child, a parent or guardian should send the enquiry and give consent."
        },
        {
          "type": "p",
          "text": "We do not knowingly let anyone under 18 register as a teacher."
        },
        {
          "type": "note",
          "text": "The DPDP Act requires verifiable parental consent before processing a child's data, with exemptions in the Rules for some educational purposes. Decide whether the enquiry form needs a \"I am the parent/guardian\" declaration, and whether the education exemption applies to us."
        }
      ]
    },
    {
      "id": "who-else-gets-your-data",
      "title": "6. Who else gets your data",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Teachers, as described in section 4"
          ]
        },
        {
          "type": "p",
          "text": "Service providers who work for us: hosting, SMS and email delivery, payment processing [names to be listed]"
        },
        {
          "type": "ul",
          "items": [
            "Government or law enforcement, when the law requires it"
          ]
        },
        {
          "type": "p",
          "text": "Our providers may store data outside India. [Confirm locations and any restrictions notified by the Government.]"
        }
      ]
    },
    {
      "id": "how-long-we-keep-it",
      "title": "7. How long we keep it",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Enquiries: [N] months after they close",
            "Teacher profiles: while the account is active, and [N] days after deletion",
            "Verification documents: [N] days after approval or rejection"
          ]
        },
        {
          "type": "p",
          "text": "Payment and invoice records: as long as tax law requires [confirm period]"
        },
        {
          "type": "ul",
          "items": [
            "Logs: [N] days"
          ]
        },
        {
          "type": "note",
          "text": "The DPDP Rules set minimum log retention and erasure rules for some classes of Data Fiduciary. Confirm the periods that apply."
        }
      ]
    },
    {
      "id": "your-rights",
      "title": "8. Your rights",
      "blocks": [
        {
          "type": "p",
          "text": "You can ask us to:"
        },
        {
          "type": "ul",
          "items": [
            "Tell you what personal data we hold about you and how we use it",
            "Correct or update your data",
            "Erase your data, unless we must keep it by law"
          ]
        },
        {
          "type": "p",
          "text": "Withdraw consent. This does not affect anything already done before you withdrew."
        },
        {
          "type": "ul",
          "items": [
            "Nominate someone to exercise these rights if you die or become unable to"
          ]
        },
        {
          "type": "p",
          "text": "Teachers can do most of this in Dashboard › Account settings. Anyone can write to the grievance officer below. We will reply within [N] days."
        },
        {
          "type": "note",
          "text": "The Rules allow up to 90 days for some requests. Pick a shorter target if the team can meet it."
        }
      ]
    },
    {
      "id": "security",
      "title": "9. Security",
      "blocks": [
        {
          "type": "p",
          "text": "We use HTTPS, hashed passwords, access limits for our staff and regular backups. No system is perfectly secure. If a breach affects your data, we will tell you and the Data Protection Board of India as the law requires."
        }
      ]
    },
    {
      "id": "grievance-officer",
      "title": "10. Grievance officer",
      "blocks": [
        {
          "type": "p",
          "text": "[Name] [Designation] Email: grievance@example.com Address: [registered address]"
        },
        {
          "type": "p",
          "text": "If you are not satisfied with our reply, you can complain to the Data Protection Board of India."
        },
        {
          "type": "note",
          "text": "Confirm whether we need a Grievance Officer under the IT Rules, 2021 and/or the Consumer Protection (E-Commerce) Rules, 2020, and the response times each one sets."
        }
      ]
    },
    {
      "id": "changes-to-this-policy",
      "title": "11. Changes to this policy",
      "blocks": [
        {
          "type": "p",
          "text": "If we make a material change, we will update the date at the top and tell registered teachers by email before it applies."
        }
      ]
    }
  ],
  "title": "Privacy policy",
  "intro": "How Tutor Orbit collects, uses and shares personal data of students, parents and teachers."
};
