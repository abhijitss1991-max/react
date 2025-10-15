const managemyaccountjson={
  stateId: "GA",
  languageId: "en",
  screenName: "Manage Account",
  pageId: "88",
  id: 88,
  pageName: "Manage Account page",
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
    text: "MANAGING MY ACCOUNT - Help page",
    welcome_message: "Welcome to Managing My Account Articles"
  },
  accordions: {
      name: "ManageAccount",
      id: "1",

      fields: [
        {
          name:
            "Creating, Managing and Retrieving my User name and password",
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
              name: "Creating a User Name and Password",
              id: "1.1.1",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: 
            [
            {
              text:"Click the CREATE AN ACCOUNT link. On the Account Creation page, fill in the fields as shown below."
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
                    rowheader:"Show Password ",
                    rowvalue:"Your password is normally hidden. You can click on this checkbox to show your password in the Confirm Password field."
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
                    rowheader:"Select your Security question",
                    rowvalue:"Choose the second security question from the drop-down list."
                  },
                  {
                    rowheader:"Type your answer",
                    rowvalue:"Provide an answer to your second security question."
                  },
                  {
                    rowheader:"Select your Security question",
                    rowvalue:"Choose the third security question from the drop-down list."
                  },
                  {
                    rowheader:"Type your answer",
                    rowvalue:"Provide an answer to your third security question."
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
                  {
                    rowheader:"Back to Login",
                    rowvalue:"If you do not want to create an account at this time, click the BACK TO LOGIN button to return to the Login page."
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
              name: "When do I change my user name and password?",
              id: "1.1.2",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: [
                {
                  text:
                    "Your password expires every 90 days. The system will display a reminder 15 days before the password expiration date, but you must log in to the Dashboard to see this reminder. At that time, you will have the option to change your password. You can click the UPDATE NOW button to change your password or you can click NOT NOW to change your password later. If your password has already expired, you'll have to change it before you can log into the Dashboard. You may also change your password at any time by going to MY ACCOUNT – MY PROFILE page. In your MY PROFILE page, click UPDATE PASSWORD to update your password. "
                },
              ],
              style: {
                class: "dynamic-cust-mrgn-oneLine",
                colWidth: "6"
              }
            },
            {
              name: "What if I forgot my user name and password?",
              id: "1.1.3",
              // "api_key": "medicalExpensesDetails.medicalExpenseType",
              component: "text",
              href: "",
              details: 
              [
                {
                  text: "You will be able to recover your user name or password if you forget them. \n Forgot User ID \n If you have forgotten your User ID, click the FORGOT USER ID link on the Login screen. Enter the information below and click the SUBMIT button. "
                },
                
                {
                  table:
                  {
                    mainHeadline : "APPLICATION PAGE - Forgot User ID",
                    tablevalues: 
                    [
                      {
                        rowheader:"First Name",
                        rowvalue:"Enter your first name."
                      },
                      {
                        rowheader:"Last Name",
                        rowvalue:"Enter your last name."
                      },
                      {
                        rowheader:"Email",
                        rowvalue:"Enter your email address."
                      },
                      {
                        rowheader:"SUBMIT ",
                        rowvalue:"Click the SUBMIT button."
                      },
                    ]
                  }
                },
                {
                  text: "If the system does not find a match with the information you entered, a popup message will ask you to check your information and try again. If the system finds a match, you will be asked one of your security questions. If you answer the question correctly the system will display your User ID. If you cannot answer the first security question correctly, the system will ask you your second security question. If you cannot answer that one correctly, it will ask you your third security question. If you can not answer any of the security questions correctly your account will be locked and you need to call 1-800-XXX-XXXX number for help unlocking your account "
                },
                {
                  text: "Forgot Password \n If you have forgotten your password, click the FORGOT PASSWORD link on the Login screen. Enter your User ID and click the SUBMIT button.  You need to answer any one of the three security questions you chose when you created your account. If you answer any one question correctly out of three, you will be able to change your password successfully. Your new password cannot be the same as any of your last six passwords.  If you did not answer any of the three questions correctly, your account will be locked and you need to call 1-800-XXX-XXXX number for help unlocking your account.  If you have entered your user ID correctly but entered your password incorrectly 5 times within 30 minutes, then the system will lock your account temporarily due to the invalid login attempts. Your account will be unlocked after 30 minutes at which time you can try logging in again."
                },
                {
                  table:
                  {
                    mainHeadline : "APPLICATION PAGE - Change Password",
                    tablevalues: 
                    [
                      {
                        rowheader:"Password",
                        rowvalue:"Create a new password for your account. Your new password cannot be the same as any of your last 6 passwords. \n Follow the Password Guidelines below when selecting your password. \n Password Guidelines: \n • Your password must be 10 to 32 characters. \n • Your password is case-sensitive. \n • Your password must include at least one upper case, one lower case, one number, and one special character. \n • Allowable Special characters are: question mark (?), pound sign (#), at sign (@), underscore (_), equal sign (=), dollar sign ($), colon (:), hyphen (-), or period (.) "
                      },
                      {
                        rowheader:"Show Password",
                        rowvalue:"Your password is normally hidden. You can click on this checkbox to show your password."
                      },
                      {
                        rowheader:"Confirm Password",
                        rowvalue:"Enter your password again for confirmation. Your passwords must match."
                      },
                      {
                        rowheader:"Show Password",
                        rowvalue:"Your password is normally hidden. You can click on this checkbox to show your password."
                      },
                      {
                        rowheader:"SUBMIT",
                        rowvalue:"Click the SUBMIT button to change your password."
                      }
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
        }
      ]
    }
  
}


export default managemyaccountjson


