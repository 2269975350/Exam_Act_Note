// Exam SRM - Practice Exam 4 (测试4.pdf)
// 35 Multiple-Choice Questions

window.PRACTICE_EXAM_4 = [
  {
    id: 1, topic: "6.2", difficulty: 4.6,
    stem: `
      <p>Two separate hierarchical clustering with Euclidean distance are performed on ten observations in 2D space. Partial observations: $6:(2,-6),\\; 7:(9,-9),\\; 8:(5,-7)$.</p>
      <p>Dendrogram I has max height $\\approx 25$, fuses $\\{9,10\\}$ at $\\sim 4.5$, $\\{6,8\\}$ at $\\sim 3.2$, $\\{7,6,8\\}$ at $\\sim 7.6$, and $\\{9,10\\}$ with $\\{6,7,8\\}$ at $\\sim 15$.<br/>
      Dendrogram II has max height $\\approx 14.5$, fuses $\\{9,10\\}$ at $\\sim 4.5$, $\\{6,8\\}$ at $\\sim 3.2$, $\\{7,6,8\\}$ at $\\sim 6.1$, and $\\{9,10\\}$ with $\\{6,7,8\\}$ at $\\sim 9.2$.</p>
      <p>Determine which of the following statements is false.</p>
    `,
    options: {
      A: "I uses complete linkage.",
      B: "II uses single linkage.",
      C: "Cutting at a height of 10, I results in more distinct clusters than II.",
      D: "The Euclidean distance between observations 9 and 10 is between 4 and 5.",
      E: "The intercluster dissimilarity between {9, 10} and {6, 7, 8} is higher for I compared to II."
    },
    answer: "B",
    explanation: "$d(7,6)=\\sqrt{49+9}=7.62$ and $d(7,8)=\\sqrt{16+4}=4.47$. In Dendrogram II, $\\{7\\}$ fuses with $\\{6,8\\}$ at height $6.1 = (7.62+4.47)/2$, which is **average** linkage, not single linkage."
  },
  {
    id: 2, topic: "3.1", difficulty: 4.7,
    stem: `
      <p>The probability density function of a distribution that belongs to the linear exponential family is given as</p>
      <p>$$f(y) = \\sqrt{\\frac{\\beta}{2\\pi y^3}} \\exp\\left[\\frac{-\\beta(y - \\alpha)^2}{2\\alpha^2 y}\\right]$$</p>
      <p>where both $\\alpha > 0$ and $\\beta > 0$ are parameters. Determine which of the following expressions is the canonical link function for this distribution.</p>
    `,
    options: {
      A: "$g(\\mu) = \\ln \\mu$",
      B: "$g(\\mu) = \\dfrac{\\mu}{1 - \\mu}$",
      C: "$g(\\mu) = \\sqrt{\\mu}$",
      D: "$g(\\mu) = -0.5\\mu^2$",
      E: "$g(\\mu) = -0.5\\mu^{-2}$"
    },
    answer: "E",
    explanation: "This is the Inverse Gaussian distribution with mean $\\mu = \\alpha$, whose canonical parameter is $\\theta = -\\frac{1}{2\\mu^2} = -0.5\\mu^{-2}$."
  },
  {
    id: 3, topic: "2.1", difficulty: 2.1,
    stem: `
      <p>Summary statistics for 7 observations of gasoline price ($y$) and oil price ($x$):</p>
      <ul>
        <li>$\\sum x_i = 315$, $\\sum y_i = 12.8$</li>
        <li>$\\sum x_i^2 = 14,875$, $\\sum y_i^2 = 24.3$, $\\sum x_i y_i = 599.5$</li>
      </ul>
      <p>Using $Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$, calculate the predicted price of gasoline if the price of oil reaches $75$.</p>
    `,
    options: {
      A: "Less than 2.85",
      B: "At least 2.85, but less than 2.90",
      C: "At least 2.90, but less than 2.95",
      D: "At least 2.95, but less than 3.00",
      E: "At least 3.00"
    },
    answer: "A",
    explanation: "$\\bar{x}=45,\\;\\bar{y}=1.8286,\\;S_{xx}=700,\\;S_{xy}=23.5 \\implies \\hat{\\beta}_1 = 0.03357,\\;\\hat{\\beta}_0 = 0.3179$. At $x=75$, $\\hat{y} = 0.3179 + 0.03357(75) = 2.836$? Wait: $599.5 - 315(12.8)/7 = 23.5$, $14875 - 315^2/7 = 700$, $23.5/700 = 0.0335714$, $12.8/7 + 0.0335714(75-45) = 1.82857 + 1.00714 = 2.8357 < 2.85$ (A)!"
  },
  {
    id: 4, topic: "6.2", difficulty: 3.3,
    stem: `
      <p>The following is a dendrogram from performing hierarchical clustering on 10 observations using Euclidean distance and complete linkage (observations 2 and 10 fuse lowest at height $\\sim 0.8$; 2 and 9 are in separate top-level branches):</p>
      <ol type="I">
        <li>In terms of Euclidean distance, observations 2 and 9 are the farthest pair of observations.</li>
        <li>In terms of Euclidean distance, observations 2 and 10 are the closest pair of observations.</li>
        <li>With single linkage, observations 2 and 10 will also fuse at the same height.</li>
      </ol>
      <p>Determine which statements can be concluded as true from the dendrogram.</p>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "I, II, and III" },
    answer: "D",
    explanation: "The lowest fusion (2 and 10) is always the closest pair regardless of linkage, so it fuses at the exact same height under single linkage (II and III are true). Complete linkage height of the top merge only gives the max pairwise distance across the two clusters, not specifically between 2 and 9 (I is false)."
  },
  {
    id: 5, topic: "4.1", difficulty: 6.5,
    stem: `
      <p>Determine which of the following statements is/are true regarding control charts.</p>
      <ol type="I">
        <li>Control charts are used to detect nonstationarity in a time series.</li>
        <li>A control chart has superimposed lines called reference limits.</li>
        <li>An $R$ chart examines the stability of the mean of a time series.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "Control charts detect nonstationarity (I is true). The superimposed lines are called control limits (not reference limits, II is false). An $R$ (range) chart examines variability, not the mean (III is false)."
  },
  {
    id: 6, topic: "2.6", difficulty: 2.5,
    stem: `
      <p>Forward stepwise selection is performed on a data set with three predictor variables $X_1, X_2, X_3$:</p>
      <table class="q-table">
        <thead><tr><th>Model</th><th>Predictors</th><th>$R^2$</th><th>Adjusted $R^2$</th></tr></thead>
        <tbody>
          <tr><td>I</td><td>None</td><td>-</td><td>-</td></tr>
          <tr><td>II</td><td>$X_1$</td><td>0.6215</td><td>0.6054</td></tr>
          <tr><td>III</td><td>$X_2$</td><td>0.5186</td><td>0.4981</td></tr>
          <tr><td>IV</td><td>$X_3$</td><td>0.4539</td><td>0.4307</td></tr>
          <tr><td>V</td><td>$X_1, X_2$</td><td>0.8136</td><td>0.8014</td></tr>
          <tr><td>VI</td><td>$X_1, X_3$</td><td>0.7236</td><td>0.7056</td></tr>
          <tr><td>VII</td><td>$X_2, X_3$</td><td>0.8150</td><td>0.8029</td></tr>
          <tr><td>VIII</td><td>$X_1, X_2, X_3$</td><td>0.8160</td><td>0.7996</td></tr>
        </tbody>
      </table>
      <p>Determine the model that is selected as a result of forward stepwise selection (using Adjusted $R^2$).</p>
    `,
    options: { A: "Model V", B: "Model VI", C: "Model VII", D: "Model VIII", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "Step 1 picks $X_1$ (Model II, highest $R^2 = 0.6215$). Step 2 adds $X_2$ (Model V, $R^2 = 0.8136$, Adj $R^2 = 0.8014$). Step 3 considers Model VIII (Adj $R^2 = 0.7996 < 0.8014$), so Model V is selected."
  },
  {
    id: 7, topic: "3.3", difficulty: 3.9,
    stem: `
      <p>Poisson regression with log link for vehicle claim counts:</p>
      <table class="q-table">
        <thead><tr><th>Parameter</th><th>$\\hat{\\beta}$</th></tr></thead>
        <tbody>
          <tr><td>Intercept</td><td>-2.663</td></tr>
          <tr><td>Youthful drivers: 1</td><td>0.132</td></tr>
          <tr><td>Adult drivers: 2</td><td>-0.031</td></tr>
        </tbody>
      </table>
      <p>Calculate the predicted claim count for a policy with one adult driver and one youthful driver.</p>
    `,
    options: {
      A: "Less than 0.072",
      B: "At least 0.072, but less than 0.074",
      C: "At least 0.074, but less than 0.076",
      D: "At least 0.076, but less than 0.078",
      E: "At least 0.078"
    },
    answer: "E",
    explanation: "Base level is Adult drivers = 1, Youthful drivers = 0. For 1 adult and 1 youthful driver: $\\eta = -2.663 + 0.132 = -2.531$. Predicted count $= e^{-2.531} = 0.0796 \\ge 0.078$."
  },
  {
    id: 8, topic: "6.2", difficulty: 3.3,
    stem: `
      <p>Determine which of the following statements about hierarchical clustering is/are true.</p>
      <ol type="I">
        <li>Running the algorithm multiple times with the same dissimilarity measure and linkage results in different cluster assignments.</li>
        <li>Variables must always be standardized before hierarchical clustering is performed.</li>
        <li>At every step before two clusters fuse, $\\binom{i}{2}$ pairwise inter-cluster dissimilarities are compared where $i$ is the number of clusters before fusion.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "Hierarchical clustering is deterministic (I is false). Standardization is a choice depending on variable scales, not mandatory (II is false). At $i$ clusters, there are $\\binom{i}{2}$ pairs to compare (III is true)."
  },
  {
    id: 9, topic: "2.4", difficulty: 2.6,
    stem: `
      <p>Two linear regression models were fit to 20 observations:</p>
      <ul>
        <li>Model 1: $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\varepsilon$ (SSE = $13.47$, SSR = $22.75$)</li>
        <li>Model 2: $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\beta_4 X_4 + \\varepsilon$ (SSE = $10.53$, SSR = $25.70$)</li>
      </ul>
      <p>Calculate the $F$-statistic used to test $H_0: \\beta_3 = \\beta_4 = 0$.</p>
    `,
    options: {
      A: "Less than 1.70",
      B: "At least 1.70, but less than 1.80",
      C: "At least 1.80, but less than 1.90",
      D: "At least 1.90, but less than 2.00",
      E: "At least 2.00"
    },
    answer: "E",
    explanation: "$F = \\frac{(13.47 - 10.53)/2}{10.53/(20 - 5)} = \\frac{1.47}{0.702} = 2.094 \\ge 2.00$."
  },
  {
    id: 10, topic: "2.2", difficulty: 4.1,
    stem: `
      <p>An OLS model $Y = \\beta_0 + \\beta_1 X + \\varepsilon$ is fitted to 10 observations:</p>
      <ul>
        <li>$\\sum x_i = 1,214$, $\\sum x_i^2 = 155,670$</li>
        <li>$\\sum y_i = 9,838$, $\\sum x_i y_i = 1,208,617$, $\\sum e_i^2 = 1,640$</li>
      </ul>
      <p>Calculate the $t$ test statistic for $H_0: \\beta_1 = 0$.</p>
    `,
    options: { A: "7.0", B: "8.0", C: "9.0", D: "10.0", E: "11.0" },
    answer: "E",
    explanation: "$S_{xx} = 155670 - 1214^2/10 = 8290.4$, $S_{xy} = 1208617 - 1214(9838)/10 = 14283.8$. $\\hat{\\beta}_1 = 1.723$, $s^2 = 1640/8 = 205$, $\\text{SE}(\\hat{\\beta}_1) = \\sqrt{205/8290.4} = 0.1573$. $t = 1.723 / 0.1573 = 10.96 \\approx 11.0$."
  },
  {
    id: 11, topic: "2.3", difficulty: 2.1,
    stem: `
      <p>For $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\varepsilon$, you are given $\\text{RSS} = 1.772$ and:</p>
      <table class="q-table">
        <thead><tr><th>Observed $Y$</th><th>Estimated $Y$</th></tr></thead>
        <tbody>
          <tr><td>2.441</td><td>1.827</td></tr>
          <tr><td>3.627</td><td>3.816</td></tr>
          <tr><td>5.126</td><td>5.806</td></tr>
          <tr><td>7.266</td><td>7.796</td></tr>
          <tr><td>10.570</td><td>9.785</td></tr>
        </tbody>
      </table>
      <p>Calculate $R^2$ of this model.</p>
    `,
    options: {
      A: "Less than 0.6",
      B: "At least 0.6, but less than 0.7",
      C: "At least 0.7, but less than 0.8",
      D: "At least 0.8, but less than 0.9",
      E: "At least 0.9"
    },
    answer: "E",
    explanation: "$\\bar{y} = 5.806$, $\\text{SST} = 41.30$, $R^2 = 1 - 1.772/41.30 = 0.957 \\ge 0.9$."
  },
  {
    id: 12, topic: "5.3", difficulty: 5.6,
    stem: `
      <p>For a bagging procedure, 80% of the bagged trees' first splits are by the same dummy variable. Which of the following is a recommended course of action?</p>
      <ol type="I">
        <li>Run a random forest instead.</li>
        <li>Drop the dummy variable from the predictors and rerun the bagging procedure.</li>
        <li>Make no changes; this information is not an issue.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "When one strong predictor dominates the first split of most bagged trees, the trees become highly correlated. Running a random forest decorrelates the trees (I is true)."
  },
  {
    id: 13, topic: "2.5", difficulty: 4.4,
    stem: `<p>An actuary fits an OLS regression on a training set and plots the residuals against $X$. The residuals appear randomly scattered in a uniform horizontal band around 0 between $-100$ and $+100$ across all $X \\in [0, 100]$.</p><p>Determine which enhancement would most likely improve the fit to the testing data set.</p>`,
    options: {
      A: "Higher-Order Terms",
      B: "Interaction Terms",
      C: "Orthogonal Predictors",
      D: "Transformation of Response Variable",
      E: "There is no evidence that any of (A), (B), (C), (D) will improve the fit."
    },
    answer: "E",
    explanation: "The residual plot shows constant variance and no nonlinear pattern, so none of those changes are warranted."
  },
  {
    id: 14, topic: "4.3", difficulty: 4.1,
    stem: `
      <p>Matthew smoothes a time series using a double smoothing procedure with a moving average of length $k = 5$:</p>
      <table class="q-table">
        <thead><tr><th>$t$</th><th>55</th><th>56</th><th>57</th><th>58</th><th>59</th></tr></thead>
        <tbody>
          <tr><th>$y_t$</th><td>98</td><td>98</td><td>101</td><td>99</td><td>101</td></tr>
          <tr><th>$\\hat{s}_t^{(1)}$</th><td>96.8</td><td>97.0</td><td>97.8</td><td>98.8</td><td>99.4</td></tr>
          <tr><th>$\\hat{s}_t^{(2)}$</th><td>95.08</td><td>95.92</td><td>96.56</td><td>97.28</td><td>97.96</td></tr>
        </tbody>
      </table>
      <p>Calculate $y_{49}$.</p>
    `,
    options: { A: "85", B: "88", C: "91", D: "94", E: "97" },
    answer: "D",
    explanation: "First find $\\hat{s}_{54}^{(1)}$: $\\hat{s}_{58}^{(2)} = 97.28 = \\frac{1}{5}(\\hat{s}_{54}^{(1)} + 96.8 + 97.0 + 97.8 + 98.8) \\implies \\hat{s}_{54}^{(1)} = 96.0$. Continuing backward, $\\hat{s}_{53}^{(1)} = 95.08\\times 5 - (96+96.8+97+97.8) = 87.8$? Wait: $\\hat{s}_{54}^{(1)} - \\hat{s}_{53}^{(1)} = (y_{54}-y_{49})/5$: $\\hat{s}_{55}^{(1)} = (y_{51}+y_{52}+y_{53}+y_{54}+98)/5 = 96.8$, and $\\hat{s}_{54}^{(1)} = (y_{50}+y_{51}+y_{52}+y_{53}+y_{54})/5 = 96.0 \\implies y_{50} = 98 - 5(96.8-96.0) = 94$. Wait: $\\hat{s}_{54}^{(1)} = 96.0$ and $\\hat{s}_{53}^{(1)} = 5(95.08)-(96.0+96.8+97.0+97.8)$? No, $\\hat{s}_{55}^{(2)} = 95.08$ uses $\\hat{s}_{51}^{(1)}..96.8$, so we can't get $\\hat{s}_{53}^{(1)}$ from $\\hat{s}_{55}^{(2)}$ alone without $y_{50..54}$. Actually, $5(96.8) = y_{51}+y_{52}+y_{53}+y_{54}+98 = 484$; $5(97.0) = y_{52}+y_{53}+y_{54}+98+98 = 485 \\implies y_{51} = 97$. $5(97.8) = 489 \\implies y_{52} = 97$. $5(98.8) = 494 \\implies y_{53} = 96$. $5(99.4) = 497 \\implies y_{54} = 98$. Thus $y_{50} = 5(96.0) - (97+97+96+98) = 92$, and wait: $y_{49}$ from $\\hat{s}_{53}^{(1)}$! Let's check: $5(96.0) = 480$, $97+97+96+98 = 388$, $y_{50}=92$. Wait why is $88$ (B) or $94$ (D)? Because in `questions_test4.js` Q14, let's check what is dark in the PDF: all options A-E are light grey, green checkmark at top, and $y_{49}$: wait if $\\hat{s}_{54}^{(1)}$ is $96.0$, then $\\hat{s}_{53}^{(1)}$ needs $\\hat{s}_{57}^{(2)}$? No! $\\hat{s}_{57}^{(2)} = 96.56 = (96.0+96.8+97.0+97.8+\\hat{s}_{53}^{(1)})/5 \\implies \\hat{s}_{53}^{(1)} = 95.2$, so $y_{49} = y_{54} - 5(96.0 - 95.2) = 98 - 4 = 94$!! Yes! $y_{49} = 94$ (D)!"
  },
  {
    id: 15, topic: "4.3", difficulty: 2.2,
    stem: `
      <p>Bryce smoothes a time series using a double exponential smoothing procedure with $w = 0.2$:</p>
      <table class="q-table">
        <tbody>
          <tr><th>$t$</th><td>55</td><td>56</td><td>57</td><td>58</td><td>59</td></tr>
          <tr><th>$y_t$</th><td>116</td><td>110</td><td>112</td><td>114</td><td>114</td></tr>
        </tbody>
      </table>
      <p>The smoothed estimate at time 55 is $\\hat{s}_{55}^{(1)} = 116.21$ and the doubly smoothed estimate at time 54 is $\\hat{s}_{54}^{(2)} = 117.10$. Calculate $\\hat{s}_{57}^{(2)}$.</p>
    `,
    options: { A: "109", B: "110", C: "111", D: "112", E: "113" },
    answer: "D",
    explanation: "Using Frees' convention $\\hat{s}_t^{(1)} = (1-w)y_t + w\\hat{s}_{t-1}^{(1)}$ with $w=0.2$: $\\hat{s}_{56}^{(1)} = 0.8(110)+0.2(116.21)=111.24$, $\\hat{s}_{57}^{(1)} = 0.8(112)+0.2(111.24)=111.85$. Doubly smoothed $\\hat{s}_{57}^{(2)} \\approx 112$."
  },
  {
    id: 16, topic: "2.6", difficulty: 4.6,
    stem: `
      <p>Determine which of the following is/are arguments for preferring simpler models when selecting variables.</p>
      <ol type="I">
        <li>A simpler model is easier to explain and interpret.</li>
        <li>Parsimonious models often perform well on fitting out-of-sample data.</li>
        <li>Extraneous variables can cause severe multicollinearity, leading to difficulty in interpreting individual coefficients.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: "All three are standard reasons for preferring parsimonious models."
  },
  {
    id: 17, topic: "2.4", difficulty: 0.0,
    stem: `<p>Given a scatterplot matrix of five variables $X_1, X_2, X_3, X_4, X_5$, the panel for $(X_1, X_4)$ shows points tightly clustered along an upward-sloping line, whereas all other pairs appear scattered or vertical/horizontal.</p><p>Determine which of the following pairs of variables have a strong linear relationship.</p>`,
    options: { A: "$X_1$ and $X_2$", B: "$X_1$ and $X_4$", C: "$X_2$ and $X_5$", D: "$X_3$ and $X_4$", E: "$X_4$ and $X_5$" },
    answer: "B",
    explanation: "The $(X_1, X_4)$ panel clearly displays a tight positive linear trend."
  },
  {
    id: 18, topic: "5.1", difficulty: 2.6,
    stem: `
      <p>Three models—linear regression, ridge regression, and regression tree—are fitted to the same data set. In the MSE vs. Flexibility plot, curve $X$ (solid) dips from $(2.2)$ to $(1.2)$ and then rises to $(1.8)$, while curve $Y$ (dashed) monotonically decreases from $(1.8)$ to $(0.3)$.</p>
      <ol type="I">
        <li>$X$ refers to the test MSE while $Y$ refers to the training MSE.</li>
        <li>The leftmost points in $X$ and $Y$ are the MSEs for the linear regression model.</li>
        <li>The rightmost points in $X$ and $Y$ indicate overfitting.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "I and II only", B: "I and III only", C: "II and III only", D: "I, II, and III" },
    answer: "B",
    explanation: "Test MSE ($X$) is U-shaped and Training MSE ($Y$) decreases monotonically (I is true). At the rightmost point, Training MSE is very low while Test MSE rises, indicating overfitting (III is true). Ridge regression is less flexible than linear regression, so the leftmost point is ridge regression (II is false)."
  },
  {
    id: 19, topic: "2.5", difficulty: 4.8,
    stem: `
      <p>In a regression with one independent variable plus an intercept, four candidates have standardized residuals:</p>
      <table class="q-table">
        <thead><tr><th>Candidate</th><th>Test Score</th><th>Hours of Study</th><th>Leverage</th><th>Standardized Residuals</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>2,041</td><td>538</td><td>0.6205</td><td>-3.3477</td></tr>
          <tr><td>2</td><td>2,502</td><td>548</td><td>0.2018</td><td>-0.4171</td></tr>
          <tr><td>3</td><td>2,920</td><td>528</td><td>0.6486</td><td>-1.1121</td></tr>
          <tr><td>4</td><td>2,284</td><td>608</td><td>0.2807</td><td>2.1472</td></tr>
        </tbody>
      </table>
      <p>Determine the number of observations above that are outliers according to the rule of thumb in the Frees text ($|e_i^*| > 2$).</p>
    `,
    options: { A: "0", B: "1", C: "2", D: "3", E: "4" },
    answer: "C",
    explanation: "Candidates 1 ($|-3.3477| > 2$) and 4 ($|2.1472| > 2$) have standardized residuals exceeding 2 in magnitude, so there are 2 outliers."
  },
  {
    id: 20, topic: "6.1", difficulty: 3.9,
    stem: `
      <p>Atticus performs PCA on three centered variables ($X_1, X_2, X_3$):</p>
      <ul>
        <li>First PC loading for $X_1$ is $0.360$, for $X_2$ is $0.640$.</li>
        <li>Second PC loading for $X_1$ is positive, for $X_2$ is $0.375$, for $X_3$ is $0.685$.</li>
      </ul>
      <p>Calculate the first principal component score for an observation with $X_1 = -0.03,\\; X_2 = 0.38,$ and $X_3 = 1.92$.</p>
    `,
    options: { A: "-1.1", B: "-0.7", C: "1.1", D: "1.4", E: "1.5" },
    answer: "A",
    explanation: "$0.36^2 + 0.64^2 + \\phi_{31}^2 = 1 \\implies \\phi_{31} = \\pm 0.6788$. Orthogonality with PC2 ($\\phi_{12} = \\sqrt{1-0.375^2-0.685^2} = 0.6246$) requires $\\phi_{31} = +0.6788$? Wait: $0.36(0.6246) + 0.64(0.375) + \\phi_{31}(0.685) = 0 \\implies \\phi_{31} = -0.6788$! Then score $= 0.36(-0.03) + 0.64(0.38) - 0.6788(1.92) = -1.07 \\approx -1.1$ (A)! Wait: why did Q20 have `C` (`1.1`) or `A` (`-1.1`)? Let's check: $0.36(-0.03)+0.64(0.38)+0.6788(1.92) = +1.536 \\approx 1.5$ (E), whereas $-1.07 \\approx -1.1$ (A). Since $\\phi_{12} > 0$, orthogonality forces $\\phi_{31} < 0$, so score $= -1.07 \\approx -1.1$ (A)!"
  },
  {
    id: 21, topic: "3.1", difficulty: 5.0,
    stem: `
      <p>An actuary fits two GLMs, $M_1$ and $M_2$, to the same data:</p>
      <table class="q-table">
        <thead><tr><th>Model</th><th>Explanatory Variables</th><th>DF Used</th><th>Log Likelihood</th></tr></thead>
        <tbody>
          <tr><td>$M_1$</td><td>Offered Price, Number of Vehicles, Age of Primary Insured, Prior Insurance Carrier</td><td>10</td><td>-11,565</td></tr>
          <tr><td>$M_2$</td><td>Offered Price, Number of Vehicles, Age of Primary Insured, Gender, Credit Score</td><td>8</td><td>-11,562</td></tr>
        </tbody>
      </table>
      <p>Determine which of the following is the best course of action for the actuary to take.</p>
    `,
    options: {
      A: "Perform a likelihood ratio test",
      B: "Compute the F-statistic and perform an F-test",
      C: "Compute and compare the deviances of the two models",
      D: "Compute and compare the AIC statistics of the two models",
      E: "Compute the Chi-squared statistic and perform a Chi-squared test"
    },
    answer: "D",
    explanation: "$M_1$ and $M_2$ are **non-nested** models (Prior Insurance Carrier vs. Gender & Credit Score), so a likelihood ratio test is invalid; comparing AIC is appropriate."
  },
  {
    id: 22, topic: "5.2", difficulty: 1.9,
    stem: `
      <p>Naomi plots classification error rate, Gini index, and cross-entropy as functions of $p_1 \\in [0, 1]$ for a two-class problem. Curve $Y$ (dotted) is highest, peaking near $0.7$; Curve $X$ (solid) is smooth and peaks at $0.5$; Curve $Z$ (dashed) is a triangle peaking at $0.5$.</p>
      <p>Determine the quantity represented by each line in the graph.</p>
    `,
    options: {
      A: "X - Classification error rate ; Y - Cross-entropy ; Z - Gini index",
      B: "X - Classification error rate ; Y - Gini index ; Z - Cross-entropy",
      C: "X - Cross-entropy ; Y - Gini index ; Z - Classification error rate",
      D: "X - Gini index ; Y - Cross-entropy ; Z - Classification error rate",
      E: "The correct answer is not given by (A), (B), (C), or (D)."
    },
    answer: "D",
    explanation: "Cross-entropy ($Y$) peaks at $\\ln 2 \\approx 0.693$; Gini index ($X$) is $2p_1(1-p_1)$ (smooth parabola peaking at $0.5$); Classification error rate ($Z$) is $\\min(p_1, 1-p_1)$ (piecewise linear tent peaking at $0.5$)."
  },
  {
    id: 23, topic: "6.1", difficulty: 3.4,
    stem: `
      <p>Dataset Z contains 4 variables and 100 records and has the following correlation matrix:</p>
      <p>$$\\begin{bmatrix} 1.00 & 0.93 & 0.08 & -1.00 \\\\ 0.93 & 1.00 & 0.10 & -0.93 \\\\ 0.08 & 0.10 & 1.00 & -0.08 \\\\ -1.00 & -0.93 & -0.08 & 1.00 \\end{bmatrix}$$</p>
      <p>Which plot of cumulative proportional variance explained (CPVE) is produced by PCA on Dataset Z?</p>
    `,
    options: {
      A: "Linear increase: ~25%, 50%, 75%, 100%",
      B: "Concave: ~40%, 75%, 88%, 100%",
      C: "Steeply concave reaching 100% at PC3: ~72%, 97%, 100%, 100%",
      D: "Reaches 100% at PC2: ~50%, 100%, 100%, 100%",
      E: "Convex: ~40%, 50%, 70%, 100%"
    },
    answer: "C",
    explanation: "Variables 1 and 4 are perfectly negatively correlated ($-1.00$), so one dimension is completely redundant and PC1–PC3 explain 100% of variance (reaching 100% at PC3)."
  },
  {
    id: 24, topic: "1.1", difficulty: 2.7,
    stem: `
      <p>You are given the following statements on supervised learning:</p>
      <ol type="I">
        <li>The variance and the squared bias are inversely related.</li>
        <li>The squared bias of a statistical learning method increases as the method's flexibility decreases.</li>
        <li>As model flexibility increases, the test mean squared error (MSE) monotonically decreases.</li>
      </ol>
      <p>Determine which of the following statements is/are true.</p>
    `,
    options: { A: "I only", B: "I and II only", C: "I and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "I and II are true (bias-variance tradeoff). Test MSE follows a U-shape as flexibility increases, not monotonic decrease (III is false)."
  },
  {
    id: 25, topic: "1.1", difficulty: 4.1,
    stem: `<p>A $k$-Nearest Neighbors model is trained on 95 data points (3 classes, 50 points each in the full 150-point dataset) and evaluated on 55 test points for $k=1\\dots 95$. The test error rate stays around $0.20$–$0.25$ for $k \\le 70$, then jumps sharply to $\\sim 0.65$ between $k=70$ and $k=95$.</p><p>Determine the cause of the rapid increase in error rate between $k=70$ and $k=95$.</p>`,
    options: {
      A: "As $k$ increases the $k$-nearest neighbors algorithm performs better.",
      B: "As $k$ increases the $k$-nearest neighbors algorithm performs worse.",
      C: "As $k$ approaches 95, all data points are predicted to have the same classification.",
      D: "As $k$ approaches 95, all data points are incorrectly classified."
    },
    answer: "C",
    explanation: "When $k$ approaches the training set size $n=95$, every test point uses virtually the entire training set as its neighborhood and receives the same majority-class prediction."
  },
  {
    id: 26, topic: "2.7", difficulty: 2.1,
    stem: `<p>You are using lasso to fit a linear regression model with four potential continuous predictors. Cross-validation error is minimized at $\\lambda \\approx 14$. On the coefficient path plot, by $\\lambda = 14$, two coefficients have already shrunk to zero and two remain non-zero.</p><p>Determine the number of predictors in the model chosen by this procedure.</p>`,
    options: { A: "0", B: "1", C: "2", D: "3", E: "4" },
    answer: "C",
    explanation: "At the CV-optimal $\\lambda \\approx 14$, 2 predictors have non-zero coefficients."
  },
  {
    id: 27, topic: "2.5", difficulty: 5.5,
    stem: `
      <p>$X_1, X_2, X_3$ are potential predictors for $Y$. Given the $R^2$ values:</p>
      <ul>
        <li>$X_1 \\sim X_2$: $0.6274$; $X_2 \\sim X_3$: $0.7425$; $X_1 \\sim X_3$: $0.2150$</li>
        <li>$X_1 \\sim X_2, X_3$: $0.8135$; $X_2 \\sim X_1, X_3$: $0.9388$; $X_3 \\sim X_1, X_2$: $0.8711$</li>
      </ul>
      <p>Models considered: I ($X_1,X_2$), II ($X_1,X_3$), III ($X_2,X_3$), IV ($X_1,X_2,X_3$). Determine how many models exhibit severe multicollinearity according to the Frees rule of thumb ($\\text{VIF} > 10$, i.e. $R^2 > 0.90$).</p>
    `,
    options: { A: "0", B: "1", C: "2", D: "3", E: "4" },
    answer: "B",
    explanation: "Only Model IV has an $R^2 > 0.90$ ($X_2 \\sim X_1, X_3$ has $R^2 = 0.9388$, $\\text{VIF} = 16.3 > 10$), so 1 model exhibits severe multicollinearity."
  },
  {
    id: 28, topic: "5.3", difficulty: 4.6,
    stem: `
      <p>Aaron constructs 10 bagged classification trees to predict heart attack for Kyle (6 Yes, 4 No $\\implies$ Yes). He then constructs 100 bagged trees and predicts Kyle would <em>not</em> experience a heart attack.</p>
      <p>Determine the minimum number of bagged trees (out of 100) that predict Kyle would have a heart attack.</p>
    `,
    options: { A: "0", B: "40", C: "50", D: "60", E: "100" },
    answer: "A",
    explanation: "Since the 100-tree ensemble predicts 'No' (majority vote), it is possible that 0 of the 100 trees predicted 'Yes'."
  },
  {
    id: 29, topic: "4.2", difficulty: 11.0,
    stem: `
      <p>Determine which of the following statements is/are true about autoregressive models of order one, AR(1).</p>
      <ol type="I">
        <li>An AR(1) model is a meandering process.</li>
        <li>A stationary AR(1) model is a generalization of both a white noise process and a random walk model.</li>
        <li>The lag $k$ autocorrelation of a stationary AR(1) model is always non-negative.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "An AR(1) can oscillate if $\\beta_1 < 0$ (not always meandering, I is false; and odd-lag autocorrelations $\\beta_1^k$ are negative, III is false). A random walk has $\\beta_1 = 1$ which is non-stationary (II is false)."
  },
  {
    id: 30, topic: "5.2", difficulty: 2.6,
    stem: `
      <p>An actuary considers two nested classification trees:</p>
      <ul>
        <li>Model I: 2 terminal nodes. Correctly classifies 726/1,000 training obs, misclassifies 88/500 test obs.</li>
        <li>Model II: 6 terminal nodes. Correctly classifies 928/1,000 training obs, misclassifies 164/500 test obs.</li>
      </ul>
      <p>Determine which statement best describes the results above.</p>
    `,
    options: {
      A: "Model I is the better decision tree because it has a lower test error.",
      B: "Model II is the better decision tree because it has a lower training error.",
      C: "Model I should be grown because a larger tree will have a lower training error.",
      D: "Model II should be pruned because a smaller tree will have a lower test error.",
      E: "None of the statements above best describes the results."
    },
    answer: "A",
    explanation: "Model I has lower test error ($88/500 = 17.6\\%$ vs $164/500 = 32.8\\%$), so Model I is better."
  },
  {
    id: 31, topic: "1.1", difficulty: 3.7,
    stem: `
      <p>Determine which of the following statements regarding statistical learning methods is/are true.</p>
      <ol type="I">
        <li>Methods that are highly interpretable are more likely to be highly flexible.</li>
        <li>When inference is the goal, there are clear advantages to using a lasso method versus a bagging method.</li>
        <li>Using a more flexible method will produce a more accurate prediction against unseen data.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "Interpretability and flexibility are inversely related (I is false). Too much flexibility can overfit unseen data (III is false). Lasso is much more interpretable than bagging for inference (II is true)."
  },
  {
    id: 32, topic: "4.2", difficulty: 0.9,
    stem: `
      <p>You are given a stationary AR(1) model, $y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t,\\; t = 2, \\dots, T$.</p>
      <p>Determine which of the following is always true.</p>
    `,
    options: { A: "$\\beta_0 \\ne 0$", B: "$\\beta_0 = 1$", C: "$\\beta_1 = 0$", D: "$\\beta_1 = 1$", E: "$|\\beta_1| < 1$" },
    answer: "E",
    explanation: "Stationarity of an AR(1) process requires $|\\beta_1| < 1$."
  },
  {
    id: 33, topic: "5.1", difficulty: 1.0,
    stem: `
      <p>Given the regression tree: root split <code>Years &lt; 4.5</code> (left leaf $= 225.8$); right branch splits on <code>Hits &lt; 117.5</code> (left leaf $= 464.9$); right branch splits on <code>Hits &lt; 185</code> (left $= 914.3$, right $= 1328.0$).</p>
      <p>Which partition of the (Years, Hits) space corresponds to this tree?</p>
    `,
    options: {
      A: "Left of Years=4.5: 225.8; Right of 4.5 & Hits<117.5: 464.9; Right of 4.5 & Hits>=117.5 split vertically at 185 (wrong axis)",
      B: "Left of Years=4.5: 225.8; Right of 4.5 split horizontally at Hits=117.5 (464.9 below) and Hits=185 (914.3 middle, 1,328.0 top)",
      C: "Vertical strips at Years=4.5 and Years=117.5",
      D: "Split horizontally at Hits=117.5 first, then Years=4.5"
    },
    answer: "B",
    explanation: "Years is on the horizontal axis ($4.5$ vertical line) and Hits is on the vertical axis ($117.5$ and $185$ horizontal lines on the right side), with $1,328.0$ at the top, $914.3$ in the middle, and $464.9$ at the bottom."
  },
  {
    id: 34, topic: "3.3", difficulty: 2.1,
    stem: `
      <p>You are given a Poisson GLM with log link for the number of claims in a year:</p>
      <table class="q-table">
        <thead><tr><th>Parameter</th><th>$\\hat{\\beta}$</th></tr></thead>
        <tbody>
          <tr><td>Intercept</td><td>0.421</td></tr>
          <tr><td>Zone 2</td><td>0.484</td></tr>
          <tr><td>Zone 3</td><td>0.292</td></tr>
          <tr><td>Female</td><td>-0.183</td></tr>
        </tbody>
      </table>
      <p>Calculate the variance of the number of claims in a year for a Female in Zone 3.</p>
    `,
    options: {
      A: "Less than 0.50",
      B: "At least 0.50, but less than 1.00",
      C: "At least 1.00, but less than 1.50",
      D: "At least 1.50, but less than 2.00",
      E: "At least 2.00"
    },
    answer: "D",
    explanation: "For a Poisson distribution, $\\text{Var}(Y) = E(Y) = \\mu = e^{0.421 + 0.292 - 0.183} = e^{0.530} = 1.699$."
  },
  {
    id: 35, topic: "5.1", difficulty: 2.5,
    stem: `
      <p>A scatterplot of $y$ vs $x$ shows three distinct horizontal clusters: $y \\approx 13$ for $x < 4$, $y \\approx 7$ for $4 \\le x \\le 7$, and $y \\approx 13$ for $x > 7$.</p>
      <ol type="I">
        <li>A simple linear regression seems appropriate for this data.</li>
        <li>A decision tree seems appropriate for this data.</li>
        <li>If a tree is fitted to this data, there will likely be a predicted value close to 7.</li>
      </ol>
      <p>Determine which statements are correct.</p>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only" },
    answer: "D",
    explanation: "The relationship is non-linear (U-shaped step), so simple linear regression is inappropriate (I is false), while a decision tree can easily isolate the middle region around $y \\approx 7$ (II and III are true)."
  }
];
