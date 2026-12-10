// DRAFT – needs legal review. Text from the approved design canvas; "For the lawyer" notes are shown on the page until a lawyer signs off.
import type { LegalDoc } from "./types";

export const refundPolicy: LegalDoc = {
  "sections": [
    {
      "id": "summary",
      "title": "1. Summary",
      "blocks": [
        {
          "type": "p",
          "text": "Students and parents pay us nothing, so this policy is for teachers who buy coins. [Confirm site is free for students.]"
        },
        {
          "type": "table",
          "head": [
            "Situation",
            "What happens"
          ],
          "rows": [
            [
              "Payment failed but money was taken",
              "Full refund to the original method within [N] working days"
            ],
            [
              "Charged twice for one pack",
              "The extra charge is refunded within [N] working days"
            ],
            [
              "Unlocked an enquiry with a wrong or switched-off number",
              "Coins credited back after we check, if reported within [N] days of unlocking"
            ],
            [
              "Unlocked an enquiry that turned out to be spam or fake",
              "Coins credited back after we check"
            ],
            [
              "Student hired someone else",
              "No credit. Shared leads go to up to 5 teachers."
            ],
            [
              "Bought a pack and changed my mind, even if no coins were used",
              "No refund. Purchased coins are non-refundable, but they never expire."
            ],
            [
              "Account suspended for breaking the terms",
              "No refund"
            ]
          ]
        }
      ]
    },
    {
      "id": "coin-packs-and-gst",
      "title": "2. Coin packs and GST",
      "blocks": [
        {
          "type": "p",
          "text": "Purchased coins are non-refundable. Please choose a pack size you expect to use. Paid coins never expire, so nothing is lost by waiting."
        },
        {
          "type": "p",
          "text": "Prices are shown in rupees before you pay. You get a GST invoice by email and in Dashboard › Coins and payments."
        },
        {
          "type": "p",
          "text": "Option A – GST included: the pack price is the final price. The invoice shows the GST part inside it."
        },
        {
          "type": "p",
          "text": "Option B – GST added: the pack shows a base price, and GST at [GST %] is added at checkout before you pay."
        },
        {
          "type": "note",
          "text": "Keep one option after the CA confirms. Under consumer law, the total price including taxes should be visible before payment either way."
        }
      ]
    },
    {
      "id": "welcome-and-bonus-coins",
      "title": "3. Welcome and bonus coins",
      "blocks": [
        {
          "type": "p",
          "text": "The 500 welcome coins and any bonus or promotional coins are free. They cannot be refunded or exchanged for money."
        },
        {
          "type": "p",
          "text": "They expire {free_coin_days} days after they are added. Your dashboard shows the expiry date."
        },
        {
          "type": "p",
          "text": "When you unlock an enquiry, free coins are used first. Paid coins are used only after free coins run out."
        },
        {
          "type": "p",
          "text": "Coins credited back for a bad enquiry return as the same type that was spent."
        }
      ]
    },
    {
      "id": "reporting-a-bad-enquiry",
      "title": "4. Reporting a bad enquiry",
      "blocks": [
        {
          "type": "p",
          "text": "In Dashboard › Enquiries, open the unlocked enquiry and choose \"Report a problem\". Pick a reason and add a note."
        },
        {
          "type": "ul",
          "items": [
            "Number wrong or not reachable after [N] tries"
          ]
        },
        {
          "type": "p",
          "text": "Not a real requirement (spam, advertising, another tutor)"
        },
        {
          "type": "ul",
          "items": [
            "Details very different from what was shown before unlocking"
          ]
        },
        {
          "type": "p",
          "text": "We review reports within [N] working days. Approved reports get the coins back to your balance, not as money."
        }
      ]
    },
    {
      "id": "how-refunds-are-paid",
      "title": "5. How refunds are paid",
      "blocks": [
        {
          "type": "p",
          "text": "Money refunds go back to the card, UPI or bank account you paid from. Banks can take a few more days to show it."
        }
      ]
    },
    {
      "id": "expiry",
      "title": "6. Expiry",
      "blocks": [
        {
          "type": "p",
          "text": "Paid coins never expire. Free coins (welcome and bonus) expire {free_coin_days} days after they are added."
        },
        {
          "type": "note",
          "text": "Confirm the free-coin expiry is shown clearly at sign-up and in the dashboard, and how it fits consumer law."
        }
      ]
    },
    {
      "id": "closing-your-account",
      "title": "7. Closing your account",
      "blocks": [
        {
          "type": "p",
          "text": "If you delete your account, unused coins are lost. Purchased coins are non-refundable, so they are not paid back in money."
        }
      ]
    },
    {
      "id": "contact",
      "title": "8. Contact",
      "blocks": [
        {
          "type": "note",
          "text": "Check that a no-refund rule on purchased coins is enforceable under the Consumer Protection Act, 2019 and the E-Commerce Rules, 2020, and that it is shown clearly before payment."
        },
        {
          "type": "p",
          "text": "Write to support@example.com with your username (e.g. TO10482) and the payment reference. Grievance officer: [Name], grievance@example.com."
        },
        {
          "type": "note",
          "text": "The Consumer Protection (E-Commerce) Rules, 2020 require a grievance officer and timelines for acknowledging and resolving complaints. Confirm they apply to coin sales, and put the right timelines here."
        }
      ]
    }
  ],
  "title": "Refund and coins policy",
  "intro": "How coin purchases, refunds and coin credits work for teachers."
};
