const aboutthissitejson = {
  stateId: "GA",
  languageId: "en",
  screenName: "About this Site",
  pageId: "66",
  id: 66,
  pageName: "AboutthisSite",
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
    text: "ABOUT THIS SITE - Help page",
    welcome_message: "Welcome to About this Site Articles"
  },
  accordions: {
    name: "AboutSite",
    id: "1",

    fields: [
      {
        name: "ABOUT SCREENING",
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
            name: "Why should I screen for possible eligibility?",
            id: "1.1.1",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: [
              {
                text:
                  " Screening  provides  a  quick  and  easy  way  to check  possible  eligibility  for health  coverage,  help paying  for  food, and  emergency  cash  assistance.  You  only  need to answer  a  few questions for screening.You may still apply for benefits even when the results of screening tell you that you may not be eligible.  You  are  encouraged  to  apply  for  programs,especially  if  you  think  someone  in  your household  might  be  eligible  to  receive  benefits.  Submitting  an  application  is  the  only  way  to know for certain if household members are eligible to receive benefits. "
              },
            ],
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
            details:[ {
              text: "If you are not logged in, click on the AM I ELIGIBLE button to start screening.If you are loggedin, go to your Dashboard Home page and click on the START SCREENING QUESTIONNAIRE link, located on the AM I ELIGIBLE tile. When you begin the screening process, you'll be asked a series of questions. Answer these questions to the best of your ability. \n Click the NEXTbutton to go to the next page. If you need to change answers on a previous page, click the BACKbutton to go back to the previous page and change your answers as needed.You can click on any underlinedword to get more information on it.",
              },
              {
                table:
                {
                  mainHeadline : "SCREENING QUESTIONNAIRE",
                  tablevalues: [
                    {
                      rowheader:"What is the size of your household?",
                      rowvalue:"Select the number of people in your household (including you) from the dropdown. Your household is made up of:  the people in your immediate family,  anyone living in your home,  anyone you legally claim as a tax dependent. "
                    },
                    {
                      rowheader:"What are the ages of all household members?",
                      rowvalue:"Enter the number of memebers in each age range.you are not required tp provide the ages of memebers for screening. You only need to list how many members fall into each age range. "
                    },
                    {
                      rowheader:"a) The numbers of people 18 years of age and under:",
                      rowvalue:"Enter the number of members in your household who are 18 years of age or under. "
                    },
                    {
                      rowheader:"b) The number of people between the ages of 19 and 59:",
                      rowvalue:"Enter the number of members in your household who are between the ages of 19 and 59. "
                    },
                    {
                      rowheader:"c) The number of people age 60 through 64:",
                      rowvalue:"Enter the number of members in your household who are between the ages of 60 and 64. "
                    },
                    {
                      rowheader:"d) The numbers of people age 65 or older:",
                      rowvalue:"Enter the number of members in your household who are 65 years or older. "
                    },
                    {
                      rowheader:"NEXT:",
                      rowvalue:"Click the NEXT button to move to the next page of the screening questionnaire"
                    },
                    {
                      rowheader:"Is anyone in your household pregnant?",
                      rowvalue:"Select YES if any members of your household is pregnant. \n Select NO if no members of your household is pregnant"
                    },
                    {
                      rowheader:"How many babies are expected?",
                      rowvalue:"If you answered YES to the previous question, enter the number of babies expected."
                    },
                    {
                      rowheader:"NEXT",
                      rowvalue:"Click the NEXT button to move to the next page of the screening questionnaire"
                    },
                    {
                      rowheader:"Do all household members purchase and prepare meals together?",
                      rowvalue:"Select YES if everyone in your household purchases and prepares meals together. \n Select NO if nobody in your household does not purchase and prepare meals together. "
                    },
                    {
                      rowheader:"Is anyone in the household disabled?",
                      rowvalue:"Select YES if any members of your household is disabled. \n \"Disabled\" means that the person is unable to engage in normal, day-to-day activities because of a physical or mental impairment as determined by a physician. \n Select NO if no members of your household is disabled."
                    },
                    {
                      rowheader:"Is everyone in your household a US Citizen and/or a Naturalized Citizen?",
                      rowvalue:"Select YES if every member of your household is a U.S. Citizen. U.S \n Citizens include: \n  A person born anywhere in the United States or its territories, including Puerto Rico, Guam, and the U.S. Virgin Islands. \n  Individuals from American Samoa or Swain's Island are also considered U.S. Citizens for benefits purposes. \n  Foreign-born children under age 18 residing in the United States with their birth or adoptive parents are also considered US Citizens if at least one of the parents is a US Citizen. \n  A person who was born in a foreign country but has lawfully become a US Citizen is a US Citizen by naturalization. \n Select NO if no member of your household is US Citizen."
                    },
                    {
                      rowheader:"Is anyone in your household enrolled in college?",
                      rowvalue:"Select YES if any member of your household is enrolled in college. \n Select NO if no member of your household is enrolled in college."
                    },
                    {
                      rowheader:"NEXT",
                      rowvalue:"Click the NEXT button to move to the next page of the screening questionnaire."
                    },
                    {
                      rowheader:"How much money (before taxes and other deductions) does your household make monthly from jobs including self-employment?",
                      rowvalue:"Enter how much money your household makes monthly before anything is allocated for taxes and other deductions (gross pay). You must include income earned by all household members for all jobs, including self-employment. \n Enter \"0\" if your household does not have any income."
                    },
                    {
                      rowheader:"How much money does your household make monthly from other sources of income? (for example, Social Security, Supplemental Security Income, Unemployment Income, Cash, Gifts, Contributions, Rental and Other Income)?",
                      rowvalue:"Enter how much money your household makes monthly from other sources of income such as Social Security, Supplemental Security Income, Unemployment Income, Cash, Gifts, Contributions, Rentals, etc. Include all income not listed in the previous question."
                    },
                    {
                      rowheader:"NEXT",
                      rowvalue:"Click the NEXT button to move to the next page of the screening questionnaire"
                    },
                    {
                      rowheader:"How much money does your household pay monthly for rent or mortgage?",
                      rowvalue:"Enter how much money your household pays monthly for rent or mortgage. "
                    },
                    {
                      rowheader:"How much money does your household pay monthly for heating and cooling?",
                      rowvalue:"Enter how much money your household pays monthly for heating and cooling. Click NEXT to go to the next page. "
                    },
                    {
                      rowheader:"BACK",
                      rowvalue:"Click the BACK button to return to the previous page."
                    },
                    {
                      rowheader:"NEXT",
                      rowvalue:"Click the NEXT button to move to the next page to review your answers"
                    },
                  ]
                }
              },
              {
                text: "After filling out the form, you'll be show a summary page where you may review your responses and make corrections. After you're satisified with your response, click on the<b> Review Screening Results </b> button. Click the VIEW RESULTS button to see the results of your screening. Household members may be eligible for programs marked with a checkbox and highlighted with a colored box. Even if a program is not highlighted you may still select it, as someone in your household may still be eligible for those benefits. \n You may apply for any combination of programs by selecting the program checkbox and clicking the APPLY NOW button. Submitting an application is the only way to know which benefits household members may be eligible for."
              }
            ],
            style: {
              class: "dynamic-cust-mrgn-oneLine",
              colWidth: "6"
            }
          },
          {
            name: "What do my results mean?",
            id: "1.1.3",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: [
              {
                text:
                  "Household members may be eligible for programs marked with a checkbox and highlighted with a colored box. Even if a program is not highlightedyou may still select it, assomeone in your household may still be eligible for those benefits. \n You may apply for any combination of programs by selecting the program checkbox and clicking the Apply Now button.Submitting an application is the only way to know which benefits household members may be eligible for."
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
        name: "ABOUT MY ACCOUNT",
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
            name: "Why should I create an account?",
            id: "1.2.1",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: [
              {
                text:
                  "By creating an account, you will have access to your own secure Consumer Dashboard, where you will be able to apply for new benefits and check the status of your applications. You will also be able to link your existing benefits, view announcements and notifications sent to you,and view your current and past benefits. In addition, creating an account will allow you to report changes, renew your benefits, upload and submit documents to the State, and check premium information. "
              },
            ],
            style: {
              class: "dynamic-cust-mrgn-oneLine",
              colWidth: "6"
            }
          },
          {
            name: "What can I do with my account?",
            id: "1.2.2",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: [
              {
                text:
                  " With your account, you will be able to apply for new benefits. You will also be able to link your existing benefits. You will be able to view notifications sent to you, view your current and past benefits, and view announcements. You will be able to report changes, renew your benefits, upload and submit documents to the State, and check premium information. You will be able to change most of the information you provided while creating this account such as your email and password anytime, by going to the My Account – My Profile page."
              },
            ],
            style: {
              class: "dynamic-cust-mrgn-oneLine",
              colWidthc: "6"
            }
          },
          {
            name: "How do I create my account?",
            id: "1.2.3",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: 
            [
              {
                text:"Click on the CREATE AN ACCOUNT link. On the Account Creation page, provide the information shown in the table below "
              },
              {
                table:
                {
                  mainHeadline : "CREATE AN ACCOUNT",
                  tablevalues: 
                  [
                    {
                      rowheader:"First Name",
                      rowvalue:"Enter first name as it appears on legal documents such as a Social Security Card, driver's license, passport, etc"
                    },
                    {
                      rowheader:"Last Name",
                      rowvalue:"Enter last name as it appears on legal documents such as a Social Security Card, driver's license, passport, etc."
                    },
                    {
                      rowheader:"Email",
                      rowvalue:"Enter your email address."
                    },
                    {
                      rowheader:"Mobile Number ",
                      rowvalue:"Enter your 10-digit mobile number. \n This is an optional field; you do not have to provide a mobile number. "
                    },
                    {
                      rowheader:"ZIP Code",
                      rowvalue:"Enter your 5-digit ZIP code."
                    },
                    {
                      rowheader:"How can we contact you?",
                      rowvalue:"Select contact preference: by email or mobile. \n If you select \"mobile\" here, you must provide a mobile number."
                    },
                    {
                      rowheader:"User ID",
                      rowvalue:"Create a user ID (a name for your account). \n User ID Guidelines: \n • Your User ID must be at least eight (8) characters long \n • Your User ID is not case sensitive "
                    },
                    {
                      rowheader:"Password ",
                      rowvalue:"Create a password for your account. \n Follow the Password Guidelines below when selecting your password. \n Password Guidelines: \n • Your password must be 10 to 32 characters. \n • Your password is case-sensitive. \n • Your password must include at least one upper case, one lower case, one number, and one special character. \n • Allowable Special characters are: question mark (?),pound sign (#), at sign (@), underscore (_), equal sign (=), dollar sign ($), colon (:), hyphen (-), or period (.)"
                    },
                    {
                      rowheader:"Show Password ",
                      rowvalue:"Your password is normally hidden. You can click on this checkbox to show your password."
                    },
                    {
                      rowheader:"Confirm Password ",
                      rowvalue:"Enter your password again for confirmation. Your passwords must match."
                    },
                    {
                      rowheader:"Select your Security question",
                      rowvalue:"You'll need to choose three security questions and provide answers to them. You'll be asked these questions if you forget your User ID or password or if your account gets locked. Choose a Security Question from the drop-down list."
                    },
                    {
                      rowheader:"Type your answer",
                      rowvalue:"Provide an answer to your selected security question."
                    },
                    {
                      rowheader:"Terms and Conditions",
                      rowvalue:"Read the terms and conditions in this box."
                    },
                    {
                      rowheader:"I agree to the Terms and Conditions",
                      rowvalue:"You must accept the Terms and Conditions to create your account. Put a checkmark in this box to confirm that you agree to the Terms and Conditions."
                    },
                    {
                      rowheader:"CREATE ACCOUNT",
                      rowvalue:"Click on this button to create your account. \n If your account was created, you'll get a \"Success\" message confirming that the account was successfully created. \n \n You'll see an error message if your information wasn't entered correctly. Correct the error, then click the CREATE ACCOUNT button again"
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
            name: "What programs can I apply for using the online application?",
            id: "1.3.1",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: [
              {
                text:
                  "Using the online application, you may apply for healthcare, the Supplemental Nutrition Assistance Program (SNAP), and Temporary Assistance to Needy Families (TANF) benefits. "
              },
            ],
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
            details: [
              {
                text:
                  "By applying online, you'll only need to fill out one form, even if you're applying for more than one benefit program. You'll be able to check your application status at any time, view notifications sent to you and upload and submit documents needed to make an eligibility determination. "
              },
            ],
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
            details: [
              {
                text:
                  "1. You can start your application by clicking the APPLY NOW button on the Portal Homepage. Select the programs you want to apply for on the Apply for One or More Programs tile, then click the APPLY NOW button. Enter your User ID and password to log in. If you don't have an account, create one by clicking the CREATE an ACCOUNT button.\n 2. If you performed a screening, you may start your application by clicking the APPLY NOW button on the Screening Results page. \n3. You may also start your application by clicking the APPLY NOW button on your Dashboard – HOME page. Select the programs you want to apply for on the Apply for Benefits tile, then click the APPLY NOW button. "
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
        name:
          "HOW DOES THE STATE KEEP ME INFORMED ABOUT PROGRAMS AND BENEFITS?",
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
            name: "Messages, Notifications and Announcements from the state",
            id: "1.4.1",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: [
              {
                text:
                  "You will see all the notifications sent to you by the State in your Inbox. For example, whenever a notification is sent to you regarding a change in your benefits, a request for information, or notices about your renewals, you'll see them in your Inbox. You will also be able to see general State announcements and messages, for example, when the annual open enrollment period begins for healthcare. Some of the more important messages may scroll across the top of this website landing page. Other announcements can be seen in the Announcement tile on your Dashboard - Home page. ",
              },
            ],
            style: {
              class: "dynamic-cust-mrgn-oneLine",
              colWidth: "6"
            }
          },
          {
            name: "Learn about Healthcare programs, SNAP and TANF",
            id: "1.4.2",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: [
              {
                text:
                  "On this page, there are links to additional information about healthcare programs, Supplemental Nutrition Assistance Program (SNAP), and Temporary Assistance to Needy Families (TANF). Links can be displayed in bold blue text or as underlined text. Links can also appear as a button or icon. Click on these links to learn more about the programs.",
              },
            ],
            style: {
              class: "dynamic-cust-mrgn-oneLine",
              colWidth: "6"
            }
          },
          {
            name:
              "Learn about other programs not part of the online application",
            id: "1.4.3",
            // "api_key": "medicalExpensesDetails.medicalExpenseType",
            component: "text",
            href: "",
            details: [
              {
                text:
                  "There are also links on this landing page for other programs which are not part of this online application. You can learn more about these programs by clicking on those links. Some of the programs you can learn about are health coverage through the Federal or your state’s Health Insurance Market Place, Child Care Assistance, Adult Day Care Assistance, Educational Assistance, Employment Services, and Legal Help.",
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
};

export default aboutthissitejson;
