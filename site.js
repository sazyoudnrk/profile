/* プロフィールサイトの中身データ。home-page の admin.html（管理ページ）から編集できます。
   手で直す場合は JSON の書き方（キーも文字列も "" で囲む・最後の要素の後ろにカンマを付けない）を守ってください。
   - character : idle / walk / bust の各コマ画像、action はキャラを触った時の動き
   - icons     : キャラの周りのアイコン。action は {type:"scene", scene:"シーン名"} か {type:"link", url:"…"}
   - apps      : WEB APPS の一覧（thumb は省略可）
   - decor     : 浮かぶ装飾
   - tako      : たこたろ（lines はセリフ）
   - events    : 予備。実際の表示は home-page/site-data.json のイベントが優先
   - otherLinks: 「他のリンク」カテゴリごとの一覧
   - scenes    : 会話シーン。choices は {label, scene か url, sub, badge}
*/
const SITE = {
  "name": "SAZYODEN <b>PROFILE</b>",
  "credit": "ILLUSTRATION & CODE — @sazyou_dnrk",
  "character": {
    "idle": [
      "assets/char/idle_1.png",
      "assets/char/idle_2.png",
      "assets/char/idle_3.png"
    ],
    "walk": [
      "assets/char/walk_1.png",
      "assets/char/walk_2.png",
      "assets/char/walk_3.png"
    ],
    "bust": [
      "assets/char/bust_1.png"
    ],
    "action": {
      "type": "scene",
      "scene": "aboutMe"
    }
  },
  "icons": [
    {
      "id": "home",
      "label": "HOME PAGE",
      "art": "assets/icon/homepage.png",
      "caption": false,
      "action": {
        "type": "scene",
        "scene": "home"
      }
    },
    {
      "id": "skeb",
      "label": "skeb",
      "art": "assets/icon/skeb.png",
      "caption": false,
      "action": {
        "type": "scene",
        "scene": "skeb"
      }
    },
    {
      "id": "youtube",
      "label": "YouTube",
      "art": "assets/icon/youtube.png",
      "caption": false,
      "action": {
        "type": "scene",
        "scene": "youtube"
      }
    },
    {
      "id": "mail",
      "label": "mail",
      "art": "assets/icon/mail.PNG",
      "caption": false,
      "action": {
        "type": "link",
        "url": "mailto:sazyoden@gmail.com"
      }
    },
    {
      "id": "booth",
      "label": "BOOTH",
      "art": "assets/icon/booth.PNG",
      "caption": false,
      "action": {
        "type": "scene",
        "scene": "booth"
      }
    },
    {
      "id": "order",
      "label": "依頼について",
      "art": "assets/icon/order.PNG",
      "caption": false,
      "action": {
        "type": "scene",
        "scene": "commission"
      }
    },
    {
      "id": "marshmallow",
      "label": "マシュマロ",
      "art": "assets/icon/marshmallow.PNG",
      "caption": false,
      "action": {
        "type": "scene",
        "scene": "marshmallow"
      }
    }
  ],
  "apps": [
    {
      "label": "クソ俳句同好会",
      "note": "匿名でクソ俳句を詠もう！",
      "url": "https://sazyoudnrk.github.io/shitty-haiku-club/",
      "thumb": ""
    },
    {
      "label": "Color Cage",
      "note": "ランダムカラーパレットでお絵描き！",
      "url": "https://sazyoudnrk.github.io/color-cage/",
      "thumb": ""
    },
    {
      "label": "PATTERN LAB",
      "note": "背景用の幾何学パターン生成",
      "url": "https://sazyoudnrk.github.io/pattern-lab.html",
      "thumb": ""
    }
  ],
  "decor": {
    "items": [
      "assets/decoration/deco_1.PNG",
      "assets/decoration/deco_2.PNG",
      "assets/decoration/deco_3.PNG"
    ],
    "count": 26,
    "max": 80,
    "size": [
      18,
      78
    ],
    "area": {
      "x": [
        0.06,
        0.94
      ],
      "y": [
        0.05,
        0.95
      ]
    },
    "respawnCount": [
      1,
      3
    ],
    "respawnDelay": [
      400,
      2200
    ]
  },
  "tako": {
    "name": "たこたろ",
    "emoji": "🐙",
    "art": "assets/char/tako.png",
    "url": "https://x.com/sazyou_tako",
    "pos": {
      "x": 0.72,
      "y": 0.3
    },
    "swim": {
      "area": {
        "x": [
          0.1,
          0.9
        ],
        "y": [
          0.08,
          0.92
        ]
      },
      "speed": [
        5,
        9
      ],
      "pause": [
        200,
        1400
      ]
    },
    "lines": [
      "飼われてるたこ",
      "ポリエステルたこ"
    ]
  },
  "events": [
    {
      "date": "2027-03-14",
      "title": "COMITIA159",
      "venue": "東京ビッグサイト 西1・2・3・4ホール",
      "space": "落選の可能性あり",
      "note": ""
    },
    {
      "date": "2026-12-13",
      "title": "COMITIA158",
      "venue": "東京ビッグサイト 東7ホール",
      "space": "え59b",
      "note": ""
    },
    {
      "date": "2026-06-07",
      "title": "COMITIA156",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2026-04-05",
      "title": "みんなのステッカーフェス2026 in spring（みんなのステッカー屋さん）",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2026-01-25",
      "title": "関西コミティア75",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2025-09-07",
      "title": "COMITIA153",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2024-11-17",
      "title": "COMITIA150",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2024-08-18",
      "title": "COMITIA149",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2023-12-03",
      "title": "COMITIA146",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2023-05-05",
      "title": "COMITIA144",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2023-02-19",
      "title": "COMITIA143",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2022-02-20",
      "title": "COMITIA139",
      "venue": "",
      "space": "",
      "note": ""
    },
    {
      "date": "2020-02-09",
      "title": "COMITIA131（爆発うどん名義・初参加）",
      "venue": "",
      "space": "",
      "note": ""
    }
  ],
  "otherLinks": [
    {
      "category": "有償依頼",
      "items": [
        {
          "label": "skeb（デジタル）",
          "note": "頑張って描く　時間はかかる……",
          "url": "https://skeb.jp/@sazyou_dnrk"
        },
        {
          "label": "skeb（アナログ）",
          "note": "頑張って描く",
          "url": "https://skeb.jp/@kazyou_dnrk",
          "badge": "停止中"
        }
      ]
    },
    {
      "category": "ホームページ",
      "items": [
        {
          "label": "砂上拠点電力発電所",
          "note": "個人サイト・キャラ紹介・過去絵",
          "url": "https://sazyoudnrk.github.io/home-page/#home"
        },
        {
          "label": "砂上天獄",
          "note": "UTAU 注寝ととと・注与とと DL先",
          "url": "https://nanashie.wixsite.com/sazyouutau"
        }
      ]
    },
    {
      "category": "販売",
      "items": [
        {
          "label": "BOOTH",
          "note": "グッズ類、本、原画",
          "url": "https://sazyoudenryoku.booth.pm/"
        },
        {
          "label": "SUZURI",
          "note": "服とかいろいろ　たまに追加",
          "url": "https://suzuri.jp/sazyou_dnrk"
        },
        {
          "label": "LINEスタンプ",
          "note": "好評発売中！",
          "url": "https://store.line.me/stickershop/product/12991484/ja"
        }
      ]
    },
    {
      "category": "作品",
      "items": [
        {
          "label": "Instagram",
          "note": "更新頑張りたい",
          "url": "https://www.instagram.com/sazyoudnrk/"
        },
        {
          "label": "SoundCloud",
          "note": "曲作ったりカバー曲作ったり",
          "url": "https://soundcloud.com/sazyoudenryoku"
        },
        {
          "label": "YouTube",
          "note": "曲、カバー、3DCG、メイキングとか",
          "url": "https://www.youtube.com/channel/UC98V2ow4DnlU5SzxHodJ2Bw"
        },
        {
          "label": "VRoid Hub",
          "note": "3Dでうごく！DLできるvrmおいてる",
          "url": "https://hub.vroid.com/users/26307709"
        }
      ]
    },
    {
      "category": "その他",
      "items": [
        {
          "label": "wavebox",
          "note": "ご要望・感想はこちら",
          "url": "https://wavebox.me/wave/ehrikutq9wnag8l1/"
        },
        {
          "label": "note",
          "note": "文具と画材と備忘録",
          "url": "https://note.com/sazyou_dnrk"
        },
        {
          "label": "マシュマロ",
          "note": "メインはwaveboxに移行",
          "url": "https://marshmallow-qa.com/sazyou_dnrk"
        }
      ]
    }
  ],
  "scenes": {
    "aboutMe": {
      "name": "でんでん",
      "text": "何か知りたい？",
      "choices": [
        {
          "label": "質問する",
          "scene": "questions"
        },
        {
          "label": "他のキャラクターを見る",
          "url": "https://sazyoudnrk.github.io/home-page/#character",
          "sub": true
        },
        {
          "label": "お絵描きしたい",
          "scene": "",
          "url": "https://sazyoudnrk.github.io/home-page/#oekaki"
        }
      ]
    },
    "home": {
      "name": "でんでん",
      "text": "キャラ詳細はここに書いてあるよ",
      "choices": [
        {
          "label": "ホームページへ",
          "url": "https://sazyoudnrk.github.io/home-page/#home"
        }
      ]
    },
    "skeb": {
      "name": "でんでん",
      "text": "リクエストしてくれるの？デジタルのskebとアナログのskebがあるよ！",
      "choices": [
        {
          "label": "skeb.com へ（デジタル）",
          "url": "https://skeb.jp/@sazyou_dnrk"
        },
        {
          "label": "skeb.com へ（アナログ）",
          "url": "https://skeb.jp/@kazyou_dnrk",
          "sub": true,
          "badge": "リクエスト停止中"
        }
      ]
    },
    "youtube": {
      "name": "でんでん",
      "text": "音楽とか3DCGもつくるよ！あんま更新してないけどね",
      "choices": [
        {
          "label": "YouTube へ",
          "url": "https://www.youtube.com/channel/UC98V2ow4DnlU5SzxHodJ2Bw"
        }
      ]
    },
    "booth": {
      "name": "でんでん",
      "text": "コミティアで出した本とか原画置いてるよ！発送は遅いかも",
      "choices": [
        {
          "label": "BOOTH へ",
          "url": "https://sazyoudenryoku.booth.pm/"
        }
      ]
    },
    "questions": {
      "name": "でんでん",
      "text": "なにが聞きたい？",
      "choices": [
        {
          "label": "どういった存在？",
          "scene": "q_who",
          "sub": true
        },
        {
          "label": "アレルギーはある？",
          "scene": "q_allergy",
          "sub": true
        },
        {
          "label": "自由な時間は？",
          "scene": "q_time",
          "sub": true
        },
        {
          "label": "使っているアプリは？",
          "scene": "q_apps",
          "sub": true
        },
        {
          "label": "好きなたべものは？",
          "scene": "q_food",
          "sub": true
        },
        {
          "label": "もどる",
          "scene": "aboutMe"
        }
      ]
    },
    "q_who": {
      "name": "でんでん",
      "text": "一般成人社会人だよ。自動車免許もってて、猫飼ってて……夢を見るのが得意だよ！何かを作ることとゲームが大好き！\n絵と動画と音楽と3DCGを作ってて、一次創作がメインかな。たまにサークル「エレクトリック電力」としてコミティアにでてるよ。",
      "choices": [
        {
          "label": "ほかの質問",
          "scene": "questions"
        }
      ]
    },
    "q_allergy": {
      "name": "でんでん",
      "text": "ないよ！",
      "choices": [
        {
          "label": "ほかの質問",
          "scene": "questions"
        }
      ]
    },
    "q_time": {
      "name": "でんでん",
      "text": "土日と平日18時以降かな。",
      "choices": [
        {
          "label": "ほかの質問",
          "scene": "questions"
        }
      ]
    },
    "q_apps": {
      "name": "でんでん",
      "text": "絵はプロクリエイトとクリスタ、音楽はGarageBand、3DCGはblender、動画はAviUtl。",
      "choices": [
        {
          "label": "ほかの質問",
          "scene": "questions"
        }
      ]
    },
    "q_food": {
      "name": "でんでん",
      "text": "コーヒー、カフェラテ、チョコ、ドーナツ、梅干し、生ハム、ツマミ。",
      "choices": [
        {
          "label": "ほかの質問",
          "scene": "questions"
        }
      ]
    },
    "marshmallow": {
      "name": "でんでん",
      "text": "活動に関するご要望、感想お待ちしてます！些細なことでも何か送ってくれたら嬉しい。\n返信することは少ないかも。自分へのメッセージを自分の中で大事にしたいから……\nでも、返信を促すようコメント添えてくれれば必ず返すからね！",
      "choices": [
        {
          "label": "マシュマロを送る",
          "url": "https://marshmallow-qa.com/sazyou_dnrk"
        }
      ]
    },
    "commission": {
      "name": "でんでん",
      "text": "一枚絵は1キャラ8000円から受け付けます。具体的な背景込みだとその分増える感じです。\nやりとりがない分少しリーズナブルなので、リテイクや細かい指示が不要ならskebがおすすめです。\nただ、skebの規約上クオリティの担保はできません。\n\n要望、用途、納品形式、参考資料、納期、予算などが明確だと話がスムーズに進みます。料金はラフ提出時点で料金の半額を支払っていただき、最後の完成データ提出時にもう半額を支払う形でお願いいたします。支払いは銀行振込か、アマギフでお願いいたします。\n\n初めてご依頼の方は基本的には各種DMではなくメールでお願いいたします。",
      "choices": []
    }
  }
};
