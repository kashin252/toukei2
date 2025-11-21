const cardData = [


    // --- 1. 記述統計・データの可視化 (1-15) ---
    {
        category: "記述統計",
        question: "平均値、中央値、最頻値の関係（右に裾が長い分布）",
        answer: "最頻値 < 中央値 < 平均値",
        explanation: "右に歪んだ（所得分布などの）データでは、平均値が外れ値に引っ張られて最も大きくなる。"
    },
    {
        category: "記述統計",
        question: "変動係数 (CV) の定義式は？",
        answer: "標準偏差 ÷ 平均 (σ / μ)",
        explanation: "単位の異なるデータ同士のばらつきを比較するために用いる相対的な指標。"
    },
    {
        category: "記述統計",
        question: "箱ひげ図の「箱」の上下端は何を表す？",
        answer: "第1四分位数(Q1) と 第3四分位数(Q3)",
        explanation: "箱の長さは四分位範囲(IQR)を表し、データの真ん中50%が含まれる。"
    },
    {
        category: "記述統計",
        question: "外れ値の判定基準（1.5IQRルール）は？",
        answer: "Q1 - 1.5IQR 未満、または Q3 + 1.5IQR 超",
        explanation: "箱の長さの1.5倍以上離れた値を外れ値とみなすのが一般的。"
    },
    {
        category: "記述統計",
        question: "「ローレンツ曲線」が対角線に近いほどどうなる？",
        answer: "格差が小さい（平等である）",
        explanation: "完全平等線（対角線）とローレンツ曲線の間の面積が小さいほどジニ係数が0に近づく。"
    },
    {
        category: "記述統計",
        question: "ジニ係数のとりうる範囲は？",
        answer: "0 から 1",
        explanation: "0が完全平等、1が完全不平等（一人が全てを独占）を表す。"
    },
    {
        category: "記述統計",
        question: "相関係数 r のとりうる範囲は？",
        answer: "-1 ≦ r ≦ 1",
        explanation: "1は完全な正の相関、-1は完全な負の相関、0は無相関（線形関係なし）。"
    },
    {
        category: "記述統計",
        question: "相関係数が 0 でも関係があるケースは？",
        answer: "2次関数（U字型）などの非線形な関係",
        explanation: "相関係数はあくまで「直線的な」関係の強さを測る指標。"
    },
    {
        category: "記述統計",
        question: "「疑似相関」とは？",
        answer: "第三の変数（交絡因子）の影響で見かけ上の相関が出ること",
        explanation: "因果関係がないのに相関がある状態。偏相関係数で確認する。"
    },
    {
        category: "記述統計",
        question: "ラスパイレス指数の計算式（概念）は？",
        answer: "（比較時価格×基準時数量）の総和 ÷ 基準時の総額",
        explanation: "「基準時のバスケット」を買い直したらいくらになるか？を計算する。消費者物価指数で採用。"
    },
    {
        category: "記述統計",
        question: "パーシェ指数の計算式（概念）は？",
        answer: "比較時の総額 ÷ （基準時価格×比較時数量）の総和",
        explanation: "「比較時（今）のバスケット」を買うのに、昔ならいくらで済んだか？を計算する。"
    },
    {
        category: "記述統計",
        question: "標準化（zスコア）の公式は？",
        answer: "z = (x - x̄) / s",
        explanation: "データから平均を引き、標準偏差で割る。平均0、分散1になる。"
    },
    {
        category: "記述統計",
        question: "偏差値 70 は標準正規分布のどのあたり？",
        answer: "平均から +2σ (上位約2.3%)",
        explanation: "偏差値 = 50 + 10z。z=2 なので 50+20=70。"
    },
    {
        category: "記述統計",
        question: "分散の定義式（標本）は？",
        answer: "偏差の二乗和 ÷ データ数",
        explanation: "平均からの距離の二乗の平均。データの散らばりを表す基本指標。"
    },
    {
        category: "記述統計",
        question: "共分散が正の値をとるとき、データは？",
        answer: "右上がりの傾向がある（正の相関）",
        explanation: "片方が平均より大きいとき、もう片方も大きい傾向がある。"
    },

    // --- 2. 確率分布・標本分布 (16-35) ---
    {
        category: "確率分布",
        question: "P(A∪B) = P(A) + P(B) が成り立つ条件は？",
        answer: "事象AとBが「排反」であるとき",
        explanation: "同時に起こらない（A∩B = φ）場合、確率は単純に足せる。"
    },
    {
        category: "確率分布",
        question: "P(A∩B) = P(A)P(B) が成り立つ条件は？",
        answer: "事象AとBが「独立」であるとき",
        explanation: "片方の結果がもう片方に影響を与えない場合、確率は掛け算になる。"
    },
    {
        category: "確率分布",
        question: "条件付き確率 P(B|A) の定義式は？",
        answer: "P(A∩B) / P(A)",
        explanation: "Aが起きたという条件下で、Bが起きる確率。"
    },
    {
        category: "確率分布",
        question: "ベルヌーイ試行とは？",
        answer: "結果が「成功/失敗」の2通りしかない試行",
        explanation: "コイン投げなどが代表例。二項分布の基礎。"
    },
    {
        category: "確率分布",
        question: "二項分布 B(n, p) の期待値と分散は？",
        answer: "期待値: np, 分散: np(1-p)",
        explanation: "n回試行して成功する回数の分布。"
    },
    {
        category: "確率分布",
        question: "ポアソン分布が近似できる状況は？",
        answer: "nが大きく、pが非常に小さい二項分布",
        explanation: "「滅多に起きない事象」が一定期間に起きる回数。平均 λ = np。"
    },
    {
        category: "確率分布",
        question: "幾何分布の期待値（成功確率p）は？",
        answer: "1 / p",
        explanation: "初めて成功するまでに必要な試行回数の平均。（例：サイコロで1が出るまで平均6回）"
    },
    {
        category: "確率分布",
        question: "標準正規分布の±1.96σにはデータの何%が含まれる？",
        answer: "95%",
        explanation: "正確には95.0%。統計検定2級で最も使う数値。"
    },
    {
        category: "確率分布",
        question: "標準正規分布の±2.58σにはデータの何%が含まれる？",
        answer: "99%",
        explanation: "1%有意水準の検定などで使用する値。"
    },
    {
        category: "確率分布",
        question: "正規分布の再生性とは？",
        answer: "正規分布に従う独立な変数の和も、正規分布に従う",
        explanation: "平均は和に、分散も和になる。"
    },
    {
        category: "確率分布",
        question: "中心極限定理とは？",
        answer: "標本サイズnが大きい時、標本平均の分布は正規分布に近づく",
        explanation: "元の母集団がどんな分布であっても成り立つ強力な定理。"
    },
    {
        category: "確率分布",
        question: "標準誤差 (SE) の公式（母分散既知）は？",
        answer: "σ / √n",
        explanation: "標本平均の標準偏差のこと。データ数nが増えると小さくなる。"
    },
    {
        category: "確率分布",
        question: "t分布の特徴（正規分布との比較）は？",
        answer: "正規分布より裾が厚い（広がりが大きい）",
        explanation: "サンプルサイズが小さい時、母分散の代わりに不偏分散を使う不確実性を反映している。"
    },
    {
        category: "確率分布",
        question: "カイ二乗分布の自由度nの平均と分散は？",
        answer: "平均: n, 分散: 2n",
        explanation: "自由度が大きくなると正規分布に近づく。"
    },
    {
        category: "確率分布",
        question: "チェビシェフの不等式の意味は？",
        answer: "どんな分布でも、平均からkσ以上離れる確率は 1/k² 以下",
        explanation: "分布の形がわからなくても上限を評価できる。"
    },

    // --- 3. 推定 (36-50) ---
    {
        category: "推定",
        question: "不偏推定量とは？",
        answer: "期待値が母数（真の値）と一致する推定量",
        explanation: "偏り（バイアス）がない推定のこと。"
    },
    {
        category: "推定",
        question: "一致推定量とは？",
        answer: "サンプルサイズを増やすと母数に近づく推定量",
        explanation: "標本平均や標本分散などが該当する。"
    },
    {
        category: "推定",
        question: "標本分散（nで割る）は不偏推定量か？",
        answer: "いいえ（過小評価する）",
        explanation: "不偏分散（n-1で割る）が不偏推定量となる。"
    },
    {
        category: "推定",
        question: "不偏分散の計算式は？",
        answer: "偏差平方和 ÷ (n - 1)",
        explanation: "自由度 n-1 で割ることで、母分散の不偏推定になる。"
    },
    {
        category: "推定",
        question: "母平均の95%信頼区間（σ既知）の式は？",
        answer: "x̄ ± 1.96 × (σ/√n)",
        explanation: "標準誤差の約2倍の幅をとる。"
    },
    {
        category: "推定",
        question: "母平均の95%信頼区間（σ未知、小標本）の式は？",
        answer: "x̄ ± t(n-1, 0.025) × (s/√n)",
        explanation: "t分布表の自由度n-1、上側2.5%点の値を使う。"
    },
    {
        category: "推定",
        question: "母比率pの95%信頼区間の式は？",
        answer: "p̂ ± 1.96 × √{p̂(1-p̂)/n}",
        explanation: "標本比率p̂を用いた正規近似。"
    },
    {
        category: "推定",
        question: "信頼区間の幅を半分にするには、nは何倍必要？",
        answer: "4倍",
        explanation: "幅は 1/√n に比例するため、2倍精度を上げるには4倍のデータが必要。"
    },
    {
        category: "推定",
        question: "「信頼係数95%」の正しい解釈は？",
        answer: "同様の調査を100回やれば、95回は区間内に母数が含まれる",
        explanation: "「この区間に95%の確率で母数が入る」という表現は（頻度論では）誤解を招きやすい。"
    },
    {
        category: "推定",
        question: "有限母集団修正が必要なケースは？",
        answer: "母集団サイズNに対して標本nが大きい時 (n/N > 0.05)",
        explanation: "分散に (N-n)/(N-1) を掛けて補正する。"
    },

    // --- 4. 仮説検定 (51-70) ---
    {
        category: "検定",
        question: "帰無仮説 (H0) とは？",
        answer: "「差がない」「効果がない」など、否定したい仮説",
        explanation: "これを棄却することで、対立仮説（主張したいこと）を採択する。"
    },
    {
        category: "検定",
        question: "P値 (p-value) とは？",
        answer: "H0が正しいとした時、そのデータ（以上）が得られる確率",
        explanation: "P値が有意水準αより小さければ、H0を棄却する。"
    },
    {
        category: "検定",
        question: "第一種の過誤（あわてんぼうの誤り）とは？",
        answer: "H0が正しいのに、間違って棄却してしまうこと",
        explanation: "この確率は有意水準α（通常5%）に等しい。"
    },
    {
        category: "検定",
        question: "第二種の過誤（ぼんやりの誤り）とは？",
        answer: "H0が誤りなのに、棄却できない（見逃す）こと",
        explanation: "確率はβ。1-βを検出力と呼ぶ。"
    },
    {
        category: "検定",
        question: "有意水準 5% 両側検定の棄却限界値（Z）は？",
        answer: "± 1.96",
        explanation: "検定統計量の絶対値が1.96を超えれば有意。"
    },
    {
        category: "検定",
        question: "有意水準 5% 片側検定の棄却限界値（Z）は？",
        answer: "1.645",
        explanation: "片側に5%の確率を寄せるため、両側（2.5%）より基準が緩くなる。"
    },
    {
        category: "検定",
        question: "t検定を使う主な場面は？",
        answer: "母分散が未知で、平均値の差を検定したい時",
        explanation: "小標本の場合に特に重要。"
    },
    {
        category: "検定",
        question: "対応のあるt検定（Paired t-test）とは？",
        answer: "同一対象の「前後」の差などを検定する手法",
        explanation: "「差のデータ」に対して1標本t検定を行うのと同じ。"
    },
    {
        category: "検定",
        question: "ウェルチのt検定とは？",
        answer: "2群の等分散性が仮定できない時の平均差の検定",
        explanation: "等分散かどうかわからない時は、とりあえずウェルチを使うのが安全。"
    },
    {
        category: "検定",
        question: "適合度検定（カイ二乗検定）の統計量は？",
        answer: "Σ (観測度数 - 期待度数)² / 期待度数",
        explanation: "これが自由度k-1のカイ二乗分布に従う。"
    },
    {
        category: "検定",
        question: "独立性の検定（カイ二乗検定）の自由度は？",
        answer: "(行数 - 1) × (列数 - 1)",
        explanation: "クロス集計表で2つの変数に関連があるかを調べる。"
    },
    {
        category: "検定",
        question: "等分散性の検定（F検定）の統計量は？",
        answer: "大きい方の不偏分散 ÷ 小さい方の不偏分散",
        explanation: "2つの分散の比がF分布に従うことを利用する。"
    },
    {
        category: "検定",
        question: "一元配置分散分析の帰無仮説は？",
        answer: "「すべての群の母平均は等しい」",
        explanation: "どれか一つでも異なれば棄却される。"
    },
    {
        category: "検定",
        question: "分散分析表の「平均平方 (MS)」の計算は？",
        answer: "平方和 (SS) ÷ 自由度 (df)",
        explanation: "F値は、(群間MS) / (群内MS) で求める。"
    },
    {
        category: "検定",
        question: "多重比較（ボンフェローニ法など）が必要な理由は？",
        answer: "検定を繰り返すと、第一種の過誤の確率が増大するから",
        explanation: "「下手な鉄砲も数撃ちゃ当たる」を防ぐ補正。"
    },

    // --- 5. 回帰分析・相関 (71-85) ---
    {
        category: "回帰分析",
        question: "単回帰式 y = ax + b の a（傾き）の公式は？",
        answer: "Sxy / Sxx （共分散 ÷ xの分散）",
        explanation: "相関係数 r × (sy / sx) とも表せる。"
    },
    {
        category: "回帰分析",
        question: "残差（Residual）とは？",
        answer: "実測値 y - 予測値 ŷ",
        explanation: "回帰直線から縦方向にどれだけズレているか。"
    },
    {
        category: "回帰分析",
        question: "決定係数 R² の定義は？",
        answer: "回帰変動 ÷ 全変動 （1 - 残差変動/全変動）",
        explanation: "データのばらつきのうち、回帰モデルで説明できた割合。"
    },
    {
        category: "回帰分析",
        question: "単回帰における決定係数と相関係数の関係は？",
        answer: "R² = r² （相関係数の二乗）",
        explanation: "相関係数が0.8なら、決定係数は0.64。"
    },
    {
        category: "回帰分析",
        question: "回帰係数のt検定の帰無仮説は？",
        answer: "母回帰係数 β = 0 （xはyに影響しない）",
        explanation: "P値が小さければ、xはyの説明に役立つと判断する。"
    },
    {
        category: "回帰分析",
        question: "自由度調整済み決定係数を使う理由は？",
        answer: "説明変数を増やすだけでR²が増えるのを防ぐため",
        explanation: "重回帰分析でモデルの良さを比較する際に使う。"
    },
    {
        category: "回帰分析",
        question: "多重共線性（マルチコ）とは？",
        answer: "説明変数同士の相関が強すぎること",
        explanation: "係数の分散が大きくなり、推定が不安定になる。"
    },
    {
        category: "回帰分析",
        question: "ダミー変数とは？",
        answer: "カテゴリーデータを 0/1 で表した変数",
        explanation: "「性別」や「季節」などを回帰分析に入れる際に使う。"
    },
    {
        category: "回帰分析",
        question: "偏相関係数とは？",
        answer: "第3の変数の影響を取り除いた相関係数",
        explanation: "疑似相関を見抜くために使う。"
    },
    {
        category: "実験計画",
        question: "フィッシャーの3原則は？",
        answer: "反復、無作為化、局所管理",
        explanation: "実験誤差を評価し、バイアスを消し、精度を上げるための基本。"
    },

    // --- 6. 計算特化ドリル (86-100) ---
    {
        category: "計算ドリル",
        question: "データ {1, 2, 3, 4, 5} の平均と分散(標本)は？",
        answer: "平均: 3, 分散: 2",
        explanation: "偏差は {-2, -1, 0, 1, 2}。二乗和10。10÷5=2。"
    },
    {
        category: "計算ドリル",
        question: "データ {1, 2, 3, 4, 5} の不偏分散は？",
        answer: "2.5",
        explanation: "偏差平方和10 ÷ (5-1) = 2.5。"
    },
    {
        category: "計算ドリル",
        question: "サイコロの期待値と分散は？",
        answer: "期待値: 3.5, 分散: 約2.9 (35/12)",
        explanation: "E=(1+..+6)/6=3.5。V=(1²+..+6²)/6 - 3.5²。"
    },
    {
        category: "計算ドリル",
        question: "コインを100回投げた時の表の回数の標準偏差は？",
        answer: "5",
        explanation: "√np(1-p) = √100×0.5×0.5 = √25 = 5。"
    },
    {
        category: "計算ドリル",
        question: "平均50、標準偏差10の試験で70点の偏差値は？",
        answer: "70",
        explanation: "標準化変量 z=(70-50)/10=2。50+10(2)=70。"
    },
    {
        category: "計算ドリル",
        question: "95%信頼区間の計算：x̄=100, σ=10, n=25",
        answer: "100 ± 3.92 (96.08 ～ 103.92)",
        explanation: "誤差=1.96 × (10/√25) = 1.96 × 2 = 3.92。"
    },
    {
        category: "計算ドリル",
        question: "カイ二乗検定：観測数{40, 60}、期待数{50, 50}の統計量は？",
        answer: "4",
        explanation: "(100/50) + (100/50) = 2 + 2 = 4。"
    },
    {
        category: "計算ドリル",
        question: "相関係数 0.8, Sx=10, Sy=20 の回帰係数 a は？",
        answer: "1.6",
        explanation: "a = r(Sy/Sx) = 0.8(20/10) = 1.6。"
    },
    {
        category: "計算ドリル",
        question: "平方和(SS)=200, 自由度(df)=4 の平均平方(MS)は？",
        answer: "50",
        explanation: "MS = SS / df = 200 / 4 = 50。"
    },
    {
        category: "計算ドリル",
        question: "A群(n=10)とB群(n=10)の平均差のt検定の自由度は？（等分散）",
        answer: "18",
        explanation: "n1 + n2 - 2 = 10 + 10 - 2 = 18。"
    },
    {
        category: "計算ドリル",
        question: "事象A(0.4)と事象B(0.5)が独立のとき、P(A∩B)は？",
        answer: "0.2",
        explanation: "独立なら積。0.4 × 0.5 = 0.2。"
    },
    {
        category: "計算ドリル",
        question: "事象A(0.4)と事象B(0.5)が排反のとき、P(A∪B)は？",
        answer: "0.9",
        explanation: "排反なら和。0.4 + 0.5 = 0.9。"
    },
    {
        category: "計算ドリル",
        question: "ポアソン分布で平均λ=9のとき、標準偏差は？",
        answer: "3",
        explanation: "分散=λ=9。標準偏差=√9=3。"
    },
    {
        category: "計算ドリル",
        question: "一様分布 U(0, 10) の期待値と分散は？",
        answer: "期待値: 5, 分散: 8.33 (100/12)",
        explanation: "E=(a+b)/2。V=(b-a)²/12。"
    },
    {
        category: "計算ドリル",
        question: "感度0.9、特異度0.8の検査で、有病率0.1の時の陽性適中率は？（ベイズ）",
        answer: "約 0.33",
        explanation: "真陽性0.09 / (真陽性0.09 + 偽陽性0.18) = 0.09/0.27 = 1/3。"
    }
];


let currentIndex = 0;
const cardElement = document.getElementById('flashcard');
const categoryEl = document.getElementById('category');
const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const explanationEl = document.getElementById('explanation');
const progressEl = document.getElementById('progress');

function updateCard() {
    // カードが裏返っていたら元に戻す
    cardElement.classList.remove('is-flipped');

    // 少し待ってから内容を書き換える（アニメーション用）
    setTimeout(() => {
        const data = cardData[currentIndex];
        categoryEl.textContent = data.category;
        questionEl.textContent = data.question;
        answerEl.textContent = data.answer;
        explanationEl.textContent = data.explanation;
        progressEl.textContent = `${currentIndex + 1} / ${cardData.length}`;
    }, 200);
}

function flipCard() {
    cardElement.classList.toggle('is-flipped');
}

function nextCard() {
    if (currentIndex < cardData.length - 1) {
        currentIndex++;
        updateCard();
    } else {
        alert("最後のカードです！最初に戻ります。");
        currentIndex = 0;
        updateCard();
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
}

function shuffleCards() {
    // フィッシャー–イェーツのシャッフル
    for (let i = cardData.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardData[i], cardData[j]] = [cardData[j], cardData[i]];
    }
    currentIndex = 0;
    updateCard();
}

// 初期化
updateCard();