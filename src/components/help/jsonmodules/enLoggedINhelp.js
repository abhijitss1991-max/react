const loggedinhelppagejson = {
  stateId: "GA",
  languageId: "en",
  screenName: "LoggedInHelp",
  pageId: "11",
  id: 11,
  pageName: "LoggedInHelp page",
  config: {
    id: "42",
    align: "center",
    backgroundImage: {
      url: "/src/resources/images/white_tick.png",
      size: "",
      alt: "",
      position: ""
    }
  },
  content: {
    header: {
      config: {
        id: "43",
        align: "center",
        theme: "theme-background-light"
      },
      content: {
        logoDetails: {
          items: [
            {
              id: "4",
              url: "/src/resources/images/state_logo.png",
              altText: "State logo",
              title: "",
              textAlign: "center",
              href: "http://dhhs.ne.gov/Pages/default.aspx",
              target: "_blank"
            }
          ]
        },
        welcomeMessage: { text: "" },
        navigationDetails: {
          theme: "theme-background-light",
          textAlign: "right",
          items: [
            {
              id: "330",
              text: "ABOUT US",
              href: "http://dhhs.ne.gov/Pages/About-DHHS.aspx",
              highlight: false,
              target: "_blank"
            }
          ]
        },
        languageDetails: {
          textAlign: "right",
          defaultLang: { value: "en", title: "English" },
          options: [
            { value: "en", title: "English" },
            { value: "vi", title: "Ti\u1ebfng Vi\u1ec7t" },
            {
              value: "uk",
              title:
                "\u0410\u041d\u0413\u041b\u0406\u0419\u0421\u042c\u041a\u0410"
            },
            {
              value: "ru",
              title: "\u0440\u0443\u0441\u0441\u043a\u0438\u0439"
            },
            { value: "es", title: "ESPA\u00d1OLA" },
            { value: "pt", title: "Portugu\u00eas" },
            { value: "zh", title: "\u82f1\u8bed" }
          ]
        }
      }
    },
    footer: {
      config: {
        id: "52",
        align: "center",
        theme: "theme-background-dark-grey"
      },
      content: {
        mainContent: {
          textAlign: "left",
          headline: { text: "State Information" },
          text:
            "The department of Social and Family Services helps children and families succeed as adults and helps the elderly and disabled live with dignity and respect. Our goal is to promote healthier families and safer, more prosperous communities."
        },
        contactDetails: {
          textAlign: "right",
          items: [
            {
              id: "9100",
              text: "Chat with Us",
              iconDetails: { url: "/src/resources/images/chat_icon.png" },
              altText: "Chat with Us",
              title: "",
              href: "https://kog.chfs.ky.gov/public/contact/"
            },
            {
              id: "18",
              text: "Call Us",
              iconDetails: { url: "/src/resources/images/phone_icon.png" },
              altText: "Call Us",
              title: "",
              href: "https://kog.chfs.ky.gov/public/contact/"
            },
            {
              id: "20",
              text: "Email Us",
              iconDetails: { url: "/src/resources/images/email_icon.png" },
              altText: "Email Us",
              title: "",
              href: "https://kog.chfs.ky.gov/public/contact/"
            }
          ]
        },
        policyLinks: {
          textAlign: "center",
          items: [
            {
              id: "22",
              text: "Privacy Policy",
              href: "http://www.nebraska.gov/policies/",
              target: "_blank"
            },
            {
              id: "23",
              text: "Accessibility Policy",
              href: "http://www.nebraska.gov/policies/",
              target: "_blank"
            },
            {
              id: "24",
              text: "Non-discrimination Policy",
              href: "http://dhhs.ne.gov/Pages/Non-Discrimination-Notice.aspx",
              target: "_blank"
            }
          ]
        },
        copyright: {
          textAlign: "center",
          text: "&copy; 2012-2019. All Rights Reserved."
        }
      }
    },
    navbar: {
      config: {
        id: "",
        align: "center",
        theme: "theme-background-light"
      },
      content: {
        items: [
          {
            id: 55,
            text: "Help Landing page",
            type: "button",
            href: "/help",
            highlight: false,
            target: "_self"
          },
          {
            id: "",
            text: "Search",
            placeholder: "keyword search",
            type: "searchbar",
            highlight: false,
            target: "_self"
          },
          {
            id: 99,
            text: "Glossary",
            type: "button",
            href: "",
            highlight: false,
            target: "_self"
          },
          {
            id: "",
            text: "Site Map",
            type: "button",
            href: "",
            highlight: false,
            target: "_self"
          }
        ]
      }
    },
    banner: {
      config: {
        id: "58",
        align: "right",
        theme: "theme-background-dark",
        bannerImage: {
          alt: "banner image",
          title: "",
          url: "/src/resources/images/small_banner.jpg"
        },
        height: "short"
      },
      content: {
        headline: { text: "Welcome to Help" }
      }
    },
    Steps: [
      //landing page
      {
        stateId: "GA",
        languageId: "en",
        screenName: "LoggedInHelp",
        pageId: "11",
        id: 11,
        pageName: "LoggedInHelp page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        Tiles: {
          config: {
            id: "6",
            align: "center",
            theme: "theme-background-light",
            height: "short"
          },

          content: {
            items: [
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_4.jpg",
                  alt: "FIRST STEPS",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",

                id: 12,
                text: "FIRST STEPS",
                type: "card",
                href: "",
                highlight: false,
                target: "_self",
                VALUES: [
                  "LINK TO BENEFITS I ALREADY HAVE",
                  "ABOUT SCREENING",
                  "APPLYING FOR BENEFITS"
                ]
              },
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_6.jpg",
                  alt: "Help With Applying For Benefits",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 13,
                text: "HELP WITH APPLYING FOR BENEFITS",
                type: "card",
                href: "",
                highlight: false,
                target: "_self",
                VALUES: [
                  "ME AND MY HOUSEHOLD",
                  "INCOME",
                  "EDUCATION AND TRAINING",
                  "HEALTH INSURANCE INFORMATION",
                  "RESOURCES",
                  "ADDITIONAL INFORMATION",
                  "EXPENSES AND DEDUCTIONS",
                  "APPLICATION SUMMARY",
                  "SUBMIT APPLICATION",
                  "WHAT'S NEXT",
                  "VOTER REGISTRATION",
                  "SURVEY"
                ]
              },
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_2.jpg",
                  alt: "Help With Sending Documents To The State",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 13,
                text: "HELP WITH SENDING DOCUMENTS TO THE STATE",
                type: "card",
                href: "/",
                highlight: false,
                target: "_self",
                VALUES: [
                  "ABOUT SENDING DOCUMENTS",
                  "WHAT DOCUMENTS DOES THAT STATE NEED?",
                  "HOW TO SEND DOCUMENTS TO THE STATE"
                ]
              },
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_2.jpg",
                  alt: "Help With MY DASHBOARD",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 14,
                text: "HELP WITH MY DASHBOARD",
                type: "card",
                href: "/",
                highlight: false,
                target: "_self",
                VALUES: [
                  "ABOUT MY DASHBOARD",
                  "DASHBOARD TABS"
                ]
              },
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_2.jpg",
                  alt: "Help With Viewing Notification",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 15,
                text: "HELP WITH VIEWING NOTIFICATION",
                type: "card",
                href: "/",
                highlight: false,
                target: "_self",
                VALUES: [
                  "VIEWING NOTIFICATIONS FROM MY DASHBOARD",
                  "ABOUT MY INBOX",
                  "STATE ANNOUNCEMENTS"
                ]
              },{
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_2.jpg",
                  alt: "Help With Managing My Benefits",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 15,
                text: "HELP WITH MANAGING MY BENEFITS",
                type: "card",
                href: "/",
                highlight: false,
                target: "_self",
                VALUES: [
                  "WHAT DOES MANAGE MY BENEFITS MEAN ?"
                ]
              },
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_2.jpg",
                  alt: "Help With Reporting Changes",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 16,
                text: "HELP WITH REPORTING CHANGES",
                type: "card",
                href: "/",
                highlight: false,
                target: "_self",
                VALUES: [
                  "WHY DO I HAVE REPORT CHANGES?",
                  "WHAT CHANGES DO I NEED TO REPORT?",
                  "HOW DO I REPORT CHANGES?"
                ]
              },
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_2.jpg",
                  alt: "Help With Renewing Benefits",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 17,
                text: "HELP WITH RENEWING BENEFITS",
                type: "card",
                href: "/",
                highlight: false,
                target: "_self",
                VALUES: [
                  "WHAT DO I NEED TO KNOW ABOUT RENEWING MY BENEFITS?",
                  "HOW DO I RENEW MY BENEFITS USING PORTAL ?"
                ]
              },
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_2.jpg",
                  alt: "Managing My Account",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 18,
                text: "MANAGING MY ACCOUNT",
                type: "card",
                href: "/",
                highlight: false,
                target: "_self",
                VALUES: [
                  "MY ACCOUNT PROFILE"
                ]
              },
              {
                iconDetails: {
                  url:
                    "/src/resources/images/other_program_photo_placeholder_3.jpg",
                  alt: "Glossory",
                  title: "",
                  className: "tileCarousel-image"
                },
                theme: "theme-background-light",
                id: 19,
                text: "GLOSSARY",
                type: "card",
                href: "/help/glossory",
                highlight: false,
                target: "_self",
                VALUES: [
                  "A",
                  "B",
                  "C",
                  "D",
                  "E",
                  "F",
                  "G",
                  "H",
                  "I",
                  "J",
                  "K",
                  "L",
                  "M",
                  "N",
                  "O",
                  "P",
                  "Q",
                  "R",
                  "S",
                  "T",
                  "U",
                  "V",
                  "W",
                  "X",
                  "Y",
                  "Z"
                ]
              }
            ]
          }
        },
        headline: {
          text: " Consumer Portal - Help Landing page",
          welcome_message: "Welcome to Help Articles"
        }
      },
      //first step
      {
        stateId: "GA",
        languageId: "en",
        screenName: "First Steps",
        pageId: "12",
        id: 12,
        pageName: "First Steps page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH - FIRST STEPS - Help page",
          welcome_message: "Welcome to First Steps Articles"
        },
        accordions: [
          {
            name: "FirstSteps",
            id: "1",

            fields: [
              {
                name: "LINK TO BENEFITS I ALREADY HAVE",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Why should I link my benefits?",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "How do I link my benefits?",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What can I do after I link to my benefits?",
                    id: "1.1.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "ABOUT SCREENING",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.2",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Why should I screen for possible eligibility?",
                    id: "1.2.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "How does screening work?",
                    id: "1.2.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What do my results mean?",
                    id: "1.2.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "APPLYING FOR BENEFITS",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.3",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name:
                      "What programs can I apply for using the online application?",
                    id: "1.3.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name:
                      "Why should I use the online application to apply for benefits?",
                    id: "1.3.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Where on the portal can I start my application?",
                    id: "1.3.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      //with applying benefits
      {
        stateId: "GA",
        languageId: "en",
        screenName: "Help With Applying for Benefits",
        pageId: "13",
        id: 13,
        pageName: "Help With Applying for Benefits page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH - HELP WITH APPLYING FOR BENEFITS - Help page",
          welcome_message: "Welcome to Help With Applying for Benefits Articles"
        },
        accordions: [
          {
            name: "Help With Applying for Benefits",
            id: "1",

            fields: [
              {
                name: "ME AND MY HOUSEHOLD",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What information do I need to provide about Me and My Household?",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"You'll need to provide general information about you and your Household members such as names, Social Security Numbers, dates of birth, address, citizenship or immigration status, etc. \n • First you must provide information about yourself. You are considered Head of the Household. Information you will need to provide about yourself includes, demographics, Social Security and citizenship information, other miscellaneous information, and information about any assistance you are receiving with your application. \n • Next you must provide similar information about each member of your household. \n • After that, you must provide general information about your household. For example, if any member of the household is blind or disabled, or if any member is in foster care"
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Will any of the information in the section need to be verified?",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:[
                      {
                        text:"All the information you submit in your application will be verified by the state either through its electronic access to both federal and state databases or by requesting documents from you. You may need to submit copies of documents showing proof of your identity, for example, your driver's license, school ID, work ID, passport, or another document. You also may need to submit proof of your citizenship or alien status, for example, your birth certificate, passport, or Permanent Resident Card. You may also need to provide a copy of your Social Security Card if you have one. \n You can upload and send the State copies of any documents you may need to provide from the Dashboard Inbox - Upload Documents page. Documents you may need to provide to support the Me and My Household section of your application are listed below"
                      },
                      {
                        table:{
                          mainHeadline : "Document Types",
                          tablevalues: 
                          [
                            {
                              rowheader:"Social Security Number Verification",
                            },
                            {
                              rowheader:"Social Security Card",
                            },
                          ]
                        },
                      },
                      {
                        table:{
                          mainHeadline : "List of documents that can be submitted for U.S. Citizenship Verificationail",
                          tablevalues: 
                          [
                            {
                              rowheader:"U.S. Passport ",
                            },
                            {
                              rowheader:"Certificate of Naturalization (N-550/N-570)",
                            },
                            {
                              rowheader:"Certificate of Citizenship (N-560/N-561)",
                            },
                            {
                              rowheader:"State-issued enhanced driver's license (available in Michigan, New York, Vermont, and Washington)",
                            },
                            {
                              rowheader:"Tribal Enrollment Card",
                            },
                            {
                              rowheader:"Certificate of Degree of Indian Blood",
                            },
                            {
                              rowheader:"Tribal Census Document",
                            },
                            {
                              rowheader:"Documents on Tribal Letterhead signed by a Tribal Official",
                            },
                            {
                              rowheader:"U.S. Birth Certificate",
                            },
                            {
                              rowheader:"Consular Report of Birth Abroad (FS-240, CRBA)",
                            },
                            {
                              rowheader:"Certification of Report of Birth (DS-1350)",
                            },
                            {
                              rowheader:"Certification of Birth Abroad (FS-545)",
                            },
                            {
                              rowheader:"U.S. Citizen Identification Card (I-97 or the prior version I-179",
                            },
                            {
                              rowheader:"Northern Mariana Card (I-873)",
                            },
                            {
                              rowheader:"Final Adoption Decree showing the person's name and U.S. place of birth",
                            },
                            {
                              rowheader:"U.S. Civil Service Employment Record showing employment before June 1,1976",
                            },
                            {
                              rowheader:"Military record showing a U.S. place of birth",
                            },
                            {
                              rowheader:"U.S. medical record from a clinic, hospital, physician, midwife, or institution showing a U.S. place of birth",
                            },
                            {
                              rowheader:"U.S. life, health, or other insurance record showing U.S. place of birth",
                            },
                            {
                              rowheader:"Religious record showing U.S. place of birth recorded in the U.S.",
                            },
                            {
                              rowheader:"School record showing the child's name and U.S. place of birth",
                            },
                            {
                              rowheader:"Federal or State census record showing U.S. citizenship or U.S. place of birth",
                            },
                            {
                              rowheader:"Documentation of a foreign-born adopted child who received automatic U.S. citizenship (IR3 or IH3)",
                            },
                            {
                              rowheader:"Driver's License issued by a State or Territory or ID Card issued by the Federal,State, or local government",
                            },
                            {
                              rowheader:"U.S. Military ID Card or Draft Record or Military Dependent's Identification Card",
                            },
                            {
                              rowheader:"U.S. Coast Guard Merchant Mariner Card",
                            },
                            {
                              rowheader:"Voter Registration Card",
                            },
                            {
                              rowheader:"A clinic, doctor, hospital, or school record, including preschool or daycare records (for children under 19 years old)",
                            },
                          ]
                        },
                      },
                      {
                        table:
                        {
                          mainHeadline : "List of documents that can be submitted for Identity Verification.",
                          tablevalues: 
                          [
                            {
                              rowheader:"Driver's License issued by a State or Territory",
                            },
                            {
                              rowheader:"Driver's License issued by a Canadian government authority",
                            },
                            {
                              rowheader:"Identification Card issued by Federal, State, or local government",
                            },
                            {
                              rowheader:"Finding of Identity from a Federal or State government agency",
                            },
                            {
                              rowheader:"U.S. Military Card or Draft Record",
                            },
                            {
                              rowheader:"Military Dependent's Identification Card",
                            },
                            {
                              rowheader:"U.S. Coast Guard Merchant Mariner Card",
                            },
                            {
                              rowheader:"Voter's Registration Card",
                            },
                            {
                              rowheader:"Clinic, Doctor, Hospital, or School Record",
                            },
                            {
                              rowheader:"Native American Tribal documents",
                            },
                            {
                              rowheader:"School Identification Card",
                            },
                            {
                              rowheader:"Signed Affidavit of Citizenship",
                            },
                          ]
                        },

                      },
                      {
                        table:
                        {
                          mainHeadline : "List of documents that can be submitted for Immigration Status Verification",
                          tablevalues: 
                          [
                            {
                              rowheader:"Permanent Resident Card (\"Green Card\", I-551)",
                            },
                            {
                              rowheader:"Employment Authorization Card (EAD or I-766)",
                            },
                            {
                              rowheader:"Immigrant Visa (with Temporary I-551 language)",
                            },
                            {
                              rowheader:"Temporary I-551 Stamp (on Passport or I-94, I-94A)",
                            },
                            {
                              rowheader:"Arrival/Departure Record (I-94, I-94A)",
                            },
                            {
                              rowheader:"Arrival/Departure in Foreign Passport (I-94).",
                            },
                            {
                              rowheader:"Unexpired Foreign Passport",
                            },
                            {
                              rowheader:"Certificate of Eligibility for Nonimmigrant (F-1) Student Status (I-20)",
                            },
                            {
                              rowheader:"Certificate of Eligibility for Exchange Visitor (J-1) Status (DS2019)",
                            },
                            {
                              rowheader:"Country of Issuance Reentry Permit (I-327)",
                            },
                            {
                              rowheader:"Refugee Travel Document (I-571)",
                            },
                            {
                              rowheader:"Notice of Action (I-797)",
                            },
                            {
                              rowheader:"Document indicating a member of a Federally Recognized Indian Tribe or American Indian born in Canada.",
                            },
                            {
                              rowheader:"Certification from U.S. Department of Health and Human Services (HHS) Office of Refugee Resettlement (ORR)",
                            },
                            {
                              rowheader:"Office of Refugee Resettlement (ORR) Eligibility Letter (if under 18)",
                            },
                            {
                              rowheader:"Document indicating Withholding of Removal Administrative Order staying a removal order issued by the Department of Homeland Security (DHS)",
                            },
                            {
                              rowheader:"Documents showing that the applicant is a Cuban/Haitian entrant: \n • I-94 Arrival/Departure Card with a stamp showing parole into the U.S. on or after April 21, 1980 \n • An I-94 Arrival/Departure Card with a stamp showing parole at any time as a \"Cuban/Haitian Entrant (Status Pending)\" \n • CH6 adjustment code on the I-551 (\"Green Card\"). The I-551 may be expired. \n • A Cuban or Haitian Passport with a §212(d)(5) stamp dated after October 10, 1980.",
                            },
                            {
                              rowheader:"Documents showing proof of residency in American Samoa: \n • American Samoa Driver's License (current and expired with less than 2 years) \n • Evidence of employment in American Samoa \n • American Samoa Birth Certificate \n • U.S. Passport that states the place of birth as American Samoa (current and expired with less than 2 years). \n • American Samoa Voter ID (current and expired with less than 2 years). \n • Expired American Samoa Certificate of Identification (less than 2 years expiry). Any official document that demonstrates the traveler is a Resident of American Samoa",
                            },
                            {
                              rowheader:"Alien Registration Number (USCIS) or an I-94 Number",
                            }, 
                          ]
                        },
                        
                      },
                      {
                        table:
                        {
                          mainHeadline : "List of Documents for Proof of Residency",
                          tablevalues: 
                          [
                            {
                              rowheader:"Rental/Lease Agreement with signatures of the Owner/Landlord and the Tenant/Resident",
                            },
                            {
                              rowheader:"Deed/Title to Residential Real Property",
                            },
                            {
                              rowheader:"Mortgage Bill",
                            },
                            {
                              rowheader:"Home Utility Bill (including cellular phones) showing home address",
                            },
                            {
                              rowheader:"Medical Documents showing home address",
                            },
                            {
                              rowheader:"Employment Documents showing home address",
                            },
                            {
                              rowheader:"Insurance Document including Medical, Dental, Vision, Life, Home, Rental, and Vehicle",
                            },
                            {
                              rowheader:"Internal Revenue Service (IRS) or State Franchise Tax Board (FTB) Return",
                            },
                            {
                              rowheader:"State Vehicle/Vessel Certificate of Title or Registration",
                            },
                            {
                              rowheader:"Change of Address Confirmation from the U.S. Postal Service (Form CNL107)",
                            },
                            {
                              rowheader:"State-Issued Property Tax Bill or Statement",
                            },
                            {
                              rowheader:"Court Document that lists the applicant as a Resident of the State",
                            },
                            {
                              rowheader:"Letter on Letterhead from a homeless shelter, shelter for abused women, non profit entity, employer, faith-based organization, or government within the U.S. attesting that the Applicant is a Resident of the State",
                            },
                            {
                              rowheader:"Voter Registration Confirmation Letter or Postcard issued by the State's Secretary of State or a Local County Elections Officer",
                            },
                            {
                              rowheader:"Certificate of Eligibility for Exchange Visitor (J-1) Status",
                            },
                            {
                              rowheader:"Proof of Payment of Resident Tuition to a public institution of higher education",
                            },
                            {
                              rowheader:"Original copy of an approved Claim for Homeowners’ Property Tax Exemption Form filed with a local County Assessor",
                            }, 
                          ]
                        },
                        
                      },
                      {
                        table:
                        {
                          mainHeadline : "List of Documents for Proof of Relationship",
                          tablevalues: 
                          [
                            {
                              rowheader:"Birth Certificates",
                            },
                            {
                              rowheader:"Marriage Licenses",
                            },
                            {
                              rowheader:"Insurance Policies",
                            },
                            {
                              rowheader:"Wills",
                            },
                          ]
                        },
                      },
                      {
                        table:
                        {
                          mainHeadline : "List of Documents for Proof of Pregnancy",
                          tablevalues: 
                          [
                            {
                              rowheader:"Statement from licensed physician or medical personnel in a public health or outpatient clinic",
                            },
                          ]
                        },
                    },
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  //What if I am unable to verify Me & My Household Information?
                  {
                    name: "What if I am unable to verify Me & My Household Information?",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"If the State is unable to verify information provided in your application and if you are unable to provide supporting documentation when asked, the State will work with you to suggest other options for verifying the information in your application. This may cause a delay in your application processing."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  //Application Page: Head of the Household Information
                  {
                    name:"Application Page: Head of the Household Information",
                    id: "1.1.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  //Application Page: Social Security and Citizenship Information
                  {
                    name: "Application Page: Social Security and Citizenship Information",
                    id: "1.1.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  //Application Page: Expedited SNAP Application
                  {
                    name: "Application Page: Expedited SNAP Application",
                    id: "1.1.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  //Application Page: Head of the Household Other Information
                  {
                    name: "Application Page: Head of the Household Other Information",
                    id: "1.1.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  //Application Page: Assistance on an application; Agent Broker/Certified Appliaction Counselor/Authorized Representative Information
                  {
                    name: "Application Page: Assistance on an application; Agent Broker/Certified Appliaction Counselor/Authorized Representative Information",
                    id: "1.1.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  //Application Page: Household Member Information
                  {
                    name: "Application Page: Household Member Information",
                    id: "1.1.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  //Application Page: Household Member Questions
                  {
                    name: "Application Page: Household Member Questions",
                    id: "1.1.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "INCOME",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.2",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What information do I need to provide about my household's income?",
                    id: "1.2.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What income information will need to be verified?",
                    id: "1.2.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I am Unable to verify income information",
                    id: "1.2.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Income Information",
                    id: "1.2.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Employment Questions",
                    id: "1.2.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Employment Information",
                    id: "1.2.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Other Income Questions",
                    id: "1.2.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Other Income Information",
                    id: "1.2.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "EDUCATION AND TRAINING",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.3",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What information do I need to provide about my household's education and training?",
                    id: "1.3.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What education and training information  will need to be verified?",
                    id: "1.3.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I am Unable to verify education and training information",
                    id: "1.3.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Education and Training Questions",
                    id: "1.3.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Education and Training Information",
                    id: "1.3.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "HEALTH INSURANCE INFORMATION",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.4",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What information do I need to provide about health insurance household members may have?",
                    id: "1.4.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What health insurance information will need to be verified?",
                    id: "1.4.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I am Unable to verify health insurance information",
                    id: "1.4.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Can I apply for health benefits if a member of my household already has health coverage?",
                    id: "1.4.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Health Insurance Information Questions",
                    id: "1.4.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Health Insurance Details",
                    id: "1.4.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "RESOURCES",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.5",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What information do I need to provide about resources household members may have?",
                    id: "1.5.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What resources information will need to be verified?",
                    id: "1.5.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I am Unable to verify resources information",
                    id: "1.5.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Does having resources mean I can't get benefits",
                    id: "1.5.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Resources",
                    id: "1.5.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Resources Questions",
                    id: "1.5.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Resources Information",
                    id: "1.5.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "ADDITIONAL INFORMATION",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.6",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What do I need to answer in the additional information section of the application?",
                    id: "1.6.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details: 
                      [
                        {
                          text:"You will need to provide information about filing federal tax returns, and information about household members who have been out of the country for the last 30 days, have served or are serving in the Military, and information about other benefits household members may be receiving. You will also need to provide information about household members who are currently incarcerated or fleeing federal prosecution."
                        },
                      ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Does any additional information I provide need to be verified?",
                    id: "1.6.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details: 
                      [
                        {
                          text:"All the information you submit in your application will be verified by the state either through its electronic access to both federal and state databases or by requesting documents from you. You may need to submit copies of documents showing proof that a household member has been out of the country for the last 30 days, has or is serving in the Military, or is planning to file a federal tax return this year. You may also need to verify a household member’s incarceration, federal prosecution, termination of benefits, or if anyone in your household is receiving benefits from another state. \n You can upload and send the State copies of any documents you may need to provide from your Dashboard Inbox - Upload Documents page. \n Documents you may need to provide to support proof of additional information are listed below."
                        },
                        {
                          table:
                          {
                            mainHeadline : "Document Types",
                            mainHeadline: "Incarceration Details",
                            tablevalues: 
                            [
                              {
                                rowheader:"Proof of Incarceration form",
                              },
                              {
                                rowheader:"Certification of Incarceration Period",
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Fleeing from Federal Prosecution",
                            tablevalues: 
                            [
                              {
                                rowheader:"Court documents for federal prosecution",
                              },
                              {
                                rowheader:"Certified copy of the Judgment and Commitment Order or the equivalent state form.",
                              },
                              {
                                rowheader:"An affidavit from the Warden of the institution from which the person escaped",
                              },
                              {
                                rowheader:"An affidavit from the Marshal if the person failed to surrender after sentencing.",
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Stopped Benefits Details",
                            tablevalues: 
                            [
                              {
                                rowheader:"Benefits Termination Letter/Notice",
                              },
                              {
                                rowheader:"A letter with the disenrollment date",
                              },
                              {
                                rowheader:"A letter or Premium bill from your former insurance company",
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Benefits from other State Details",
                            tablevalues: 
                            [
                              {
                                rowheader:"Proof of Medical Coverage through another state",
                              },
                              {
                                rowheader:"Health/Medical Insurance Card of other State",
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Military Service Details",
                            tablevalues: 
                            [
                              {
                                rowheader:"DD Form 214, 215, 256",
                              },
                              {
                                rowheader:"NGB Form 22",
                              },
                              {
                                rowheader:"Military ID Card (active duty, National Guard, Reserves, IRR, or retiree)",
                              },
                              {
                                rowheader:"VA issued ID Card for Health Care",
                              },
                              {
                                rowheader:"Veterans ID Card (starting Nov. 2017)",
                              },
                              {
                                rowheader:"Veterans Designation on Drivers License or State Veterans ID Card Veterans Group Membership Card (VFW, American Legion, DAV, etc.)",
                              },
                              {
                                rowheader:"DD Form 214, 215, 256",
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Tax Filing Status",
                            tablevalues: 
                            [
                              {
                                rowheader:"Tax Return from Last Year",
                              },
                              {
                                rowheader:"Form 4506 or a \"Tax Return Transcript\"",
                              },
                            ]
                          }
                        },
                      ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I am Unable to verify additional information",
                    id: "1.6.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details: 
                      [
                        {
                          text:"If the State is unable to verify information provided in your application and if you are unable to provide supporting documentation when asked, the State will work with you to suggest other options for verifying the information in your application. This may cause a delay in your application processing."
                        },
                      ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Additional Information Questions",
                    id: "1.6.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details: 
                      [
                        {
                          table:
                          {
                            mainHeadline : "Application Page: Additional Information Questions",
                            tablevalues: [
                              {
                                rowheader:"Page-Specific Fields",
                                rowvalue:"Instructions and Explanations"
                              },
                              {
                                rowheader:"Application Walkthrough",
                                rowvalue:"Click this link to view a short video on how to complete the application."
                              },
                              {
                                rowheader:"Help - Additional Information",
                                rowvalue:"Click this link for instructions on how to complete this section of the application."
                              },
                              {
                                rowheader:"Additional Information - Questions",
                                rowvalue:"Answer the following questions so the state can determine your and your household members' eligibility"
                              },
                              {
                                rowheader:"Is anyone in your Household currently incarcerated?",
                                rowvalue:"Select YES if any member of your household is in prison.\n Select NO if no member of your household is in prison."
                              },
                              {
                                rowheader:"Select all members of your Household who are currently incarcerated.",
                                rowvalue:"If you answered YES to the previous question, you will need to select all the members who are in prison. \n  To select your household members click on the downward arrow below the member selection instruction line. This will display a list of all household members. Click all applicable member names"
                              },
                              {
                                rowheader:"Is anyone in your Household fleeing from federal prosecution?",
                                rowvalue:"Select YES if any member of your household is fleeing from federal prosecution.\n Select NO if no member of your household is fleeing from federal prosecution"
                              },
                              {
                                rowheader:"Select all members of your Household who are fleeing from federal prosecution.",
                                rowvalue:"If you answered YES to the previous question, you will need to select all the members who are fleeing from federal prosecution. \n To select your household members click on the downward arrow below the member selection instruction line. This will display a list of all household members. Click all applicable member names."
                              },
                              {
                                rowheader:"Has anyone in your Household had their benefits stopped due to program sanctions?",
                                rowvalue:"Select YES if any member of your household had their benefits stopped due to program sanctions. \n Select NO if no member of your household had their benefits stopped due to program sanctions."
                              },
                              {
                                rowheader:"Select all members of your Household whose benefits have been stopped.",
                                rowvalue:"If you answered YES to the previous question, you will need to select all the members who had their benefits stopped due to program sanctions.\n To select your household members click on the downward arrow below the member selection instruction line. This will display a list of all household members. Click all applicable member names."
                              },
                              {
                                rowheader:"Is anyone in your Household receiving benefits from another state?",
                                rowvalue:"Select YES if any member of your household is receiving benefits from another state. \n Select NO if no member of your household is receiving benefits from another state."
                              },
                              {
                                rowheader:"Select all members of your Household who are receiving benefits from another state.",
                                rowvalue:"If you answered YES to the previous question, you will need to select all the members who are receiving benefits from another state.\n To select your household members click on the downward arrow below the member selection instruction line. This will display a list of all household members. Click all applicable member names."
                              },
                              {
                                rowheader:"Has anyone in your Household been out of the country for the last 30 days?",
                                rowvalue:"Select YES if any member of your household has been out of the country for the last 30 days. \n Select NO if no member of your household has been out of the country for the last 30 days"
                              },
                              {
                                rowheader:"Select all the members of your Household who have been out of the country for the last 30 days.",
                                rowvalue:"If you answered YES to the previous question, you will need to select all the members who have been out of the country for the last 30 days. \n To select your household members click on the downward arrow below the member selection instruction line. This will display a list of all household members. Click all applicable member names."
                              },
                              {
                                rowheader:"Has anyone in your Household served in the Military, past or present?",
                                rowvalue:"Select YES if any member of your household has served in the Military, past or present. \n Select NO if no member of your household has served in the Military, past or present."
                              },
                              {
                                rowheader:"Select all members of your Household who have served in the Military.",
                                rowvalue:"If you answered YES to the previous question, you will need to select all the members who have served in the Military, past or present. \n To select your household members click on the downward arrow below the member selection instruction line. This will display a list of all household members. Click all applicable member names."
                              },
                              {
                                rowheader:"Does anyone in the Household plan to file a federal tax return this year?",
                                rowvalue:"Select YES if any member of your household plans to file a federal tax return this year. \n Select NO if no member of your household plans to file a federal tax return this year. "
                              },
                              {
                                rowheader:"Select all members of your Household who plan to file a federal tax return this year.",
                                rowvalue:"If you answered YES to the previous question, you will need to select all the members who plan to file a federal tax return this year. \n To select your household members click on the downward arrow below the member selection instruction line. This will display a list of all household members. Click all applicable member names"
                              },
                              {
                                rowheader:"SAVE AS DRAFT",
                                rowvalue:"If you need to leave the application before completing it, click this button to save all of the information provided so far"
                              },
                              {
                                rowheader:"BACK",
                                rowvalue:"Click the BACK button to return to the previous page.."
                              },
                              {
                                rowheader:"NEXT",
                                rowvalue:"Click the NEXT button to move to the next page of the application."
                              },
                              {
                                rowheader:"",
                                rowvalue:""
                              },
                            ]
                          }
                        },
                      ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Additional Information Details",
                    id: "1.6.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details: 
                      [
                        {
                          table:
                          {
                            mainHeadline : "Application Page: Additional Information Details",
                            tablevalues: [
                              {
                                rowheader:"Page-Specific Fields",
                                rowvalue:"Instructions and Explanations"
                              },
                              {
                                rowheader:"Application Walkthrough",
                                rowvalue:"Click this link to view a short video on how to complete the application"
                              },
                              {
                                rowheader:"Help - Additional Information",
                                rowvalue:"Click this link for instructions on how to complete this section of the application."
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Incarceration Details",
                            tablevalues: [
                              {
                                rowheader:"Start date of Incarceration",
                                rowvalue:"Enter the date you (or the member) was first taken into custody"
                              },
                              {
                                rowheader:"Expected release date",
                                rowvalue:"Enter the date you (or the member) is expected to be released from the custody"
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Fleeing from a federal prosecution.",
                            tablevalues: [
                              {
                                rowheader:"Date Household member started fleeing federal prosecution",
                                rowvalue:"Select the date when the household member started fleeing from federal prosecution using the calendar icon. \n 1. Select the year from the top left corner of the icon. \n 2. Use the left and right arrow keys to select the month. \n 3. Select the date, then click the OK button to add the date"
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Stopped Benefit Details",
                            tablevalues: [
                              {
                                rowheader:"Reason Benefits Stopped",
                                rowvalue:"Select the checkboxes to indicate why the benefits were stopped"
                              },
                              {
                                rowheader:"Date Benefits Stopped",
                                rowvalue:"Select the date when the benefits were stopped using the calendar icon. \n 1. Select the year from the top left corner of the icon. \n 2. Use the left and right arrow keys to select the month. \n 3. Select the date, then click the OK button to add the date"
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Benefits received from another state details",
                            tablevalues: [
                              {
                                rowheader:"Select Benefit Type ",
                                rowvalue:"Select the benefit type from the dropdown list."
                              },
                              {
                                rowheader:"Select State ",
                                rowvalue:"Select the other state from the dropdown list that you are receiving benefits from."
                              },
                              {
                                rowheader:"Select Benefit Status",
                                rowvalue:"Select the Benefit Status from the dropdown list if you are still receiving or no longer receiving benefits from other states."
                              },
                              {
                                rowheader:"Last month benefits received from this State.",
                                rowvalue:"Enter the dollar amount for the last month’s benefits received from the state."
                              },
                              {
                                rowheader:"ADD ANOTHER BENEFIT",
                                rowvalue:"You can click the ADD ANOTHER BENEFIT button if you need to add additional benefits."
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Details about member out of the country in the last 30 days",
                            tablevalues: [
                              {
                                rowheader:"Date left the United States of America",
                                rowvalue:"Select the date when the member left the United States using the calendar icon. \n 1. Select the year from the top left corner of the icon. \n 2. Use the left and right arrow keys to select the month. \n 3. Select the date, and then click the OK button to add the date."
                              },
                              {
                                rowheader:"Date returned to the United States of America",
                                rowvalue:"Select the date when the member came back to the United States using the calendar icon. \n 1. Select the year from the top left corner of the icon. \n 2. Use the left and right arrow keys to select the month. \n 3. Select the date, and then click the OK button to add the date."
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Military Service details",
                            tablevalues: [
                              {
                                rowheader:"Select Branch of Service",
                                rowvalue:"Select the branch of service from the dropdown list."
                              },
                              {
                                rowheader:"Enlisted Date",
                                rowvalue:"Select the date when you or anyone in your household were enrolled or enlisted in the service using the calendar icon. \n 1. Select the year from the top left corner of the icon. \n 2. Use the left and right arrow keys to select the month. \n 3. Select the date, and then click the OK button to add the date."
                              },
                              {
                                rowheader:"Discharge Date",
                                rowvalue:"Select the date when you or anyone in your household were discharged from the service using the calendar icon. \n 1. Select the year from the top left corner of the icon. \n 2. Use the left and right arrow keys to select the month. \n 3. Select the date, and then click the OK button to add the date"
                              },
                            ]
                          }
                        },
                        {
                          table:
                          {
                            mainHeadline : "Tax Filing Status",
                            tablevalues: [
                              {
                                rowheader:"What is your federal tax filing status?",
                                rowvalue:"Select your tax filing status from the dropdown list."
                              },
                              {
                                rowheader:"Was your federal tax filing status the same last year?",
                                rowvalue:"Select YES if your federal tax filing status was the same as last year. \n Select NO if your federal tax filing status was not the same as last year."
                              },
                              {
                                rowheader:"What was your federal tax filing status last year?",
                                rowvalue:"Select your last year's tax filing status from the dropdown list."
                              },
                              {
                                rowheader:"SAVE AS DRAFT",
                                rowvalue:"If you need to leave the application before completing it, click this button to save all of the information provided so far"
                              },
                              {
                                rowheader:"BACK",
                                rowvalue:"Click the BACK button to return to the previous page.."
                              },
                              {
                                rowheader:"NEXT",
                                rowvalue:"Click the NEXT button to move to the next page of the application"
                              },
                            ]
                          }
                        },
                      ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "EXPENSES AND DEDUCTIONS",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.7",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What information do I need to provide about expenses and deductions household members may have?",
                    id: "1.7.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What expenses and deductions information will need to be verified?",
                    id: "1.7.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I am Unable to verify my household's expenses and deductions?",
                    id: "1.7.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Expense Questions",
                    id: "1.7.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Deductions Questions",
                    id: "1.7.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Expenses Details",
                    id: "1.7.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Page: Deduction Details",
                    id: "1.7.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "APPLICATION SUMMARY",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.8",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What is the 'Application Summary'",
                    id: "1.8.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Do I nedd to provide information for the 'Application Summary'?",
                    id: "1.8.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I find a mistake in the 'Application Summary'?",
                    id: "1.8.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "SUBMIT APPLICATION",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.9",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What do I do in the 'Submit Application' section of the application?",
                    id: "1.9.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I find a mistake after I submit my application?",
                    id: "1.9.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "WHAT'S NEXT",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.10",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What do I do in the 'Whats Next' section of the application?",
                    id: "1.10.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "VOTER REGISTRATION",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.11",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Why am I being asked about voter registration?",
                    id: "1.11.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Do I have to register to vote to apply for benefits?",
                    id: "1.11.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I cannot register to vote?",
                    id: "1.11.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "SURVEY",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.12",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Why am I being asked to take a survey?",
                    id: "1.12.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Do I have to take a survey to apply for benefits?",
                    id: "1.12.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      //sending documents to state
      {
        stateId: "GA",
        languageId: "en",
        screenName: "Help with Sending Documents to the State",
        pageId: "14",
        id: 14,
        pageName: "Help with Sending Documents to the State page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH -  - Help page",
          welcome_message: "Help with Sending Documents to the State page"
        },
        accordions: [
          {
            name: "ManageAccount",
            id: "1",

            fields: [
              {
                name: "ABOUT SENDING DOCUMENTS",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Why do I need to send documents to the State?",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"You will need to send verification documents to the State if they cannot verify the information you provide on your application, using their online data verification sources. The State will verify the information provided on your application, including your address, employment status, income, resources, expenses, and educational information. The State needs to verify the information you provide to determine your eligibility for benefits. \n You can upload and send documents from Dashboard – Inbox - My Documents page."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Why should I use the Portal to send documents to the State?",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"Your account is a secure, free, and convenient way to send documents to the State. When you use the Dashboard Inbox to send documents, the State receives your documents immediatelyinstead of having to wait for them to arrive by mail. Your Inbox also stores a secure copy of your documents in one place in case you need to refer to them again."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "WHAT DOCUMENTS DOES THE STATE NEED?",
                isAccordion: true,
                isNotCollapsed: false,
                state: "inactive",
                id: "1.2",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What are the types of documents the State may need?",
                    id: "1.2.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Will the State always need me to send documents?",
                    id: "1.2.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "HOW TO SEND DOCUMENTS TO THE STATE",
                isAccordion: true,
                isNotCollapsed: false,
                state: "inactive",
                id: "1.3",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name:
                      "Preparing to send my documents",
                    id: "1.3.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"You can use Dashboard-Inbox page to upload documents that need to be sent to the State. Click on My Documents and then click on the SELECT DOCUMENTS TO UPLOAD button on the Upload and Submit Document tile. If you are using a mobile phone to upload documents, take pictures of the documents using phone's camera. If you are using a computer or tablet to upload documents, you will need electronic copies of the documents saved to the computer or tablet. \n Documents can be pictures, PDF or Word files. The Portal allows uploading the following file types: .AFP, .BMP, .DOC, .DOCX, .GIF, .JPG, .JPEG, .PDF, .PNG, .TIF, .TIFF, .TXT, .XLS, and .XLSX. \n Uploaded documents cannot be more than 5 MB in size. \n You can upload documents to your Dashboard after adding your household members to your application or after linking to your current benefits."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name:
                      "Uploading my documents",
                    id: "1.3.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"To upload documents, go to your Dashboard – Inbox page and click on My Documents and then click on the SELECT DOCUMENTS TO UPLOAD button on the Upload and Submit Document card. Select the documents to upload, then click the ADD TO LIST button. Click on Save and upload button and if your documents are uploaded successfully, you will receive a pop message \“Documents Uploaded successfully\”. Once uploaded, your documents are stored in the My Saved Documents library for 6 months."
                      },
                      {
                        table:
                        {
                          mainHeadline : "Upload Documents",
                          tablevalues: 
                          [
                            {
                              rowheader:"File",
                              rowvalue:"Click the BROWSE DOCUMENTS button (shown with a magnifying glass icon). The system will open a window where you can browse and find the document to upload. Click once to select the document, then click the OPEN button. The selected document's name will be shown under the File heading."
                            },
                            {
                              rowheader:"Person Name",
                              rowvalue:"Select the household member to whom the document belongs."
                            },
                            {
                              rowheader:"Document Type",
                              rowvalue:"Select the type of document from the dropdown list. \n The document types are listed in the following categories: \n  Documents that can be submitted for Income verification \n  Documents that can be submitted for U.S. Citizenship verification \n  Documents that can be submitted for Identity verification. \n  Documents that can be submitted for Immigration Status verification \n  Documents for Proof of Residency \n  Documents for Proof of Relationship \n  Documents for Proof of Pregnancy \n  Documents for Proof of Medical Expenses \n  Documents for Proof of Dependent Care \n  Documents for Proof of Resources \n  Documents for Proof of Property Owned \n  Documents for Proof of Trust Funds \n For example, if you have selected a copy of your driver’s license, select \“Driver's license issued by a State or Territory\” from the dropdown list labeled “List of documents that can be submitted for Identity verification”."
                            },
                            {
                              rowheader:"ADD TO LIST",
                              rowvalue:"Click the ADD TO LIST button. The document you selected is added to the list of documents that will be uploaded. You may see a message that the file is being scanned for viruses. \n After the document is added to the list, a new row becomes visible so that you can upload more documents. \n You can upload up to 10 documents at a time."
                            },
                            {
                              rowheader:"DELETE",
                              rowvalue:"If you clicked the ADD TO LIST button by mistake, you can click the DELETE button with an icon to cancel and continue. \n If you added a document by mistake, you can click the DELETE button with an icon to correct your mistake"
                            },
                            {
                              rowheader:"SAVE AND UPLOAD",
                              rowvalue:"Click the SELECT DOCUMENTS TO UPLOAD button in the Upload and Submit Documents card. Select the documents to upload, then click the ADD TO LIST button. The documents you selected will appear in the UPLOAD DOCUMENTS table. \n Click the SAVE AND UPLOAD button. The system uploads the documents from your PC, phone, or other device. \n If the documents upload successfully, they move from the UPLOAD DOCUMENTS table to the UPLOADED DOCUMENTS table, and are saved to your My Saved Documents library. \n If a document remains in the UPLOAD DOCUMENTS table it means that it did not upload successfully. This may be because the document is larger than 5 MB, it may not be stored correctly on your computer, or it may have failed  the virus scan. Delete the document from the UPLOAD DOCUMENTS table, then try resaving the document on your device and uploading it again."
                            },
                            {
                              rowheader:"Page Numbers",
                              rowvalue:"If there are more than 10 documents in My Saved Documents table, page numbers appear below the table in the following format: < 1 2 3 4 >. You can click on right/left arrows or on the page numbers to go to a particular page."
                            },
                          ]
                        }
                      },
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Sending my  documents",
                    id: "1.3.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"After you have uploaded documents to your Inbox, you can send the documents to the State. The UPLOADED DOCUMENTS table shows all the documents that are saved and ready to submit."
                      },
                      {
                        table:
                        {
                          mainHeadline : "Uploaded Documents",
                          tablevalues: 
                          [
                            {
                              rowheader:"Select Box",
                              rowvalue:"Select the document to send by clicking the checkbox next to the document name. Next, select the programs you want to send the document(s) to. You can select one or more programs to send the document to."
                            },
                            {
                              rowheader:"Document",
                              rowvalue:"This column shows the document name."
                            },
                            {
                              rowheader:"Program Name",
                              rowvalue:"This column shows the programs you selected to send documents to"
                            },
                            {
                              rowheader:"Person Name ",
                              rowvalue:"This column shows the member that this document is associated with."
                            },
                            {
                              rowheader:"Document Type",
                              rowvalue:"his column shows the type of document that was uploaded (image, PDF, etc.)."
                            },
                            {
                              rowheader:"Upload Date",
                              rowvalue:"This column shows the date that this document was uploaded to the Portal."
                            },
                            {
                              rowheader:"VIEW",
                              rowvalue:"You can click the VIEW button to download and view the document."
                            },
                            {
                              rowheader:"DELETE",
                              rowvalue:"If you added a document by mistake, you can click the DELETE button with an icon to correct your mistake. \n Note that you cannot \"undo\” this deletion. You will need to upload the document again if you need to send it to the State. "
                            },
                            {
                              rowheader:"SUBMIT DOCUMENTS",
                              rowvalue:"When you click the SUBMIT DOCUMENTS button, the documents you selected are sent to the State."
                            },
                            {
                              rowheader:"BACK TO MY DOCUMENTS",
                              rowvalue:"After you are done, click on the BACK TO MY DOCUMENTS button anytime to go back to MY DOCUMENTS page in the Portal account."
                            },
                            {
                              rowheader:"Page Numbers",
                              rowvalue:"If there are more than 10 documents in My Saved Documents table, page numbers appear below the table in the following format: < 1 2 3 4 >. You can click on right/ left arrows or on the page numbers to go to a particular page."
                            },
                          ]
                        }
                      },
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Resending Documents to the State",
                    id: "1.3.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"You can see all the documents you uploaded and sent to the State in your Inbox – My Saved Document Library. You can search your documents, view, and send them to the State again. Documents are stored here for 6 months after they have been uploaded. \n Click the Dashboard-Inbox tab, then click on My Documents and then on My Saved Documents to see the documents in your library. The My Saved Documents library will display all the saved documents. \n You can search for documents in your library by Person, Program, Document Type, the Upload Date, or the Sent to State Date. You can search for documents using multiple search criteria. Documents will be displayed based on the search criteria you entered. \n Only first 10 documents are shown. If there are more than 10 documents in My Saved Documents table, page numbers appear below the table in the following format: < 1 2 3 4 >. You can click on right/ left arrows or on the page numbers to go to a particular page. \n You can select which documents you want to resend to the State, and for which benefit program"
                      },
                      {
                        table:
                        {
                          mainHeadline : "My Saved Documents – Search Filters",
                          tablevalues: 
                          [
                            {
                              rowheader:"Person Name",
                              rowvalue:"Select the member from the dropdown list who is associated with the document you are searching for."
                            },
                            {
                              rowheader:"Program Name",
                              rowvalue:"Select the program from the dropdown list that is associated with the document you are searching for."
                            },
                            {
                              rowheader:"Document Type",
                              rowvalue:"Select the document type from the dropdown list that is associated with the document you are searching for."
                            },
                            {
                              rowheader:"Upload Date – From Date",
                              rowvalue:"You can search your library for documents by the date you uploaded the document. Think of this as the \"starting date\" for the date range you are searching. For example, if the document you are looking for was uploaded somewhere between the middle of May to the middle of June, you can enter \"May 15, 2019\" as the From Date in the Upload Date Range."
                            },
                            {
                              rowheader:"Upload Date – To Date",
                              rowvalue:"This field works along with the From Date field above. Think of this as the \"ending date\" for the date range you are searching. \n For example, if the document you are looking for was uploaded somewhere between the middle of May to the middle of June, you can enter \"June 15, 2019\" as the To Date in the Upload Date Range."
                            },
                            {
                              rowheader:"Sent Date – From Date",
                              rowvalue:"You can search your library for documents by the date range you sent the document to the State. Think of this field as the \"starting date\" for the date range you are searching. \n For example, if the document you are looking for was uploaded somewhere between the middle of May to the middle of June, you can enter \"May 15, 2019\" as the From Date in the Sent Date Range. "
                            },
                            {
                              rowheader:"Sent Date – To Date",
                              rowvalue:"This field works along with the From Date field above. Think of this field as the \"ending date\" for the date range you are searching. \n For example, if you sent the document you are looking for somewhere between the middle of May to the middle of June, you can enter \"June 15, 2019\" in the To Date Range."
                            },
                          ]
                        }
                      },
                      {
                        text:"The My Saved Documents table displays all the documents it finds based on your search criteria. You can select these documents as needed and send them again to the State."
                      },
                      {
                        table:
                        {
                          mainHeadline : "My Saved Documents",
                          tablevalues: 
                          [
                            {
                              rowheader:"Select Box",
                              rowvalue:"Select the document to send by clicking the checkbox next to the document name. When you click the checkbox, the system will ask you to select the programs you want to resend the document to. You can select one or more programs to send the document to"
                            },
                            {
                              rowheader:"Document",
                              rowvalue:"This column shows the document name."
                            },
                            {
                              rowheader:"Person Name",
                              rowvalue:"This column shows the member that this document is associated with."
                            },
                            {
                              rowheader:"Program Name",
                              rowvalue:"This column shows the programs you selected to send the document to."
                            },
                            {
                              rowheader:"Document Type",
                              rowvalue:"This column shows the type of document."
                            },
                            {
                              rowheader:"Upload Date",
                              rowvalue:"This column shows the date that this document was uploaded to the Portal."
                            },
                            {
                              rowheader:"Sent Date",
                              rowvalue:"This column shows the date that this document was sent to the State."
                            },
                            {
                              rowheader:"VIEW",
                              rowvalue:"You can click the VIEW button to download and view the document."
                            },
                            {
                              rowheader:"DELETE",
                              rowvalue:"If you added a document by mistake, you can click the DELETE button with an icon to correct your mistake.. Note that you cannot \"undo\” this deletion. You will need to upload the document again if you need to send it to the State."
                            },
                            {
                              rowheader:"Page Numbers",
                              rowvalue:"If there are more than 10 documents in My Saved Documents table, page numbers appear below the table in the following format: < 1 2 3 4 >. You can click on right/ left arrows or on the page numbers to go to a particular page."
                            },
                            {
                              rowheader:"SUBMIT DOCUMENTS",
                              rowvalue:"When you click the SUBMIT DOCUMENTS button, the documents you selected are sent to the State."
                            },
                            {
                              rowheader:"BACK TO MY DOCUMENTS",
                              rowvalue:"After you are done, click the BACK TO MY DOCUMENTS button to go back to the MY DOCUMENTS page in your Portal account."
                            },
                          ]
                        }
                      },
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What If I don't have a document the State needs?",
                    id: "1.3.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"If you are unable to provide supporting documentation when asked, the State will work with you to suggest other options for verifying the information in your application. This may cause a delay in your application processing."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
          ] 
      },
      //help dashboard
      {
        stateId: "GA",
        languageId: "en",
        screenName: "HELP WITH MY DASHBOARD",
        pageId: "14",
        id: 14,
        pageName: "HELP WITH MY DASHBOARD page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH -  - Help page",
          welcome_message: "HELP WITH MY DASHBOARD page"
        },
        accordions: [
          {
            name: "aboutMyDashboard",
            id: "1",

            fields: [
              {
                name: "ABOUT MY DASHBOARD",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What is My Dashboard?",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What can I do from my Dashboard?",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "DASHBOARD TABS",
                isAccordion: true,
                isNotCollapsed: false,
                state: "inactive",
                id: "1.2",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Home",
                    id: "1.2.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "My-Benefits",
                    id: "1.2.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Report Change",
                    id: "1.2.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Inbox",
                    id: "1.2.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
          ] 
      },
      //viewing notification
      {
        stateId: "GA",
        languageId: "en",
        screenName: "HELP WITH VIEWING NOTIFICATIONS",
        pageId: "14",
        id: 14,
        pageName: "HELP WITH VIEWING NOTIFICATIONS page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH -  - Help page",
          welcome_message: "HELP WITH VIEWING NOTIFICATIONS page"
        },
        accordions: [
          {
            name: "viewNotifcation",
            id: "1",

            fields: [
              {
                name: "VIEWING NOTIFICATIONS FROM MY DASHBOARD",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What types of notifications are on my Dashboard?",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"There  are  three  types  of  Notifications  you  may  receive:  Inbox  Emails,  Renewal  Notifications, and  Appointment  Reminders.  You  can  view  your  messages,  pending  renewals,  and  upcoming appointments in your Inbox. The Notifications Card in your Dashboard –Homepage shows you the count of unread emails, pending renewals, and any upcoming appointments you may have by displaying a number in bold under each heading in the Card. "
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Why should I view notifications from my Dashboard?",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"Notifications  will alertyou  whenever there  is activity in  your  accountthat  requires  your attention.  For  example,  if the  State requires  additional  documentation  to  determine  your eligibility,they willsend you an email thatwill appear in theNotifications section of your Inbox.Do not ignore notifications sent by the State. Not responding to notifications may affectyour benefits."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "How do I access Notifications from my Dashboard?",
                    id: "1.1.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"To view notifications from your Dashboard, log into your Portal account or click the HOMElink to  go  to  your Dashboardpage.  Click  the Hometab  on  theDashboardpage.  The Notifications Cardappears  below  the  Pending  Applications,  Changes,  and  Renewals  table.  Click  any  of  the View Detailslinks in the Notifications Cardto be taken to your Inbox Notificationspage.  You can   also   click   on   the   Inbox   tab   directly   from   the Dashboardhome   page   to   view   the notifications."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "ABOUT MY INBOX",
                isAccordion: true,
                isNotCollapsed: false,
                state: "inactive",
                id: "1.2",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What is My Inbox?",
                    id: "1.2.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"Your  Inbox  is  where  youwill receive  notifications  from  the  State  about  pending  renewals, requests  for  additional  documentation,  appointment  notices,  changes  to  your  benefits,  and other importantinformation about  yourbenefits  and  Portal  account.  If  you  need  to  find  a specific  notification,  you  can  search  notifications  by Sender,  Subject,  and  the  To  and  From Received Dates. \n You can also use your Inbox to upload documents that need to be sent to the State. \n If  you  want  to  learn  more,  go  to Help Sections->Help with  Viewing Notifications->How  to Send Documents to the State."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "How do I Access my Inbox?",
                    id: "1.2.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"To  access  your  inbox,  log  into  your  Portal  account  or  click  the HOMElink  at  the  top  of  the screen  to  go  to  your Dashboard.On  the Dashboard –Home page,  click  on  the Inboxtab.  On this page you will see the Notifications tab and the My Documentstab. \n The Notificationstab has a table with a row for each notification or email.  The columns show the Sender, the Subject, the Date the email was received, and if the email has any attachments. You  can  click  anywhere  on  the  row  to  view  or  print  the  notification.  If  the  email  has attachments,  they  will  be  shown  next  to  a  paper  clip  icon.  Click  on  the  icon  to  view,  print,  or save the attachment."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "How does information get to my Inbox?",
                    id: "1.2.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"The  State  sends  notices to  your  Inbox.  The  notification  received  may  contain  information related   to   changes   made   to   your   benefits,   program   type,   any   upcoming   appointments, renewals,  and/or  requests  for  additional  documents. Do  not  ignore  notifications sent  by  the State. Not responding to notifications may affect your benefits."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Why do I need to check my Inbox?",
                    id: "1.2.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"In  order  to  receive  uninterrupted  benefits,  you  must  check  your  Inbox  to  make  sure  you respond to notifications in a timely manner. Unread messages in your Inbox will be displayed in a bold font. The State may send you notifications related to the changes made to your benefits, program type, any upcoming appointments, renewals, and/or request for additional documents. \n Some  of  the  emails  you  receivemay  be  time-sensitive  and  require  a  reply  within  a  certain amount of time. Do not ignore notifications sent by the State. Not responding to notifications may delay or deny your benefits."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Should I delete mail from my Inbox?",
                    id: "1.2.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"You  may  delete  email  from  your  Inbox  if  you  are  certain that  you  no  longer  need  it.  After  an email  is  deleted  from  your  Inbox,  it  cannot  be  recovered,  so  make  sure  you  do  not  need  the email again before you delete it. Emails that have been read will be automatically deleted from your Inbox after six months. "
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "STATE ANNOUNCEMENTS",
                isAccordion: true,
                isNotCollapsed: false,
                state: "inactive",
                id: "1.3",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name:
                      "Why do I need to review State Announcements?",
                    id: "1.3.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"State  announcements provide  important  information  you  may  need  to know  to help  manage your benefits. For example, announcements may inform youwhen the open enrollment period begins for healthcare oraboutnew SNAP initiatives. \n State  announcements are visibleto  everyone.If  you  want  to  see  noticesthat  weresent specifically to you, go to yourDashboard –Inbox –Notificationspage."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name:
                      "How do I access State announcements?",
                    id: "1.3.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"General State announcements and messages can be viewed on the Portal Home page whenyou are  not  logged  in.  The  announcements  will  be scrolling  on  the  top  of  the  Home  page.The announcement will stop scrolling if you hover your cursor over the banner. \n You  can  also view State announcements from theAnnouncementstile onyour Consumer Dashboard home page.Click ontheView Announcementslink to viewannouncements. \n Afteryou aredone reading the announcements, you can clickonBACK TO MY DASHBOARDto returnto your Dashboard. \n State announcements are visible to everyone. If you want to see notices that were sent specifically to you, go to your Dashboard – Inbox – Notificationspage."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I have a question about an announcement?",
                    id: "1.3.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"If  you  have  a  question  about  a  State  Announcement,  contact  your  local  State  agency  for assistance. Links to your State's agencies are available at the bottom of each page in the Footer section."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
        ] 
      },
      //managing my benefits
      {
        stateId: "GA",
        languageId: "en",
        screenName: "HELP WITH MANAGING MY BENEFITS",
        pageId: "14",
        id: 14,
        pageName: "HELP WITH MANAGING MY BENEFITS page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH -  - Help page",
          welcome_message: "HELP WITH MANAGING MY BENEFITS page"
        },
        accordions: [
          {
            name: "manageMyBenefits",
            id: "1",

            fields: [
              {
                name: "WHAT DOES MANAGE MY BENEFITS MEAN?",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Linking to benefits I already have",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Renewing benefits I  already have",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Reviewing my benefit history",
                    id: "1.1.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Reporting changes",
                    id: "1.1.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Submitting documentation",
                    id: "1.1.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Applying for more benefits",
                    id: "1.1.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
          ] 
      },
      //Report Changes
      {
        stateId: "GA",
        languageId: "en",
        screenName: "HELP WITH REPORTING CHANGES",
        pageId: "14",
        id: 14,
        pageName: "HELP WITH REPORTING CHANGES page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH -  - Help page",
          welcome_message: "HELP WITH REPORTING CHANGES page"
        },
        accordions: [
          {
            name: "reportChanges",
            id: "1",

            fields: [
              {
                name: "WHY DO I HAVE TO REPORT CHANGES?",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Keeping my information up to date",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"Because your benefits are determined based on the information you provide, keeping your information updated will ensure you receive the benefits you are eligible for. \n For a full list of changes that need to be reported, refer to the table below. You can easily report these kinds of changes through your Dashboard. For a full list of the changes that need to be reported, refer to the below table."
                      },  
                      {
                        table:
                        {
                          mainHeadline : "List of the changes",
                          tablevalues: 
                          [
                            {
                              rowheader:"Add or remove a household member",
                            },
                            {
                              rowheader:"Change address, phone number or email address for Head of Household",
                            },
                            {
                              rowheader:"Change address for other household member",
                            },
                            {
                              rowheader:"Change Authorized Representative",
                            },
                            {
                              rowheader:"Add/Delete Authorized Representative",
                            },
                            {
                              rowheader:"Change in AI / AN status",
                            },
                            {
                              rowheader:"Change in Immigration status for Head of Household",
                            },
                            {
                              rowheader:"Change in Immigration status for Other Members of the Household",
                            },
                            {
                              rowheader:"Change in Citizenship status for Head of Household",
                            },
                            {
                              rowheader:"Change in Citizenship status for Other Members of the Household",
                            },
                            {
                              rowheader:"Change in Disability or Blindness",
                            },
                            {
                              rowheader:"Change in Pregnancy",
                            },
                            {
                              rowheader:"Change in the relationship between existing household members",
                            },
                            {
                              rowheader:"Change in tax filing status of any household member",
                            },
                            {
                              rowheader:"Change in Household income",
                            },
                            {
                              rowheader:"Change in Employment status of any household member",
                            },
                            {
                              rowheader:"Change in Tax Deductions",
                            },
                            {
                              rowheader:"Change in Housing Expenses",
                            },
                            {
                              rowheader:"Change in Utility Expenses",
                            },
                            {
                              rowheader:"Change in Child Care Expenses",
                            },
                            {
                              rowheader:"Change in Health Care Expenses",
                            },
                            {
                              rowheader:"Change in Resources",
                            },
                            {
                              rowheader:"Addition of a program for any household member",
                            },
                            {
                              rowheader:"Termination of a program for any household member",
                            },
                            {
                              rowheader:"Change in Education Status",
                            },
                            {
                              rowheader:"Change in Work training Status or Program",
                            },
                            {
                              rowheader:"Change in Incarceration status of any household member",
                            },
                          ]
                        },
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What happens if I don't report changes?",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"Not reporting changes may result in your household receiving more benefits than you are allowed or fewer benefits than you might be eligible for. States have access to tax information, and employer databases to track possible changes for people who are receiving benefits. If the State believes a change in your status has occurred that was not reported by you, they may reach out to you for verification."
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "WHAT CHANGES DO I NEED TO REPORT?",
                isAccordion: true,
                isNotCollapsed: false,
                state: "inactive",
                id: "1.2",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Income and Earnings Changes",
                    id: "1.2.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"You will need to notify the State of any changes to your household status. This includes a change in address, household size, employment status, changes to income or expenses, etc. For a full list of the changes that need to be reported, refer to the below table."
                      },
                      {
                        table:
                        {
                          mainHeadline : "List of the changes",
                          tablevalues: 
                          [
                            {
                              rowheader:"Add or remove a household member",
                            },
                            {
                              rowheader:"Change address, phone number or email address for Head of Household",
                            },
                            {
                              rowheader:"Change address for other household member",
                            },
                            {
                              rowheader:"Change Authorized Representative",
                            },
                            {
                              rowheader:"Add/Delete Authorized Representative",
                            },
                            {
                              rowheader:"Change in AI / AN status",
                            },
                            {
                              rowheader:"Change in Immigration status for Head of Household",
                            },
                            {
                              rowheader:"Change in Immigration status for Other Members of the Household",
                            },
                            {
                              rowheader:"Change in Citizenship status for Head of Household",
                            },
                            {
                              rowheader:"Change in Citizenship status for Other Members of the Household",
                            },
                            {
                              rowheader:"Change in Disability or Blindness",
                            },
                            {
                              rowheader:"Change in Pregnancy",
                            },
                            {
                              rowheader:"Change in the relationship between existing household members",
                            },
                            {
                              rowheader:"Change in tax filing status of any household member",
                            },
                            {
                              rowheader:"Change in Household income",
                            },
                            {
                              rowheader:"Change in Employment status of any household member",
                            },
                            {
                              rowheader:"Change in Tax Deductions",
                            },
                            {
                              rowheader:"Change in Housing Expenses",
                            },
                            {
                              rowheader:"Change in Utility Expenses",
                            },
                            {
                              rowheader:"Change in Child Care Expenses",
                            },
                            {
                              rowheader:"Change in Health Care Expenses",
                            },
                            {
                              rowheader:"Change in Resources",
                            },
                            {
                              rowheader:"Addition of a program for any household member",
                            },
                            {
                              rowheader:"Termination of a program for any household member",
                            },
                            {
                              rowheader:"Change in Education Status",
                            },
                            {
                              rowheader:"Change in Work training Status or Program",
                            },
                            {
                              rowheader:"Change in Incarceration status of any household member",
                            },
                          ]
                        },
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Household Changes",
                    id: "1.2.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"You will need to notify the State of any changes to your household status. This includes a change in address, household size, employment status, changes to income or expenses, etc. For a full list of the changes that need to be reported, refer to the below table."
                      },
                      {
                        table:
                        {
                          mainHeadline : "List of the changes",
                          tablevalues: 
                          [
                            {
                              rowheader:"Add or remove a household member",
                            },
                            {
                              rowheader:"Change address, phone number or email address for Head of Household",
                            },
                            {
                              rowheader:"Change address for other household member",
                            },
                            {
                              rowheader:"Change Authorized Representative",
                            },
                            {
                              rowheader:"Add/Delete Authorized Representative",
                            },
                            {
                              rowheader:"Change in AI / AN status",
                            },
                            {
                              rowheader:"Change in Immigration status for Head of Household",
                            },
                            {
                              rowheader:"Change in Immigration status for Other Members of the Household",
                            },
                            {
                              rowheader:"Change in Citizenship status for Head of Household",
                            },
                            {
                              rowheader:"Change in Citizenship status for Other Members of the Household",
                            },
                            {
                              rowheader:"Change in Disability or Blindness",
                            },
                            {
                              rowheader:"Change in Pregnancy",
                            },
                            {
                              rowheader:"Change in the relationship between existing household members",
                            },
                            {
                              rowheader:"Change in tax filing status of any household member",
                            },
                            {
                              rowheader:"Change in Household income",
                            },
                            {
                              rowheader:"Change in Employment status of any household member",
                            },
                            {
                              rowheader:"Change in Tax Deductions",
                            },
                            {
                              rowheader:"Change in Housing Expenses",
                            },
                            {
                              rowheader:"Change in Utility Expenses",
                            },
                            {
                              rowheader:"Change in Child Care Expenses",
                            },
                            {
                              rowheader:"Change in Health Care Expenses",
                            },
                            {
                              rowheader:"Change in Resources",
                            },
                            {
                              rowheader:"Addition of a program for any household member",
                            },
                            {
                              rowheader:"Termination of a program for any household member",
                            },
                            {
                              rowheader:"Change in Education Status",
                            },
                            {
                              rowheader:"Change in Work training Status or Program",
                            },
                            {
                              rowheader:"Change in Incarceration status of any household member",
                            },
                          ]
                        },
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Other Changes I need to report",
                    id: "1.2.3",
                    // "api_key": "medicalExpe"nsesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    details:
                    [
                      {
                        text:"You will need to notify the State of any changes to your household status. This includes a change in address, household size, employment status, changes to income or expenses, etc. For a full list of the changes that need to be reported, refer to the below table."
                      },
                      {
                        table:
                        {
                          mainHeadline : "List of the changes",
                          tablevalues: 
                          [
                            {
                              rowheader:"Add or remove a household member",
                            },
                            {
                              rowheader:"Change address, phone number or email address for Head of Household",
                            },
                            {
                              rowheader:"Change address for other household member",
                            },
                            {
                              rowheader:"Change Authorized Representative",
                            },
                            {
                              rowheader:"Add/Delete Authorized Representative",
                            },
                            {
                              rowheader:"Change in AI / AN status",
                            },
                            {
                              rowheader:"Change in Immigration status for Head of Household",
                            },
                            {
                              rowheader:"Change in Immigration status for Other Members of the Household",
                            },
                            {
                              rowheader:"Change in Citizenship status for Head of Household",
                            },
                            {
                              rowheader:"Change in Citizenship status for Other Members of the Household",
                            },
                            {
                              rowheader:"Change in Disability or Blindness",
                            },
                            {
                              rowheader:"Change in Pregnancy",
                            },
                            {
                              rowheader:"Change in the relationship between existing household members",
                            },
                            {
                              rowheader:"Change in tax filing status of any household member",
                            },
                            {
                              rowheader:"Change in Household income",
                            },
                            {
                              rowheader:"Change in Employment status of any household member",
                            },
                            {
                              rowheader:"Change in Tax Deductions",
                            },
                            {
                              rowheader:"Change in Housing Expenses",
                            },
                            {
                              rowheader:"Change in Utility Expenses",
                            },
                            {
                              rowheader:"Change in Child Care Expenses",
                            },
                            {
                              rowheader:"Change in Health Care Expenses",
                            },
                            {
                              rowheader:"Change in Resources",
                            },
                            {
                              rowheader:"Addition of a program for any household member",
                            },
                            {
                              rowheader:"Termination of a program for any household member",
                            },
                            {
                              rowheader:"Change in Education Status",
                            },
                            {
                              rowheader:"Change in Work training Status or Program",
                            },
                            {
                              rowheader:"Change in Incarceration status of any household member",
                            },
                          ]
                        },
                      }
                    ],
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "HOW DO I REPORT CHANGES?",
                isAccordion: true,
                isNotCollapsed: false,
                state: "inactive",
                id: "1.3",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name:
                      "Where do I go to report changes?",
                    id: "1.3.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name:
                      "What documentation do I need to provide?",
                    id: "1.3.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What happens after I report changes?",
                    id: "1.3.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
          ] 
      },
      //renewing benefits
      {
        stateId: "GA",
        languageId: "en",
        screenName: "HELP WITH RENEWING BENEFITS",
        pageId: "14",
        id: 14,
        pageName: "HELP WITH RENEWING BENEFITS page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH -  - Help page",
          welcome_message: "HELP WITH RENEWING BENEFITS page"
        },
        accordions: [
          {
            name: "renewingBenefits",
            id: "1",

            fields: [
              {
                name: "WHAT DO I NEED TO KNOW ABOUT RENEWING MY BENEFITS?",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "When do I renew my benefits?",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "How does screening work?",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Why should I renew my benefits using the portal?",
                    id: "1.1.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "HOW DO I RENEW MY BENEFITS USING THE PORTAL?",
                isAccordion: true,
                isNotCollapsed: false,
                state: "inactive",
                id: "1.2",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Where do I go in the Portal to renew my benefits?",
                    id: "1.2.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What are the steps for renewing my benefits?",
                    id: "1.2.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
          ] 
      },
      //manage my account
      {
        stateId: "GA",
        languageId: "en",
        screenName: "MANAGING MY ACCOUNT",
        pageId: "14",
        id: 14,
        pageName: "MANAGING MY ACCOUNT page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH -  - Help page",
          welcome_message: "MANAGING MY ACCOUNT page"
        },
        accordions: [
          {
            name: "manageMyAccount",
            id: "1",

            fields: [
              {
                name: "MY ACCOUNT PROFILE",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "What can I change in my account profile?",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "When do I change my user name and password",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "What if I forgot my user name and password",
                    id: "1.1.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
          ] 
      },
      //glossary
      {
        stateId: "GA",
        languageId: "en",
        screenName: "Glossary",
        pageId: "99",
        id: 99,
        pageName: "Glossary page",
        config: {
          id: "42",
          align: "center",
          backgroundImage: {
            url: "/src/resources/images/white_tick.png",
            size: "",
            alt: "",
            position: ""
          }
        },
        headline: {
          text: " PH - GLOSSARY - Help page",
          welcome_message: "Welcome to Glossary Articles"
        },
        accordions: [
          {
            name: "Glossary",
            id: "99",
            fields: [
              {
                name: "A",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.1",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "About Site",
                    id: "1.1.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Account Creation",
                    id: "1.1.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Applying For Benefits",
                    id: "1.1.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "About Application Process",
                    id: "1.1.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Accordion / Accordion Menu",
                    id: "1.1.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "ACF",
                    id: "1.1.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "ACHE",
                    id: "1.1.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Active duty member",
                    id: "1.1.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "ADA",
                    id: "1.1.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "ADA",
                    id: "1.1.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "ADC",
                    id: "1.1.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "ADS",
                    id: "1.1.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Adoption Assistance",
                    id: "1.1.13",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "AGI",
                    id: "1.1.14",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Alien Number",
                    id: "1.1.15",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Alimony",
                    id: "1.1.16",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Announcement",
                    id: "1.1.17",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Annually",
                    id: "1.1.18",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Annuity",
                    id: "1.1.19",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Applicant",
                    id: "1.1.20",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Application Summary",
                    id: "1.1.21",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Apprenticeship",
                    id: "1.1.22",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Asylee",
                    id: "1.1.23",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6",
                      rowWidth: "6"
                    }
                  },
                  {
                    name: "Authorized Representative",
                    id: "1.1.24",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "B",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.2",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Beginning month",
                    id: "1.2.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Benefit period",
                    id: "1.2.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "BRR",
                    id: "1.2.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Benefit Year",
                    id: "1.2.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Benefits",
                    id: "1.2.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Beginning month",
                    id: "1.2.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Benefit period",
                    id: "1.2.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Benefit Year",
                    id: "1.2.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Benefits",
                    id: "1.2.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Bimonthly",
                    id: "1.2.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Bingo, Lottery or other Prize Winnings",
                    id: "1.2.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Biweekly",
                    id: "1.2.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Bonds",
                    id: "1.2.13",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Business Day",
                    id: "1.2.14",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "C",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.3",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Capital Gains",
                    id: "1.3.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Case ID / App ID",
                    id: "1.3.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Case Sensitive",
                    id: "1.3.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "CD",
                    id: "1.3.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Certified Application Counselor",
                    id: "1.3.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Child Support",
                    id: "1.3.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Charity Remainder ",
                    id: "1.3.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "CHIP",
                    id: "1.3.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "CMS",
                    id: "1.3.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "COBRA",
                    id: "1.3.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Consumer",
                    id: "1.3.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Contract",
                    id: "1.3.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Copayment",
                    id: "1.3.13",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Custodial Care",
                    id: "1.3.14",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "D",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.4",
                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Dashboard",
                    id: "1.4.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Date of Entry",
                    id: "1.4.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Date of Residency",
                    id: "1.4.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Licensed Daycare",
                    id: "1.4.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Licensed Daycare",
                    id: "1.4.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Dental Insurance",
                    id: "1.4.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Dependent",
                    id: "1.4.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "DHHS",
                    id: "1.4.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Disability",
                    id: "1.4.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Disability Insurance",
                    id: "1.4.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Disabled",
                    id: "1.4.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Discretionary Trust",
                    id: "1.4.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Dividends",
                    id: "1.4.13",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "DOB",
                    id: "1.4.14",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "DOL",
                    id: "1.4.15",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Domestic Partnership",
                    id: "1.4.16",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Download",
                    id: "1.4.17",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "D-SNAP",
                    id: "1.4.18",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "E",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.5",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "E&T",
                    id: "1.5.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "eAuth",
                    id: "1.5.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "EBT",
                    id: "1.5.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "EIN",
                    id: "1.5.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Elderly or disabled",
                    id: "1.5.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Electronic Signature / E-Signature",
                    id: "1.5.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Eligibility Assessment",
                    id: "1.5.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Employed Full-Time",
                    id: "1.5.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Employed Part-Time",
                    id: "1.5.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Enrollment Begin Date",
                    id: "1.5.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Enrollment End Date",
                    id: "1.5.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Ethnicity",
                    id: "1.5.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Expedited SNAP",
                    id: "1.5.13",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Expense",
                    id: "1.5.14",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "F",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.6",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Family Trust ",
                    id: "1.6.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "FPL",
                    id: "1.6.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Federally Recognized Tribe",
                    id: "1.6.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Filing status",
                    id: "1.6.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "FLSA",
                    id: "1.6.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "FNS",
                    id: "1.6.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "FFOIA",
                    id: "1.6.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Form Type",
                    id: "1.6.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Full Time",
                    id: "1.6.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "G",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.7",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "GED",
                    id: "1.7.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Gender",
                    id: "1.7.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Gross Earned Income",
                    id: "1.7.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Group living arrangement",
                    id: "1.7.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "H",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.8",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Head of Household / HOH",
                    id: "1.8.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Health care provider",
                    id: "1.8.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "HOA",
                    id: "1.1.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Honorably Discharged Veteran",
                    id: "1.1.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Household",
                    id: "1.1.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "HUD",
                    id: "1.1.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "I",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.9",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Immigration Status",
                    id: "1.9.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Inbox",
                    id: "1.9.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Incarceration Status",
                    id: "1.9.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Income Disregard",
                    id: "1.9.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Indian tribe",
                    id: "1.9.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Infant",
                    id: "1.9.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Inheritance Age",
                    id: "1.9.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Insurance Settlement",
                    id: "1.9.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Interest",
                    id: "1.9.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "IRA",
                    id: "1.9.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Irrevocable Trust",
                    id: "1.9.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Irrevocable Burial Reserve",
                    id: "1.9.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "J",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.10",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Joint Account",
                    id: "1.10.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "K",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.11",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Keogh Plan",
                    id: "1.11.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "L",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.12",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Layoff / Laid Off",
                    id: "1.12.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Legal settlement",
                    id: "1.12.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "LIHEAP",
                    id: "1.12.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Link / Linking Programs",
                    id: "1.12.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Living Arrangement",
                    id: "1.12.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Login",
                    id: "1.12.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Logout",
                    id: "1.12.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Long-term care",
                    id: "1.12.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Low-income household",
                    id: "1.12.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "M",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.13",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "MAGI",
                    id: "1.13.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Maiden Name",
                    id: "1.13.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Mailing Address",
                    id: "1.13.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Mandatory",
                    id: "1.13.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Marital Status",
                    id: "1.13.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Married filing Jointly",
                    id: "1.13.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Married filing Separately",
                    id: "1.13.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Medicaid",
                    id: "1.13.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Medicare B (Medical Insurance)",
                    id: "1.13.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Medicare Part A (Hospital Insurance)",
                    id: "1.13.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Medicare Part C",
                    id: "1.13.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Medicare Part D",
                    id: "1.13.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Medicare SELECT",
                    id: "1.13.13",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Migrant or Seasonal Farm Worker",
                    id: "1.13.14",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Minimum benefit",
                    id: "1.13.15",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Minor child",
                    id: "1.13.16",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Monthly",
                    id: "1.13.17",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Mutual Funds",
                    id: "1.13.18",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "My Documents",
                    id: "1.13.19",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "N",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.14",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Natural born United States citizen",
                    id: "1.14.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Naturalized citizen",
                    id: "1.14.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Need Standard",
                    id: "1.14.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Net Income",
                    id: "1.14.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Nickname",
                    id: "1.14.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Notification",
                    id: "1.14.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Nursing Home Services",
                    id: "1.14.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "O",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.15",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "OCSE",
                    id: "1.15.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "One-Time Payment",
                    id: "1.15.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Online Instructor Led ",
                    id: "1.15.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Online self-paced",
                    id: "1.15.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "On-the-job",
                    id: "1.15.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Other Assistence",
                    id: "1.15.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Other Retirement Income",
                    id: "1.15.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Out-of-pocket costs",
                    id: "1.15.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Outpatient Treatment",
                    id: "1.15.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "P",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.16",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Part-Time",
                    id: "1.16.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Password",
                    id: "1.16.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Pension",
                    id: "1.16.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Permanent Resident",
                    id: "1.16.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Medical Power of Attorney",
                    id: "1.16.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Preferred Spoken Language",
                    id: "1.16.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Preferred Written Language",
                    id: "1.16.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Premium / Premium Amount",
                    id: "1.16.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Profile / Profile Information",
                    id: "1.16.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Progress Bar",
                    id: "1.16.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Promissory Note",
                    id: "1.16.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Public Assistance Program",
                    id: "1.16.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "Q",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.17",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "QLE",
                    id: "1.17.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Quarterly",
                    id: "1.17.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "R",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.18",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Race",
                    id: "1.18.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Railroad Retirement",
                    id: "1.18.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Recipient",
                    id: "1.18.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Relationship (Type)",
                    id: "1.18.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Residency",
                    id: "1.18.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Retirement plan",
                    id: "1.18.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Revocable Trust",
                    id: "1.18.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Revocable Burial Reserve",
                    id: "1.18.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Risk Pool",
                    id: "1.18.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Royalties",
                    id: "1.18.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "S",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.19",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Screening",
                    id: "1.19.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Security Questions",
                    id: "1.19.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Self-employment / Self-employed",
                    id: "1.19.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "SEP IRA",
                    id: "1.19.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Single",
                    id: "1.19.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "SNAP",
                    id: "1.19.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "SNAP Unit",
                    id: "1.19.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "SNF",
                    id: "1.19.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Social Security",
                    id: "1.19.9",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Sponsor / Immigration Sponsor",
                    id: "1.19.10",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "SSI",
                    id: "1.19.11",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "SSN",
                    id: "1.19.12",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Stocks",
                    id: "1.19.13",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Submit / Submit a form",
                    id: "1.19.14",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "T",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.20",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "TANF",
                    id: "1.20.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Tax Filing Status",
                    id: "1.20.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Tax Household",
                    id: "1.20.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "TEFAP",
                    id: "1.20.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Termination Pay / Severance Pay",
                    id: "1.20.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Testamentary Trust",
                    id: "1.20.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "TRICARE",
                    id: "1.20.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Trust / Trust Fund",
                    id: "1.20.8",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "U",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.21",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "Uncompensated Work Experience",
                    id: "1.21.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Unearned Income",
                    id: "1.21.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Unhoused/Homeless",
                    id: "1.21.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Upload",
                    id: "1.21.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "United States Department of Agriculture (USDA)",
                    id: "1.21.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "US Citizen",
                    id: "1.21.6",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "User ID",
                    id: "1.21.7",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "V",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.22",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "VAWA (Self-petitioner)",
                    id: "1.22.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Veterans Benefit",
                    id: "1.22.2",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Vision Insurance",
                    id: "1.22.3",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Vocational Education",
                    id: "1.22.4",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  },
                  {
                    name: "Voter Registration",
                    id: "1.22.5",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "W",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.23",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "WIC",
                    id: "1.23.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "X",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.24",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "NO 'X' TERMS",
                    id: "1.24.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "Y",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.25",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "NO 'Y' TERMS",
                    id: "1.25.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              },
              {
                name: "Z",
                isAccordion: true,
                isNotCollapsed: false,
                state: "active",
                id: "1.26",

                // "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                style: {
                  class: "className",
                  colWidth: "12"
                },
                subFields: [
                  {
                    name: "ZIP Code",
                    id: "1.26.1",
                    // "api_key": "medicalExpensesDetails.medicalExpenseType",
                    component: "text",
                    href: "",
                    style: {
                      class: "dynamic-cust-mrgn-oneLine",
                      colWidth: "6"
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
};

export default loggedinhelppagejson;
