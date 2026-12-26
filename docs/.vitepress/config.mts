import { defineConfig } from 'vitepress'

// The sidebar (locales.root.themeConfig.sidebar) came from the GitHub Wiki draft's _Sidebar.md; add new pages there.
// Heading ids the way GitHub makes them, so the drafts' #links keep working: lower case, punctuation and symbols
// dropped (- and _ kept), each space a dash.
const githubSlug = (s: string) =>
  s.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-')

export default defineConfig({
  // breaks: a single line break in the text is a line break on the page, as the pages are written.
  // emoji shortcuts off: a ':D' in the text stays ':D' instead of turning into an emoji (':smile:' codes still work).
  markdown: { anchor: { slugify: githubSlug }, breaks: true, emoji: { shortcuts: {} } },
  base: '/umapyoi-newgen-wiki/',
  title: 'Umapyoi: NewGen Wiki',
  cleanUrls: true,
  lastUpdated: true,
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      description: 'Umapyoi: NewGen 的玩家 Wiki',
      themeConfig: {
  "outline": {
    "level": [
      2,
      3
    ],
    "label": "本页目录"
  },
  "docFooter": {
    "prev": "上一页",
    "next": "下一页"
  },
  "lastUpdated": {
    "text": "最后更新"
  },
  "editLink": {
    "pattern": "https://github.com/KaguyaFX/umapyoi-newgen-wiki/edit/main/docs/:path",
    "text": "在 GitHub 上编辑此页"
  },
  "darkModeSwitchLabel": "外观",
  "lightModeSwitchTitle": "切换到浅色模式",
  "darkModeSwitchTitle": "切换到深色模式",
  "sidebarMenuLabel": "目录",
  "returnToTopLabel": "回到顶部",
  "langMenuLabel": "语言",
  "notFound": {
    "title": "页面不存在",
    "quote": "这一页可能还没写，或者换了名字。",
    "linkText": "回到首页"
  },
  "sidebar": [
        {
          "text": "首页",
          "link": "/"
        },
        {
          "text": "入门与基础",
          "items": [
            {
              "text": "入门与基础操作",
              "link": "/Getting-Started"
            },
            {
              "text": "抽卡、基座与三女神像",
              "link": "/Summoning-and-Goddesses"
            },
            {
              "text": "三女神祝福",
              "link": "/Blessings"
            },
            {
              "text": "成为赛马娘：魂、属性与状态",
              "link": "/Umamusume-Basics"
            }
          ]
        },
        {
          "text": "育成、技能与继承",
          "items": [
            {
              "text": "育成双路线",
              "link": "/Training-and-Career"
            },
            {
              "text": "特质、性格与生涯事件",
              "link": "/Traits-and-Events"
            },
            {
              "text": "技能与进化",
              "link": "/Skills-and-Evolution"
            },
            {
              "text": "退役、本格化与因子继承",
              "link": "/Retirement-and-Inheritance"
            }
          ]
        },
        {
          "text": "比赛与数据",
          "items": [
            {
              "text": "比赛系统总览",
              "link": "/Racing-Overview"
            },
            {
              "text": "实跑比赛指南",
              "link": "/Race-Guide"
            },
            {
              "text": "比赛会、比赛手机与下注",
              "link": "/Race-Meeting-and-Betting"
            },
            {
              "text": "赛事机",
              "link": "/Race-Circuit"
            },
            {
              "text": "比赛与赛场数据",
              "link": "/Race-List"
            }
          ]
        },
        {
          "text": "世界与杂项",
          "items": [
            {
              "text": "世界探索、装饰与杂项",
              "link": "/World-and-Misc"
            }
          ]
        },
        {
          "text": "工具",
          "items": [
            {
              "text": "继承模拟器",
              "link": "/Inheritance-Simulator"
            },
            {
              "text": "赛道预览",
              "link": "/Course-Preview"
            }
          ]
        },
        {
          "text": "其他",
          "items": [
            {
              "text": "新继承系统指导",
              "link": "/New-Inheritance-Guide"
            },
            {
              "text": "Wiki 更新记录",
              "link": "/ChangeLog"
            }
          ]
        }
      ]
},
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      description: 'The Umapyoi: NewGen player wiki',
      themeConfig: {
        "outline": {
          "level": [
            2,
            3
          ]
        },
        "sidebar": [
          {
            "text": "Home",
            "link": "/en/"
          },
          {
            "text": "Getting Started and Basics",
            "items": [
              {
                "text": "Getting Started and Basic Controls",
                "link": "/en/Getting-Started"
              },
              {
                "text": "Gacha, Pedestals, and the Three Goddesses Statue",
                "link": "/en/Summoning-and-Goddesses"
              },
              {
                "text": "Three Goddesses' Blessings",
                "link": "/en/Blessings"
              },
              {
                "text": "Becoming an Umamusume: Soul, Stats, and Status",
                "link": "/en/Umamusume-Basics"
              }
            ]
          },
          {
            "text": "Training, Skills, and Inheritance",
            "items": [
              {
                "text": "Two Training Routes",
                "link": "/en/Training-and-Career"
              },
              {
                "text": "Traits, Personalities, and Career Events",
                "link": "/en/Traits-and-Events"
              },
              {
                "text": "Skills and Evolution",
                "link": "/en/Skills-and-Evolution"
              },
              {
                "text": "Retirement, Graduation, and Factor Inheritance",
                "link": "/en/Retirement-and-Inheritance"
              }
            ]
          },
          {
            "text": "Racing and Data",
            "items": [
              {
                "text": "Racing System Overview",
                "link": "/en/Racing-Overview"
              },
              {
                "text": "Live Race Guide",
                "link": "/en/Race-Guide"
              },
              {
                "text": "Race Meetings, Race Phone, and Betting",
                "link": "/en/Race-Meeting-and-Betting"
              },
              {
                "text": "Race Circuit",
                "link": "/en/Race-Circuit"
              },
              {
                "text": "Race and Racecourse Data",
                "link": "/en/Race-List"
              }
            ]
          },
          {
            "text": "World and Misc",
            "items": [
              {
                "text": "World Exploration, Decorations, and Misc",
                "link": "/en/World-and-Misc"
              }
            ]
          },
          {
            "text": "Tools",
            "items": [
              {
                "text": "Inheritance Simulator",
                "link": "/en/Inheritance-Simulator"
              },
              {
                "text": "Course Preview",
                "link": "/en/Course-Preview"
              }
            ]
          },
          {
            "text": "Other",
            "items": [
              {
                "text": "New Inheritance Guide",
                "link": "/en/New-Inheritance-Guide"
              },
              {
                "text": "Wiki Changelog",
                "link": "/en/ChangeLog"
              }
            ]
          }
        ],
        "editLink": {
          "pattern": "https://github.com/KaguyaFX/umapyoi-newgen-wiki/edit/main/docs/:path",
          "text": "Edit this page on GitHub"
        },
        "footer": {
          "message": "Umapyoi: NewGen Wiki (For version: 0.2.3 beta · Minecraft 1.21.1 / NeoForge) · Repository: <a href=\"https://github.com/KaguyaFX/umapyoi_kaguyaBuild/tree/Beta-1.21\">umapyoi_kaguyaBuild</a> · This mod is a personally maintained unofficial fork of Umapyoi."
        }
      },
    },
  },
  themeConfig: {
    search: {
  "provider": "local",
  "options": {
    "locales": {
      "root": {
        "translations": {
          "button": {
            "buttonText": "搜索",
            "buttonAriaLabel": "搜索"
          },
          "modal": {
            "noResultsText": "没有找到结果",
            "resetButtonTitle": "清除",
            "displayDetails": "显示详情",
            "footer": {
              "selectText": "选择",
              "navigateText": "切换",
              "closeText": "关闭"
            }
          }
        }
      }
    }
  }
},
    socialLinks: [{ icon: 'github', link: 'https://github.com/KaguyaFX/umapyoi_kaguyaBuild' }],
    footer: { message: "Umapyoi: NewGen Wiki（适用版本：0.2.3 beta · Minecraft 1.21.1 / NeoForge） · 仓库：<a href=\"https://github.com/KaguyaFX/umapyoi_kaguyaBuild/tree/Beta-1.21\">umapyoi_kaguyaBuild</a> · 本模组为个人维护的非官方 Umapyoi 分支。" },
  },
})
