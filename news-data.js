// Add each new story once below. Use ISO dates (YYYY-MM-DD or YYYY-MM).
// For season-only issues, leave date null and set issue plus sortPeriod for archive placement.
// Optional projects tags connect stories to individual project pages.
const newsEntries = [
  {
    "id": "newsletters-28",
    "title": "Late Fall 2026 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "The Trust broke ground in Silver Lake Shores and poured the foundation for its new affordable home.",
    "url": "assets/documents/news/newsletters/late-fall-2026-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/20acc42e-f2e3-4064-a2a9-702f1b085255/Newsletter%2C%202026%20Late%20Fall%2C%20final%20(PDF).pdf",
    "issue": "Late Fall 2026",
    "image": {
      "src": "assets/photos/projects/silver-lake-foundation.jpeg",
      "alt": "New concrete foundation at the Silver Lake Shores building site",
      "credit": "Photo from the Sharon Housing Trust’s Silver Lake Shores project page."
    },
    "featured": true,
    "sortPeriod": "2026-11",
    "projects": [
      "silver-lake"
    ]
  },
  {
    "id": "newsletters-27",
    "title": "Fall 2026 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "An update on historic preservation review and additional funding for North Main Street.",
    "url": "assets/documents/news/newsletters/fall-2026-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/20acc42e-f2e3-4064-a2a9-702f1b085255/Newsletter%2C%202026%20Fall%20(PDF).pdf",
    "issue": "Fall 2026",
    "image": {
      "src": "assets/photos/projects/community-center-sunny-exterior.jpg",
      "alt": "Columned front porch of the former community center on North Main Street",
      "credit": "Photo from the Sharon Housing Trust’s North Main Street project page."
    },
    "sortPeriod": "2026-10"
  },
  {
    "id": "newsletters-29",
    "title": "Spring 2026 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "A financing update for the planned affordable home at Silver Lake Shores.",
    "url": "assets/documents/news/newsletters/spring-2026-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/20acc42e-f2e3-4064-a2a9-702f1b085255/Newsletter%2C%20Spring%202026%20(PDF).pdf",
    "issue": "Spring 2026",
    "sortPeriod": "2026-04"
  },
  {
    "id": "newsletters-35",
    "title": "Winter 2025–26 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "An update on rental renovations and the closing of the North Main Street grant.",
    "url": "assets/documents/news/newsletters/winter-2025-26-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Newsletter%2C%20Winter%202025-26%20(PDF).pdf",
    "issue": "Winter 2025–26",
    "sortPeriod": "2026-02"
  },
  {
    "id": "newsletters-31",
    "title": "Fall 2025 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "The Trust signed the lease for 99 North Main Street and broke ground on the campus project.",
    "url": "assets/documents/news/newsletters/fall-2025-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Newsletter%2C%20Fall%202025.pdf",
    "issue": "Fall 2025",
    "sortPeriod": "2025-10"
  },
  {
    "id": "newsletters-33",
    "title": "Summer 2025 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "The design for the Silver Lake Shores home was finalized.",
    "url": "assets/documents/news/newsletters/summer-2025-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Newsletter%2C%20Summer%202025%20(PDF).pdf",
    "issue": "Summer 2025",
    "sortPeriod": "2025-07"
  },
  {
    "id": "newsletters-32",
    "title": "Spring 2025 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "A look at the $2 million state award supporting the North Main Street campus.",
    "url": "assets/documents/news/newsletters/spring-2025-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Newsletter%2C%20Spring%202025%20(PDF).pdf",
    "issue": "Spring 2025",
    "sortPeriod": "2025-04"
  },
  {
    "id": "newsletters-34",
    "title": "Winter 2024–25 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "The Trust received a donated building lot in Silver Lake Shores.",
    "url": "assets/documents/news/newsletters/winter-2024-25-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Newsletter%2C%20Winter%202024-25%20(PDF).pdf",
    "issue": "Winter 2024–25",
    "sortPeriod": "2025-02"
  },
  {
    "id": "newsletters-30",
    "title": "Summer 2024 Newsletter",
    "date": null,
    "category": "newsletters",
    "description": "An early look at the North Main Street rental campus and plans for the former community center.",
    "url": "assets/documents/news/newsletters/summer-2024-newsletter.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Newsletter%20(Pages)%20v.5.pdf",
    "issue": "Summer 2024",
    "sortPeriod": "2024-07"
  },
  {
    "id": "press-37",
    "title": "$500,000 Grant Awarded for North Main Street",
    "date": "2026-09-18",
    "category": "press",
    "description": "The Connecticut Housing Finance Authority awarded funding for the North Main Street campus.",
    "url": "assets/documents/news/press/500-000-grant-awarded-for-north-main-street.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/20acc42e-f2e3-4064-a2a9-702f1b085255/Press%20Release%202026.09.18%20CHFA.pdf",
    "projects": [
      "rentals",
      "community-center"
    ]
  },
  {
    "id": "press-36",
    "title": "Financing for Silver Lake Shores House",
    "date": "2026-05-22",
    "category": "press",
    "description": "The Trust received construction financing and grant commitments totaling up to $420,000.",
    "url": "assets/documents/news/press/financing-for-silver-lake-shores-house.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/20acc42e-f2e3-4064-a2a9-702f1b085255/Press%20Release%202026.05%20Capital%20for%20Change%20final.pdf",
    "projects": [
      "silver-lake"
    ]
  },
  {
    "id": "press-39",
    "title": "$250,000 Grant from Low Road Foundation",
    "date": "2025-12-18",
    "category": "press",
    "description": "The five-year grant supports the North Main Street campus and future operations.",
    "url": "assets/documents/news/press/250-000-grant-from-low-road-foundation.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20December%2018%2C%202025%20(final).pdf",
    "projects": [
      "rentals",
      "community-center"
    ]
  },
  {
    "id": "press-40",
    "title": "Sharon Housing Trust Closes on Major State Grant",
    "date": "2025-12-08",
    "category": "press",
    "description": "The Trust closed on a $2 million state grant for improvements and expansion on North Main Street.",
    "url": "assets/documents/news/press/sharon-housing-trust-closes-on-major-state-grant.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20December%208%2C%202025.pdf",
    "projects": [
      "rentals",
      "community-center"
    ]
  },
  {
    "id": "press-46",
    "title": "Trust to Break Ground on New Project",
    "date": "2025-09-22",
    "category": "press",
    "description": "The Trust announced a September 29 ceremony for its North Main Street affordable housing campus.",
    "url": "assets/documents/news/press/trust-to-break-ground-on-new-project.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20September%2022%2C%202025.pdf"
  },
  {
    "id": "press-38",
    "title": "CT Doubles Grant to $2 Million",
    "date": "2025-04-28",
    "category": "press",
    "description": "A new state term sheet includes renovations to the existing rentals and conversion of the former community center.",
    "url": "assets/documents/news/press/ct-doubles-grant-to-2-million.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20April%2028%2C%202025.pdf"
  },
  {
    "id": "press-41",
    "title": "$1 Million Term Sheet with State of Connecticut",
    "date": "2025-01-24",
    "category": "press",
    "description": "The Trust signed a term sheet to refinance and improve 91, 93 and 95 North Main Street.",
    "url": "assets/documents/news/press/1-million-term-sheet-with-state-of-connecticut.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20Jan.%2024%2C%202025.pdf"
  },
  {
    "id": "press-42",
    "title": "Land Donated, Bridge Loan Repaid",
    "date": "2025-01-03",
    "category": "press",
    "description": "The Trust announced a donated building lot near Mudge Pond and repayment of a $100,000 bridge loan.",
    "url": "assets/documents/news/press/land-donated-bridge-loan-repaid.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20Jan.%203%2C%202025.pdf"
  },
  {
    "id": "press-45",
    "title": "$50,000 Matching Grant Matched",
    "date": "2024-09",
    "category": "press",
    "description": "Donations unlocked matching funds to repair and upgrade the Trust’s North Main Street properties.",
    "url": "assets/documents/news/press/50-000-matching-grant-matched.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20Sept.%202024.pdf"
  },
  {
    "id": "press-44",
    "title": "Option to Lease 99 North Main St.",
    "date": "2024-06",
    "category": "press",
    "description": "Sharon residents approved an option to lease the former community center for affordable housing.",
    "url": "assets/documents/news/press/option-to-lease-99-north-main-st.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20June%202024%2C%20as%20issued.pdf"
  },
  {
    "id": "press-43",
    "title": "$50,000 Matching Grant Awarded",
    "date": "2024-01",
    "category": "press",
    "description": "Low Road Foundation offered a matching grant for priority repairs at the three North Main Street rentals.",
    "url": "assets/documents/news/press/50-000-matching-grant-awarded.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20Release%20January%202024%20FOR%20MAILING.pdf"
  },
  {
    "id": "press-47",
    "title": "91, 93, 95 North Main St. Purchase",
    "date": "2023-07",
    "category": "press",
    "description": "Community financing helped the Trust acquire three buildings with six affordable apartments.",
    "url": "assets/documents/news/press/91-93-95-north-main-st-purchase.pdf",
    "publication": "Sharon Housing Trust",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%20release%20July%202023%20R2.pdf"
  },
  {
    "id": "media-50",
    "title": "Sharon Housing Trust breaks ground",
    "date": "2026-10-27",
    "category": "media",
    "description": "The Lakeville Journal covered the Silver Lake Shores groundbreaking near Mudge Pond.",
    "url": "https://lakevillejournal.com/sharon-housing-trust-breaks-ground",
    "publication": "The Lakeville Journal",
    "source": "https://img1.wsimg.com/blobby/go/20acc42e-f2e3-4064-a2a9-702f1b085255/Press%2C%20Lakeville%20Journal%2010_27_26%20page%201%20story.pdf",
    "projects": [
      "silver-lake"
    ]
  },
  {
    "id": "media-51",
    "title": "Sharon housing project gets $500K",
    "date": "2026-09-24",
    "category": "media",
    "description": "Coverage of state financing for the North Main Street affordable housing campus.",
    "url": "https://lakevillejournal.com/sharon-housing-project-gets-500k",
    "publication": "The Lakeville Journal",
    "source": "https://img1.wsimg.com/blobby/go/20acc42e-f2e3-4064-a2a9-702f1b085255/XPress%2C%20Lakeville%20Journal%209_24_26%20page%201%20story.pdf",
    "projects": [
      "rentals",
      "community-center"
    ]
  },
  {
    "id": "media-49",
    "title": "Low Road Foundation awards $250K to Sharon Housing Trust",
    "date": "2026-01-07",
    "category": "media",
    "description": "The article covers a multi-year award for the North Main Street campus.",
    "url": "https://lakevillejournal.com/low-road-foundation-awards-250k-to-sharon-housing-trust",
    "publication": "The Lakeville Journal",
    "source": "https://img1.wsimg.com/blobby/go/20acc42e-f2e3-4064-a2a9-702f1b085255/Low%20Road%20Foundation%20Gives%20%24250k.pdf"
  },
  {
    "id": "media-52",
    "title": "Sharon breaks ground on new affordable homes ahead of housing summit",
    "date": "2025-10-08",
    "category": "media",
    "description": "The article covers the former community center groundbreaking and the regional housing summit.",
    "url": "https://lakevillejournal.com/sharon-breaks-ground-on-new-affordable-homes-ahead-of-housing-summit",
    "publication": "The Lakeville Journal",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Press%2C%20Lakeville%20Journal%2010_8_25%20page%201%20story%20.pdf"
  },
  {
    "id": "media-54",
    "title": "Sharon eyes hall for housing units",
    "date": "2022-12-31",
    "category": "media",
    "description": "Early coverage of the proposal to convert Community Hall into affordable rental homes.",
    "url": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Sharon%20eyes%20hall%20for%20housing%20units%20_%20Republica.pdf",
    "publication": "Republican-American",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Sharon%20eyes%20hall%20for%20housing%20units%20_%20Republica.pdf",
    "clipping": true
  },
  {
    "id": "media-53",
    "title": "Sharon Community Center eyed as affordable housing",
    "date": "2022-12-21",
    "category": "media",
    "description": "The Trust shared preliminary ideas for four apartments at a Board of Selectmen meeting.",
    "url": "https://lakevillejournal.com/sharon/sharon-community-center-eyed-affordable-housing",
    "publication": "The Lakeville Journal",
    "source": "https://img1.wsimg.com/blobby/go/b4259b38-0f01-45aa-8acb-9aef3d3d818e/Sharon%20Community%20Center%20eyed%20as%20affordable%20hou.pdf"
  }
];
