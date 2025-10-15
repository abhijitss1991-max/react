const selectData = {
    "summaryHeader": "Retirement Income",
    "name": "retirementIncome",
    "id": "19.3",
    "Dependency": [
        {
            "DependencyValue": "",
            "DependsOn": "HouseholdMember",
            "DependencyID": "18.9.1",
            "DependencyType": "Visibility"
        }
    ],
    "fields": [
        {
            "api_key": "otherIncomeInformation.retirementIncome",
            "isAccordion": true,
            "isNotCollapsed": false,
            "name": "retirementIncomes",
            "isCustom": true,
            "accordionName": " Retirement Income",
            "style": {
                "colWidth": "12",
                "class": ""
            },
            "id": "19.3.1",
            "restrictAddMore": "6",
            "subFields": [
                {
                    "component": "select",
                    "api_key": "retirementIncome.paymentType",
                    "name": "selectRetirementPaymentType",
                    "options": [
                        {
                            "title": "Annuity",
                            "value": "Annuity"
                        },
                        {
                            "title": "Other Retirement Income",
                            "value": "Other Retirement Income"
                        },
                        {
                            "title": "Pension",
                            "value": "Pension"
                        },
                        {
                            "title": "Railroad Retirement",
                            "value": "Railroad Retirement"
                        },
                        {
                            "title": "Veterans Benefit",
                            "value": "Veterans Benefit"
                        }
                    ],
                    "summaryCaption": "Retirement Payment Type",
                    "style": {
                        "colWidth": "12",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.1",
                    "placeholder": "Select Retirement Payment Type ",
                    "validations": [
                        {
                            "message": "Please select a value",
                            "validation": "IsMandatory"
                        }
                    ],
                    "initialValue": "",
                    "required": true,
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.financialInstituteName",
                    "name": "financialInstituteName",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.2",
                    "placeholder": "Financial Institution Name ",
                    "validations": [
                        {
                            "message": "Please enter Financial Institution Name.",
                            "validation": "IsMandatory"
                        },
                        {
                            "validateRule": "(?!^ +$)^.+$",
                            "message": "Please enter Financial Institution Name.",
                            "validation": "CheckRegex"
                        }
                    ],
                    "initialValue": "",
                    "required": true,
                    "maxLength": "100",
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.ein",
                    "name": "otherIncomeEIN",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.3",
                    "placeholder": "EIN ",
                    "validations": [
                        {
                            "message": "Employer Identification Number is required.",
                            "validation": "IsMandatory"
                        },
                        {
                            "validateRule": "^(0[1-9]|[1-9]\\d)-\\d{7}$",
                            "message": "Please enter a valid EIN Number. If you do not have the EIN number, please contact your employer.",
                            "validation": "CheckEIN"
                        }
                    ],
                    "type": "text",
                    "initialValue": "",
                    "required": true,
                    "maxLength": "10",
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.addressLine1",
                    "tooltipRequired": {
                        "tooltipDisplayOnInputEnd": true,
                        "message": "In order to complete your retirement income information you must provide e valid street address or P.O. Box for the intitution that is providing the income.",
                        "required": true
                    },
                    "name": "addressLine1",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.4",
                    "placeholder": "Address Line 1 ",
                    "validations": [
                        {
                            "message": "Address Line 1 is required.",
                            "validation": "IsMandatory"
                        },
                        {
                            "validateRule": "(?!^ +$)^.+$",
                            "message": "Address Line 1 is required.",
                            "validation": "CheckRegex"
                        }
                    ],
                    "initialValue": "",
                    "required": true,
                    "maxLength": "100",
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.addressLine2",
                    "tooltipRequired": {
                        "tooltipDisplayOnInputEnd": true,
                        "message": "Apartment/Suite/Building number",
                        "required": true
                    },
                    "name": "addressLine2",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.5",
                    "placeholder": "Address Line 2 ",
                    "initialValue": "",
                    "required": false,
                    "maxLength": "100",
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.city",
                    "name": "city",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.6",
                    "placeholder": "City ",
                    "validations": [
                        {
                            "message": "City is required.",
                            "validation": "IsMandatory"
                        },
                        {
                            "validateRule": "(?!^ +$)^.+$",
                            "message": "City is required.",
                            "validation": "CheckRegex"
                        }
                    ],
                    "initialValue": "",
                    "required": true,
                    "maxLength": "25",
                    "currentValue": ""
                },
                {
                    "component": "select",
                    "api_key": "retirementIncome.state",
                    "name": "state",
                    "options": [
                        {
                            "title": "Illinois",
                            "value": "IL"
                        },
                        {
                            "title": "Alabama",
                            "value": "AL"
                        },
                        {
                            "title": "Alaska",
                            "value": "AK"
                        },
                        {
                            "title": "American Samoa",
                            "value": "AS"
                        },
                        {
                            "title": "Arizona",
                            "value": "AZ"
                        },
                        {
                            "title": "Arkansas",
                            "value": "AR"
                        },
                        {
                            "title": "California",
                            "value": "CA"
                        },
                        {
                            "title": "Colorado",
                            "value": "CO"
                        },
                        {
                            "title": "Connecticut",
                            "value": "CT"
                        },
                        {
                            "title": "Delaware",
                            "value": "DE"
                        },
                        {
                            "title": "District of Columbia",
                            "value": "DC"
                        },
                        {
                            "title": "Federated States of Micronesia",
                            "value": "FM"
                        },
                        {
                            "title": "Florida",
                            "value": "FL"
                        },
                        {
                            "title": "Georgia",
                            "value": "GA"
                        },
                        {
                            "title": "Guam",
                            "value": "GM"
                        },
                        {
                            "title": "Hawaii",
                            "value": "HI"
                        },
                        {
                            "title": "Idaho",
                            "value": "ID"
                        },
                        {
                            "title": "Indiana",
                            "value": "IN"
                        },
                        {
                            "title": "Iowa",
                            "value": "IA"
                        },
                        {
                            "title": "Kansas",
                            "value": "KS"
                        },
                        {
                            "title": "Kentucky",
                            "value": "KY"
                        },
                        {
                            "title": "Louisiana",
                            "value": "LA"
                        },
                        {
                            "title": "Maine",
                            "value": "ME"
                        },
                        {
                            "title": "Marshall Islands",
                            "value": "MH"
                        },
                        {
                            "title": "Maryland",
                            "value": "MD"
                        },
                        {
                            "title": "Massachusetts",
                            "value": "MA"
                        },
                        {
                            "title": "Michigan",
                            "value": "MI"
                        },
                        {
                            "title": "Minnesota",
                            "value": "MN"
                        },
                        {
                            "title": "Mississippi",
                            "value": "MS"
                        },
                        {
                            "title": "Missouri",
                            "value": "MO"
                        },
                        {
                            "title": "Montana",
                            "value": "MT"
                        },
                        {
                            "title": "Nebraska",
                            "value": "NE"
                        },
                        {
                            "title": "Nevada",
                            "value": "NV"
                        },
                        {
                            "title": "New Hampshire",
                            "value": "NH"
                        },
                        {
                            "title": "New Jersey",
                            "value": "NJ"
                        },
                        {
                            "title": "New Mexico",
                            "value": "NM"
                        },
                        {
                            "title": "New York",
                            "value": "NY"
                        },
                        {
                            "title": "North Carolina",
                            "value": "NC"
                        },
                        {
                            "title": "North Dakota",
                            "value": "ND"
                        },
                        {
                            "title": "Northern Mariana Islands",
                            "value": "MP"
                        },
                        {
                            "title": "Ohio",
                            "value": "OH"
                        },
                        {
                            "title": "Oklahoma",
                            "value": "OK"
                        },
                        {
                            "title": "Oregon",
                            "value": "OR"
                        },
                        {
                            "title": "Palau",
                            "value": "PW"
                        },
                        {
                            "title": "Pennsylvania",
                            "value": "PA"
                        },
                        {
                            "title": "Puerto Rico",
                            "value": "PR"
                        },
                        {
                            "title": "Rhode Island",
                            "value": "RI"
                        },
                        {
                            "title": "South Carolina",
                            "value": "SC"
                        },
                        {
                            "title": "South Dakota",
                            "value": "SD"
                        },
                        {
                            "title": "Tennessee",
                            "value": "TN"
                        },
                        {
                            "title": "Texas",
                            "value": "TX"
                        },
                        {
                            "title": "Utah",
                            "value": "UT"
                        },
                        {
                            "title": "Vermont",
                            "value": "VT"
                        },
                        {
                            "title": "Virgin Islands",
                            "value": "VI"
                        },
                        {
                            "title": "Virginia",
                            "value": "VA"
                        },
                        {
                            "title": "Washington",
                            "value": "WA"
                        },
                        {
                            "title": "West Virginia",
                            "value": "WV"
                        },
                        {
                            "title": "Wisconsin",
                            "value": "WI"
                        },
                        {
                            "title": "Wyoming",
                            "value": "WY"
                        }
                    ],
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.7",
                    "placeholder": "State ",
                    "validations": [
                        {
                            "message": "Please select a value",
                            "validation": "IsMandatory"
                        }
                    ],
                    "initialValue": "IL",
                    "required": true,
                    "currentValue": "IL"
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.zipCode",
                    "name": "zipCode",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.8",
                    "placeholder": "Zip Code ",
                    "validations": [
                        {
                            "message": "Zip Code is required.",
                            "validation": "IsMandatory"
                        },
                        {
                            "message": "",
                            "validation": "IsAddressValid"
                        },
                        {
                            "validateRule": "^\\d{5}(?:[-]\\d{4})?$",
                            "message": "Zip Code is required.",
                            "validation": "CheckRegex"
                        }
                    ],
                    "initialValue": "",
                    "required": true,
                    "maxLength": "10",
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.county",
                    "name": "county",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.9",
                    "placeholder": "County ",
                    "initialValue": "",
                    "required": false,
                    "maxLength": "25",
                    "currentValue": ""
                },
                {
                    "dollarSymbolRequired": true,
                    "caption": "Income Amount",
                    "summaryCaption": "Amount",
                    "type": "currency",
                    "required": true,
                    "component": "input",
                    "api_key": "retirementIncome.incomeAmountVal",
                    "name": "otherIncomeEnterAmount",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.10",
                    "placeholder": "Enter Amount",
                    "validations": [
                        {
                            "message": "Please enter an Income Amount.",
                            "validation": "IsMandatory"
                        },
                        {
                            "currencylength": "9",
                            "validation": "CurrencyChar"
                        }
                    ],
                    "initialValue": "",
                    "currentValue": null
                },
                {
                    "component": "select",
                    "api_key": "retirementIncome.frequency",
                    "name": "otherIncomeFrequency",
                    "options": [
                        {
                            "title": "2xMonth",
                            "value": "2xMonth"
                        },
                        {
                            "title": "Annually",
                            "value": "Annually"
                        },
                        {
                            "title": "Bimonthly(Every other monthly)",
                            "value": "Bimonthly(Every other monthly)"
                        },
                        {
                            "title": "Biweekly(Every other week)",
                            "value": "Biweekly(Every other week)"
                        },
                        {
                            "title": "Monthly",
                            "value": "Monthly"
                        },
                        {
                            "title": "One Time Payment",
                            "value": "One Time Payment"
                        },
                        {
                            "title": "Quarterly",
                            "value": "Quarterly"
                        },
                        {
                            "title": "Weekly",
                            "value": "Weekly"
                        }
                    ],
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn-oneLine"
                    },
                    "id": "19.3.1.11",
                    "placeholder": "Frequency ",
                    "validations": [
                        {
                            "message": "Please select a value",
                            "validation": "IsMandatory"
                        }
                    ],
                    "initialValue": "",
                    "required": true,
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.incomeStartDate",
                    "name": "otherIncomePaymentStartDate",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.12",
                    "placeholder": "Income Start Date",
                    "validations": [
                        {
                            "message": "The \"Income Start Date\" must be before the  \"Income End Date\".",
                            "validation": "CheckDateRange"
                        },
                        {
                            "message": "Please enter a valid date.",
                            "validation": "IsMandatory"
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyValue": "isGreater",
                            "DependencyID": "19.3.1.13",
                            "DependencyType": "Compare"
                        }
                    ],
                    "type": "date",
                    "initialValue": "",
                    "required": true,
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "api_key": "retirementIncome.incomeEndDate",
                    "name": "otherIncomePaymentEndDate",
                    "style": {
                        "colWidth": "6",
                        "class": "dynamic-cust-mrgn"
                    },
                    "id": "19.3.1.13",
                    "placeholder": "Income End Date",
                    "validations": [
                        {
                            "message": "The \"Income Start Date\" must be before the  \"Income End Date\".",
                            "validation": "CheckDateRange"
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyValue": "isLesser",
                            "DependencyID": "19.3.1.12",
                            "DependencyType": "Compare"
                        }
                    ],
                    "type": "date",
                    "initialValue": "",
                    "required": false,
                    "currentValue": ""
                },
                {
                    "component": "input",
                    "name": "addMember",
                    "caption": "ADD MORE",
                    "style": {
                        "colWidth": "12",
                        "class": "accordion-add-button"
                    },
                    "id": "19.3.1.14",
                    "type": "button"
                },
                {
                    "component": "input",
                    "name": "removeMember",
                    "caption": "DELETE",
                    "style": {
                        "colWidth": "12",
                        "class": "accordion-remove-visible-button"
                    },
                    "id": "19.3.1.15",
                    "type": "button"
                }
            ],
            "currentValue": {
                "paymentType": "",
                "financialInstituteName": "",
                "ein": "",
                "addressLine1": "",
                "addressLine2": "",
                "city": "",
                "state": "IL",
                "zipCode": "",
                "county": "",
                "incomeAmountVal": "",
                "frequency": "",
                "incomeStartDate": "",
                "incomeEndDate": ""
            }
        }
    ],
    "ShouldNotBeRendered": false
}