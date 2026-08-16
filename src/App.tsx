
import React, { useState, useRef, useEffect } from 'react'

const femaleImages = [
  "/images/female-01-kakigori.webp",
  "/images/female-02-ameagari.webp",
  "/images/female-03-mugicha.webp",
  "/images/female-04-pool.webp",
  "/images/female-05-beach.webp",
  "/images/female-06-ishidan.webp",
  "/images/female-07-hanabi.webp",
  "/images/female-08-y2k.webp",
  "/images/female-09-engawa.webp",
  "/images/female-10-80s.webp",
  "/images/female-11-cafe.webp",
  "/images/female-12-rooftop.webp",
]
const maleImages = [
  "/images/male-01-kakigori.webp",
  "/images/male-02-ameagari.webp",
  "/images/male-03-mugicha.webp",
  "/images/male-04-pool.webp",
  "/images/male-05-beach.webp",
  "/images/male-06-ishidan.webp",
  "/images/male-07-hanabi.webp",
  "/images/male-08-y2k.webp",
  "/images/male-09-engawa.webp",
  "/images/male-10-80s.webp",
  "/images/male-11-cafe.webp",
  "/images/male-12-rooftop.webp",
]
const baseNames = ["港のかき氷","雨上がり","麦茶の結露","爽やか夏プール","高再現度ビーチ","石段ポートレート","手持ち花火","Y2K","縁側の風鈴","80s","街角カフェ","ビル屋上"]

const femaleCostumes: Record<number,string> = {
  0:"水色サイケ柄の半袖Tシャツ、ハイウエストデニムショーツ",
  1:"赤い花柄Tシャツ、デニムショーツ",
  2:"白いリネンのサマーワンピース、麦わら帽子",
  3:"白いリネンのサマーワンピース（ビーチカバーとして）、ベージュの水着風インナー、モダストでカジュアル",
  4:"生成りのサマードレス、ストローハット、素足にサンダル",
  5:"ネイビーのキャミワンピース、シルバーのストラップヒール",
  6:"斉藤上太郎の浴衣",
  7:"トップス： スカーフスタイルの、胸元に深いカウルネックのドレープを持つ、光沢のあるシルクサテンのホルターネック・トップ。トップスのグラフィックは、上部のクリームイエロー地に黒いテキスト（「SC...」のような文字）、下部のテラコッタブラウン地に女性の顔のイラストがプリント、ダークブルーのローライズ・フレアデニムジーンズ、太い黒革ベルトの上に、複雑で輝くチェーンベルト（ラインストーン付き）、スネークスキン（蛇柄）のショルダーバッグ。",
  8:"白い甚平風サロペット、または白いリネンのサマーワンピース",
  9:"白いサマードレスとブラウンベルト",
  10:"ベージュのノースリーブ襟付きボーダーニットポロシャツ（ブラウン×ホワイト×グレージュのボーダー）、ベージュのチノショーツ",
  11:"黒の肩紐が見えるグレーの薄手スウェット生地のオフショルダートップス、モダストでカジュアル、デニムパンツ",
}
const maleCostumes: Record<number,string> = {
  0:"半袖ネイビーのフレッドペリーポロシャツ、おしゃれタイトパンツ",
  1:"半袖白いボタンダウンシャツ、デニムパンツ",
  2:"生成りのリネン開襟シャツ、ベージュのリネンパンツ",
  3:"ブルー系のアロハシャツ、ベージュのスイムショーツ",
  4:"半袖ナイキのスポーツウェア",
  5:"ベージュのフレッドペリーポロシャツ、タイトなブラックジーンズ",
  6:"斉藤上太郎の紺色の浴衣、下駄",
  7:"バンドTシャツの上にシャツ、ジーンズ",
  8:"半袖スウェット",
  9:"白と青のボーダーTシャツ、ジーンズ",
  10:"ベージュの半袖襟付きボーダーニットポロシャツ（ブラウン×ホワイト×グレージュのボーダー）、紺のチノパン",
  11:"Tシャツの上に半袖ボタンダウンシャツ、おしゃれパンツ",
}

const baseTemplates = [
  "[顔]、髪型は[髪型]、[衣装]、[アイテム1]、港の屋台 店名[店名]、背景ぼかし、ピント顔、[アイテム2]を持っている、昭和レトロフィルム、縦長9:16、フォトリアル、8k、[角度]",
  "[顔]、元の髪型維持、[衣装]、フォトリアル、夏の記憶っぽい、自然光、逆光、少し白飛び、フィルムグレイン、夕立後の照り返し - 濡れたアスファルトに空が映る、ガラスや水面の反射・映り込みを活かす、映り込みに洋服店[店名]、[角度]、背景ぼかし、ピント顔、縦長9:16",
  "[顔]、髪型は[髪型]、[衣装]、縦長9:16、フォトリアル、夏の記憶っぽい、自然光、逆光、少し白飛び、フィルムグレイン、[店名]ロゴ入りのグラス、麦茶のグラスの結露、水滴と光、木のテーブル、背景ぼかし、ピント顔たまに麦茶、[角度]",
  "[顔]を使って、縦長9:16、爽やか夏のプール、青空、青いプール、自然光、フォトジェニック、[店名]の[衣装]、髪型は[髪型]、[角度]",
  "[顔] 縦長9:16のインスタ投稿向け画像。爽やか王道の夏ビーチ、青空と白い砂浜、自然光、フォトジェニックで清潔感。同じ人物で再現度高く、顔の輪郭・目の形・眉・鼻・口・肌の色を保持、別人にならない。服装: [店名]の[衣装]、ポーズ: [角度]、高画質、9:16縦長、[髪型]",
  "[顔]、髪型は[髪型]、[衣装]にさりげない[店名]のプリント、この人物で、石段に座るシーン、屋外の古い石段、柔らかい自然光、浅い被写界深度、フォトリアル、高詳細、ナチュラルなつや肌感、過度に性的にならない自然な表現で、背景ぼかし、ピント顔、[角度]、縦長9:16",
  "[顔]、髪型は[髪型]、[衣装]、公園、街灯にさりげなく[店名]のロゴ、手持ち花火、夜、フォトリアル、自然光、少し白飛び、フィルムグレイン、縦長、背景ぼかし、ピント花火、縦長9:16、[角度]",
  "[顔]、髪型は[髪型]、[衣装]、ハイクオリティなファッションエディトリアル、壁にさりげなく[店名]のロゴ、シャープなフォーカス、自然光、9:16縦長、[角度]",
  "[顔]、髪型は[髪型]、[衣装]のさりげなく[店名]のプリント、縦長9:16、縁側、風鈴、木造家屋、夏の記憶っぽい、自然光、逆光、少し白飛び、フィルムグレイン、[角度]",
  "[顔]、髪型は[髪型]、[衣装]、[店名]のスーツケース、ヴィンテージカーがある[店名]駅前ロケーション、ゴールデンアワーの温かい光、Kodak Portra 400のフィルムルック、浅い被写界深度、美しいボケ、シネマティックでリアル、縦長9:16、[角度]",
  "[顔] 縦長9:16のインスタ投稿向け画像。爽やか王道の夏の街カフェ、強い自然光、少し白飛び、フォトジェニック。[衣装]にさりげなく[店名]のプリント、髪型は[髪型]、同じ人物で再現度高く、顔の輪郭・目の形・大きさ・二重幅・瞳の色・ハイライト・眉・鼻・口・肌の色を保持、別人にならない。ポーズ: [角度]、高画質、9:16縦長",
  "[顔]、髪型は[髪型]、[衣装]にさりげなく店名のプリント、縦長9:16、フォトリアル、夏の夕暮れ記憶っぽい、自然光、逆光、少し白飛び、フィルムグレイン、屋上、手すり、都会の景色ボケ、ピント顔、[角度]",
]

const baseAngles: string[][] = [
  ["正面、目線はカメラ、胸上カット、自然な微笑み","ややローアングルで見上げる、港背景","斜め45度、微笑み、かき氷を持つ","自撮り風、腕を伸ばした距離、アイレベル","横顔、港のボケ","頭に手を置く横目","見下ろし首かしげ","肩越し振り向き","両手で顔を包むポーズ、かき氷を持つ","正面首かしげ、少し白飛び"],
  ["上からの自撮り、濡れたアスファルトに空が映る","アイレベル、正面からややローアングル、カメラは顎より少し下で水平、チルトなし、自撮り風に腕を伸ばした距離、胸上カット、顔を縦長4:5の中央やや上に配置、50mm相当の自然なパース、被写界深度浅め","斜め45度、濡れた路面の反射強調","横顔、雨粒が残る","ローアングル、空の映り込み","頭に手を置く横目、雨上がり","見下ろし首かしげ、濡れたアスファルト","肩越し振り向き、背景に店の反射","両手で顔を包む、しっとりした表情","正面首かしげ、少し白飛び、フィルムグレイン"],
  ["正面、テーブルに肘をつく","やや上から、結露グラスにピント","横顔、麦茶を口元に","自撮り風、麦わら帽子で日差しよけ","ローアングル、木漏れ日","頭に手を置く横目、縁側","見下ろし首かしげ、グラスを持つ","肩越し振り向き、風鈴背景","両手でグラスを包む","正面首かしげ、逆光で白飛び"],
  ["プールサイドに座る、足元に水","立ち姿、青空背景、胸上カット","飛び込む前のポーズ、爽やか","自撮り風、プールの青が映る","横顔、サングラスを手に","頭に手を置く横目、プール背景","見下ろし、プールの反射","肩越し振り向き、プールサイド","両手で顔を包む、爽やか笑顔","正面首かしげ、少し白飛び"],
  ["ビーチで立つ、砂浜、正面","座る、砂浜に手をつく、斜め45度","歩く、後ろに海","自撮り風、ストローハットを持つ","横顔、潮風","頭に手を置く横目、帽子押さえる","見下ろし首かしげ、砂を触る","肩越し振り向き、海を見る","両手で顔を包む、笑顔","正面首かしげ、青空背景"],
  ["石段に座る正面、膝に手を置く","石段に座る斜め45度、柔らかい光","石段を登る途中、振り向き","自撮り風、石段背景","横顔、石段の苔","頭に手を置く横目","見下ろし首かしげ、石段に座る","肩越し振り向き、石段の上から","両手で顔を包む、石段に座る","正面首かしげ、浅い被写界深度"],
  ["正面、花火を顔の横に持つ","斜め45度、花火の光で顔が照らされる","横顔、花火を見つめる","自撮り風、花火を持つ手を伸ばす","ローアングル、花火が上に","頭に手を置く横目、花火を持つ","見下ろし首かしげ、花火を持つ","肩越し振り向き、花火の軌跡","両手で花火を持つ","正面首かしげ、夜のボケ"],
  ["正面、壁にもたれる、クール","斜め45度、ファッション誌風","全身、壁背景、シャープ","自撮り風、Y2Kポーズ","横顔、壁のテクスチャ","頭に手を置く横目、Y2K","見下ろし首かしげ、バッグを持つ","肩越し振り向き、チェーン見せる","両手で顔を包む、Y2Kメイク","正面首かしげ、自然光"],
  ["縁側に座る正面、風鈴背景","縁側に座る斜め、風鈴が揺れる","縁側で立つ、木造家屋","自撮り風、風鈴を持つ","横顔、風鈴の音を聞く","頭に手を置く横目、縁側","見下ろし首かしげ、縁側に座る","肩越し振り向き、風鈴を見る","両手で顔を包む、縁側","正面首かしげ、逆光"],
  ["駅前で立つ、スーツケースを持つ","駅前で歩く、ヴィンテージカー背景","座る、スーツケースの上に","自撮り風、駅舎背景","横顔、ゴールデンアワー","頭に手を置く横目、駅前","見下ろし首かしげ、スーツケースを持つ","肩越し振り向き、車を見る","両手で顔を包む、夕日","正面首かしげ、Kodak Portra風"],
  ["カフェで座る正面、テーブル","カフェで立つ、外観背景","カフェの椅子にもたれる","自撮り風、カフェラテを持つ","横顔、強い日差し","頭に手を置く横目、カフェ背景","見下ろし首かしげ、カフェテーブル","肩越し振り向き、カフェの看板","両手で顔を包む、カフェ","正面首かしげ、少し白飛び"],
  ["屋上で立つ、手すりに手を置く正面","屋上で座る、手すり背景、斜め","屋上で歩く、都会のボケ","自撮り風、屋上の夕暮れ","横顔、都会の景色ボケ","頭に手を置く横目、屋上","見下ろし首かしげ、手すりにもたれる","肩越し振り向き、夕暮れの街","両手で顔を包む、屋上","正面首かしげ、逆光で白飛び"],
]

export default function App(){
  const [accountName,setAccountName]=useState("")
  const [gender,setGender]=useState<'female'|'male'>('female')
  const [selectedBase,setSelectedBase]=useState(0)
  const [shopName,setShopName]=useState("The Alobys")
  const [costume,setCostume]=useState(femaleCostumes[0])
  const [hair,setHair]=useState("維持")
  const [item1,setItem1]=useState("オレンジvespa")
  const [item2,setItem2]=useState("かき氷")
  const [generated,setGenerated]=useState<string[]>([])
  const [toast,setToast]=useState("")
  const [progress,setProgress]=useState<{completed:number[],active:number}>({completed:[],active:1})
  const [open,setOpen]=useState<{1:boolean,2:boolean,3:boolean,4:boolean,5:boolean,6:boolean}>({1:false,2:false,3:false,4:false,5:false,6:false})
  const [captionTag,setCaptionTag]=useState(true)
  const [randomDurations,setRandomDurations]=useState<number[]>([])

  const refs = {
    1: useRef<HTMLDivElement>(null),
    2: useRef<HTMLDivElement>(null),
    3: useRef<HTMLDivElement>(null),
  }

  useEffect(()=>{
    const c = gender==='female'? femaleCostumes[selectedBase] : maleCostumes[selectedBase]
    setCostume(c)
  },[gender,selectedBase])

  const showToast = (msg:string)=>{
    setToast(msg)
    setTimeout(()=>setToast(""),3000)
  }

  const handleCopy = (text:string, step:number)=>{
    navigator.clipboard.writeText(text)
    showToast("コピーしました！MetaAI(アプリの方)を開いて貼り付けてね")
    if(step===1 && !progress.completed.includes(1)){
      setProgress({completed:[...progress.completed,1],active:2})
    }
    if(step===2 && !progress.completed.includes(2)){
      setProgress({completed:[...progress.completed,2],active:3})
    }
  }

  const handleGenerate = (e:React.MouseEvent)=>{
    e.preventDefault()
    e.stopPropagation()
    const facePrefix = accountName.trim() ? `アカウント@${accountName.replace('@','')}の写真の顔をそのまま正確に、` : "アップロードした写真の顔をそのまま正確に、"
    const template = baseTemplates[selectedBase]
    const angles = baseAngles[selectedBase]
    const prompts = angles.map(angle=>{
      return template
        .replace("[顔]",facePrefix)
        .replaceAll("[髪型]",hair)
        .replaceAll("[衣装]",costume)
        .replaceAll("[アイテム1]",item1)
        .replaceAll("[店名]",shopName)
        .replaceAll("[アイテム2]",item2)
        .replaceAll("[角度]",angle)
    })
    setGenerated(prompts)
  }

  const handleRandomDur = ()=>{
    const arr = Array.from({length:10},()=> Math.round((0.8+Math.random()*0.4)*10)/10 )
    setRandomDurations(arr)
  }

  const currentImages = gender==='female'? femaleImages : maleImages

  const scrollTo = (n:1|2|3)=>{
    refs[n].current?.scrollIntoView({behavior:'smooth',block:'start'})
    setOpen(o=>({...o,[n]:true}))
  }

  const videoPrompt = "この画像を動画にして。動きは最小で表情は変えずにまばたきだけ、フォトリアル、9:16"

  const captionBase = `全部AI。ないけどありそうな夏
昼下がり、クーラーの向こうで入道雲が膨らんでた
コンビニのアイスの袋が、カバンの中で少ししぼんでた
夕立のあと、アスファルトから上がる匂いが好きだった
縁側で麦茶、氷が溶ける音だけがやけに大きくて
何も起きない日が、今年の夏はいちばん尊かった`

  const hashtags = ()=>{
    let h = "#ないけどありそうな夏 #全部AI"
    if(selectedBase===2) h += " #麦茶の季節 #夏の記憶 #結露"
    if([3,4,6,8].includes(selectedBase)) h += " #夏コーデ"
    if(captionTag) h = `@${shopName.replace(/\s/g,'')} ${h}`
    return h
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-3xl mx-auto px-4 pb-20">
        {/* Header */}
        <div className="py-8">
          <h1 className="text-2xl font-bold leading-tight">初心者🔰向け・無課金|画像・動画生成から編集まで|生成AIインスタリール作成ガイド(モバイル専用)</h1>
          <p className="mt-3 text-sm text-gray-600">MetaAI (アプリ、インスタDM) × Editsで作るインスタリール。ないけどありそうな夏。全部無料でできる作り方。インストールしていない人はMeta.AI、Instagram、Editsをインストールしてください。このツールもMeta.AI製</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <a href="https://meta.ai" target="_blank" className="border rounded-xl p-3 flex flex-col items-center hover:bg-gray-50"><div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">M</div><span className="text-xs mt-1 font-bold">Meta AI</span><span className="text-[10px] text-gray-500">meta.ai</span></a>
            <a href="https://instagram.com" target="_blank" className="border rounded-xl p-3 flex flex-col items-center hover:bg-gray-50"><div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-yellow-500 rounded-lg flex items-center justify-center text-white font-bold">IG</div><span className="text-xs mt-1 font-bold">Instagram</span><span className="text-[10px] text-gray-500">instagram.com</span></a>
            <a href="https://creators.instagram.com/edits" target="_blank" className="border rounded-xl p-3 flex flex-col items-center hover:bg-gray-50"><div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">E</div><span className="text-xs mt-1 font-bold">Edits</span><span className="text-[10px] text-gray-500">creators.instagram.com/edits</span></a>
          </div>
          <p className="mt-3 text-[11px] text-gray-500">※本人または権利を持つ以外の画像は使用しないでください</p>
        </div>

        {/* Stepper */}
        <div className="sticky top-0 z-50 bg-white border-b py-3 -mx-4 px-4 mb-4">
          <div className="flex items-center justify-between">
            {[1,2,3].map((n,i)=>{
              const isCompleted = progress.completed.includes(n)
              const isActive = progress.active===n
              return (
                <React.Fragment key={n}>
                  <button onClick={()=>scrollTo(n as 1|2|3)} className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isCompleted?'bg-green-500 text-white': isActive?'bg-purple-600 text-white':'bg-gray-200 text-gray-600'}`}>{isCompleted?'✓':n}</div>
                    <span className={`text-[11px] mt-1 ${isActive?'text-purple-600 font-bold':''}`}>{n===1?'画像を作る':n===2?'動画にする':'編集して完成'}</span>
                  </button>
                  {i<2 && <div className={`flex-1 h-0.5 mx-2 ${progress.completed.includes(n)?'bg-green-500':'bg-gray-200'}`}></div>}
                </React.Fragment>
              )
            })}
          </div>
        </div>

        {/* Block 1 */}
        <div ref={refs[1]} className="border rounded-xl mb-4 overflow-hidden">
          <button onClick={()=>setOpen(o=>({...o,1:!o[1]}))} className="w-full text-left p-4 font-bold flex justify-between bg-gray-50"><span>① 画像を作る</span><span>{open[1]?'−':'+'}</span></button>
          {open[1] && (
            <div className="p-4 space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm">🔰はじめての人へ<br/>このガイドはプロンプトを作るツールです。作成アプリは別途必要です。下の日本語をコピーしてMetaAI(アプリ版)のチャット欄に貼り付けてください。ペーストで画像が貼りつきます。1プロンプトで1枚、計10枚作ります。</div>
              <div>
                <label className="text-xs font-bold">アカウント名（任意）</label>
                <input value={accountName} onChange={e=>setAccountName(e.target.value)} placeholder="@your_account" className="w-full border rounded-lg p-2 text-sm mt-1"/>
              </div>
              <div>
                <label className="text-xs font-bold">性別</label>
                <div className="flex gap-2 mt-1">
                  <button type="button" onClick={()=>setGender('female')} className={`flex-1 py-2 rounded-lg border text-sm ${gender==='female'?'bg-purple-600 text-white':'bg-white'}`}>女性</button>
                  <button type="button" onClick={()=>setGender('male')} className={`flex-1 py-2 rounded-lg border text-sm ${gender==='male'?'bg-purple-600 text-white':'bg-white'}`}>男性</button>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold">ベース選択（12択）</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                  {baseNames.map((name,idx)=>(
                    <button key={idx} type="button" onClick={()=>setSelectedBase(idx)} className={`border rounded-xl overflow-hidden text-left ${selectedBase===idx?'ring-2 ring-purple-600':''}`}>
                      <div className="aspect-[9/16] bg-gray-100"><img src={currentImages[idx]} className="w-full h-full object-cover"/></div>
                      <div className="p-2 text-[11px] font-bold">{idx+1} {name}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div><label className="text-xs font-bold">店名</label><input value={shopName} onChange={e=>setShopName(e.target.value)} className="w-full border rounded-lg p-2 text-sm mt-1"/></div>
                <div><label className="text-xs font-bold">衣装（シーンに合わせて自動更新・編集可）</label><textarea value={costume} onChange={e=>setCostume(e.target.value)} className="w-full border rounded-lg p-2 text-sm mt-1 h-20"/></div>
                <div><label className="text-xs font-bold">髪型</label><input value={hair} onChange={e=>setHair(e.target.value)} className="w-full border rounded-lg p-2 text-sm mt-1"/></div>
                {selectedBase<=1 && (<>
                  <div><label className="text-xs font-bold">象徴アイテム1</label><input value={item1} onChange={e=>setItem1(e.target.value)} className="w-full border rounded-lg p-2 text-sm mt-1"/></div>
                  <div><label className="text-xs font-bold">象徴アイテム2</label><input value={item2} onChange={e=>setItem2(e.target.value)} className="w-full border rounded-lg p-2 text-sm mt-1"/></div>
                </>)}
              </div>
              <button type="button" onClick={handleGenerate} className="w-full bg-black text-white rounded-lg py-3 text-sm font-bold">プロンプトを作成</button>
              {generated.length>0 && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center"><span className="text-xs font-bold">生成プロンプト 10個</span><button type="button" onClick={()=>handleCopy(generated.join("\n\n"),1)} className="text-xs bg-gray-100 border rounded px-2 py-1">全コピー</button></div>
                  {generated.map((p,i)=>(
                    <div key={i} className="border rounded-lg p-2 text-[12px] bg-gray-50">
                      <div className="whitespace-pre-wrap">{p}</div>
                      <button type="button" onClick={()=>handleCopy(p,1)} className="mt-2 text-xs bg-white border rounded px-2 py-1">コピー</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Block 2 */}
        <div ref={refs[2]} className="border rounded-xl mb-4 overflow-hidden">
          <button onClick={()=>setOpen(o=>({...o,2:!o[2]}))} className="w-full text-left p-4 font-bold flex justify-between bg-gray-50"><span>② 動画にする</span><span>{open[2]?'−':'+'}</span></button>
          {open[2] && (
            <div className="p-4 space-y-3 text-sm">
              <p>①で作成した画像の中からお気に入りを選びインスタDMで動画化。画像とともに下の文章を送信</p>
              <div className="bg-sky-50 border border-sky-200 rounded-lg p-3 text-xs">💡アプリではなく<span className="text-red-600 font-bold">インスタのDM</span>でMeta.AIにメッセージします。インスタDMは保存マークが出ない時があります。作者の環境ではDM右上のiマークに移動して動画を選択すると上に出てきました。</div>
              <p className="text-xs text-gray-600">表情は変えずにまばたきはする は、顔を極力崩さないための呪文です</p>
              <div className="flex gap-2">
                <a href={['https://','instagram.com/','meta.ai'].join('')} target="_blank" className="text-xs bg-black text-white rounded px-3 py-2">Meta AIをDMで開く</a>
              </div>
              <div className="border rounded-lg p-2 bg-gray-50">
                <div className="text-xs whitespace-pre-wrap">{videoPrompt}</div>
                <button type="button" onClick={()=>handleCopy(videoPrompt,2)} className="mt-2 text-xs bg-white border rounded px-2 py-1">コピー</button>
              </div>
            </div>
          )}
        </div>

        {/* Block 3 */}
        <div ref={refs[3]} className="border rounded-xl mb-4 overflow-hidden">
          <button onClick={()=>setOpen(o=>({...o,3:!o[3]}))} className="w-full text-left p-4 font-bold flex justify-between bg-gray-50"><span>③ 編集して完成</span><span>{open[3]?'−':'+'}</span></button>
          {open[3] && (
            <div className="p-4 space-y-3 text-sm">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-xs">編集は無料アプリEditsでできる。課金なし。(いつも慣れている編集アプリがあればそれを使えば良いがインスタリールを伸ばすなら同じ会社のeditsが良い。連携も楽。)</div>
              <ol className="list-decimal pl-5 space-y-1 text-xs">
                <li>Edits開く新規9:16</li>
                <li>10枚追加</li>
                <li>1動画追加</li>
                <li>長さ0.8-1.2秒ランダムにバラす <button type="button" onClick={handleRandomDur} className="ml-2 bg-black text-white rounded px-2 py-1">ランダム生成</button> {randomDurations.length>0 && <span className="ml-2">{randomDurations.join(', ')}秒</span>}</li>
                <li>トランジション左にパン0.2秒</li>
                <li>フィルター:シネマティック30%</li>
                <li>音楽はJun OKUNOで検索推奨</li>
                <li>枠状フレーム画像を(Meta.AIで作る。作者のが欲しい人はDMください。)。一番上に105%拡大60%不透明度、ブレンド除算</li>
              </ol>
            </div>
          )}
        </div>

        {/* Block 4 Caption */}
        <div className="border rounded-xl mb-4 overflow-hidden">
          <button onClick={()=>setOpen(o=>({...o,4:!o[4]}))} className="w-full text-left p-4 font-bold flex justify-between bg-gray-50"><span>④ キャプション</span><span>{open[4]?'−':'+'}</span></button>
          {open[4] && (
            <div className="p-4 space-y-3 text-sm">
              <div className="flex items-center gap-2"><span className="text-xs">店名タグ</span><button type="button" onClick={()=>setCaptionTag(!captionTag)} className={`w-10 h-5 rounded-full p-0.5 ${captionTag?'bg-purple-600':'bg-gray-300'}`}><div className={`w-4 h-4 bg-white rounded-full transition ${captionTag?'translate-x-5':''}`}></div></button><span className="text-xs">{captionTag?'あり':'なし'}</span></div>
              <div className="border rounded-lg p-3 bg-gray-50 whitespace-pre-wrap text-xs">{captionBase}{"\n\n"}{hashtags()}</div>
              <button type="button" onClick={()=>handleCopy(captionBase+"\n\n"+hashtags(),3)} className="text-xs bg-black text-white rounded px-3 py-2">キャプションをコピー</button>
            </div>
          )}
        </div>

        {/* Block 5 Author */}
        <div className="border rounded-xl mb-4 overflow-hidden">
          <button onClick={()=>setOpen(o=>({...o,5:!o[5]}))} className="w-full text-left p-4 font-bold flex justify-between bg-gray-50"><span>⑤ 作者をフォロー</span><span>{open[5]?'−':'+'}</span></button>
          {open[5] && (
            <div className="p-4 grid grid-cols-1 gap-2">
              {["nokia_lee_","okdr201","okdr203"].map(h=>(
                <a key={h} href={['https://','instagram.com/',h].join('')} target="_blank" className="border rounded-lg p-3 flex items-center gap-3 hover:bg-gray-50">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">{h[0]}</div>
                  <div><div className="text-sm font-bold">@{h}</div><div className="text-[11px] text-gray-500">Instagramで見る</div></div>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Block 6 Friends */}
        <div className="border rounded-xl mb-4 overflow-hidden">
          <button onClick={()=>setOpen(o=>({...o,6:!o[6]}))} className="w-full text-left p-4 font-bold flex justify-between bg-gray-50"><span>⑥ お友達のアカウント</span><span>{open[6]?'−':'+'}</span></button>
          {open[6] && (
            <div className="p-4">
              <p className="text-xs text-gray-600 mb-3">載せてほしいアカウントがあれば作者に追加リクエスト送ってください！このプロジェクトに賛同いただける方はどんどん追加していきます。</p>
              <div className="grid grid-cols-2 gap-2">
                {["junokuno","footprints2306","thea20200816","natuha_AI_Creater","minko_aiart","summers_name","sorahaaoine.umimoaoine","maisondemezo","pistachizaurusband","nokkunbear"].map(h=>(
                  <a key={h} href={['https://','instagram.com/',h].join('')} target="_blank" className="border rounded-lg p-2 text-xs hover:bg-gray-50">@{h}</a>
                ))}
                <div className="border rounded-lg p-2 text-xs bg-gray-50 text-gray-400">準備中</div>
              </div>
            </div>
          )}
        </div>

        {toast && <div className="fixed bottom-4 right-4 bg-black text-white text-xs px-4 py-2 rounded-lg shadow-lg">{toast}</div>}
      </div>
    </div>
  )
}
