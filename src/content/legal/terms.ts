// DRAFT – needs legal review. Text from the approved design canvas; "For the lawyer" notes are shown on the page until a lawyer signs off.
import type { LegalDoc } from "./types";

export const termsOfUse: LegalDoc = {
  "sections": [
    {
      "id": "about-these-terms",
      "title": "1. About these terms",
      "blocks": [
        {
          "type": "p",
          "text": "These terms apply when you use tutororbit.example (the \"site\"), run by [Registered business name]. By using the site, you agree to them. If you don't agree, please don't use the site."
        }
      ]
    },
    {
      "id": "what-teacher-orbit-does",
      "title": "2. What Teacher Orbit does",
      "blocks": [
        {
          "type": "p",
          "text": "We are a listing platform. We help students and parents find tutors, and help tutors receive enquiries."
        },
        {
          "type": "p",
          "text": "We are not a tutor, coaching centre or employer."
        },
        {
          "type": "p",
          "text": "Teachers are independent. They set their own fees and decide whom to teach."
        },
        {
          "type": "p",
          "text": "We check teachers' mobile, email and documents before approval, but we cannot guarantee a teacher's quality, results or conduct."
        },
        {
          "type": "p",
          "text": "Lessons, fees and payments for classes are agreed directly between the student and the teacher."
        },
        {
          "type": "note",
          "text": "Confirm intermediary status and safe harbour under section 79 of the IT Act, and the due diligence that comes with it."
        }
      ]
    },
    {
      "id": "using-the-site-as-a-student-or-parent",
      "title": "3. Using the site as a student or parent",
      "blocks": [
        {
          "type": "p",
          "text": "You can search and send enquiries without an account."
        },
        {
          "type": "p",
          "text": "Give a real mobile number and true details about what you need."
        },
        {
          "type": "p",
          "text": "If the student is under 18, a parent or guardian should send the enquiry."
        },
        {
          "type": "p",
          "text": "Meet a new teacher for the first time with a parent or guardian present, or in a public place. Ask for a demo class."
        }
      ]
    },
    {
      "id": "teacher-accounts",
      "title": "4. Teacher accounts",
      "blocks": [
        {
          "type": "p",
          "text": "You must be 18 or older and legally able to work as a tutor in India."
        },
        {
          "type": "p",
          "text": "Your profile, qualifications and documents must be true and your own."
        },
        {
          "type": "p",
          "text": "Keep your password safe. You are responsible for activity on your account."
        },
        {
          "type": "p",
          "text": "Your username is assigned by us and cannot be changed."
        },
        {
          "type": "p",
          "text": "We may approve, reject, ask for changes, suspend or remove a profile, and we will tell you the reason."
        }
      ]
    },
    {
      "id": "rules-for-teachers-on-enquiries",
      "title": "5. Rules for teachers on enquiries",
      "blocks": [
        {
          "type": "p",
          "text": "Use a student's contact details only to discuss their tuition requirement."
        },
        {
          "type": "p",
          "text": "Do not share, sell or store student details outside Tutor Orbit for other uses."
        },
        {
          "type": "p",
          "text": "Do not contact a student after they say they are not interested."
        },
        {
          "type": "p",
          "text": "Mark an enquiry as hired only if the student actually hired you. We confirm this with the student by SMS."
        },
        {
          "type": "p",
          "text": "Breaking these rules can lead to suspension without a coin refund."
        }
      ]
    },
    {
      "id": "coins",
      "title": "6. Coins",
      "blocks": [
        {
          "type": "p",
          "text": "Coins let teachers unlock enquiries. They are not money, cannot be transferred and have no cash value."
        },
        {
          "type": "p",
          "text": "New teachers get 500 welcome coins once, after verifying mobile and email."
        },
        {
          "type": "p",
          "text": "Unlocking an enquiry sent to you costs [DIRECT] coins. Unlocking a matching lead costs [SHARED] coins."
        },
        {
          "type": "p",
          "text": "Coin pack prices are shown before you pay. [Option A: prices include GST. Option B: GST is added at checkout. Keep one after the CA confirms.]"
        },
        {
          "type": "p",
          "text": "Purchased coins are non-refundable. Failed or duplicate payments are refunded, and coins for fake or wrong-number enquiries are credited back, as set out in our Refund and coins policy."
        },
        {
          "type": "p",
          "text": "Paid coins never expire. Welcome and bonus coins are free and expire {free_coin_days} days after they are added."
        },
        {
          "type": "p",
          "text": "When you unlock, free coins are used first, then paid coins."
        }
      ]
    },
    {
      "id": "content-and-reviews",
      "title": "7. Content and reviews",
      "blocks": [
        {
          "type": "p",
          "text": "Teachers own their profile content and give us permission to show it on the site and in search results."
        },
        {
          "type": "p",
          "text": "Reviews can only be left by students who contacted the teacher through us. We may remove reviews that are fake, abusive or off-topic."
        },
        {
          "type": "p",
          "text": "Do not post anything unlawful, misleading, abusive, or that infringes someone else's rights."
        }
      ]
    },
    {
      "id": "things-you-must-not-do",
      "title": "8. Things you must not do",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Copy or scrape profiles or enquiries",
            "Create fake enquiries or fake teacher profiles",
            "Try to get around the 5-unlock limit or coin charges",
            "Upload malware or try to break the site's security"
          ]
        }
      ]
    },
    {
      "id": "limits-on-our-liability",
      "title": "9. Limits on our liability",
      "blocks": [
        {
          "type": "p",
          "text": "We provide the site \"as is\". To the extent the law allows, we are not liable for what happens between students and teachers, or for indirect losses. Our total liability to a teacher is limited to the amount they paid us in the [3] months before the claim."
        },
        {
          "type": "note",
          "text": "Check enforceability against consumers under the Consumer Protection Act, 2019."
        }
      ]
    },
    {
      "id": "suspension-and-closing-your-account",
      "title": "10. Suspension and closing your account",
      "blocks": [
        {
          "type": "p",
          "text": "You can delete your account at any time in Account settings. We may suspend or close an account that breaks these terms. Unused coins are lost when an account is closed. Purchased coins are non-refundable, except for failed or duplicate payments as set out in the refund policy."
        }
      ]
    },
    {
      "id": "law-and-disputes",
      "title": "11. Law and disputes",
      "blocks": [
        {
          "type": "p",
          "text": "These terms are governed by the laws of India. Courts at [City] have jurisdiction. Please contact us first; most issues get sorted out quickly."
        },
        {
          "type": "p",
          "text": "Grievance officer: [Name], grievance@example.com."
        }
      ]
    },
    {
      "id": "changes",
      "title": "12. Changes",
      "blocks": [
        {
          "type": "p",
          "text": "We may update these terms. We will change the date at the top and email registered teachers about material changes before they apply."
        }
      ]
    }
  ],
  "title": "Terms of use",
  "intro": "The rules for using Tutor Orbit as a student, parent or teacher."
};
