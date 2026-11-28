# A1明朝の画像差し替え

PC PSDとSP PSBの表示レイヤーから、A1明朝ボールドの差し替え位置を確認しました。現在はPhotoshopから書き出した文字だけの仮画像をWebPにして配置しています。

## デザイナーへの書き出し依頼

- 下記の名前でPC・SP別に透過PNGを2倍で書き出してください。掲載時にWebPに変換します。
- 寸法は文字レイヤーの外接範囲（2倍）の目安です。見た目に必要な余白・縁取り・文字と一体の装飾がある場合は含めてください。背景や写真は既存の実装を使います。FVの星と月桂冠、購入図の矢印は別要素です。
- 物件カードはPC版の掲載内容で登録しています。SPカンプで差し替え指定のカードと、仮の「オーナー様の声」は原稿が確定した時点で書き出し対象を決めます。
- 「資金」と「管理」の図中文字は、既存の図版に入っています。

## 実装時の差し替え

画像にする範囲には `data-type-artwork` が付いています。見出しタグとIDを保ち、対象の中身を `type-artwork__image` クラス付きの画像に差し替えます。画像には文言に対応した `alt` と書き出したピクセル寸法の `width`・`height` を指定します。PCとSPで文言が異なる場合は、各画像に `data-artwork-device="pc"` または `data-artwork-device="sp"` を指定して、端末ごとの文言を `alt` に入れます。片方だけを先に差し替える場合は、残す側のテキストを `type-artwork__fallback` クラスで包み、対応する端末指定を付けます。文言が同じ場合は、既存と同じブレイクポイント（767px以下がSP）で `picture` を使えます。

CTAの見出しは3箇所で同じ文言です。写真背景のCTAと紺背景のCTAで文字色が異なる場合は、紺背景用の画像も同寸法で用意してください。

FVの青帯の罫線、見出しの色帯はCSSで表示しています。REASONは番号と見出しが別枠で、各見出しは行ごとの文字画像とCSSの紺帯で構成しています。書き出しは見出し単位でまとめて構いません。

FVメインコピーの差し替え例です。画像は `src/images/` に置きます。

```html
<h1 class="fv__ttl" id="fv-title" data-type-artwork="fv-title">
    <img class="type-artwork__image" data-artwork-device="pc"
        src="images/fv-title-pc.webp" width="1266" height="312"
        alt="大事な資金を、効率的に実物不動産へ変える。">
    <img class="type-artwork__image" data-artwork-device="sp"
        src="images/fv-title-sp.webp" width="1374" height="558"
        alt="大事な資金を、最も効率的に実物不動産へ変える。">
</h1>
```

## ファイル名と書き出し範囲

### fv-intro

- `fv-intro-pc.png` （約1284 × 166px） オフィスや店舗の実需利用にも ／ 都心プライムエリアの「区分所有」という選択。
- `fv-intro-sp.png` （約994 × 412px） 不動産賃貸業進出、オフィスや店舗の実需利用にも ／ 都心プライムエリアの「区分所有」という選択。

### fv-title

- `fv-title-pc.png` （約1266 × 312px） 大事な資金を、効率的に ／ 実物不動産 ／ へ変える。
- `fv-title-sp.png` （約1374 × 558px） 大事な資金を、 ／ 最も効率的に ／ 実物不動産へ変える。

### fv-credential-company

- `fv-credential-company-pc.png` （約918 × 134px） 創業1886年 東証プライム上場企業 ADワークスグループのグループ会社

### fv-credential-founded

- `fv-credential-founded-sp.png` （約256 × 154px） 創業 ／ 1886年

### fv-credential-listed

- `fv-credential-listed-sp.png` （約292 × 156px） 東証プライム ／ 上場

### cta-lead

- `cta-lead-pc.png` （約1636 × 48px） あなたの資産を次代へつなぐ。 ／ 東証プライム上場企業子会社の「守る力」で、
- `cta-lead-sp.png` （約1094 × 134px） 東証プライム上場企業子会社の「守る力」で、 ／ あなたの資産を次代へつなぐ。

### cta-heading

- `cta-heading-pc.png` （約1552 × 138px） 資産のお悩みを長年培ったナレッジで「価値ある資産形成」に転換 オフィス区分所有権 ARISTO PLUS（アリストプラス）
- `cta-heading-sp.png` （約1108 × 350px） 資産のお悩みを長年培ったナレッジで 「価値ある資産形成」に転換 オフィス区分所有権 ARISTO PLUS（アリストプラス）

### issues-heading

- `issues-heading-pc.png` （約1442 × 296px） 好立地の不動産投資に立ちはだかる 「資金」と「管理」の壁
- `issues-heading-sp.png` （約1316 × 466px） 好立地の不動産投資に 立ちはだかる ／ 「資金」と「管理」の壁

### solution-heading

- `solution-heading-pc.png` （約1966 × 356px） その課題 ／ アリスト ／ プラス ／ ARISTO PLUSが解決します
- `solution-heading-sp.png` （約1270 × 502px） その課題 ／ アリスト ／ プラス ／ ARISTO PLUSが 解決します

### solution-lead

- `solution-lead-pc.png` （約1786 × 202px） 数十億円の「一棟」に比べ、「フロア単位」であれば 比較的少額から投資が可能
- `solution-lead-sp.png` （約1244 × 316px） 数十億円の「一棟」と 数百万円の「小口」の間を埋める、 第3の最適解

### solution-product

- `solution-product-pc.png` （約906 × 198px） オフィス区分所有権 ARISTO PLUS（アリストプラス）
- `solution-product-sp.png` （約1036 × 192px） オフィス区分所有権 ARISTO PLUS（アリストプラス）

### purchase-building

- `purchase-building-pc.png` （約104 × 76px） 1棟
- `purchase-building-sp.png` （約132 × 96px） 1棟

### purchase-floor

- `purchase-floor-pc.png` （約146 × 50px） 1フロア
- `purchase-floor-sp.png` （約188 × 62px） 1フロア

### purchase-unit

- `purchase-unit-pc.png` （約150 × 34px） 区分所有
- `purchase-unit-sp.png` （約218 × 50px） 区分所有

### reason-heading

- `reason-heading-pc.png` （約1318 × 614px） 安定的な財務基盤の構築・事業の多角化・資産防衛… ／ アリスト ／ プラス ／ ARISTO PLUS が ／ 選ばれる理由
- `reason-heading-sp.png` （約1092 × 732px） 安定的な財務基盤の 構築・事業の多角化・資産防衛… ／ アリスト ／ プラス ／ ARISTO PLUS が ／ 選ばれる理由

### reason-eyebrow

- `reason-eyebrow-pc.png` （約196 × 32px） REASON
- `reason-eyebrow-sp.png` （約176 × 30px） REASON

### reason-1-heading

- `reason-1-heading-pc.png` （約852 × 184px） 資産価値が比較的落ちにくい 「東京エリア」の厳選物件
- `reason-1-heading-sp.png` （約876 × 218px） 資産価値が落ちにくい 「東京エリア」の厳選物件

### reason-1-number

- `reason-1-number-pc.png` （約232 × 84px） 01 ／ REASON
- `reason-1-number-sp.png` （約350 × 100px） 01 ／ REASON

### reason-2-heading

- `reason-2-heading-pc.png` （約1148 × 184px） 日常的なメンテナンスや長期修繕など、 一括管理で煩わしさ負担軽減
- `reason-2-heading-sp.png` （約1022 × 368px） 日常的なメンテナンスや 長期修繕など、 一括管理で煩わしさ負担軽減

### reason-2-number

- `reason-2-number-pc.png` （約236 × 84px） 02 ／ REASON
- `reason-2-number-sp.png` （約356 × 100px） 02 ／ REASON

### reason-3-heading

- `reason-3-heading-pc.png` （約900 × 198px） 所有権であるからこそ 「融資（レバレッジ）」の活用が可能
- `reason-3-heading-sp.png` （約1044 × 218px） 所有権であるからこそ可能な 「融資（レバレッジ）」の活用が可能

### reason-3-number

- `reason-3-number-pc.png` （約236 × 84px） 03 ／ REASON
- `reason-3-number-sp.png` （約354 × 100px） 03 ／ REASON

### reason-4-heading

- `reason-4-heading-pc.png` （約690 × 182px） 住宅投資とは異なる、 限定的な「空室リスク」
- `reason-4-heading-sp.png` （約814 × 218px） 住宅投資とは異なる、 限定的な「空室リスク」

### reason-4-number

- `reason-4-number-pc.png` （約240 × 84px） 04 ／ REASON
- `reason-4-number-sp.png` （約358 × 100px） 04 ／ REASON

### scenarios-heading

- `scenarios-heading-pc.png` （約1500 × 316px） 経営戦略 ／ 資産背景 ／ に合わせた、 ／ と ／ 多様な活用シナリオ
- `scenarios-heading-sp.png` （約1252 × 322px） 経営戦略 ／ 資産背景 ／ に合わせた、 ／ と ／ 多様な活用シナリオ

### scenario-business

- `scenario-business-pc.png` （約462 × 136px） 事業の多角化・ 安定収益の確保
- `scenario-business-sp.png` （約634 × 186px） 事業の多角化・ 安定収益の確保

### scenario-office

- `scenario-office-pc.png` （約844 × 136px） 自社オフィスや店舗としての 「実需利用」
- `scenario-office-sp.png` （約1162 × 186px） 自社オフィスや店舗としての 「実需利用」

### scenario-succession

- `scenario-succession-pc.png` （約886 × 136px） 本業を守り、次世代へ つなぐための「もう一つの柱」
- `scenario-succession-sp.png` （約804 × 186px） 財務戦略と スムーズな事業承継

### scenario-inflation

- `scenario-inflation-pc.png` （約438 × 136px） インフレ対策と 資産防衛
- `scenario-inflation-sp.png` （約600 × 186px） インフレ対策と 資産防衛

### comparison-heading

- `comparison-heading-pc.png` （約1362 × 140px） 他の資産運用手法との比較
- `comparison-heading-sp.png` （約1188 × 342px） 他の資産運用手法との 比較

### properties-heading

- `properties-heading-pc.png` （約1560 × 286px） 不動産のプロが、運用にこだわった ／ 「都市部の不動産」
- `properties-heading-sp.png` （約1248 × 478px） 不動産のプロが、運用にこだわった ／ 「 都市部の 不動産」

### properties-badge

- `properties-badge-pc.png` （約834 × 62px） ※1 ／ ARISTO PLUSの物件紹介
- `properties-badge-sp.png` （約1030 × 72px） ※2 ／ ARISTO PLUSの物件紹介

### property-jimbocho-photo-date

- `property-jimbocho-photo-date-pc.png` （約198 × 28px） 2026年1月撮影

### property-jimbocho-name

- `property-jimbocho-name-pc.png` （約580 × 48px） ARISTO PLUS 神保町

### property-jimbocho-location

- `property-jimbocho-location-pc.png` （約378 × 28px） 東京都千代田区神田神保町

### property-jimbocho-intro

- `property-jimbocho-intro-pc.png` （約618 × 98px） 歴史と文化が息づく街に、 ビジネスの可能性が広がるオフィス。

### property-kitaaoyama-photo-date

- `property-kitaaoyama-photo-date-pc.png` （約346 × 28px） 竣工時（2025年7月）撮影

### property-kitaaoyama-name

- `property-kitaaoyama-name-pc.png` （約582 × 48px） ARISTO PLUS 北青山

### property-kitaaoyama-location

- `property-kitaaoyama-location-pc.png` （約248 × 28px） 東京都港区北青山

### property-kitaaoyama-intro

- `property-kitaaoyama-intro-pc.png` （約516 × 98px） 洗練された街並みに調和する、 上質な店舗空間。

### property-ningyocho-photo-date

- `property-ningyocho-photo-date-pc.png` （約684 × 28px） 外観は竣工時（2025年7月）内装は2026年10月撮影

### property-ningyocho-name

- `property-ningyocho-name-pc.png` （約702 × 50px） ARISTO PLUS 日本橋人形町

### property-ningyocho-location

- `property-ningyocho-location-pc.png` （約376 × 28px） 東京都中央区日本橋人形町

### property-ningyocho-intro

- `property-ningyocho-intro-pc.png` （約556 × 98px） 東京の中核・中央区に位置する、 築浅の店舗・オフィスビル。

### questions-heading

- `questions-heading-pc.png` （約1126 × 98px） 大切な資金を投じる前に。
- `questions-heading-sp.png` （約696 × 270px） 大切な資産を 預ける前に。

### questions-lead

- `questions-lead-pc.png` （約1416 × 182px） 商品の基本情報だけでなく、 「運用の質」と「姿勢」をご確認ください。
- `questions-lead-sp.png` （約1074 × 324px） 商品スペックだけでなく、 「運用の質」と「姿勢」を ご確認ください。

### questions-checklist

- `questions-checklist-pc.png` （約2106 × 68px） オフィス区分所有権サービスの価値をどこで判断されますか？
- `questions-checklist-sp.png` （約1322 × 240px） オフィス区分所有権サービス選定 ／ チェックリスト

### question-1-heading

- `question-1-heading-pc.png` （約1250 × 54px） その会社は、何年先まで存続できる体制ですか？
- `question-1-heading-sp.png` （約814 × 162px） その会社は、何年先まで 責任を持てますか？

### question-1-number

- `question-1-number-pc.png` （約128 × 96px） Q1
- `question-1-number-sp.png` （約120 × 146px） CHECK ／ 01

### question-2-heading

- `question-2-heading-pc.png` （約1432 × 50px） その商品は長期的に資産価値が守られると感じられますか？
- `question-2-heading-sp.png` （約890 × 250px） 商品は長期的な資産価値が 守られるものとして 作られていますか？

### question-2-number

- `question-2-number-pc.png` （約132 × 96px） Q2
- `question-2-number-sp.png` （約124 × 146px） CHECK ／ 02

### question-3-heading

- `question-3-heading-pc.png` （約1668 × 54px） 良い点だけではなくリスクやデメリットも説明されていますか？
- `question-3-heading-sp.png` （約728 × 160px） リスクやデメリットも 説明されていますか？

### question-3-number

- `question-3-number-pc.png` （約132 × 96px） Q3
- `question-3-number-sp.png` （約124 × 146px） CHECK ／ 03

### value-heading

- `value-heading-pc.png` （約1904 × 456px） 140年の歴史と、プライム上場グループの信頼。 ／ 「不動産のプロ」として、安心できる運用体制をご提供。 ／ ADワークスが提供する価値
- `value-heading-sp.png` （約1104 × 876px） の歴史と、 ／ 140年 ／ プライム上場 ／ の信頼。 ／ 「不動産のプロ」として、 安心できる運用体制をご提供。 ／ ADワークスが 提供する価値

### value-1-number

- `value-1-number-pc.png` （約232 × 84px） 01 ／ REASON
- `value-1-number-sp.png` （約352 × 102px） 01 ／ REASON

### value-1-heading

- `value-1-heading-pc.png` （約1286 × 152px） 創業1886年。東証プライム上場の信用力と、 一棟不動産のプロとしての「実業知見」。
- `value-1-heading-sp.png` （約1302 × 304px） 創業1886年。東証プライム上場の 信用力と、一棟不動産の プロとしての「実業知見」。

### value-1-callout

- `value-1-callout-pc.png` （約198 × 38px） ここが違う
- `value-1-callout-sp.png` （約294 × 56px） ここが違う

### value-2-number

- `value-2-number-pc.png` （約236 × 84px） 02 ／ REASON
- `value-2-number-sp.png` （約358 × 102px） 02 ／ REASON

### value-2-heading

- `value-2-heading-pc.png` （約1148 × 148px） 厳選された好立地の不動産のみ。 プロの目利きで仕入れた資産を商品化。
- `value-2-heading-sp.png` （約1246 × 304px） 厳選された好立地の不動産のみ。 プロの目利きで仕入れた 資産を商品化。

### value-2-callout

- `value-2-callout-pc.png` （約198 × 38px） ここが違う
- `value-2-callout-sp.png` （約294 × 56px） ここが違う

### value-3-number

- `value-3-number-pc.png` （約236 × 84px） 03 ／ REASON
- `value-3-number-sp.png` （約358 × 100px） 03 ／ REASON

### value-3-heading

- `value-3-heading-pc.png` （約952 × 242px） 確かな運営力を武器に、 机上の空論ではない、 自社一貫体制による「守る力」。
- `value-3-heading-sp.png` （約1246 × 302px） 確かな運営力を武器に、 机上の空論ではない、 自社一貫体制による「守る力」。

### value-3-callout

- `value-3-callout-pc.png` （約198 × 38px） ここが違う
- `value-3-callout-sp.png` （約294 × 56px） ここが違う

### message-heading

- `message-heading-pc.png` （約1504 × 514px） MESSAGE ／ 時代を超えて、信頼を継ぐ。 「変えないこと」の大切さと、 「変えること」の強さ。 ／ 時代を超えて、信頼を継ぐ。
- `message-heading-sp.png` （約1502 × 668px） TOP MESSAGE ／ 時代を超えて、信頼を継ぐ。 ／ 時代を超えて、信頼を継ぐ。 「変えないこと」の 大切さと、 「変えること」の強さ。

### message-signature

- `message-signature-pc.png` （約454 × 196px） 株式会社ADワークスグループ 代表取締役社長CEO ／ 田中 秀夫
- `message-signature-sp.png` （約738 × 272px） 株式会社ADワークスグループ 代表取締役社長CEO ／ 田中 秀夫

### company-heading

- `company-heading-pc.png` （約726 × 82px） Company Profile
- `company-heading-sp.png` （約940 × 208px） ARISTO PLUS運営会社 ／ Company Profile

### faq-heading

- `faq-heading-pc.png` （約774 × 104px） よくあるご質問
- `faq-heading-sp.png` （約802 × 108px） よくあるご質問

