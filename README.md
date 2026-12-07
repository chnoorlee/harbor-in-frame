# 香港小星球 · 最後一班船

一款球面探索遊戲。角色沿着同一顆三維小星球的表面行走，經過中環碼頭、電車街和灣仔藍屋，乘天星小輪到尖沙咀，再走過街市、山頂和燈塔。黃昏的尾班渡輪等不到回航訊號，你要找街坊合力把它帶回港。

## 線上遊玩

[https://chnoorlee.github.io/harbor-in-frame/](https://chnoorlee.github.io/harbor-in-frame/)

## 本機遊玩

雙擊 `dist/香港小星球.html` 可離線遊玩。瀏覽器需要支援 WebGL 2。手記及位置保存在目前的瀏覽器。

| 動作 | 桌面操作 |
| --- | --- |
| 沿星球表面移動 | `WASD` 或方向鍵 |
| 快跑 | 按住 `Shift` |
| 找街坊或查看物件 | 靠近後按 `E` 或空白鍵 |
| 乘天星小輪 | 到中環或尖沙咀天星碼頭後按 `E` 或空白鍵 |
| 調整視角 | 拖曳轉動，滾輪縮放，點選右下角按鈕復位 |

觸屏可用左下角搖桿、拖曳視角和畫面上的互動按鈕。左上角顯示任務方向，場景內的光點也會指路。六個主線事件外，手記可以追蹤三個街坊支線。

點「地標」打開圖鑑，選地區及景點後按「帶路」。目的地在對岸時，指引會帶你到本岸的天星碼頭，上岸後再指向景點。兩岸海濱及盧吉道、夏力道環山徑都可以沿球面步行，地標到訪記錄會隨手記保存在同一個瀏覽器。舊版存檔保留任務、收藏及聲音設定，首次開啟改版時由最近完成的主線站出發。

開發時執行 `npm install` 和 `npm run dev`，預設在 [4173 連接埠](http://127.0.0.1:4173) 提供遊戲。`npm run build` 輸出網站和單一 HTML。

## 參考原始碼

- **Messenger（Abeto）** 的調研查閱了官方網站傳送給瀏覽器的 JavaScript，以及 `arafays/messenger-copy` 的社群學習專案，固定到提交 `392c265`。社群程式將頁面與場景初始化分開，可在 `MessengerScene.svelte` 和 `createGameplayScene.ts` 看到模式切換、畫布與場景的銜接。沒有找到可核實的 Abeto 官方開發倉庫。社群倉庫的 MIT 許可涵蓋其自寫程式碼，原作鏡像素材的權利歸原權利人。 [官方網站](https://messenger.abeto.co/) · [官網前端 JavaScript](https://messenger.abeto.co/assets/App3D-DwM1eiaC.js) · [頁面程式碼](https://github.com/arafays/messenger-copy/blob/392c26525844c2830923ef6c3f0669d953e14156/src/lib/messenger/MessengerScene.svelte) · [場景程式碼](https://github.com/arafays/messenger-copy/blob/392c26525844c2830923ef6c3f0669d953e14156/src/lib/messenger/createGameplayScene.ts) · [許可範圍](https://github.com/arafays/messenger-copy/blob/392c26525844c2830923ef6c3f0669d953e14156/ATTRIBUTION.md)
- **潮汕小星球（MakerJackie）** 的調研循 B 站遊戲的作者資料找到正式公開倉庫，查閱提交 `6f5e32a` 的 Three.js 入口、敘事調度和建築元件，以及 B 站部署的前端程式。原作讓不同街區承擔地區文化和故事任務，並把探索進度保存在本機。原作自寫程式碼採 MIT，部分錄音另有適用條款。 [B 站遊戲](https://www.bilibili.com/toy/chaoshan/index.html) · [部署的前端 JavaScript](https://www.bilibilitoy.com/toy/chaoshan/assets/index-pgfQKboG.js) · [作者倉庫](https://github.com/makerjackie/chaoshan/tree/6f5e32a291f91a31e19ed459d4b061c050904da6) · [敘事調度](https://github.com/makerjackie/chaoshan/blob/6f5e32a291f91a31e19ed459d4b061c050904da6/src/chapter/director.ts) · [建築元件](https://github.com/makerjackie/chaoshan/blob/6f5e32a291f91a31e19ed459d4b061c050904da6/src/world/cskit.ts) · [第三方許可說明](https://github.com/makerjackie/chaoshan/blob/6f5e32a291f91a31e19ed459d4b061c050904da6/THIRD_PARTY_NOTICES.md)

## 香港地景資料

畫面、關卡、文字和程式獨立製作。兩岸、水道與山頂的相對關係參考香港地理，場景距離、步道及建築比例為遊戲縮編，人物與回航事件為虛構。

- 港島北岸的中環碼頭、摩天輪、灣仔會展和金紫荊廣場沿海濱分布。 [香港旅發局港島海濱介紹](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-victoria-harbour-hk-island-section.html) · [東岸板道](https://www.hfc.org.hk/en/hss/east-coast-boardwalk-north-point)
- 天星小輪連接中環與尖沙咀，尖沙咀海濱連接鐘樓、文化中心、太空館、藝術館和星光大道。西九文化區沿海濱設有藝術公園、M+ 和香港故宮文化博物館。 [天星小輪航線](https://www.starferry.com.hk/en/pier?q=pier) · [尖沙咀海濱](https://www.discoverhongkong.com/eng/attractions/top-things-to-see-and-do-around-tsim-sha-tsui-promenade.html) · [西九海濱設施](https://webmedia.westkowloon.hk/documents/mplus-access-guide-202610-en-tagged-20261023.pdf#page=7) · [香港故宮文化博物館](https://www.hkpm.org.hk/en/visit/plan-your-visit/)
- 太平山頂的盧吉道和夏力道接成環迴步行徑。 [山頂環迴步行徑](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-peak-circle-walk.html) · [康文署步道指南](https://www.lcsd.gov.hk/en/healthy/common/download/hiking.pdf#page=71)

