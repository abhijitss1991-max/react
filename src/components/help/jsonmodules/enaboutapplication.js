const aboutapplicationprocess={
  stateId: "GA",
  languageId: "en",
  screenName: "About Application Process",
  pageId: "77",
  id: 77,
  pageName: "About Application Process page",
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
    text: "ABOUT APPLICATION PROCESS - Help page",
    welcome_message: "Welcome to About Application Process Articles"
  },
  accordions: {
      name: "AboutApplicationProcess",
      id: "1",

      fields: [
        {
          name: "How the Online Application works?",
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
              name: "Getting Started",
              id: "1.1.1",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "1. You may start your application by clicking the APPLY NOW button when you first visit the Portal. You may also select the programs you want to apply for in the Apply for One or More Programs section before clicking the APPLY NOW button. You are required to log in to your account before you can apply for benefits. If you don't have an account, you can create one by clicking on the CREATE AN ACCOUNT button. \n 2. If you performed screening, you may start the application by clicking the APPLY NOW button on the Screening Results page. \n 3. You can also start your application by clicking the APPLY NOW button on the Consumer Portal Dashboard – Home page. You will need to select the programs you want to apply for on the Apply for Benefits tile before clicking the APPLY NOW button."
                },
              ],
              style: {
                class: "dynamic-cust-mrgn-oneLine",
                colWidth: "6"
              }
            },
            {
              name: "Completing my application",
              id: "1.1.2",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "The application is divided into seven sections. Every section must be completed in order regardless of what programs are being applied for. You cannot move to the next section until you complete the previous section. The only exception to this is the Resource section which will remain gray and inactive unless there is a member of the household applying for the Aged, Blind, Disabled (ABD) Medicaid program. \n There is a colored progress bar on the left-hand side of the screen which displays your progress through the application. The colors of the bars can be gray, amber, or green. \n  Gray indicates that you haven't started the section. \n Amber indicates sections which you've started but not yet completed. \n Green indicates that the section is complete. \n After you've completed all applicable sections, you'll be able to review the Application Summary and submit the application. \n The information you provide on this application is not submitted to the State until you press the SUBMIT APPLICATION button. You can go back and change the information at any time until your application is submitted."
                },
              ],
              style: {
                class: "dynamic-cust-mrgn-oneLine",
                colWidth: "6"
              }
            },
            {
              name:
                "What documents do I need to send with my application?",
              id: "1.1.3",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: 
              [
                {
                  text:"All the information you submit will be verified either by the state through its electronic access to both federal and state databases or by requesting documents from you. For some of the information you entered on the application, you'll need to submit documents supporting that information. Some examples of the documents you may need to submit include a copy of your Social Security Card, identification documents such as a driver's license or passport, and income and expense documents such as pay stubs and utility bills. \n You will have the ability upload these documents and then submit them to the State using the functionality you have in your Dashboard Inbox."
                },
                {
                  table:
                  {
                    mainHeadline : "Document Types",
                    mainHeadline : "List of documents that can be submitted for income verification.",
                    tablevalues: 
                    [
                      {
                        rowheader:"Tax return, W-2 or 1099s filed with the IRS after your application date",
                      },
                      {
                        rowheader:"A month's worth of current pay stubs ",
                      },
                      {
                        rowheader:"Business Records showing income after allowable expenses",
                      },
                      {
                        rowheader:"Unemployment Award Notice",
                      },
                      {
                        rowheader:"Dept. of Labor Statement",
                      },
                      {
                        rowheader:"Employer Letter",
                      },
                      {
                        rowheader:"Income Source Statement",
                      },
                      {
                        rowheader:"Pension Award Notice",
                      },
                      {
                        rowheader:"Statement of Projected Earnings and Allowable Deductions submitted with documentation",
                      },
                      {
                        rowheader:"SSA Award Notice",
                      },
                      {
                        rowheader:"SSA Statement Letter",
                      },
                      {
                        rowheader:"SSA Benefit Verification Letter",
                      },
                      {
                        rowheader:"SSA Budget Letter",
                      },
                      {
                        rowheader:"SSA Benefits Letter",
                      },
                      {
                        rowheader:"Social Security Income Letter",
                      },
                      {
                        rowheader:"SSA Payment History",
                      },
                      {
                        rowheader:"SSA Earning Record",
                      },
                    ],
                  },
                  
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents that can be submitted for U.S. Citizenship verification.",
                    tablevalues: 
                    [
                      {
                        rowheader:"U.S. Passport",
                      },
                      {
                        rowheader:"Certificate of Naturalization (N-550/N-570)",
                      },
                      {
                        rowheader:"Certificate of Citizenship (N-560/N-561)",
                      },
                      {
                        rowheader:"State-Issued Enhanced Driver's License (available in Michigan, New York,Vermont, and Washington)",
                      },
                      {
                        rowheader:"Tribal Enrollment Card",
                      },
                      {
                        rowheader:"Certificate of Degree of Indian Blood",
                      },
                      {
                        rowheader:"Tribal Census document",
                      },
                      {
                        rowheader:"Documents on Tribal Letterhead signed by a Tribal Official",
                      },
                      {
                        rowheader:"U.S. Public Birth Certificate",
                      },
                      {
                        rowheader:"Consular Report of Birth Abroad (FS-240, CRBA) ",
                      },
                      {
                        rowheader:"Certification of Report of Birth (DS-1350) ",
                      },
                      {
                        rowheader:"Certification of Birth Abroad (FS-545)",
                      },
                      {
                        rowheader:"U.S. Citizen Identification Card (I-97 or the prior version I-179)",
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
                        rowheader:"Military Record showing a U.S. place of birth",
                      },
                      {
                        rowheader:"U.S. Medical Record from a clinic, hospital, physician, midwife, or institution showing a U.S. place of birth",
                      },
                      {
                        rowheader:"U.S. Life, Health, or other Insurance Record showing U.S. place of birth",
                      },
                      {
                        rowheader:"Religious Record showing U.S. place of birth recorded in the U.S.",
                      },
                      {
                        rowheader:"School Record showing the Child's name and U.S. place of birth",
                      },
                      {
                        rowheader:"Federal or State Census Record showing U.S. Citizenship or U.S. place of birth",
                      },
                      {
                        rowheader:"Documentation of a Foreign-Born adopted Child who received automatic U.S. Citizenship (IR3 or IH3)",
                      },
                      {
                        rowheader:"Driver's License issued by a State or Territory, or ID Card issued by the Federal,State, or local government",
                      },
                      {
                        rowheader:"School Identification Card",
                      },
                      {
                        rowheader:"U.S. Military Card or Draft Record or Military Dependent's Identification Card",
                      },
                      {
                        rowheader:"U.S. Coast Guard Merchant Mariner Card",
                      },
                      {
                        rowheader:"Voter Registration Card",
                      },
                      {
                        rowheader:"A Clinic, Doctor, Hospital, or School Record, including Preschool or Daycare Records (for children under 19 years old)",
                      },
                      {
                        rowheader:"",
                      },
                    ]
                  }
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
                        rowheader:"Driver's License issued by a Canadian Government Authority",
                      },
                      {
                        rowheader:"Identification Card issued by Federal, State, or Local government",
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
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents that can be submitted for immigration status verification.",
                    tablevalues: 
                    [
                      {
                        rowheader:"Permanent Resident Card (\"Green Card,\" I-551)",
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
                        rowheader:"Document indicating withholding of removal Administrative order staying removal issued by the Department of Homeland Security (DHS)",
                      },
                      {
                        rowheader:"Documents showing that the applicant is a Cuban/Haitian entrant: \n  I-94 Arrival/Departure card with a stamp showing parole into the U.S. on or after April 21, 1980 \n  An I-94 Arrival/Departure card with a stamp showing parole at any time as a \"Cuban/Haitian Entrant (Status Pending)\" \n   CH6 adjustment code on the I-551 (\"Green Card\"). The I-551 may be expired. \n  A Cuban or Haitian passport with a §212(d)(5) stamp dated after October 10, 1980",
                      },
                      {
                        rowheader:"Documents showing Proof of Residency in American Samoa: \n  American Samoa driver's license (current and expired with less than 2 years) \n  Evidence of Employment in American Samoa \n  American Samoa Birth Certificate \n  U.S. Passport that states the place of birth as American Samoa (current and expired with less than 2 years). \n  American Samoa Voter ID (current and expired with less than 2 years) \n  Expired American Samoa Certificate of Identification (less than 2 years expiry). \n  Any official document that demonstrates the traveler is a resident of American Samoa ",
                      },
                      {
                        rowheader:"Alien Registration Number (USCIS) or an I-94 Number",
                      },
                    ]
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents for Proof of Residency",
                    tablevalues: 
                    [
                      {
                        rowheader:"Rent or Lease Receipt from landlord",
                      },
                      {
                        rowheader:"Utility bills (gas, electric, water, etc.)",
                      },
                      {
                        rowheader:"Telephone Bill",
                      },
                      {
                        rowheader:"Property Tax Statement",
                      },
                      {
                        rowheader:"Mortgage Receipt",
                      },
                    ]
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents for Proof of Relationship",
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
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents for Proof of Pregnancy",
                    tablevalues: 
                    [
                      {
                        rowheader:"Statement from Licensed Physician or Medical Personnel in a public health or outpatient clinic",
                      },
                    ]
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents for Proof of Medical Expenses",
                    tablevalues: 
                    [
                      {
                        rowheader:"Medical bills from hospitals or clinics",
                      },
                      {
                        rowheader:"Pharmacy Receipts",
                      },
                      {
                        rowheader:"Health Insurance Premium Receipt or stub",
                      },
                      {
                        rowheader:"Payment Agreement with doctor and/or hospital",
                      },
                    ]
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents for Proof of Dependent Care",
                    tablevalues: 
                    [
                      {
                        rowheader:"Childcare or Daycare Receipts, or Statement from Provider",
                      },
                    ]
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents for Proof of Resources",
                    tablevalues: 
                    [
                      {
                        rowheader:"Cash on Hand",
                      },
                      {
                        rowheader:"Savings Account(s) Statements",
                      },
                      {
                        rowheader:"Checking Account(s) Statements",
                      },
                      {
                        rowheader:"Christmas or Vacation Club savings",
                      },
                      {
                        rowheader:"Stocks or Bonds Statements",
                      },
                      {
                        rowheader:"Trust Fund Documents",
                      },
                      {
                        rowheader:"Irrevocable Burial Reserve Documents",
                      },
                      {
                        rowheader:"Revocable Burial Reserve Documents",
                      },
                      {
                        rowheader:"Life Insurance Policy",
                      },
                      {
                        rowheader:"Non-Resident Real State Property",
                      },
                      {
                        rowheader:"Motor Vehicle(s) Ownership/Loan Documents",
                      },
                      {
                        rowheader:"Boats, Snowmobiles, Trailers and Other Vehicles Ownership/Loan Documents",
                      },
                      {
                        rowheader:"Certificates of Deposit",
                      },
                      {
                        rowheader:"Annuities",
                      },
                      {
                        rowheader:"Savings Bonds",
                      },
                      {
                        rowheader:"Mutual Funds",
                      },
                      {
                        rowheader:"Incorporated or Unincorporated Business (Partnership/Sole Proprietorship) Documents",
                      },
                      {
                        rowheader:"IRA or Keogh statements",
                      },
                    ]
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of documents for Proof of Property Owned",
                    tablevalues: 
                    [
                      {
                        rowheader:"Proof that owned property was sold or transferred (Receipts, Transfer Documents, etc.)",
                      },
                      {
                        rowheader:"Deeds",
                      },
                      {
                        rowheader:"Sale or Transfer Records",
                      },
                    ]
                  }
                },
                {
                  table:
                  {
                    mainHeadline : "List of Documents for Proof of Trust Funds",
                    tablevalues: 
                    [
                      {
                        rowheader:"Deeds or other documents by which the Trust was established",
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
              name: "What happnes after I submit my application?",
              id: "1.1.4",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "After you submit the application it will be sent to the State for processing. On your DashboardMy Benefits tab, you will see the status of your application listed as SUBMITTED. The State will take a few days to process your application. You'll be able to see the status of your application by logging into your account whenever you want, from a computer or your phone. If the State needs more information from you, you may receive notices for verification from them in your Dashboard-Inbox Notifications. You may also see appointment letters for interviews or other notices sent to you by the State. After your application is processed, your status will be updated on your Dashboard-My Benefits tab."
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
          name: "What can I do with my account?",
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
              name: "Review my Benefits",
              id: "1.2.1",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "On the Dashboard - MY BENEFITS tab, you can see your current and past benefit history including benefit enrollment dates. Healthcare, SNAP, and TANF benefits are displayed in separate sections of the MY BENEFITS tab."
                },
              ],
              style: {
                class: "dynamic-cust-mrgn-oneLine",
                colWidth: "6"
              }
            },
            {
              name: "Report Changes",
              id: "1.2.2",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "You'll be able to report changes to your circumstances by logging into your account. For example, if your address has changed or you've taken a new job, you can log into your account and go to the Dashboard - REPORT CHANGES page. On that page, you can select the information you want to change, and you will be taken to a page where you can edit the information, save it, and submit the changes. "
                },
              ],
              style: {
                class: "dynamic-cust-mrgn-oneLine",
                colWidth: "6"
              }
            },
            {
              name: "Renew Benefits",
              id: "1.2.3",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "When it's time for renewal, you'll get a notification from the State in your Dashboard-INBOX Notifications page. Your application data will be there on your Dashboard when you log in. You'll be able to review your existing data, make any necessary changes and submit your renewal."
                },
              ],
              style: {
                class: "dynamic-cust-mrgn-oneLine",
                colWidth: "6"
              }
            },
            {
              name: "Apply for additional programs",
              id: "1.2.4",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "If you're enrolled in one program, you'll be able to apply for additional benefits by going to the REPORT A CHANGE page and clicking on ADD ADDITIONAL PROGRAMS."
                },
              ],
              style: {
                class: "dynamic-cust-mrgn-oneLine",
                colWidth: "6"
              }
            },
            {
              name: "Upload, submit, and save documents",
              id: "1.2.5",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "You can upload documents through your Dashboard from your phone, tablet, or computer. For example, you can take a picture of a document on your cell phone, log in on the Portal, and upload the document directly from your phone. The documents will be saved in your Dashboard - Inbox. You may select the documents you uploaded and submit them to the State."
                },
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
}


export default aboutapplicationprocess