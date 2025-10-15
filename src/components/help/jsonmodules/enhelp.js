const helppagejson = {
  stateId: "GA",
  languageId: "en",
  screenName: "Help",
  pageId: "55",
  id: 55,
  pageName: "Help",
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
            id: "",
            text: "Search",
            type: "button",
            highlight: false,
            target: "_self",
            searchBtnText: "Search",
            clearBtnText: "Clear"
          },
          {
            id: 99,
            text: "Glossary",
            type: "button",
            pagename: "Glossary",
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
              alt: "About this site",
              title: "",
              className: "tileCarousel-image"
            },
            theme: "theme-background-light",

            id: 66,
            text: "ABOUT THIS SITE",
            pagename: "AboutThisSite",
            type: "card",
            href: "",
            highlight: false,
            target: "_self",
            VALUES: [
              "SCREENING",
              "ACCOUNT CREATION",
              "APPLYING FOR BENEFITS",
              "STATE PROGRAMS"
            ]
          },
          {
            iconDetails: {
              url:
                "/src/resources/images/other_program_photo_placeholder_6.jpg",
              alt: "About Application program",
              title: "",
              className: "tileCarousel-image"
            },
            theme: "theme-background-light",
            id: 77,
            text: "ABOUT APPLICATION PROCESS",
            pagename: "AboutApplicationProcess",
            type: "card",
            href: "/help/aboutapplication",
            highlight: false,
            target: "_self",
            VALUES: ["GETTING STARTED", "HOW APPLICATION WORKS", "WHAT'S NEXT"]
          },
          {
            iconDetails: {
              url:
                "/src/resources/images/other_program_photo_placeholder_2.jpg",
              alt: "Manage Account",
              title: "",
              className: "tileCarousel-image"
            },
            theme: "theme-background-light",
            id: 88,
            text: "MANAGING MY ACCOUNT",
            pagename: "ManageMyAccount",
            type: "card",
            href: "/help/aboutaccount",
            highlight: false,
            target: "_self",
            VALUES: [
              "WHY DO I NEED AN ACCOUNT",
              "HOW DO I CREATE AN ACCOUNT",
              "WHAT CAN I DO WITH ACCOUNT",
              "ACCOUNT FEATURES",
              "MANAGING MY ACCOUNT"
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
            id: 99,
            text: "GLOSSARY",
            pagename: "Glossary",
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
    },
    searchContent: {
      id:100,
      pageName: 'Search result',
      rowsPerPage: 5,
      notFoundMsg: 'Your search did not return any results. Please refine your search criteria.',
      headline: ''
    }
   
  }
};

export default helppagejson;