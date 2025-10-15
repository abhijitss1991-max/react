export const mockdata = {
    planSelectionData : { 
        data: {
        "Benefits": [
            {
                "id": "615912",
                "text": "Co-pay"
            },
            {
                "id": "615913",
                "text": "Diabetic Care"
            },
            {
                "id": "615914",
                "text": "Health Living and Wellness Center"
            },
            {
                "id": "615915",
                "text": "Help and Transportation"
            },
            {
                "id": "615916",
                "text": "Kids Health"
            },
            {
                "id": "615917",
                "text": "Pain Management"
            },
            {
                "id": "615918",
                "text": "How much I have to pay for service"
            },
            {
                "id": "615919",
                "text": "Pregnancy Care"
            },
            {
                "id": "615920",
                "text": "Vision Services"
            },
            {
                "id": "615921",
                "text": "Renal Dialysis"
            },
            {
                "id": "615922",
                "text": "Mental Health Services"
            }, 
            {
                "id": "615923",
                "text": "If you are taking any medicines or are concerned if a specific brand of medicine is included in the plan’s formulary (preferred drug list)",            
                "programId": "P014"
            }
        ],
        "content": {
            "paragraph": {
                "text": "Please select your household member(s) and then click on the selection box that best fits your needs."
            },
            "benefit": {
                "title": "What kind of Benefits are important to you?"
            },
            "members":  {
                "title": "Select Plan For"
            },
            "carousel":  {
                "mainTitle": "Four plans are available in your area. Select the plan, which best matches your need"
                

            },
            "carouselCard":{
                "accordionTitle": "Select all Benefits & Details"
            },
            "viewDetailsButton": 
                {
                    "id": "568",
                    "href": "#",
                    "text": "View Details",
                    "target": "",
                    "name": "viewdetails",
                    "className": "btn-dark small ripple btn btn-primary",
                    "isDisabled":true,
                    "buttonType" : "button"
            },
            "compareButton": 
            {
                "id": "568",
                "href": "#",
                "text": "Compare",
                "target": "",
                "name": "compare",
                "className": "btn-dark small ripple btn btn-primary compare-btn",
                "isDisabled":true,
                "buttonType" : "button",
                "compareTitle": "Click up to 3 plans to compare"
            },
            "goBack":{
                "name": "Back"
            },
            "next":{
                "name": "Next"
            },
            "select" : {
                "name": "Select"
            },
            "SelectProviderFor": {
                "name": "Selected Provider"
            },
            "SelectPlanFor": {
                "name": "Select Plan"
            }

        
            
        }
        }
    },
    benefitsData:{data: [
      { id: '615912', name: 'Co-pay', Description:"my test" },
      { id: '615913', name: 'DiabeticCare', Description:"my test"  },
      { id: '615914', name: 'HealthLivingandWellnessCenter', Description:"my test"  },
      { id: '615915', name: 'HelpandTransportation', Description:"my test"  },
      { id: '615916', name: 'KidsHealth', Description:"my test"  },
      { id: '615917', name: 'PainManagement', Description:"my test"  },
      { id: '615918', name: 'HowmuchIhavetopayforservice' , Description:"my test"  },
      { id: '615919', name: 'PregnancyCare', Description:"my test"  },
      { id: '615920', name: 'VisionServices', Description:"my test"  },
      { id: '615921', name: 'RenalDialysis', Description:"my test"  },
      { id: '615922', name: 'MentalHealthServices', Description:"my test"  }
    ]
    },
    storeBenefits: {data:[ 
      {id: '615912', text: 'Co-pay' },
      { id: '615913', text: 'Diabetic Care' },
      { id: '615914', text: 'Health Living and Wellness Center' },
      { id: '615915', text: 'Help and Transportation' },
      { id: '615916', text: 'Kids Health' },
      { id: '615917', text: 'Pain Management' },
      { id: '615918', text: 'How much I have to pay for service' },
      { id: '615919', text: 'Pregnancy Care' },
      { id: '615920', text: 'Vision Services' },
      { id: '615921', text: 'Renal Dialysis' },
      { id: '615922', text: 'Mental Health Services' }
    ]},
    planDetailsData: {  
        data: {
        "plans": [
        { "planId": 1, 
          "planName": "Aetna", 
          "planRating": 5.0,
          "planDescription": "Aetna Better Health® of New Jersey",
          "planAvailable": "Available in ALL counties", 
          "planCode": "1-855-232-3596 • TTY 711 (24/7)",
          "planUrl": "www.aetnabetterhealth.com/nj",        
          "benefits": [
            {
              "name": "Copay",
              "Rating": 3.0,
              "id": "615912"
            },
            {
              "name": "Diabetic Care",
              "Rating": 3.0,
              "id": "615913"
            },
            {
              "name": "Healthy Living & Wellness Incentives",
              "Rating": 5.0,
              "Description":  "Earn rewards for health and wellness Our incentive program rewards members for completing eligible health screenings such as: <ul><li>Adolescent Well-Care (ages 12-21)</li><li>Mammogram - Breast Cancer Screening (every year from age 40-74) and Cervical Cancer Screening (pap test) (starting at age 20)</li><li>Lead Screening (ages 0-6)</li><li>Postpartum Care (21-56 days after having your baby. C-section may require two visits)</li></ul> Call Member Services to learn more about the program. Must be an Aetna Better Health member for one year to be eligible for program.",
              "id": "615914"
            },
            {
              "name": "Help and Transportation",
              "Rating": 3.0,
              "Description": "Access to a 24/7 nurse line for health advice Call 1-855-232-3596 (TTY: 711) and press 4. Nurses are always ready to help.",
              "id": "615915"
            },
            {
              "name": "Kids Health",
              "Rating": 3.0,
              "Description": "Dental Home Program from children 0-20 years old Your child gets a comprehensive dental package with us. A dental home is the office where your child will get his or her dental and oral health care. Your child’s dental home delivers care in a complete and family centered way. There is no co-payment for routine/preventive dental visits and no referral is needed to see a dentist or dental specialist.",
              "id": "615916"
            },    
            {
              "name": "Pain Management",
              "Rating": 5.0,
              "id": "615917"
            },  
            {
              "name": "How much I have to pay for service",
              "Rating": 3.0,
              "id": "615918"
            },  
            {
              "name": "Pregnancy Care",
              "Rating": 5.0,
              "Description": "Maternity care is provided.",
              "id": "615919"
            },
            {
              "name": "Vision Services",
              "Rating": 5.0,
              "Description": "Comprehensive dental care and vision care.",
              "id": "615920"
            },
            {
              "name": "Renal Dialysis",
              "Rating": 3.0,
              "id": "615921"
            },
            {
              "name": "Mental Health Services",
              "Rating": 5.0,
              "id": "615922"
            },
            {
              "name": "Prescription", 
              "Rating": 5.0, 
              "Description": "Pharmacy services. * *Co-pays may apply for some NJ FamilyCare members.",
              "programId": "P014",
              "id": "615923"
            } ,     
            {
              "id": "615924",
              "name": "Nurses Help Line",
               "Description": "Access to a 24/7 nurse line for health advice Call 1-855-232-3596 (TTY: 711) and press 4. Nurses are always ready to help."
            },
            {
              "name": "Special Needs Care",
              "Rating": 5.0,
              "id": "615925"
            },
            {
              "id": "615926",
              "name": "Other",
              "Description": "Get more with PLAN A, rewards, and plan perks you won’t want to miss<ul> <li>Access top, local providers - no referrals needed</li><li>Comprehensive dental care and vision care,</li><li>Wellness exams</li><li>Maternity care, * and</li><li>Pharmacy services. * *Co-pays may apply for some NJ FamilyCare members.</li></ul>When health is on your mind, keep us top of mind."
            }    
          ]
        },
        {
          "planId": 2,
          "planName": "Horizon",
          "planRating": 5.0,
          "planDescription": "Horizon NJ Health",
          "planAvailable": "Available in ALL counties",
          "planCode": "1-800-682-9090 • TTY 711", 
          "planUrl": "www.horizonnjhealth.com", 
         
          
          "benefits": [
            {
              "name": "Copay",
              "Rating": 3.0,
              "id": "615912"
            },
            {
              "name": "Diabetic Care",
              "Rating": 3.0,
              "id": "615913"
            },
            {
              "name": "Healthy Living & Wellness Incentives",
              "Rating": 5.0,
              "Description":  "Throughout the year, Horizon Healthy Journey will remind you when it is time for your health screenings or services. You may here from us through live or automated calls, or we send you reminders in the mail.",
              "id": "615914"
            },
            {
              "name": "Help and Transportation",
              "Rating": 3.0,
              "id": "615915"
            },
            {
              "name": "Kids Health",
              "Rating": 3.0,
              "id": "615916"
            },    
            {
              "name": "Pain Management",
              "Rating": 5.0,
              "id": "615917"
            },  
            {
              "name": "How much I have to pay for service",
              "Rating": 3.0,
              "id": "615918"
            },  
            {
              "name": "Pregnancy Care",
              "Rating": 5.0,
              "Description": "Healthy Pregnancy Program to support you all the way through to delivery and your baby’s first 60 days. Get routine Ob/Gyn visits, care management services, nutritional advice and breast-feeding help.",          
              "id": "615919"
            },
            {
              "name": "Vision Services",
              "Rating": 5.0,
              "Description": "Coverage for contact lenses and glasses plus other vision benefits.",
              "id": "615920"
            },
            {
              "name": "Renal Dialysis",
              "Rating": 3.0,
              "id": "615921"
            },
            {
              "name": "Mental Health Services",
              "Rating": 5.0,
              "id": "615922"
            },
            {
              "name": "Prescription", 
              "Rating": 5.0, 
              "Description": "Prescription drug coverage for those provided by your doctor, as well as some over-the-counter medicines.",
              "programId": "P014",          
              "id": "615923"
            },
            {
              "id": "615924",
              "name": "Nurses Help Line",
              "Description": "Nurse Helpline to answer your medical questions and a Members Services Helpline to answer your questions about your plan, available to you 24 hours a day, seven days a week"
            },
            {
              "name": "Special Needs Care",
              "Rating": 5.0,
              "id": "615925",
              "Description": "Care Managers available to Members with Special Needs to help enhance the quality of our members’ care. Nothing is more important to us than your family’s good health. We are here for you when you need us the most."
            },
            {
              "id": "615926",
              "name": "Other",
              "Description": "Keeping You and Your Family Healthy: The only NJ FamilyCare plan from Horizon Blue Cross Blue Shield of New Jersey. We are your hometown health plan. Get the benefits your family is looking for with Horizon NJ Health. Managed Long Term Services & Supports (MLTSS) program for people who need health and long-term care services like home and personal care to stay in their homes."
            }    
          ]
          
          },
        {
          "planId": 3, 
          "planName": "WellCare", 
          "planRating": 5.0, 
          "planDescription": "WellCare Health Plans of New Jersey",    
          "planAvailable": "Available in ALL counties, except Hunterdon",
          "planCode": "1-888-453-2534 • TTY 711", 
          "planUrl": "www.wellcare.com/New-Jersey", 
         
          
          "benefits": [
            {
              "name": "Copay",
              "Rating": 3.0,        
              "id": "615912"
            },
            {
              "name": "Diabetic Care",
              "Rating": 3.0,               
              "id": "615913"
            },
            {
              "name": "Healthy Living & Wellness Incentives",
              "Rating": 5.0,
              "Description": "Health and Wellness Website: This resource gives tips to help you and your loved ones stay healthy.",               
              "id": "615914"
      
            },
             {                
              "name": "Help and Transportation",
              "Rating": 3.0,
              "Description": "Member Assistance:<ul><li>Personal help arranging doctor appointments, social services, and more.</li><li>All materials are available in English, Spanish, and other languages upon request.</li><li>Translation services available to members who are hearing-impaired, or who speak a language other than English.</li></ul>Community Resources: Our dedicated CommUnity Assistance Line connects you with local, community-based services such as food, transportation, child care and more.",                      
              "id": "615915"
             },
            {
              "name": "Kids Health",
              "Rating": 3.0,
              "id": "615916"
            },    
            {
              "name": "Pain Management",
              "Rating": 5.0,      
              "id": "615917"
            },  
            {
              "name": "How much I have to pay for service",
              "Rating": 3.0,           
              "id": "615918"
            },  
            {
              "name": "Pregnancy Care",
              "Rating": 5.0,
              "Description": "Prenatal Rewards Program: This program helps our moms-to-be focus on staying healthy and going to all their doctor visits during their pregnancy. Members who complete the program can earn a free gift.",
                      
              "id": "615919"
            },
            {
              "name": "Vision Services",
              "Rating": 5.0,
                      
              "id": "615920"
            },
            {
              "name": "Renal Dialysis",
              "Rating": 3.0,               
              "id": "615921"
            },
            {
              "name": "Mental Health Services",
              "Rating": 5.0,
                      
              "id": "615922"
            } ,
            {
              "name": "Prescription", 
              "Rating": 5.0, 
              "Description": "Coverage for medicine provided by your providers.",
              "programId": "P014",               
              "id": "615923"
            },
            {
                "Description": "24-Hour Nurse Advice Line: All members can call to receive medical advice from registered nurses 24 hours a day, 7 days a week, every day of the year.",
                "name": "Nurses Help Line",
                "id": "615924"
            },
            {
              "name": "Special Needs Care",
              "Rating": 5.0,
              "id": "615925",
              "Description": "Care Management: We offer targeted care management programs to children and adults. Some programs include:• Asthma • Diabetes • HIV/AIDS • High Risk Pregnancy Care managers are trained to help members, their family and their PCP’s arrange services (including referrals to special care facilities for highly specialized care) that may be needed to manage illnesses. Choosing a health care plan is a big decision and we want you to have the facts you need to make the choice that’s right for you."
            },
            {
              "id": "615926",
              "name": "Other",
              "Description": "Putting you first: At WellCare, we put you and your family first. This means you get the care and services you."
            }        
          ]
      
        },
        {
          "planId": 4, 
          "planName": "Amerigroup",
          "planRating": 5.0, 
          "planDescription": "Amerigroup New Jersey, Inc.",    
          "planAvailable": "Available in ALL counties",
          "planCode": "1-877-453-4080 • TTY 711", 
          "planUrl": "www.myamerigroup.com/nj", 
          "benefits": 
             [ {
                "name": "Copay",
                "Rating": 3.0,                   
                "id": "615912"
              },
              {
                "name": "Diabetic Care",
                "Rating": 3.0,                             
                "id": "615913"
              },
              {
                "name": "Healthy Living & Wellness Incentives",
                "Rating": 5.0,
                "Description": "Gift cards for completing recommended health screenings, such as: lead screenings for children and diabetes services, such as an annual eye exam and Hemoglobin A1c testing.",     
                "id": "615914"
              },
              {
                  "name": "Help and Transportation",
                  "Rating": 3.0,
                  "Description": "Free Online Resources: for members to help find food, jobs, housing and other things you may need in the community.<br>Community Events and Workshops: about asthma, diabetes, nutrition, stress relief, & more.</br>",
                  "id": "615915"
              },
              {
                "name": "Kids Health",
                "Rating": 3.0,
                "id": "615916"
              },    
              {
                "name": "Pain Management",
                "Rating": 5.0,
                "id": "615917"
              },  
              {
                "name": "How much I have to pay for service",
                "Rating": 3.0,
                "id": "615918"
              },  
              {
                "name": "Pregnancy Care",
                "Rating": 5.0,
                "Description": "Extra Support to Moms: A program with healthy rewards to help support you through pregnancy, delivery, and your baby’s first few months.",
                "id": "615919"
              },
              {
                "name": "Vision Services",
                "Rating": 5.0,
                "Description": "Eye and Dental Benefits: Get routine preventive vision and dental care, including a $100 credit toward contact lenses for qualifying members, selected frames and more.",
                "id": "615920"
              },
              {
                "name": "Renal Dialysis",
                "Rating": 3.0,
                "id": "615921"
              },
              {
                "name": "Mental Health Services",
                "Rating": 5.0,
                "id": "615922"
              } ,
              {"name": "Prescription", 
                "Rating": 5.0, 
                "Description": "Prescription Drug Coverage for the medicine you need to stay in good health.<br></br>Over-the-Counter Drugs: Money for OTC items every quarter — no prescription needed.",
                "programId": "P014",
                "id": "615923"
              },
              {
                "id": "615924",
                "name": "Nurses Help Line",
                "Description": "24-Hour Nurse HelpLine: Get medical advice and information from a nurse 24 hours a day, 7 days a week."
              },
              {
                "name": "Special Needs Care",
                "Rating": 5.0,
                "id": "615925",
                "Description": "Special Needs Care Management: All members with special needs have a Care Manager to assist with an individualized plan of care, scheduling of appointments, and arranging transportation to appointments when needed."
              },
              {
                "id": "615926",
                "name": "Other",
                "Description": "Since 1996, Amerigroup Community Care has proudly served NJ FamilyCare members in New Jersey. With our experience, we understand what you want from a health plan. Let us help you get the most from your NJ FamilyCare benefits!<br></br>No Referrals Needed: See any of our in-network providers, not just limited to primary care, dentists and OB/GYNs."
              }         
            ]
          }
        ]
        }
    },     
    providerPlan: {  
        data: {
        "plans": [
        { "planId": 1, 
          "PlanName": "Aetna", 
          "planRating": 5.0,
          "planDescription": "Aetna Better Health® of New Jersey",
          "planAvailable": "Available in ALL counties", 
          "planCode": "1-855-232-3596 • TTY 711 (24/7)",
          "planUrl": "www.aetnabetterhealth.com/nj",        
          "benefits": [
            {
              "name": "Copay",
              "Rating": 3.0,
              "id": "615912"
            },
            {
              "name": "Diabetic Care",
              "Rating": 3.0,
              "id": "615913"
            },
            {
              "name": "Healthy Living & Wellness Incentives",
              "Rating": 5.0,
              "Description":  "Earn rewards for health and wellness Our incentive program rewards members for completing eligible health screenings such as: <ul><li>Adolescent Well-Care (ages 12-21)</li><li>Mammogram - Breast Cancer Screening (every year from age 40-74) and Cervical Cancer Screening (pap test) (starting at age 20)</li><li>Lead Screening (ages 0-6)</li><li>Postpartum Care (21-56 days after having your baby. C-section may require two visits)</li></ul> Call Member Services to learn more about the program. Must be an Aetna Better Health member for one year to be eligible for program.",
              "id": "615914"
            },
            {
              "name": "Help and Transportation",
              "Rating": 3.0,
              "Description": "Access to a 24/7 nurse line for health advice Call 1-855-232-3596 (TTY: 711) and press 4. Nurses are always ready to help.",
              "id": "615915"
            },
            {
              "name": "Kids Health",
              "Rating": 3.0,
              "Description": "Dental Home Program from children 0-20 years old Your child gets a comprehensive dental package with us. A dental home is the office where your child will get his or her dental and oral health care. Your child’s dental home delivers care in a complete and family centered way. There is no co-payment for routine/preventive dental visits and no referral is needed to see a dentist or dental specialist.",
              "id": "615916"
            },    
            {
              "name": "Pain Management",
              "Rating": 5.0,
              "id": "615917"
            },  
            {
              "name": "How much I have to pay for service",
              "Rating": 3.0,
              "id": "615918"
            },  
            {
              "name": "Pregnancy Care",
              "Rating": 5.0,
              "Description": "Maternity care is provided.",
              "id": "615919"
            },
            {
              "name": "Vision Services",
              "Rating": 5.0,
              "Description": "Comprehensive dental care and vision care.",
              "id": "615920"
            },
            {
              "name": "Renal Dialysis",
              "Rating": 3.0,
              "id": "615921"
            },
            {
              "name": "Mental Health Services",
              "Rating": 5.0,
              "id": "615922"
            },
            {
              "name": "Prescription", 
              "Rating": 5.0, 
              "Description": "Pharmacy services. * *Co-pays may apply for some NJ FamilyCare members.",
              "programId": "P014",
              "id": "615923"
            } ,     
            {
              "id": "615924",
              "name": "Nurses Help Line",
               "Description": "Access to a 24/7 nurse line for health advice Call 1-855-232-3596 (TTY: 711) and press 4. Nurses are always ready to help."
            },
            {
              "name": "Special Needs Care",
              "Rating": 5.0,
              "id": "615925"
            },
            {
              "id": "615926",
              "name": "Other",
              "Description": "Get more with PLAN A, rewards, and plan perks you won’t want to miss<ul> <li>Access top, local providers - no referrals needed</li><li>Comprehensive dental care and vision care,</li><li>Wellness exams</li><li>Maternity care, * and</li><li>Pharmacy services. * *Co-pays may apply for some NJ FamilyCare members.</li></ul>When health is on your mind, keep us top of mind."
            }    
          ]
        },
        {
          "planId": 2,
          "PlanName": "Horizon",
          "planRating": 5.0,
          "planDescription": "Horizon NJ Health",
          "planAvailable": "Available in ALL counties",
          "planCode": "1-800-682-9090 • TTY 711", 
          "planUrl": "www.horizonnjhealth.com", 
         
          
          "benefits": [
            {
              "name": "Copay",
              "Rating": 3.0,
              "id": "615912"
            },
            {
              "name": "Diabetic Care",
              "Rating": 3.0,
              "id": "615913"
            },
            {
              "name": "Healthy Living & Wellness Incentives",
              "Rating": 5.0,
              "Description":  "Throughout the year, Horizon Healthy Journey will remind you when it is time for your health screenings or services. You may here from us through live or automated calls, or we send you reminders in the mail.",
              "id": "615914"
            },
            {
              "name": "Help and Transportation",
              "Rating": 3.0,
              "id": "615915"
            },
            {
              "name": "Kids Health",
              "Rating": 3.0,
              "id": "615916"
            },    
            {
              "name": "Pain Management",
              "Rating": 5.0,
              "id": "615917"
            },  
            {
              "name": "How much I have to pay for service",
              "Rating": 3.0,
              "id": "615918"
            },  
            {
              "name": "Pregnancy Care",
              "Rating": 5.0,
              "Description": "Healthy Pregnancy Program to support you all the way through to delivery and your baby’s first 60 days. Get routine Ob/Gyn visits, care management services, nutritional advice and breast-feeding help.",          
              "id": "615919"
            },
            {
              "name": "Vision Services",
              "Rating": 5.0,
              "Description": "Coverage for contact lenses and glasses plus other vision benefits.",
              "id": "615920"
            },
            {
              "name": "Renal Dialysis",
              "Rating": 3.0,
              "id": "615921"
            },
            {
              "name": "Mental Health Services",
              "Rating": 5.0,
              "id": "615922"
            },
            {
              "name": "Prescription", 
              "Rating": 5.0, 
              "Description": "Prescription drug coverage for those provided by your doctor, as well as some over-the-counter medicines.",
              "programId": "P014",          
              "id": "615923"
            },
            {
              "id": "615924",
              "name": "Nurses Help Line",
              "Description": "Nurse Helpline to answer your medical questions and a Members Services Helpline to answer your questions about your plan, available to you 24 hours a day, seven days a week"
            },
            {
              "name": "Special Needs Care",
              "Rating": 5.0,
              "id": "615925",
              "Description": "Care Managers available to Members with Special Needs to help enhance the quality of our members’ care. Nothing is more important to us than your family’s good health. We are here for you when you need us the most."
            },
            {
              "id": "615926",
              "name": "Other",
              "Description": "Keeping You and Your Family Healthy: The only NJ FamilyCare plan from Horizon Blue Cross Blue Shield of New Jersey. We are your hometown health plan. Get the benefits your family is looking for with Horizon NJ Health. Managed Long Term Services & Supports (MLTSS) program for people who need health and long-term care services like home and personal care to stay in their homes."
            }    
          ]
          
          },
        {
          "planId": 3, 
          "PlanName": "WellCare", 
          "planRating": 5.0, 
          "planDescription": "WellCare Health Plans of New Jersey",    
          "planAvailable": "Available in ALL counties, except Hunterdon",
          "planCode": "1-888-453-2534 • TTY 711", 
          "planUrl": "www.wellcare.com/New-Jersey", 
         
          
          "benefits": [
            {
              "name": "Copay",
              "Rating": 3.0,        
              "id": "615912"
            },
            {
              "name": "Diabetic Care",
              "Rating": 3.0,               
              "id": "615913"
            },
            {
              "name": "Healthy Living & Wellness Incentives",
              "Rating": 5.0,
              "Description": "Health and Wellness Website: This resource gives tips to help you and your loved ones stay healthy.",               
              "id": "615914"
      
            },
             {                
              "name": "Help and Transportation",
              "Rating": 3.0,
              "Description": "Member Assistance:<ul><li>Personal help arranging doctor appointments, social services, and more.</li><li>All materials are available in English, Spanish, and other languages upon request.</li><li>Translation services available to members who are hearing-impaired, or who speak a language other than English.</li></ul>Community Resources: Our dedicated CommUnity Assistance Line connects you with local, community-based services such as food, transportation, child care and more.",                      
              "id": "615915"
             },
            {
              "name": "Kids Health",
              "Rating": 3.0,
              "id": "615916"
            },    
            {
              "name": "Pain Management",
              "Rating": 5.0,      
              "id": "615917"
            },  
            {
              "name": "How much I have to pay for service",
              "Rating": 3.0,           
              "id": "615918"
            },  
            {
              "name": "Pregnancy Care",
              "Rating": 5.0,
              "Description": "Prenatal Rewards Program: This program helps our moms-to-be focus on staying healthy and going to all their doctor visits during their pregnancy. Members who complete the program can earn a free gift.",
                      
              "id": "615919"
            },
            {
              "name": "Vision Services",
              "Rating": 5.0,
                      
              "id": "615920"
            },
            {
              "name": "Renal Dialysis",
              "Rating": 3.0,               
              "id": "615921"
            },
            {
              "name": "Mental Health Services",
              "Rating": 5.0,
                      
              "id": "615922"
            } ,
            {
              "name": "Prescription", 
              "Rating": 5.0, 
              "Description": "Coverage for medicine provided by your providers.",
              "programId": "P014",               
              "id": "615923"
            },
            {
                "Description": "24-Hour Nurse Advice Line: All members can call to receive medical advice from registered nurses 24 hours a day, 7 days a week, every day of the year.",
                "name": "Nurses Help Line",
                "id": "615924"
            },
            {
              "name": "Special Needs Care",
              "Rating": 5.0,
              "id": "615925",
              "Description": "Care Management: We offer targeted care management programs to children and adults. Some programs include:• Asthma • Diabetes • HIV/AIDS • High Risk Pregnancy Care managers are trained to help members, their family and their PCP’s arrange services (including referrals to special care facilities for highly specialized care) that may be needed to manage illnesses. Choosing a health care plan is a big decision and we want you to have the facts you need to make the choice that’s right for you."
            },
            {
              "id": "615926",
              "name": "Other",
              "Description": "Putting you first: At WellCare, we put you and your family first. This means you get the care and services you."
            }        
          ]
      
        },
        {
          "planId": 4, 
          "PlanName": "Amerigroup",
          "planRating": 5.0, 
          "planDescription": "Amerigroup New Jersey, Inc.",    
          "planAvailable": "Available in ALL counties",
          "planCode": "1-877-453-4080 • TTY 711", 
          "planUrl": "www.myamerigroup.com/nj", 
          "benefits": 
             [ {
                "name": "Copay",
                "Rating": 3.0,                   
                "id": "615912"
              },
              {
                "name": "Diabetic Care",
                "Rating": 3.0,                             
                "id": "615913"
              },
              {
                "name": "Healthy Living & Wellness Incentives",
                "Rating": 5.0,
                "Description": "Gift cards for completing recommended health screenings, such as: lead screenings for children and diabetes services, such as an annual eye exam and Hemoglobin A1c testing.",     
                "id": "615914"
              },
              {
                  "name": "Help and Transportation",
                  "Rating": 3.0,
                  "Description": "Free Online Resources: for members to help find food, jobs, housing and other things you may need in the community.<br>Community Events and Workshops: about asthma, diabetes, nutrition, stress relief, & more.</br>",
                  "id": "615915"
              },
              {
                "name": "Kids Health",
                "Rating": 3.0,
                "id": "615916"
              },    
              {
                "name": "Pain Management",
                "Rating": 5.0,
                "id": "615917"
              },  
              {
                "name": "How much I have to pay for service",
                "Rating": 3.0,
                "id": "615918"
              },  
              {
                "name": "Pregnancy Care",
                "Rating": 5.0,
                "Description": "Extra Support to Moms: A program with healthy rewards to help support you through pregnancy, delivery, and your baby’s first few months.",
                "id": "615919"
              },
              {
                "name": "Vision Services",
                "Rating": 5.0,
                "Description": "Eye and Dental Benefits: Get routine preventive vision and dental care, including a $100 credit toward contact lenses for qualifying members, selected frames and more.",
                "id": "615920"
              },
              {
                "name": "Renal Dialysis",
                "Rating": 3.0,
                "id": "615921"
              },
              {
                "name": "Mental Health Services",
                "Rating": 5.0,
                "id": "615922"
              } ,
              {"name": "Prescription", 
                "Rating": 5.0, 
                "Description": "Prescription Drug Coverage for the medicine you need to stay in good health.<br></br>Over-the-Counter Drugs: Money for OTC items every quarter — no prescription needed.",
                "programId": "P014",
                "id": "615923"
              },
              {
                "id": "615924",
                "name": "Nurses Help Line",
                "Description": "24-Hour Nurse HelpLine: Get medical advice and information from a nurse 24 hours a day, 7 days a week."
              },
              {
                "name": "Special Needs Care",
                "Rating": 5.0,
                "id": "615925",
                "Description": "Special Needs Care Management: All members with special needs have a Care Manager to assist with an individualized plan of care, scheduling of appointments, and arranging transportation to appointments when needed."
              },
              {
                "id": "615926",
                "name": "Other",
                "Description": "Since 1996, Amerigroup Community Care has proudly served NJ FamilyCare members in New Jersey. With our experience, we understand what you want from a health plan. Let us help you get the most from your NJ FamilyCare benefits!<br></br>No Referrals Needed: See any of our in-network providers, not just limited to primary care, dentists and OB/GYNs."
              }         
            ]
          }
        ]
        }
    },   
    planReview: {
    data: {
        "stateId": "GA",
        "languageId": "en",
        "screenName": "planProviderReviewDetails",
        "pageId": "620",
        "pageName": "Plan & Provider Details - Review your changes",
        "reviewChangeScreen": {
          "content": {
            "disclosureText": {
              "text": "Review your household’s Plan & Provider selection details”. in the header of the “Plan & Provider Details - Review your changes",
              "id": 400
            },
            "messagetext": "Please review the selections you have made for your household member(s) before clicking on the SUBMIT button.",
            "sectionHeader": "Plan & Provider Details - Review your changes",
            "table": {
              "headers": [
                {
                  "id": "7001",
                  "text": "Member Name",
                  "field": "memberName",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "7002",
                  "text": "Date Of Birth",
                  "field": "dateOfBirth",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "7003",
                  "text": "Status",
                  "field": "planAndProviderSelection",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "7004",
                  "text": "Plan",
                  "field": "plan",
                  "nested": true,
                  "btn": true,
                  "btnData": {
                    "btnText": "Change Plan",
                    "alternateText": "Select Plan"
                  },
                  "nestedData": {
                    "id": "7011",
                    "text": "Plan",
                    "field": "planName"
                  }
                },
                {
                  "id": "7005",
                  "text": "Provider",
                  "field": "provider",
                  "nested": true,
                  "btn": true,
                  "btnData": {
                    "btnText": "Change Provider",
                    "alternateText": "Select Provider"
                  },
                  "nestedData": {
                    "id": "7012",
                    "text": "Provider",
                    "field": "providerName"
                  }
                }
              ],
              "isSelectableColumnRow": false,
              "isExpandable": false
            },
            "reviewButtons": {
              "backBtn": {
                "btnText": "Back"
              },
              "submitBtn": {
                "btnText": "Submit"
              }
            }
          }
        },
        "planStatus": {
          "notEnrolled": "Not Enrolled",
          "enrolled": "Enrolled",
          "plan": "No Plan Selected",
          "provider": "No Provider Selected",
          "pendingStatus": "Submission Pending"
        },
        "confirmationModal" : {
          "modalTitle" : "Confirmation Message",
          "btnOkText": "Ok",
          "btnAlternate":"Ok",
          "btnCancelText" : "Cancel",
          "modalParagraph":"You cannot change the Plan once submitted; however, you can change the provider through Report Changes later on if needed"
        }
      }
    },
    providerProviderDashboardLabelData :{
      data:{
        "stateId": "GA",
        "languageId": "en",
        "screenName": "planproviderdashboard",
        "pageId": "620",
        "pageName": "Plan ",
        "config": {
          "id": "1",
          "align": "center",
          "backgroundImage": {
            "url": "/src/resources/images/white_tick.png",
            "size": "",
            "alt": "",
            "position": "",
            "theme": "theme-background-light"
          },
          "className": "plan-provider-content",
          "theme": "theme-background-light"
        },
        "content": {
          "navigationButton": [
            {
              "className": "btn-dark small",
              "href": "#",
              "id": "300",
              "isDisabled": false,
              "name": "planchanges",
              "ref": "planchanges",
              "target": "",
              "text": "PLAN/PROVIDER CHANGES"
            },
            {
              "id": "301",
              "className": "btn-outline-dark small",
              "href": "#",
              "isDisabled": false,
              "name": "printThisPage",
              "target": "",
              "text": "Print This Page"
            }
          ],
          "paragraph": {
            "text": "Please select your household member(s) and then click on the selection box that best fits your needs."
          },
          "benefitDetail": {
            "config": {
              "id": "400",
              "align": "center",
              "theme": "theme-background-light-grey",
              "height": "tall",
              "className": "theme-background-dark",
              "headerText": "Plan & Provider Details"
            },
            "table": {
              "headers": [
                {
                  "id": "5001",
                  "text": "Member Name",
                  "field": "memberName",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "5002",
                  "text": "Date of Birth",
                  "field": "dateOfBirth",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "5003",
                  "text": "Status",
                  "field": "planAndProviderSelection",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "5004",
                  "text": "Plan",
                  "field": "plan",
                  "btn": false,
                  "nested": true,
                  "nestedData": {
                    "id": "6001",
                    "text": "Plan",
                    "field": "planName"
                  }
                },
                {
                  "id": "5005",
                  "text": "Provider",
                  "field": "provider",
                  "btn": false,
                  "nested": true,
                  "nestedData": {
                    "id": "6002",
                    "text": "Provider",
                    "field": "providerName"
                  }
                }
              ],
              "isSelectableColumnRow": true,
              "isExpandable": false
            }
          },
          "planProviderDetails": [
            {
              "id": 600,
              "title": "I know the PLAN, help me with the PROVIDER.",
              "content": "Click here if you know your HMO, but still have to find a Primary Care Physician for yourself and/or your household members.",
              "targetId": 1
            },
            {
              "id": 601,
              "title": "I know the PROVIDER, help me with the PLAN.",
              "content": "Click here if you know your Primary Care Physician, but still have to decide on a HMO for your household members.",
              "targetId": 2
            },
            {
              "id": 602,
              "title": "Help me with the PLAN and PROVIDER.",
              "content": "Click here if you need to decide on a HMO and find your Primary Care Physician for yourself and/or your household members.",
              "targetId": 1
            }
          ],
          "errorMessage": {
            "MSG001": "Please select your household member(s) and then click on the selection box that best fits your needs.",
            "MSG002": "There is no Plan/Provider Selection available"
          }
        },
        "planStatus": {
          "notEnrolled": "Not Enrolled",
          "enrolled": "Enrolled",
          "plan": "No Plan Selected",
          "provider": "No Provider Selected",
          "pendingStatus": "Submission Pending"
        }
      }
      
    },
    benefitsForPlanAndProviderSelection: {data:[
      {
        memberName: 'a1a2a3',
        dateOfBirth: '1993-07-19',
        planAndProviderSelection: 'YES',
        plan: {
          planName: 'Aetna'
        },
        provider: {
          providerName: 'Samuel John',
          npi: '1881664209'
        },
        beneFitsId: 110,
        openForEnrollment: 'Y'
      },
      {
        memberName: 'a1 a3',
        dateOfBirth: '1993-07-16',
        planAndProviderSelection: 'NO',
        plan: {
          planName: null
        },
        provider: {
          providerName: null,
          npi: '1234525160'
        },
        beneFitsId: 363,
        openForEnrollment: 'Y'
      },
      {
        memberName: 'a1 a3',
        dateOfBirth: '1993-07-16',
        planAndProviderSelection: 'YES',
        plan: {
          planName: 'Aetna'
        },
        provider: {
          providerName: 'Samuel John',
          npi: '1881664209'
        },
        beneFitsId: 454,
        openForEnrollment: 'Y'
      }
    ]},
    benefitsForProviderSelection: {      
        memberName: 'a1a2a3',
        dateOfBirth: '1993-07-19',
        planAndProviderSelection: 'YES',
        plan: {
          planName: 'Aetna'
        },
        provider: {
          providerName: 'Samuel John',
          npi: '1881664209'
        },
        beneFitsId: 110,
        openForEnrollment: 'Y'
      },
    selectedMember:{
      benefitsForPlanAndProviderSelection: [
        {
          beneFitsId: 363,
          planAndProviderSelection: 'YES',
          plan: {
            planName: null
          },
          provider: {
            providerName: null,
            npi: '1234525160'
          },
          selectForEnrolled: true
        }
      ]
    },
    planProviderReviewDetails:{
      data:{
        "stateId": "GA",
        "languageId": "en",
        "screenName": "planProviderReviewDetails",
        "pageId": "620",
        "pageName": "Plan & Provider Details - Review your changes",
        "reviewChangeScreen": {
          "content": {
            "disclosureText": {
              "text": "Review your householdâ€™s Plan & Provider selection detailsâ€. in the header of the â€œPlan & Provider Details - Review your changes",
              "id": 400
            },
            "messagetext": "Please review the selections you have made for your household member(s) before clicking on the SUBMIT button.",
            "sectionHeader": "Plan & Provider Details - Review your changes",
            "table": {
              "headers": [
                {
                  "id": "7001",
                  "text": "Member Name",
                  "field": "memberName",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "7002",
                  "text": "Date Of Birth",
                  "field": "dateOfBirth",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "7003",
                  "text": "Status",
                  "field": "planAndProviderSelection",
                  "nested": false,
                  "btn": false
                },
                {
                  "id": "7004",
                  "text": "Plan",
                  "field": "plan",
                  "nested": true,
                  "btn": true,
                  "btnData": {
                    "btnText": "Change Plan",
                    "alternateText": "Select Plan"
                  },
                  "nestedData": {
                    "id": "7011",
                    "text": "Plan",
                    "field": "planName"
                  }
                },
                {
                  "id": "7005",
                  "text": "Provider",
                  "field": "provider",
                  "nested": true,
                  "btn": true,
                  "btnData": {
                    "btnText": "Change Provider",
                    "alternateText": "Select Provider"
                  },
                  "nestedData": {
                    "id": "7012",
                    "text": "Provider",
                    "field": "providerName"
                  }
                }
              ],
              "isSelectableColumnRow": false,
              "isExpandable": false
            },
            "reviewButtons": {
              "backBtn": {
                "btnText": "Back"
              },
              "submitBtn": {
                "btnText": "Submit"
              }
            }
          }
        },
        "planStatus": {
          "notEnrolled": "Not Enrolled",
          "enrolled": "Enrolled",
          "plan": "No Plan Selected",
          "provider": "No Provider Selected",
          "pendingStatus": "Submission Pending"
        },
        "confirmationModal" : {
          "modalTitle" : "Confirmation Message",
          "btnOkText": "Ok",
          "btnAlternate":"Ok",
          "btnCancelText" : "Cancel",
          "modalParagraph":"You cannot change the Plan once submitted; however, you can change the provider through Report Changes later on if needed"
        }
      }
    },
    planAndProviderSearch:{
      data:[{}]
    },
    selectProviderLabelData: {
      data: { selectProvider:{
      config: {
        "id": "1000",
        "align": "center",
        "theme": "theme-background-light",
        "height": "tall",
        "mapZoomLevel": 14
      },
      content: {
        "id": "2000",
        "headline": {
          "text": "Select Providers",
          "textAlign": "center"
        },
        "navigationButton": [
          {
            "id": "2001",
            "className": "btn-outline-dark small",
            "href": "#",
            "isDisabled": false,
            "name": "printThisPage",
            "target": "",
            "text": "Print this page"
          }
        ],
        "sectionText": {
          "sectionOne": {
            "fieldType": "div",
            "dataType": "text",
            "textAlign": "left",
            "isRequired": 0,
            "defaultValue": "Select Provider For",
            "href": ""
          },
          "sectionTwo": {
            "fieldType": "div",
            "dataType": "text",
            "textAlign": "left",
            "defaultValue": "What you want to do?",
            "sortBy": {
              "primaryText": "Sort By",
              "distance": "Distance",
              "lastName": "Last Name"
            },
            "href": "",
            "isRequired": 0
          },
          "sectionThree": {
            "fieldType": "div",
            "dataType": "text",
            "textAlign": "center",
            "defaultValue": "Select provider",
            "seconderyText": "Selected Plan",
            "href": "",
            "isRequired": 0
          },
          "sectionFour": {
            "fieldType": "div",
            "dataType": "text",
            "textAlign": "center",
            "defaultValue": "In this section, you will be able to choose a Medical Plan and a Provider. Depending on which Plan you choose from the available list for your area, you will then be able to choose a Primary Care Physician (PCP) in that network. You can choose a PCP for each member of your household. If you do not select a PCP, one may be selected for you later. (A PCP must be selected in order to receive Medical Help.)",
            "href": "",
            "isRequired": 0
          }
        },
        "primaryFields": [
          {
            "fieldType": "input",
            "dataType": "text",
            "fieldLabel": "Provider Name",
            "placeHolder": "Provider Name",
            "maxLength": "40",
            "name": "providername",
            "isRequired": 0,
            "textAlign": "left",
            "className": "extra-padding-right"
          },
          {
            "fieldType": "select",
            "dataType": "",
            "fieldLabel": "Distance within",
            "placeHolder": "Distance within",
            "name": "distancwithin",
            "isRequired": 0,
            "options": [
              {
                "value": "5 miles",
                "title": "5 miles"
              },
              {
                "value": "10 miles",
                "title": "10 miles"
              },
              {
                "value": "15 miles",
                "title": "15 miles"
              },
              {
                "value": "25 miles",
                "title": "25 miles"
              }
            ],
            "textAlign": "left",
            "className": "extra-padding-right"
          },
          {
            "fieldType": "input",
            "dataType": "text",
            "fieldLabel": "Provide address or Zip Code",
            "placeHolder": "Provide address or Zip Code",
            "maxLength": "40",
            "name": "addreorzip",
            "isRequired": 0,
            "textAlign": "left",
            "className": "extra-padding-left"
          },
          {
            "fieldType": "select",
            "dataType": "",
            "fieldLabel": "Select Provider Type",
            "placeHolder": "Select Provider Type",
            "name": "selectprotype",
            "isRequired": 0,
            "options": [
              {
                "value": "Doctor",
                "title": "Doctor"
              },
              {
                "value": "Clinic",
                "title": "Clinic"
              },
              {
                "value": "Hospital",
                "title": "Hospital"
              }
            ],
            "textAlign": "left",
            "className": "extra-padding-right"
          },
          {
            "fieldType": "select",
            "dataType": "",
            "fieldLabel": "Select Speciality",
            "placeHolder": "Select Speciality",
            "name": "speciality",
            "isRequired": 0,
            "options": [
              {
                "value": "Family Medicine",
                "title": "Family Medicine"
              },
              {
                "value": "Internal Medicine",
                "title": "Internal Medicine"
              },
              {
                "value": "OB/GYN",
                "title": "OB/GYN"
              },
              {
                "value": "Pediatrics",
                "title": "Pediatrics"              
              }
            ],
            "textAlign": "left",
            "className": "extra-padding-right"
          },
          {
            "fieldType": "Button",
            "dataType": "text",
            "fieldLabel": "Search",
            "validations": [],
            "placeHolder": "Search",
            "maxLength": "",
            "api_key": "",
            "minLength": "",
            "minValue": "",
            "maxValue": "",
            "prefix": "",
            "suffix": "",
            "isEditable": 0,
            "isDisplayable": 0,
            "isValid": 0,
            "isRequiredDefaultError": "",
            "isDisplayableDefaultError": "",
            "isEditableDefaultError": "",
            "isValidDefaultError": "",
            "tooltip": {
              "text": ""
            },
            "name": "search",
            "isRequired": 0,
            "options": [],
            "hint": "",
            "textAlign": "center",
            "defaultValue": "",
            "href": "",
            "mandatory_condition": {},
            "display_condition": {},
            "editable_condition": {},
            "validation_condition": {}
          },
          {
            "fieldType": "Button",
            "dataType": "text",
            "fieldLabel": "Clear",
            "validations": [],
            "placeHolder": "Clear",
            
            "tooltip": {
              "text": ""
            },
            "name": "clear"
          },
          {
            "fieldType": "hr"
          },
          {
            "fieldType": "select",
            "dataType": "",
            "fieldLabel": "Filter By",
            "placeHolder": "Filter By",
            "name": "filterby",
            "isRequired": 0,
            "options": [
              {
                "value": "English",
                "title": "English"
              },
              {
                "value": "Spanish",
                "title": "Spanish"
              },
              {
                "value": "Any Language",
                "title": "Any Language"
              }
            ],
            "textAlign": "left",
            "className": "extra-padding-right"
          },
          {
            "fieldType": "checkbox",
            "dataType": "",
            "fieldLabel": "Accepting new Patients",
            "validations": [],
            "placeHolder": "Accepting new Patients",
            "maxLength": "",
            "minLength": "",
            "minValue": "",
            "maxValue": "",
            "prefix": "",
            "suffix": "",
            "name": "newPatientAccept",
            "isRequired": 0,
            "options": [],
            "hint": "",
            "textAlign": "right",
            "defaultValue": "",
            "href": ""
          }
        ]
      }
      },
      messages: {
        "MSG003": "No provider has been found that meets your search criteria. Please revise your search criteria.",
        "MSG006": "Please provide at least one Selection Criteria to Search the Provider"
      },
      label: {
        "select": "Select",
        "next": "Next",
        "back": "Back",
        "otherLanguages": "Other languages",
        "yearsOfExp": "Years of Experience"
      }}
    },
    ProviderDetails: {
      data: 
        {
          "position": {},
          "accesptsNewPatients": "",
          "experience": "",
          "medicalDegree": "MS",
          "otherLanguages":{},
          "providerHospital": {},
          "providerNPI":"",
          "providerName": "",
          "rating": 4,
          "speciality": [],
          "PlanDetails": {},
          "providerId": 1
          }    
    },
    markers: {
      data: [
      {
        "position": {},
        "accesptsNewPatients": "",
        "experience": "",
        "medicalDegree": "MS",
        "otherLanguages":{},
        "providerHospital": {},
        "providerNPI":"",
        "providerName": "",
        "rating": 4,
        "speciality": [],
        "PlanDetails": {},
        "providerId": 1
        } , {
          "position": {},
          "accesptsNewPatients": "",
          "experience": "",
          "medicalDegree": "MS",
          "otherLanguages":{},
          "providerHospital": {},
          "providerNPI":"",
          "providerName": "",
          "rating": 4,
          "speciality": [],
          "PlanDetails": {},
          "providerId": 2
          }]   
    },
    sendDocToState:{
      data:{
        "statusCode": 200,
        "timestamp": 1574934983,
        "message": "SUCCESSFULLY DATA FETCHED",
        "data": {
          "stateId": "GA",
          "languageId": "en",
          "screenName": "SendDicumentsToState",
          "pageId": "600",
          "pageName": "SendDicumentsToState",
          "config": {
            "theme": "theme-background-light",
            "id": "601",
            "align": "center",
            "height": "tall",
            "columns": "12"
          },
          "content": {
            "footer": {
              "config": {
                "theme": "theme-background-dark-grey",
                "id": "52",
                "align": "center"
              },
              "content": {
                "copyright": {
                  "textAlign": "center",
                  "text": "&copy; 2012-2019. All Rights Reserved."
                },
                "policyLinks": {
                  "textAlign": "center",
                  "items": [
                    {
                      "id": "22",
                      "text": "Privacy Policy",
                      "href": "http://www.nebraska.gov/policies/",
                      "target": "_blank"
                    },
                    {
                      "id": "23",
                      "text": "Accessibility Policy",
                      "href": "http://www.nebraska.gov/policies/",
                      "target": "_blank"
                    },
                    {
                      "id": "24",
                      "text": "Non-discrimination Policy",
                      "href": "http://dhhs.ne.gov/Pages/Non-Discrimination-Notice.aspx",
                      "target": "_blank"
                    }
                  ]
                },
                "mainContent": {
                  "textAlign": "left",
                  "text": "The department of Social and Family Services helps children and families succeed as adults and helps the elderly and disabled live with dignity and respect. Our goal is to promote healthier families and safer, more prosperous communities.",
                  "headline": {
                    "text": "State Information"
                  }
                },
                "contactDetails": {
                  "textAlign": "right",
                  "items": [
                    {
                      "id": "9100",
                      "text": "Chat with Us",
                      "iconDetails": {
                        "url": "/src/resources/images/chat_icon.png"
                      },
                      "altText": "Chat with Us",
                      "title": "",
                      "href": "#"
                    },
                    {
                      "altText": "Call Us",
                      "iconDetails": {
                        "url": "/src/resources/images/phone_icon.png"
                      },
                      "id": "18",
                      "text": "Call Us",
                      "href": "https://kog.chfs.ky.gov/public/contact/",
                      "title": "Call Us"
                    },
                    {
                      "altText": "Email Us",
                      "iconDetails": {
                        "url": "/src/resources/images/email_icon.png"
                      },
                      "id": "20",
                      "text": "Email Us",
                      "href": "https://kog.chfs.ky.gov/public/contact/",
                      "title": "Email Us"
                    }
                  ]
                }
              }
            },
            "header": {
              "config": {
                "theme": "theme-background-light",
                "id": "43",
                "align": "center"
              },
              "content": {
                "languageDetails": {
                  "textAlign": "right",
                  "options": [
                    {
                      "title": "English",
                      "value": "en"
                    },
                    {
                      "title": "Tiếng Việt",
                      "value": "vi"
                    },
                    {
                      "title": "АНГЛІЙСЬКА",
                      "value": "uk"
                    },
                    {
                      "title": "русский",
                      "value": "ru"
                    },
                    {
                      "title": "ESPAÑOLA",
                      "value": "es"
                    },
                    {
                      "title": "Português",
                      "value": "pt"
                    },
                    {
                      "title": "英语",
                      "value": "zh"
                    }
                  ],
                  "defaultLang": {
                    "title": "English",
                    "value": "en"
                  }
                },
                "logoDetails": {
                  "items": [
                    {
                      "altText": "Test",
                      "textAlign": "center",
                      "id": "4",
                      "href": "http://dhhs.ne.gov/Pages/default.aspx",
                      "title": "test",
                      "url": "/src/resources/images/state_logo.png",
                      "target": "_blank"
                    }
                  ]
                },
                "welcomeMessage": {
                  "text": "Welcome"
                },
                "navigationDetails": {
                  "textAlign": "right",
                  "theme": "theme-background-light",
                  "items": [
                    {
                      "highlight": true,
                      "id": "880",
                      "text": "HOME",
                      "href": "/home",
                      "target": "_self"
                    },
                    {
                      "highlight": false,
                      "id": "883",
                      "text": "HELP",
                      "href": "/help",
                      "target": "_blank"
                    },
                    {
                      "highlight": false,
                      "id": "884",
                      "text": "ABOUT US",
                      "href": "http://dhhs.ne.gov/Pages/About-DHHS.aspx",
                      "target": "_blank"
                    },
                    {
                      "highlight": false,
                      "id": "885",
                      "text": "MY ACCOUNT",
                      "href": "#",
                      "target": "_blank",
                      "subMenu": [
                        {
                          "highlight": false,
                          "id": "886",
                          "text": "My Profile",
                          "href": "/user/my-account",
                          "target": "_self"
                        },
                        {
                          "highlight": false,
                          "id": "887",
                          "text": "Logout",
                          "href": "/logout",
                          "target": "_self"
                        }
                      ]
                    }
                  ]
                }
              }
            },
            "banner": {
              "className": "",
              "config": {
                "bannerImage": {
                  "alt": "banner image",
                  "title": "banner image",
                  "url": "/src/resources/images/small_banner.jpg"
                },
                "theme": "theme-background-dark",
                "id": "155",
                "align": "right",
                "height": "short"
              },
              "content": {
                "paragraph": {
                  "text": ""
                },
                "primaryButton": {
                  "id": "958",
                  "href": "#",
                  "text": "",
                  "target": ""
                },
                "headline": {
                  "text": "My Saved Documents"
                },
                "modal": {
                  "paragraph": "",
                  "closeLink": {
                    "altText": "",
                    "image_url": "",
                    "title": "",
                    "url": ""
                  },
                  "primaryButton": {
                    "id": "958",
                    "href": "#",
                    "text": "",
                    "target": ""
                  },
                  "id": "958",
                  "title": ""
                },
                "hatchText": {
                  "text": ""
                }
              }
            },
            "DocumentsToUpload": {
              "config": {
                "theme": "theme-background-light-grey",
                "id": 717,
                "align": "center",
                "height": "tall"
              },
              "innerConfig" :{
                "theme": "theme-background-light",
                "id": 718,
                "align": "center",
                "height": "tall"
              },
              "content": {
                "dashboardHeaderLinks": [
                  {
                    "id": "6121",
                    "text": "Application Walkthrough",
                    "href": "/src/resources/videos/instruction_video.mp4",
                    "target": "_blank",
                    "iconDetails": {
                      "url": "/src/resources/images/application_workthrough.png",
                      "altText": "Application Walkthrough"
                    },
                    "show": true
                  },
                  {
                    "id": "6122",
                    "text": "Help - Dashboard",
                    "href": "/help",
                    "target": "_blank",
                    "iconDetails": {
                      "url": "/src/resources/images/help_dashboard.png",
                      "altText": "Help-Dashboard"
                    },
                    "show": true
                  },
                  {
                    "id": "6126",
                    "text": "Am I Eligible?",
                    "href": "",
                    "target": "",
                    "iconDetails": {
                      "url": "/src/resources/images/dashboard_eligibility.png",
                      "altText": "Am I Eligible?"
                    }
                  }
                ],
                "menu": [
                  {
                      "id": "6123",
                      "text": "Home",
                      "disabled": false,
                      "tabId": "home",
                      "bannerText": "Consumer Portal Dashboard",
                      "showHeaderLinks": true,
                      "subMenu": []
                  },
                  {
                      "id": "6124",
                      "text": "My Benefits",
                      "disabled": false,
                      "tabId": "myBenefits",
                      "bannerText": "My Benefits",
                      "showHeaderLinks": true,
                      "subMenu": [
                          {
                              "id": "6124_1",
                              "text": "Healthcare",
                              "disabled": false,
                              "tabId": "healthcare",
                              "bannerText": "My Benefits",
                              "showHeaderLinks": true
                          },
                          {
                              "id": "6124_2",
                              "text": "SNAP",
                              "disabled": false,
                              "tabId": "snap",
                              "bannerText": "My Benefits",
                              "showHeaderLinks": true
                          },
                          {
                              "id": "6124_3",
                              "text": "TANF",
                              "disabled": false,
                              "tabId": "tanf",
                              "bannerText": "My Benefits",
                              "showHeaderLinks": true
                          }
                      ]
                  },
                  {
                      "id": "6125",
                      "text": "Plan/Provider Selection",
                      "disabled": false,
                      "tabId": "planSelection",
                      "bannerText": "",
                      "showHeaderLinks": true,
                      "subMenu": []
                  },
                  {
                      "id": "6129",
                      "text": "Report Changes",
                      "disabled": false,
                      "tabId": "reportChanges",
                      "bannerText": "Report Changes",
                      "showHeaderLinks": true,
                      "subMenu": []
                  },
                  {
                      "id": "6130",
                      "text": "Inbox",
                      "disabled": false,
                      "tabId": "inbox",
                      "bannerText": "Inbox",
                      "showHeaderLinks": true,
                      "subMenu": [
                          {
                              "id": "6130",
                              "text": "Notifications",
                              "disabled": false,
                              "tabId": "notifications",
                              "bannerText": "Inbox",
                              "showHeaderLinks": true
                          },
                          {
                              "id": "6130",
                              "text": "My Documents",
                              "disabled": false,
                              "tabId": "myDocuments",
                              "bannerText": "Inbox",
                              "showHeaderLinks": true
                          }
                      ]
                  }
                  ],
                "pHSection": {
                  "headline": {
                    "text": "The documents listed are ready to send to the State.  To send a document, first select the program you want to send the document to and then select the document."
                  }
                },
                "sendDocSearchForm": {
                  "headline": {
                    "text": "Search"
                  },
                  "primaryFields": [
                    {
                      "config": {
                        "theme": "theme-background-light",
                        "id": "6168",
                        "align": "left",
                        "columns": "10"
                      }
                    },
                    {
                      "fieldType": "select",
                      "dataType": "text",
                      "fieldLabel": "Person Name",
                      "name": "personName",
                      "isRequired": 0,
                      "textAlign": "left",
                      "className": "padding-right-3",
                      "options": []
                    },
                    {
                      "fieldType": "select",
                      "dataType": "text",
                      "fieldLabel": "Program Name",
                      "name": "programNames",
                      "isRequired": 0,
                      "textAlign": "left",
                      "className": "padding-right-3",
                      "options": [
                        {
                          "value": "HEALTHCARE",
                          "title": "Health Care"
                        },
                        {
                          "value": "SNAP",
                          "title": "SNAP"
                        },
                        {
                          "value": "TANF",
                          "title": "TANF"
                        }
                      ]
                    },
                    {
                      "fieldType": "select",
                      "fieldLabel": "Document Type",
                      "name": "doctype",
                      "isRequired": 0,
                      "textAlign": "left",
                      "className": "padding-right-3",
                      "options": [
                        {
                          "value": "",
                          "title": "List of documents that can be submitted for Income verification."
                        },
                        {
                          "value": "Tax return, W-2 or 1099s filed with the IRS after your application date",
                          "title": "Tax return, W-2 or 1099s filed with the IRS after your application date"
                        },
                        {
                          "value": "A month's worth of current paystubs (2 if biweekly, 4 if weekly, 1 if monthly)",
                          "title": "A month's worth of current paystubs (2 if biweekly, 4 if weekly, 1 if monthly)"
                        },
                        {
                          "value": "Business records showing income after allowable expenses",
                          "title": "Business records showing income after allowable expenses"
                        },
                        {
                          "value": "Unemployment Award Notice",
                          "title": "Unemployment Award Notice"
                        },
                        {
                          "value": "Dept. of Labor Statement",
                          "title": "Dept. of Labor Statement"
                        },
                        {
                          "value": "Employer Letter",
                          "title": "Employer Letter"
                        },
                        {
                          "value": "Income Source Statement",
                          "title": "Income Source Statement"
                        },
                        {
                          "value": "Pension Award Notice",
                          "title": "Pension Award Notice"
                        },
                        {
                          "value": "Statement of Projected Earnings and allowable deductions submitted with documentation",
                          "title": "Statement of Projected Earnings and allowable deductions submitted with documentation"
                        },
                        {
                          "value": "SSA Award Notice",
                          "title": "SSA Award Notice"
                        },
                        {
                          "value": "SSA Statement Letter",
                          "title": "SSA Statement Letter"
                        },
                        {
                          "value": "SSA Benefit verification letter",
                          "title": "SSA Benefit verification letter"
                        },
                        {
                          "value": "SSA Budget Letter",
                          "title": "SSA Budget Letter"
                        },
                        {
                          "value": "SSA Benefits Letter",
                          "title": "SSA Benefits Letter"
                        },
                        {
                          "value": "Social Security Income Letter",
                          "title": "Social Security Income Letter"
                        },
                        {
                          "value": "SSA Payment History",
                          "title": "SSA Payment History"
                        },
                        {
                          "value": "SSA Earning Record",
                          "title": "SSA Earning Record"
                        },
                        {
                          "value": "",
                          "title": "List of documents that can be submitted for U.S. Citizenship verification."
                        },
                        {
                          "value": "U.S. passport",
                          "title": "U.S. passport"
                        },
                        {
                          "value": "Certificate of Naturalization (N-550\/N-570)",
                          "title": "Certificate of Naturalization (N-550\/N-570)"
                        },
                        {
                          "value": "Certificate of Citizenship (N-560\/N-561)",
                          "title": "Certificate of Citizenship (N-560\/N-561)"
                        },
                        {
                          "value": "State-issued enhanced driver's license (available in Michigan, New York, Vermont, and Washington)",
                          "title": "State-issued enhanced driver's license (available in Michigan, New York, Vermont, and Washington)"
                        },
                        {
                          "value": "A tribal enrollment card",
                          "title": "A tribal enrollment card"
                        },
                        {
                          "value": "A Certificate of Degree of Indian Blood",
                          "title": "A Certificate of Degree of Indian Blood"
                        },
                        {
                          "value": "A tribal census document",
                          "title": "A tribal census document"
                        },
                        {
                          "value": "Documents on tribal letterhead signed by a tribal official",
                          "title": "Documents on tribal letterhead signed by a tribal official"
                        },
                        {
                          "value": "U.S. public birth certificate",
                          "title": "U.S. public birth certificate"
                        },
                        {
                          "value": "Consular Report of Birth Abroad (FS-240, CRBA)",
                          "title": "Consular Report of Birth Abroad (FS-240, CRBA)"
                        },
                        {
                          "value": "Certification of Report of Birth (DS-1350)",
                          "title": "Certification of Report of Birth (DS-1350)"
                        },
                        {
                          "value": "Certification of Birth Abroad (FS-545)",
                          "title": "Certification of Birth Abroad (FS-545)"
                        },
                        {
                          "value": "U.S> Citizen Identification Card (I-97 or the prior version I-179)",
                          "title": "U.S> Citizen Identification Card (I-97 or the prior version I-179)"
                        },
                        {
                          "value": "Northern Mariana Card (I-873)",
                          "title": "Northern Mariana Card (I-873)"
                        },
                        {
                          "value": "Final adoption decree showing the person's name and U.S. place of birth",
                          "title": "Final adoption decree showing the person's name and U.S. place of birth"
                        },
                        {
                          "value": "U.S. Civil Service Employment Record showing employment before June 1, 1976",
                          "title": "U.S. Civil Service Employment Record showing employment before June 1, 1976"
                        },
                        {
                          "value": "Military record showing a U.S. place of birth",
                          "title": "Military record showing a U.S. place of birth"
                        },
                        {
                          "value": "U.S. medical record from a clinic, hospital, physician, midwife, or institution showing a U.S. place of birth",
                          "title": "U.S. medical record from a clinic, hospital, physician, midwife, or institution showing a U.S. place of birth"
                        },
                        {
                          "value": "U.S. life, health, or other insurance record showing U.S. place of birth",
                          "title": "U.S. life, health, or other insurance record showing U.S. place of birth"
                        },
                        {
                          "value": "Religious record showing U.S. place of birth recorded in the U.S.",
                          "title": "Religious record showing U.S. place of birth recorded in the U.S."
                        },
                        {
                          "value": "School record showing the child's name and U.S. place of birth",
                          "title": "School record showing the child's name and U.S. place of birth"
                        },
                        {
                          "value": "Federal or state census record showing U.S. citizenship or U.S. place of birth",
                          "title": "Federal or state census record showing U.S. citizenship or U.S. place of birth"
                        },
                        {
                          "value": "Documentation of a foreign-born adopted child who received automatic U.S. citizenship (IR3 or IH3)",
                          "title": "Documentation of a foreign-born adopted child who received automatic U.S. citizenship (IR3 or IH3)"
                        },
                        {
                          "value": "Driver's license issued by a state or territory or ID card issued by the federal, state, or local government",
                          "title": "Driver's license issued by a state or territory or ID card issued by the federal, state, or local government"
                        },
                        {
                          "value": "School identification card",
                          "title": "School identification card"
                        },
                        {
                          "value": "U.S. military card or draft record or military dependent's identification card",
                          "title": "U.S. military card or draft record or military dependent's identification card"
                        },
                        {
                          "value": "U.S. Coast Guard Merchant Mariner card",
                          "title": "U.S. Coast Guard Merchant Mariner card"
                        },
                        {
                          "value": "Voter Registration card",
                          "title": "Voter Registration card"
                        },
                        {
                          "value": "A clinic, doctor, hospital, or school record, including preschool or day care records (for children under 19 years old)",
                          "title": "A clinic, doctor, hospital, or school record, including preschool or day care records (for children under 19 years old)"
                        },
                        {
                          "value": "",
                          "title": "List of documents that can be submitted for identity verification."
                        },
                        {
                          "value": "Driver's license issued by a State or Territory",
                          "title": "Driver's license issued by a State or Territory"
                        },
                        {
                          "value": "Driver's license issued by a Canadian government authority",
                          "title": "Driver's license issued by a Canadian government authority"
                        },
                        {
                          "value": "Identification card issued by federal, state, or local government",
                          "title": "Identification card issued by federal, state, or local government"
                        },
                        {
                          "value": "Finding of identity from a Federal or State government agency",
                          "title": "Finding of identity from a Federal or State government agency"
                        },
                        {
                          "value": "U.S. military card or draft record",
                          "title": "U.S. military card or draft record"
                        },
                        {
                          "value": "Military dependent's identification card",
                          "title": "Military dependent's identification card"
                        },
                        {
                          "value": "U.S. Coast Guard Merchant Mariner card",
                          "title": "U.S. Coast Guard Merchant Mariner card"
                        },
                        {
                          "value": "Voter's Registration card",
                          "title": "Voter's Registration card"
                        },
                        {
                          "value": "Clinic, doctor, hospital, or school record",
                          "title": "Clinic, doctor, hospital, or school record"
                        },
                        {
                          "value": "Native American tribal documents",
                          "title": "Native American tribal documents"
                        },
                        {
                          "value": "School identification card",
                          "title": "School identification card"
                        },
                        {
                          "value": "Signed affidavit",
                          "title": "Signed affidavit"
                        },
                        {
                          "value": "",
                          "title": "List of documents that can be submitted for immigration status verification."
                        },
                        {
                          "value": "Permanent Resident Card ('Green Card', I-551)",
                          "title": "Permanent Resident Card ('Green Card', I-551)"
                        },
                        {
                          "value": "Employment Authorization Card (EAD or I-766)",
                          "title": "Employment Authorization Card (EAD or I-766)"
                        },
                        {
                          "value": "Immigrant Visa (with Temporary I-551 language)",
                          "title": "Immigrant Visa (with Temporary I-551 language)"
                        },
                        {
                          "value": "Temporary I-551 Stamp (on passport or I-94, I-94A)",
                          "title": "Temporary I-551 Stamp (on passport or I-94, I-94A)"
                        },
                        {
                          "value": "Arrival\/Departure Record (I-94, I-94A)",
                          "title": "Arrival\/Departure Record (I-94, I-94A)"
                        },
                        {
                          "value": "Arrival\/Departure in Foreign Passport (I-94).",
                          "title": "Arrival\/Departure in Foreign Passport (I-94)."
                        },
                        {
                          "value": "Unexpired foreign passport",
                          "title": "Unexpired foreign passport"
                        },
                        {
                          "value": "Certificate of Eligibility for Nonimmigrant (F-1) Student Status (I-20)",
                          "title": "Certificate of Eligibility for Nonimmigrant (F-1) Student Status (I-20)"
                        },
                        {
                          "value": "Certificate of Eligibility for Exchange Visitor (J-1) Status (DS2019)",
                          "title": "Certificate of Eligibility for Exchange Visitor (J-1) Status (DS2019)"
                        },
                        {
                          "value": "Country of issuance Reentry Permit (I-327)",
                          "title": "Country of issuance Reentry Permit (I-327)"
                        },
                        {
                          "value": "Refugee travel document (I-571)",
                          "title": "Refugee travel document (I-571)"
                        },
                        {
                          "value": "Notice of Action (I-797)",
                          "title": "Notice of Action (I-797)"
                        },
                        {
                          "value": "Document indicating a member of a federally recognized Indian tribe or American Indian born in Canada.",
                          "title": "Document indicating a member of a federally recognized Indian tribe or American Indian born in Canada."
                        },
                        {
                          "value": "Certification from U.S. Department of Health and Human Services (HHS) Office of Refugee Resettlement (ORR)",
                          "title": "Certification from U.S. Department of Health and Human Services (HHS) Office of Refugee Resettlement (ORR)"
                        },
                        {
                          "value": "Office of Refugee Resettlement (ORR) eligibility letter (if under 18)",
                          "title": "Office of Refugee Resettlement (ORR) eligibility letter (if under 18)"
                        },
                        {
                          "value": "Document indicating withholding of removal Administrative order staying removal issued by the Department of Homeland Security (DHS)",
                          "title": "Document indicating withholding of removal Administrative order staying removal issued by the Department of Homeland Security (DHS)"
                        },
                        {
                          "value": "Cuban\/Haitian entrant",
                          "title": "Cuban\/Haitian entrant"
                        },
                        {
                          "value": "Resident of American Samoa",
                          "title": "Resident of American Samoa"
                        },
                        {
                          "value": "Alien registration number (USCIS) or an I-94 number",
                          "title": "Alien registration number (USCIS) or an I-94 number"
                        },
                        {
                          "value": "",
                          "title": "Residency"
                        },
                        {
                          "value": "Rent or lease receipt from landlord",
                          "title": "Rent or lease receipt from landlord"
                        },
                        {
                          "value": "Utility bills (gas, electric, water etc.)",
                          "title": "Utility bills (gas, electric, water etc.)"
                        },
                        {
                          "value": "Telephone bill",
                          "title": "Telephone bill"
                        },
                        {
                          "value": "Property tax statement",
                          "title": "Property tax statement"
                        },
                        {
                          "value": "Home owner\u2019s insurance policy",
                          "title": "Home owner\u2019s insurance policy"
                        },
                        {
                          "value": "Mortgage payment books",
                          "title": "Mortgage payment books"
                        },
                        {
                          "value": "",
                          "title": "Proof of Relationship"
                        },
                        {
                          "value": "Birth certificates",
                          "title": "Birth certificates"
                        },
                        {
                          "value": "Marriage licenses",
                          "title": "Marriage licenses"
                        },
                        {
                          "value": "Insurance policies",
                          "title": "Insurance policies"
                        },
                        {
                          "value": "Wills",
                          "title": "Wills"
                        },
                        {
                          "value": "",
                          "title": "Pregnancy"
                        },
                        {
                          "value": "Statement from licensed physician or medical personnel in a public health or outpatient clinic ",
                          "title": "Statement from licensed physician or medical personnel in a public health or outpatient clinic "
                        },
                        {
                          "value": "",
                          "title": "Medical Expenses"
                        },
                        {
                          "value": "Medical bills from hospitals or clinics",
                          "title": "Medical bills from hospitals or clinics"
                        },
                        {
                          "value": "Printouts from pharmacist",
                          "title": "Printouts from pharmacist"
                        },
                        {
                          "value": "Health insurance premium receipt or stub",
                          "title": "Health insurance premium receipt or stub"
                        },
                        {
                          "value": "Payment agreement with doctor, and\/or hospital",
                          "title": "Payment agreement with doctor, and\/or hospital"
                        },
                        {
                          "value": "",
                          "title": "Dependent Care"
                        },
                        {
                          "value": "Child care or day care receipts or statement from provider",
                          "title": "Child care or day care receipts or statement from provider"
                        },
                        {
                          "value": "",
                          "title": "Resources"
                        },
                        {
                          "value": "Cash on Hand",
                          "title": "Cash on Hand"
                        },
                        {
                          "value": "Savings Account(s)",
                          "title": "Savings Account(s)"
                        },
                        {
                          "value": "Checking Account(s)",
                          "title": "Checking Account(s)"
                        },
                        {
                          "value": "Christmas And\/Or Vacation Club",
                          "title": "Christmas And\/Or Vacation Club"
                        },
                        {
                          "value": "Stocks And\/Or Bonds, Etc.",
                          "title": "Stocks And\/Or Bonds, Etc."
                        },
                        {
                          "value": "Trust Fund",
                          "title": "Trust Fund"
                        },
                        {
                          "value": "Irrevocable Burial Reserve",
                          "title": "Irrevocable Burial Reserve"
                        },
                        {
                          "value": "Revocable Burial Reserve",
                          "title": "Revocable Burial Reserve"
                        },
                        {
                          "value": "Reserved",
                          "title": "Reserved"
                        },
                        {
                          "value": "Life Insurance",
                          "title": "Life Insurance"
                        },
                        {
                          "value": "Non-Resident Real Property",
                          "title": "Non-Resident Real Property"
                        },
                        {
                          "value": "Motor Vehicle(s)",
                          "title": "Motor Vehicle(s)"
                        },
                        {
                          "value": "Boats, Snowmobiles, Trailers And Other Vehicles",
                          "title": "Boats, Snowmobiles, Trailers And Other Vehicles"
                        },
                        {
                          "value": "Certificates Of Deposit",
                          "title": "Certificates Of Deposit"
                        },
                        {
                          "value": "Annuities",
                          "title": "Annuities"
                        },
                        {
                          "value": "Savings Bonds",
                          "title": "Savings Bonds"
                        },
                        {
                          "value": "Mutual Funds",
                          "title": "Mutual Funds"
                        },
                        {
                          "value": "Incorporated Or Unincorporated Business (partnership\/sole proprietorship)",
                          "title": "Incorporated Or Unincorporated Business (partnership\/sole proprietorship)"
                        },
                        {
                          "value": "Ira Or Keogh",
                          "title": "Ira Or Keogh"
                        },
                        {
                          "value": "Other",
                          "title": "Other"
                        },
                        {
                          "value": "",
                          "title": "Property Owned"
                        },
                        {
                          "value": "Sold or Transferred",
                          "title": "Sold or Transferred"
                        },
                        {
                          "value": "Deeds",
                          "title": "Deeds"
                        },
                        {
                          "value": "Sale or transfer papers",
                          "title": "Sale or transfer papers"
                        },
                        {
                          "value": "",
                          "title": "Trust Funds"
                        },
                        {
                          "value": "Wills",
                          "title": "Wills"
                        },
                        {
                          "value": "Court orders",
                          "title": "Court orders"
                        },
                        {
                          "value": "Deeds or other documents by which the trust was established",
                          "title": "Deeds or other documents by which the trust was established"
                        }
                      ]
                    },
                    {
                      "fieldTitle": "label",
                      "dataType": "title",
                      "fieldTitleValue": "By Uploaded Date"
                    },
                    {
                      "fieldTitle": "label",
                      "dataType": "title",
                      "fieldTitleValue": "By Sent Date"
                    },
                    {
                      "fieldType": "input",
                      "dataType": "date",
                      "fieldLabel": "From Date",
                      "maxLength": "12",
                      "name": "uploadedFromDate",
                      "isRequired": 0,
                      "textAlign": "left",
                      "validations": [
                        {
                          "type": "validDate",
                          "validationRule": "dateRange",
                          "errorMessage": "The \"To Date\" must be same or later than the \"From Date\"."
                        },
                        {
                          "type": "validDate",
                          "validationRule": "disableFuture",
                          "errorMessage": "Future dates are not allowed"
                        }
                      ],
                      "className": "padding-right-1_5"
                    },
                    {
                      "fieldType": "input",
                      "dataType": "date",
                      "fieldLabel": "To Date",
                      "maxLength": "12",
                      "name": "uploadedToDate",
                      "isRequired": 0,
                      "textAlign": "left",
                      "validations": [
                        {
                          "type": "validDate",
                          "validationRule": "dateRange",
                          "errorMessage": "The \"To Date\" must be same or later than the \"From Date\"."
                        },
                        {
                          "type": "validDate",
                          "validationRule": "disableFuture",
                          "errorMessage": "Future dates are not allowed"
                        }
                      ],
                      "className": "padding-left-1_5"
                    },
                  
                    {
                      "fieldType": "input",
                      "dataType": "date",
                      "fieldLabel": "From Date",
                      "maxLength": "12",
                      "name": "sentFromDate",
                      "isRequired": 0,
                      "textAlign": "left",
                      "validations": [
                        {
                          "type": "validDate",
                          "validationRule": "dateRange",
                          "errorMessage": "The \"To Date\" must be same or later than the \"From Date\"."
                        },
                        {
                          "type": "validDate",
                          "validationRule": "disableFuture",
                          "errorMessage": "Future dates are not allowed"
                        }
                      ],
                      "className": "padding-right-1_5"
                    },
                    {
                      "fieldType": "input",
                      "dataType": "date",
                      "fieldLabel": "To Date",
                      "maxLength": "12",
                      "name": "sentToDate",
                      "isRequired": 0,
                      "textAlign": "left",
                      "validations": [
                        {
                          "type": "validDate",
                          "validationRule": "dateRange",
                          "errorMessage": "The \"To Date\" must be same or later than the \"From Date\"."
                        },
                        {
                          "type": "validDate",
                          "validationRule": "disableFuture",
                          "errorMessage": "Future dates are not allowed"
                        }
                      ],
                      "className": "padding-left-1_5"
                    }
                  ],
                  "primaryButton": {
                    "text": "SEARCH",
                    "href": "#",
                    "target": "_self",
                    "align": "right"
                  },
                  "clearButton": {
                    "text": "CLEAR",
                    "href": "#",
                    "target": "_self",
                    "align": "right"
                  },
                  "errorMessages" :{
                    "MSG020":"No records found"
                  }
                },
                "docUploadHeadingOne": {
                  "headline": {
                    "text": "My Saved Documents"
                  }
                },
                "UploadedDocumentsTable": {
                  "table": {
                    "classForLanguage":"table-english",
                    "headers": [
                      {
                        "text": ""
                      },
                      {
                        "text": "Program Name"
                      },
                      {
                        "text": "Person Name"
                      },
                      {
                        "text": "Document Type"
                      },
                      {
                        "text": "Upload Date"
                      },
                      {
                        "text": "Sent Date"
                      },
                      {
                        "text": ""
                      }
                    ],
                    "fields": [
                      {
                        "fieldType": "select",
                        "dataType": "",
                        "fieldLabel": "Program Name",
                        "validations": [
                          {
                            "type": "empty",
                            "validationRule": "",
                            "errorMessage": "Please select a value."
                          }
                        ],
                        "placeHolder": "",
                        "textAlign": "left",
                        "defaultValue": "",
                        "hint": "",
                        "name": "",
                        "isRequired": 1,
                        "prefix": "",
                        "suffix": "",
                        "options": [
                          {
                            "value": "HEALTHCARE",
                            "title": "Health Care"
                          },
                          {
                            "value": "SNAP",
                            "title": "SNAP"
                          },
                          {
                            "value": "TANF",
                            "title": "TANF"
                          }
                        ],
                        "minLength": "",
                        "maxLength": "",
                        "minValue": "",
                        "maxValue": ""
                      }
                    ],
                    "viewButton": {
                      "text": "View",
                      "href": " ",
                      "target": " ",
                      "iconDetails": {}
                    },
                    "deleteButton": {
                      "text": "DELETE",
                      "href": " ",
                      "target": " ",
                      "iconDetails": {
                        "url": "/src/resources/images/iconfinder_delete_3232.png",
                        "altText": "Delete"
                      }
                    }
                  }
                },
                "primaryButton": [
                  {
                    "id": "223",
                    "href": "#",
                    "text": "SAVE AND UPLOAD",
                    "target": "",
                    "name": "uploadToSubmit"
                  }
                ],
                "docUploadHeadingTwo": {
                  "headline": {
                    "text": "My Saved Documents"
                  }
                },
                "docFooterSection": [
                  {
                    "backButton": {
                      "id": "224",
                      "href": "#",
                      "text": "BACK TO MY DOCUMENTS",
                      "target": "",
                      "name": "backToMyDoc"
                    }
                  },
                  {
                    "primaryButton": {
                      "id": "225",
                      "href": "#",
                      "text": "SUBMIT DOCUMENTS",
                      "target": "",
                      "name": "submitDocuments"
                    }
                  }
                ],
                "uploadDocumentPopup": {
                  "successMessage": "Documents uploaded successfully",
                  "okButtonText": "OK"
                },
                "submitDocumentPopup": {
                  "successMessage": "Documents submitted successfully",
                  "okButtonText": "OK"
                },
                "fileSizeErrorPopup": {
                  "errorMessage": "The file that you are trying to upload exceeds the 5 MB attachment limit.",
                  "okButtonText": "OK"
                },
                "fileFailureErrorPopup": {
                  "errorMessage": "failed to upload.",
                  "okButtonText": "OK"
                },
                "fileAllowedErrorPopup": {
                  "errorMessage": "Failed to upload the file, the format is not supported. Only files with the following extensions are allowed: afp, .bmp, .doc, .docx, .gif, .jpg, .jpeg, .pdf, .png, .tif, .tiff, .txt, .xls, .xlsx",
                  "okButtonText": "OK"
                },
                "deleteDocumentPopup": {
                  "errorMessage": "Are you sure you want to remove the selected document? Click OK.",
                  "okButtonText": "OK"
                },
                "showSubmitWarningPopup": {
                  "errorMessage": "Please choose at least one record.",
                  "okButtonText": "OK"
                },
                "showUploadedDocumentsWarningPopup": {
                  "errorMessage": "Please upload a document.",
                  "okButtonText": "OK"
                },
                "showSaveUploadErrorPopup": {
                  "errorMessage": "failed to upload.",
                  "okButtonText": "OK"
                },
                "showScanningPopup": {
                  "errorMessage": "Virus scan is in progress.",
                  "okButtonText": "OK"
                },
                "showVirusEffectedFilePopup": {
                  "errorMessage": "There was a problem uploading your document. Please try again later.",
                  "okButtonText": "OK"
                },
                "showSaveAndErrorPopup": {
                  "errorMessage": "Some of the documents uploaded successfully but a few documents did not. Please click <a href='https://www.google.com'>Help</a >to view additional instructions.",
                  "okButtonText": "OK"
                }
              }
            }
          }
        }
      }
    },
    survey:{
      data:{
        "stateId": "GA",
        "languageId": "en",
        "screenName": "Survey",
        "pageId": "102",
        "pageName": "Survey Form",
        "config": {
          "id": "42",
          "align": "center",
          "backgroundImage": {
            "url": "/src/resources/images/white_tick.png",
            "size": "",
            "alt": "",
            "position": ""
          }
        },
        "content": {
          "surveyStarRatingModal": {
            "screening": {
              "id": "MSG001",
              "title": "Survey",
              "paragraph": "Before you begin, rate your Screening Experience with 1 star being difficult and 5 stars being easy.",
              "primaryButton": {
                "href": "javascript:void(0)",
                "text": "Submit",
                "target": "_self"
              },
              "closeLink": {
                "image_url": "/src/resources/images/modal_close.png",
                "url": "#closelink",
                "altText": "close",
                "title": ""
              }
            },
            "linkmybenefits": {
              "id": "MSG002",
              "title": "Survey",
              "paragraph": "Rate Your Benefit Linking Experience with 1 star being difficult and 5 stars being easy.",
              "primaryButton": {
                "href": "javascript:void(0)",
                "text": "Submit",
                "target": "_self"
              },
              "closeLink": {
                "image_url": "/src/resources/images/modal_close.png",
                "url": "#closelink",
                "altText": "close",
                "title": ""
              }
            },
            "forgotpassword": {
              "id": "MSG003",
              "title": "Survey",
              "paragraph": "Rate Your User ID and Password Support Experience with 1 star being difficult and 5 stars being easy.  ",
              "primaryButton": {
                "href": "javascript:void(0)",
                "text": "Submit",
                "target": "_self"
              },
              "closeLink": {
                "image_url": "/src/resources/images/modal_close.png",
                "url": "#closelink",
                "altText": "close",
                "title": ""
              }
            },
            "reportchange": {
              "id": "MSG004",
              "title": "Survey",
              "paragraph": "Rate Your Change Reporting Experience with 1 star being difficult and 5 stars being easy.  ",
              "primaryButton": {
                "href": "javascript:void(0)",
                "text": "Submit",
                "target": "_self"
              },
              "closeLink": {
                "image_url": "/src/resources/images/modal_close.png",
                "url": "#closelink",
                "altText": "close",
                "title": ""
              }
            },
            "help": {
              "id": "MSG005",
              "title": "Survey",
              "paragraph": "Rate your User Help Experience with 1 star being not helpful and 5 stars being most helpful.",
              "primaryButton": {
                "href": "javascript:void(0)",
                "text": "Submit",
                "target": "_self"
              },
              "closeLink": {
                "image_url": "/src/resources/images/modal_close.png",
                "url": "#closelink",
                "altText": "close",
                "title": ""
              }
            },
            "documentUpload": {
              "id": "MSG006",
              "title": "Survey",
              "paragraph": "Rate your experience Uploading and Submitting Documents with 1 star being difficult and 5 stars being easy.",
              "primaryButton": {
                "href": "javascript:void(0)",
                "text": "Submit",
                "target": "_self"
              },
              "closeLink": {
                "image_url": "/src/resources/images/modal_close.png",
                "url": "#closelink",
                "altText": "close",
                "title": ""
              }
            },
            "renewal": {
              "id": "MSG007",
              "title": "Survey",
              "paragraph": "Rate Your Application Renewal Experience with 1 star being difficult and 5 stars being easy.",
              "primaryButton": {
                "href": "javascript:void(0)",
                "text": "Submit",
                "target": "_self"
              },
              "closeLink": {
                "image_url": "/src/resources/images/modal_close.png",
                "url": "#closelink",
                "altText": "close",
                "title": ""
              }
            }
          },
          "thankyoumodal": {
            "id": "01",
            "title": "",
            "iconDetails": {
              "url": "/src/resources/images/success_icon.png",
              "altText": "success"
            },
            "paragraph": "Thank you for sharing feedback",
            "primaryButton": {
              "id": "47",
              "href": "#",
              "text": "OK",
              "target": "_self"
            },
            "closeLink": {
              "url": "#closelink",
              "altText": "close",
              "title": "",
              "image_url": "/src/resources/images/modal_close.png"
            }
          },
          "surveyRadioRatingModal": {
            "questions": [
              {
                "id": "MSG001",
                "title": "Survey",
                "field": {
                  "type": "radio",
                  "options": [
                    { "text": "1", "value": "1" },
                    { "text": "2", "value": "2" },
                    { "text": "3", "value": "3" },
                    { "text": "4", "value": "4" },
                    { "text": "5", "value": "5" }
                  ]
                },
                "paragraph": "Rate your overall Application Experience with 1 being not a good experience and 5 being a very good experience."
              },
              {
                "id": "MSG002",
                "title": "Survey",
                "field": {
                  "type": "radio",
                  "options": [
                    { "text": "1", "value": "1" },
                    { "text": "2", "value": "2" },
                    { "text": "3", "value": "3" },
                    { "text": "4", "value": "4" },
                    { "text": "5", "value": "5" }
                  ]
                },
                "paragraph": "Rate your understanding of the Application Questions with 1 being difficult and 5 being easy."
              },
              {
                "id": "MSG003",
                "title": "Survey",
                "field": {
                  "type": "radio",
                  "options": [
                    { "text": "1", "value": "1" },
                    { "text": "2", "value": "2" },
                    { "text": "3", "value": "3" },
                    { "text": "4", "value": "4" },
                    { "text": "5", "value": "5" }
                  ]
                },
                "paragraph": "Rate the upload and submit document functionality with 1 being difficult and 5 being easy."
              },
              {
                "id": "MSG004",
                "title": "Survey",
                "field": {
                  "type": "radio",
                  "options": [
                    { "text": "1", "value": "1" },
                    { "text": "2", "value": "2" },
                    { "text": "3", "value": "3" },
                    { "text": "4", "value": "4" },
                    { "text": "5", "value": "5" }
                  ]
                },
                "paragraph": "Rate online help with 1 being not helpful and 5 being very helpful. "
              },
              {
                "id": "MSG005",
                "title": "Survey",
                "field": {
                  "type": "radio",
                  "options": [
                    { "text": "1", "value": "1" },
                    { "text": "2", "value": "2" },
                    { "text": "3", "value": "3" },
                    { "text": "4", "value": "4" },
                    { "text": "5", "value": "5" }
                  ]
                },
                "paragraph": "Rate how likely are you to recommend this portal to someone else with 1 being very unlikely and 5 being very likely."
              }
            ],
            "button": {
              "href": "javascript:void(0)",
              "text": "Submit",
              "target": "_self"
            }
          },
          "promptModal": {
            "id": "MSG006",
            "title": "Would you like to take a Survey at this time ?",
            "paragraph": "",
            "field": {
              "type": "radio",
              "options": [{ "text": "Yes", "value": "yes" }, { "text": "No", "value": "no" }]
            },
            "primaryButton": {
              "href": "javascript:void(0)",
              "text": "OK",
              "target": "_self"
            },
            "closeLink": {
              "image_url": "/src/resources/images/modal_close.png",
              "url": "#closelink",
              "altText": "close",
              "title": ""
            }
          }
        }
      }
      
    },
    appealGrievances: {
      data: {
        "appealInfo":
                    {
                      "programName":"Healthcare",
                      "firstName":"test",
                      "middleName":"test",
                      "lastName":"test",
                      "suffix":"Jr",
                      "dateOfBirth":"2021/12/01",
                      "houseHoldMemberName":"m1 m2 m Sr"
                    },
        "appealMailingAddress":
                    {
                      "addressLine1":"101 main",
                      "addressLine2":"",
                      "city":"Schenectady",
                      "state":"NY",
                      "zipCode":"12345",
                      "county":"Schenectady"
                    },
        "contactPreference":
                    {
                      "mobileNumber":"+1-433-434-3434",
                      "emailAddress":"test@conduent.com",
                      "homePhoneNumber":"+1-565-645-4454",
                      "mobileContactInd":"NO",
                      "emailContactInd":"YES"
                    },
        "applicationSubmitDate":"2021/12/02",
        "applicationId":"12345",
        "appealReasons":
                    ["State determined that I wasn’t eligible to enroll in or change plans through the Marketplace outside of an open enrollment period."],
        "tellUsMoreWhyYouAreAppealing":"Appeal request",
        "expeditedAppealInd":"Yes",
        "whyYouAreAppealing":"Explain",
        "esignature":"test test","authToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJhdXRodXNlcjEiLCJjb25zdW1lckFjY291bnRJZCI6MzA3MSwiaWF0IjoxNjM4NDQ2NTAwLCJleHAiOjE2Mzg0NDc3MDB9.KgC3zwe1xOGyWzE6uDVf_-7LnIIxgb-fdL9lGuZtvhg","consumerAccountId":"3071",
        "userId":"authuser1"
      }
    },
    personDocumentDataList:[
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "11/24/2021",
          "sentDate": null,
          "documentId": 450
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "SSA Budget Letter",
          "uploadedDate": "11/24/2021",
          "sentDate": null,
          "documentId": 451
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "LIHEAP"
          ],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "11/24/2021",
          "sentDate": "12/07/2021",
          "documentId": 452
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "SSA Benefit verication letter",
          "uploadedDate": "11/24/2021",
          "sentDate": null,
          "documentId": 453
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "A Certificate of Degree of Indian Blood",
          "uploadedDate": "11/24/2021",
          "sentDate": null,
          "documentId": 454
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "SSA Award Notice",
          "uploadedDate": "11/24/2021",
          "sentDate": null,
          "documentId": 455
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Pension Award Notice",
          "uploadedDate": "11/23/2021",
          "sentDate": null,
          "documentId": 444
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [
              "HEALTHCARE",
              "SNAP"
          ],
          "documentType": "Employer Letter",
          "uploadedDate": "11/23/2021",
          "sentDate": "11/23/2021",
          "documentId": 445
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [
              "HEALTHCARE",
              "SNAP"
          ],
          "documentType": "Pension Award Notice",
          "uploadedDate": "11/23/2021",
          "sentDate": "11/23/2021",
          "documentId": 446
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [
              "SNAP",
              "TANF"
          ],
          "documentType": "Income Source Statement",
          "uploadedDate": "11/23/2021",
          "sentDate": "11/23/2021",
          "documentId": 447
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "Tax return, W-2 or 1099s filed with the IRS after your application date",
          "uploadedDate": "11/22/2021",
          "sentDate": null,
          "documentId": 432
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "A month's worth of current paystubs (2 if biweekly, 4 if weekly, 1 if monthly)",
          "uploadedDate": "11/22/2021",
          "sentDate": null,
          "documentId": 433
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "11/22/2021",
          "sentDate": null,
          "documentId": 434
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "11/22/2021",
          "sentDate": null,
          "documentId": 435
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "Pension Award Notice",
          "uploadedDate": "11/22/2021",
          "sentDate": null,
          "documentId": 436
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "11/22/2021",
          "sentDate": null,
          "documentId": 437
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "Pension Award Notice",
          "uploadedDate": "11/22/2021",
          "sentDate": null,
          "documentId": 438
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [
              "HEALTHCARE",
              "TANF"
          ],
          "documentType": "Employer Letter",
          "uploadedDate": "11/22/2021",
          "sentDate": "11/22/2021",
          "documentId": 439
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [
              "HEALTHCARE",
              "SNAP"
          ],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "11/22/2021",
          "sentDate": "11/22/2021",
          "documentId": 440
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "SNAP"
          ],
          "documentType": "Pension Award Notice",
          "uploadedDate": "11/22/2021",
          "sentDate": "11/22/2021",
          "documentId": 441
      },
      {
          "personName": "a1 a2 aL Jr",
          "programName": [],
          "documentType": "Pension Award Notice",
          "uploadedDate": "11/22/2021",
          "sentDate": null,
          "documentId": 442
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "SNAP",
              "TANF"
          ],
          "documentType": "A month's worth of current paystubs (2 if biweekly, 4 if weekly, 1 if monthly)",
          "uploadedDate": "11/03/2021",
          "sentDate": "11/03/2021",
          "documentId": 277
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "SNAP"
          ],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "11/03/2021",
          "sentDate": "11/03/2021",
          "documentId": 278
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "HEALTHCARE",
              "SNAP"
          ],
          "documentType": "SSA Award Notice",
          "uploadedDate": "11/03/2021",
          "sentDate": "11/03/2021",
          "documentId": 279
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "SNAP",
              "TANF"
          ],
          "documentType": "SSA Statement Letter",
          "uploadedDate": "11/03/2021",
          "sentDate": "11/03/2021",
          "documentId": 280
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "SNAP",
              "TANF"
          ],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "11/03/2021",
          "sentDate": "11/03/2021",
          "documentId": 281
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "SNAP"
          ],
          "documentType": "Statement of Projected Earnings and allowable deductions submitted with documentation",
          "uploadedDate": "11/03/2021",
          "sentDate": "11/03/2021",
          "documentId": 282
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "SNAP"
          ],
          "documentType": "Pension Award Notice",
          "uploadedDate": "11/03/2021",
          "sentDate": "11/03/2021",
          "documentId": 283
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "HEALTHCARE",
              "SNAP",
              "TANF"
          ],
          "documentType": "Statement of Projected Earnings and allowable deductions submitted with documentation",
          "uploadedDate": "11/03/2021",
          "sentDate": "11/03/2021",
          "documentId": 284
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "SNAP",
              "TANF"
          ],
          "documentType": "Business records showing income after allowable expenses",
          "uploadedDate": "11/02/2021",
          "sentDate": "11/03/2021",
          "documentId": 272
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "SNAP",
              "TANF"
          ],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/31/2021",
          "sentDate": "11/03/2021",
          "documentId": 264
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 240
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "TANF"
          ],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/29/2021",
          "sentDate": "10/29/2021",
          "documentId": 241
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "TANF"
          ],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/29/2021",
          "sentDate": "10/29/2021",
          "documentId": 242
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 243
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "HEALTHCARE",
              "SNAP",
              "TANF"
          ],
          "documentType": "A month's worth of current paystubs (2 if biweekly, 4 if weekly, 1 if monthly)",
          "uploadedDate": "10/29/2021",
          "sentDate": "10/29/2021",
          "documentId": 244
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Statement of Projected Earnings and allowable deductions submitted with documentation",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 245
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Award Notice",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 246
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 247
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 248
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Benefit verication letter",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 249
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Benefits Letter",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 250
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "HEALTHCARE",
              "SNAP"
          ],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/29/2021",
          "sentDate": "11/01/2021",
          "documentId": 251
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 252
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 253
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "HEALTHCARE"
          ],
          "documentType": "Business records showing income after allowable expenses",
          "uploadedDate": "10/29/2021",
          "sentDate": "11/03/2021",
          "documentId": 255
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "HEALTHCARE",
              "TANF"
          ],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/29/2021",
          "sentDate": "10/31/2021",
          "documentId": 256
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/29/2021",
          "sentDate": null,
          "documentId": 257
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "SNAP"
          ],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/29/2021",
          "sentDate": "11/03/2021",
          "documentId": 258
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "SNAP",
              "TANF"
          ],
          "documentType": "SSA Statement Letter",
          "uploadedDate": "10/29/2021",
          "sentDate": "10/30/2021",
          "documentId": 259
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "SNAP",
              "TANF"
          ],
          "documentType": "Business records showing income after allowable expenses",
          "uploadedDate": "10/29/2021",
          "sentDate": "10/31/2021",
          "documentId": 260
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE",
              "SNAP",
              "TANF"
          ],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/29/2021",
          "sentDate": "10/31/2021",
          "documentId": 261
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/28/2021",
          "sentDate": null,
          "documentId": 226
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "SSA Statement Letter",
          "uploadedDate": "10/28/2021",
          "sentDate": null,
          "documentId": 227
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "SSA Statement Letter",
          "uploadedDate": "10/28/2021",
          "sentDate": null,
          "documentId": 228
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Benefits Letter",
          "uploadedDate": "10/28/2021",
          "sentDate": null,
          "documentId": 229
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "SSA Award Notice",
          "uploadedDate": "10/28/2021",
          "sentDate": null,
          "documentId": 235
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 194
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 195
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 196
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "SSA Award Notice",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 198
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Statement Letter",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 199
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 200
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE"
          ],
          "documentType": "Statement of Projected Earnings and allowable deductions submitted with documentation",
          "uploadedDate": "10/27/2021",
          "sentDate": "10/27/2021",
          "documentId": 202
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Statement Letter",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 203
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Pension Award Notice",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 204
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 205
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 206
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Business records showing income after allowable expenses",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 208
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Tax return, W-2 or 1099s filed with the IRS after your application date",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 210
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Business records showing income after allowable expenses",
          "uploadedDate": "10/27/2021",
          "sentDate": "10/27/2021",
          "documentId": 211
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/27/2021",
          "sentDate": "10/27/2021",
          "documentId": 212
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Pension Award Notice",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 213
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 214
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 215
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 216
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Benefit verication letter",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 217
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Benefit verication letter",
          "uploadedDate": "10/27/2021",
          "sentDate": null,
          "documentId": 218
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "TANF"
          ],
          "documentType": "Employer Letter",
          "uploadedDate": "10/27/2021",
          "sentDate": "10/27/2021",
          "documentId": 219
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "TANF"
          ],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/27/2021",
          "sentDate": "10/27/2021",
          "documentId": 220
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "TANF"
          ],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/27/2021",
          "sentDate": "10/27/2021",
          "documentId": 221
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "HEALTHCARE",
              "TANF"
          ],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/27/2021",
          "sentDate": "10/27/2021",
          "documentId": 225
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 124
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 150
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 152
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 154
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Statement of Projected Earnings and allowable deductions submitted with documentation",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 155
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 181
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Pension Award Notice",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 187
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 189
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/26/2021",
          "sentDate": null,
          "documentId": 192
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/25/2021",
          "sentDate": null,
          "documentId": 120
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/22/2021",
          "sentDate": null,
          "documentId": 94
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "HEALTHCARE",
              "TANF"
          ],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/21/2021",
          "sentDate": "10/21/2021",
          "documentId": 69
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "TANF"
          ],
          "documentType": "Pension Award Notice",
          "uploadedDate": "10/20/2021",
          "sentDate": "10/20/2021",
          "documentId": 56
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE"
          ],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/20/2021",
          "sentDate": "10/20/2021",
          "documentId": 67
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "SNAP",
              "TANF"
          ],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/20/2021",
          "sentDate": "10/21/2021",
          "documentId": 68
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "TANF"
          ],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/19/2021",
          "sentDate": "10/21/2021",
          "documentId": 43
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Pension Award Notice",
          "uploadedDate": "10/19/2021",
          "sentDate": null,
          "documentId": 44
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "TANF"
          ],
          "documentType": "Business records showing income after allowable expenses",
          "uploadedDate": "10/19/2021",
          "sentDate": "10/21/2021",
          "documentId": 45
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "TANF"
          ],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/19/2021",
          "sentDate": "10/21/2021",
          "documentId": 46
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/18/2021",
          "sentDate": null,
          "documentId": 42
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/14/2021",
          "sentDate": null,
          "documentId": 35
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Tax return, W-2 or 1099s filed with the IRS after your application date",
          "uploadedDate": "10/14/2021",
          "sentDate": null,
          "documentId": 37
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [
              "TANF"
          ],
          "documentType": "Tax return, W-2 or 1099s filed with the IRS after your application date",
          "uploadedDate": "10/14/2021",
          "sentDate": "10/20/2021",
          "documentId": 38
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/14/2021",
          "sentDate": null,
          "documentId": 39
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Tax return, W-2 or 1099s filed with the IRS after your application date",
          "uploadedDate": "10/14/2021",
          "sentDate": null,
          "documentId": 40
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [
              "HEALTHCARE"
          ],
          "documentType": "Unemployment Award Notice",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 20
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 21
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Income Source Statement",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 22
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "SSA Award Notice",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 23
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Benefit verication letter",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 24
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Statement Letter",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 25
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Business records showing income after allowable expenses",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 26
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Tax return, W-2 or 1099s filed with the IRS after your application date",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 27
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 28
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "SSA Budget Letter",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 29
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "SSA Benefits Letter",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 30
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 31
      },
      {
          "personName": "a1 a2 a3 Jr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 32
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Dept. of Labor Statement",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 33
      },
      {
          "personName": "m1 m2 m Sr",
          "programName": [],
          "documentType": "Employer Letter",
          "uploadedDate": "10/13/2021",
          "sentDate": null,
          "documentId": 34
      }
  ]
}