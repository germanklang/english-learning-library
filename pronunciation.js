
// Pronunciation Lab
// 發音分類與主題小單元

const pronunciationCategories = [
  {
    id: "VOWEL",
    title: "Vowel Sounds",
    titleZh: "母音",
    description: "Learn to recognize and compare English vowel sounds.",

    lessons: [
      {
        id: "V-01",
        title: "Short U /ʌ/",
        titleZh: "短母音 /ʌ/",
        description: "Words with the same short vowel sound.",

        vocabulary: [
          { word: "mud", ipa: "/mʌd/", meaning: "泥巴" },
          { word: "but", ipa: "/bʌt/", meaning: "但是" },
          { word: "bud", ipa: "/bʌd/", meaning: "芽；花蕾" },
          { word: "buddy", ipa: "/ˈbʌdi/", meaning: "夥伴；朋友" },
          { word: "butler", ipa: "/ˈbʌtlər/", meaning: "管家" }
        ]
      },

      {
        id: "V-02",
        title: "The Long E Sound /iː/",
        titleZh: "長母音 /iː/",
        description: "Compare the spelling patterns -ea- and -ee-.",

        groups: [
          {
            id: "EA",
            title: "-ea-",
            description: "The letters ea can make the /iː/ sound.",

            vocabulary: [
              { word: "pea", ipa: "/piː/", meaning: "豌豆" },
              { word: "bean", ipa: "/biːn/", meaning: "豆子" },
              { word: "beat", ipa: "/biːt/", meaning: "打；節拍" }
            ]
          },

          {
            id: "EE",
            title: "-ee-",
            description: "The letters ee commonly make the /iː/ sound.",

            vocabulary: [
              { word: "pee", ipa: "/piː/", meaning: "尿尿（口語）" },
              { word: "meet", ipa: "/miːt/", meaning: "見面" },
              { word: "beet", ipa: "/biːt/", meaning: "甜菜根" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "SPELLING",
    title: "Spelling Patterns",
    titleZh: "拼字與發音",
    description: "Explore how the same letters can have different sounds.",

    lessons: [
      {
        id: "S-01",
        title: "Different Sounds of -ea-",
        titleZh: "-ea- 不一定只有一種發音",
        description: "Compare the vowel sounds in pea and pear.",

        vocabulary: [
          {
            word: "pea",
            ipa: "/piː/",
            meaning: "豌豆",
            sound: "/iː/"
          },
          {
            word: "pear",
            ipa: "/per/",
            meaning: "梨子",
            sound: "/er/"
          },
          {
            word: "bean",
            ipa: "/biːn/",
            meaning: "豆子",
            sound: "/iː/"
          },
          {
            word: "beat",
            ipa: "/biːt/",
            meaning: "打；節拍",
            sound: "/iː/"
          }
        ]
      }
    ]
  }
];
