// Exam SRM - Practice Exam 2 (测试2.pdf)
// 35 Multiple-Choice Questions

window.PRACTICE_EXAM_2 = [
  {
    id: 1, topic: "6.2", difficulty: 1.8,
    stem: `
      <p>A $K$-means clustering method with $K = 3$ and Euclidean distance is applied on a data set with the following 12 observations:</p>
      <p>$$x_1=(2,2),\\; x_2=(3,1),\\; x_3=(3,6),\\; x_4=(3,9),\\; x_5=(4,1),\\; x_6=(5,5),$$$$x_7=(5,7),\\; x_8=(6,4),\\; x_9=(6,5),\\; x_{10}=(7,6),\\; x_{11}=(8,6),\\; x_{12}=(9,9)$$</p>
      <p>Initial assignment: Cluster A $= \\{x_7, x_8, x_9, x_{11}\\}$, Cluster B $= \\{x_2, x_3, x_{10}, x_{12}\\}$, Cluster C $= \\{x_1, x_4, x_5, x_6\\}$.</p>
      <p>Let $\\alpha$ be the Euclidean distance from the centroid of Cluster A to the centroid of Cluster B before the algorithm begins.<br/>
      Let $\\beta$ be the Euclidean distance from the centroid of Cluster B to the centroid of Cluster C after the algorithm ends.</p>
      <p>Calculate $\\alpha + \\beta$.</p>
    `,
    options: { A: "5.6", B: "5.9", C: "6.3", D: "7.7", E: "8.2" },
    answer: "C",
    explanation: "Initial centroids: $A=(6.25, 5.5)$, $B=(5.5, 5.5)$, $C=(3.5, 4.25)$, so $\\alpha = 0.75$. After convergence, $\\beta = 5.51$, giving $\\alpha + \\beta = 6.26 \\approx 6.3$."
  },
  {
    id: 2, topic: "4.2", difficulty: 1.1,
    stem: `
      <p>You are given a time series with 10 observations:</p>
      <table class="q-table">
        <tbody>
          <tr><th>$t$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
          <tr><th>$y_t$</th><td>96</td><td>104</td><td>103</td><td>103</td><td>99</td><td>98</td><td>103</td><td>100</td><td>100</td><td>102</td></tr>
        </tbody>
      </table>
      <p>Calculate $r_8$, the lag 8 autocorrelation statistic.</p>
    `,
    options: { A: "-0.29", B: "-0.20", C: "-0.09", D: "0.06", E: "0.12" },
    answer: "E",
    explanation: "$\\bar{y} = 100.8$, $\\sum(y_t-\\bar{y})^2 = 57.6$. $\\sum_{t=1}^{2}(y_t-\\bar{y})(y_{t+8}-\\bar{y}) = (-4.8)(-0.8) + (3.2)(1.2) = 7.68$. $r_8 = 7.68/57.6 = 0.133 \\approx 0.12$."
  },
  {
    id: 3, topic: "2.5", difficulty: 5.1,
    stem: `
      <p>A linear regression is performed to investigate average credit card debt:</p>
      <table class="q-table">
        <thead><tr><th>Parameter</th><th>Coefficient Estimate</th><th>Standard Error</th></tr></thead>
        <tbody>
          <tr><td>Intercept</td><td>-547.31</td><td>21.4604</td></tr>
          <tr><td>Income</td><td>-7.80</td><td>0.2422</td></tr>
          <tr><td>StudentYes</td><td>417.51</td><td>17.1716</td></tr>
          <tr><td>Rating</td><td>3.98</td><td>0.05458</td></tr>
          <tr><td>Age</td><td>-0.62</td><td>0.30407</td></tr>
        </tbody>
      </table>
      <p>Residual standard error $= 102.9$. Observation: Income $= 106.25$, Student $=$ Yes, Rating $= 483$, Age $= 82$, Average Debt $= 903$, Leverage $= 0.0377$. Calculate the Cook's distance.</p>
    `,
    options: {
      A: "Less than 0.0001",
      B: "At least 0.0001, but less than 0.0003",
      C: "At least 0.0003, but less than 0.0005",
      D: "At least 0.0005, but less than 0.0007",
      E: "At least 0.0007"
    },
    answer: "A",
    explanation: "$\\hat{y} = 912.95$, $e = -9.95$. $D_i = \\frac{e^2}{5 \\cdot s^2}\\frac{h}{(1-h)^2} \\approx 0.000076 < 0.0001$."
  },
  {
    id: 4, topic: "3.1", difficulty: 3.6,
    stem: `
      <p>Comparing $k$-fold cross validation ($k < n$) and LOOCV on a GLM with log link and gamma error:</p>
      <ol type="I">
        <li>$k$-fold validation has a computational advantage over LOOCV.</li>
        <li>$k$-fold validation has an advantage over LOOCV in bias reduction.</li>
        <li>$k$-fold validation has an advantage over LOOCV in variance reduction.</li>
      </ol>
      <p>Determine which statements are true.</p>
    `,
    options: { A: "None are true", B: "I and II only", C: "I and III only", D: "II and III only", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "$k$-fold CV is faster (I) and has lower variance (III); LOOCV has lower bias (II is false)."
  },
  {
    id: 5, topic: "6.2", difficulty: 2.3,
    stem: `
      <p>Determine which of the following statements is/are true.</p>
      <ol type="I">
        <li>The number of clusters must be pre-specified for both $K$-means and hierarchical clustering.</li>
        <li>The $K$-means clustering algorithm is less sensitive to the presence of outliers than the hierarchical clustering algorithm.</li>
        <li>The $K$-means clustering algorithm requires random assignments while the hierarchical clustering algorithm does not.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "Only III is true: $K$-means requires random initial assignments, whereas hierarchical clustering is deterministic and does not pre-specify $K$."
  },
  {
    id: 6, topic: "3.1", difficulty: 3.5,
    stem: `
      <p>Suppose $Y$ has an exponential distribution with PDF $f(y) = \\frac{1}{\\mu} \\exp(-y/\\mu)$ for $y > 0$.</p>
      <p>Determine the variance of $Y$ in terms of $\\mu$.</p>
    `,
    options: { A: "$\\dfrac{1}{\\mu}$", B: "$\\sqrt{\\mu}$", C: "$\\mu$", D: "$\\mu^2$", E: "Cannot be determined from the given information" },
    answer: "D",
    explanation: "An exponential distribution with mean $\\mu$ has variance $\\mu^2$."
  },
  {
    id: 7, topic: "6.2", difficulty: 3.4,
    stem: `
      <p>Wulfric applies $K$-means clustering ($K$ clusters, random initialization); Candice applies hierarchical clustering with Euclidean distance and centroid linkage ($m$ clusters at height $h$).</p>
      <ol type="I">
        <li>Candice's approach can result in unwanted inversions.</li>
        <li>If $K = m$, both approaches result in the same cluster assignments.</li>
        <li>The resulting cluster assignments for Wulfric's method will be the same regardless of the initial cluster assignment.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "Centroid linkage can produce inversions (I is true). II and III are false."
  },
  {
    id: 8, topic: "3.1", difficulty: 4.6,
    stem: `
      <p>Three Poisson regressions with intercept on 100 observations:</p>
      <table class="q-table">
        <thead><tr><th>Model</th><th>Number of Predictors</th><th>Negative Log-likelihood</th></tr></thead>
        <tbody>
          <tr><td>I</td><td>0</td><td>129.40260</td></tr>
          <tr><td>II</td><td>9</td><td>73.76554</td></tr>
          <tr><td>III</td><td>99</td><td>52.71252</td></tr>
        </tbody>
      </table>
      <p>Calculate the pseudo-$R^2$ for Model II.</p>
    `,
    options: { A: "0.27", B: "0.43", C: "0.57", D: "0.73", E: "0.89" },
    answer: "D",
    explanation: "$R^2_{\\text{pseudo}} = \\frac{129.40260 - 73.76554}{129.40260 - 52.71252} = 0.7255 \\approx 0.73$."
  },
  {
    id: 9, topic: "2.4", difficulty: 3.3,
    stem: `
      <p>Salary ($y$) vs. experience ($x_1$) for men ($x_2=1$) and women ($x_2=0$), $n = 11$:</p>
      <ul>
        <li>Full model $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\beta_3 x_1 x_2 + \\varepsilon$: $\\text{SSE} = 12.8156$.</li>
        <li>Reduced model $y = \\beta_0^* + \\beta_1^* x_1 + \\varepsilon^*$: $\\text{SSE} = 27.7281$.</li>
      </ul>
      <p>Determine the $F$ ratio to test whether the linear relationship is identical for men and women.</p>
    `,
    options: { A: "0.6", B: "2.0", C: "3.5", D: "4.1", E: "6.2" },
    answer: "D",
    explanation: "$F = \\frac{(27.7281 - 12.8156)/2}{12.8156 / (11 - 4)} = 4.07 \\approx 4.1$."
  },
  {
    id: 10, topic: "6.1", difficulty: 6.2,
    stem: `
      <p>Sarah applies PCA to a data set with 4 variables and estimates the first 4 principal components:</p>
      <ol type="I">
        <li>The loadings are unique.</li>
        <li>For a given principal component, the sum of the squares of the loadings across the four variables is one.</li>
        <li>Together, the four principal components explain 100% of the variance.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: "Loadings are unique only up to a sign flip (I is false). II and III are true."
  },
  {
    id: 11, topic: "5.3", difficulty: 6.3,
    stem: `<p>Which of the following describes a benefit of boosting?</p>`,
    options: {
      A: "There are no concerns of overfitting.",
      B: "Cross-validation is not necessary to get reliable results.",
      C: "The prediction is obtained through fitting successive trees.",
      D: "The result can be easily illustrated by a single tree diagram.",
      E: "Only a subset of all features are used to construct each tree, resulting in decorrelated trees."
    },
    answer: "C",
    explanation: "Boosting fits successive trees sequentially to residuals, learning slowly."
  },
  {
    id: 12, topic: "5.1", difficulty: 2.6,
    stem: `
      <p>Determine which of the following statements about tree pruning is/are true.</p>
      <ol type="I">
        <li>Overfitting is likely an issue in an unpruned decision tree created using recursive binary splitting.</li>
        <li>A pruned tree likely has a lower bias compared to an unpruned tree.</li>
        <li>In cost complexity pruning, if $\\alpha = 0$, the algorithm results in the largest decision tree.</li>
      </ol>
    `,
    options: { A: "I and II only", B: "I and III only", C: "II and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "I and III are true; pruning increases bias while reducing variance (II is false)."
  },
  {
    id: 13, topic: "3.2", difficulty: 4.2,
    stem: `
      <p>A logistic regression model predicts heart disease:</p>
      <table class="q-table">
        <thead><tr><th>Parameter</th><th>$\\hat{\\beta}$</th></tr></thead>
        <tbody>
          <tr><td>Intercept</td><td>-1.5911</td></tr>
          <tr><td>Chol</td><td>0.0019</td></tr>
          <tr><td>Age</td><td>0.0464</td></tr>
          <tr><td>ChestPain: Non-typical</td><td>-1.9730</td></tr>
          <tr><td>Thal: Reversible</td><td>0.5993</td></tr>
        </tbody>
      </table>
      <p>Calculate the probability of heart disease for age 55, cholesterol 250, non-typical chest pain, and reversible thallium result.</p>
    `,
    options: { A: "6%", B: "9%", C: "36%", D: "52%", E: "100%" },
    answer: "D",
    explanation: "$\\eta = -1.5911 + 0.0019(250) + 0.0464(55) - 1.9730 + 0.5993 = 0.0622 \\implies p = 51.55\\% \\approx 52\\%$."
  },
  {
    id: 14, topic: "2.1", difficulty: 3.4,
    stem: `
      <p>Given $\\bar{x} = 27.5,\\; \\bar{y} = 3.0,\\; s_x^2 = 87.5,\\; s_y^2 = 3.5,\\; \\text{cov}_{xy} = 17.0$. Calculate $R^2$.</p>
    `,
    options: { A: "0.1", B: "0.2", C: "0.3", D: "0.7", E: "0.9" },
    answer: "E",
    explanation: "$R^2 = \\frac{17.0^2}{87.5 \\times 3.5} = 0.9437 \\approx 0.9$."
  },
  {
    id: 15, topic: "4.2", difficulty: 1.8,
    stem: `
      <p>Annual sales: 2013: 400, 2014: 375, 2015: 410, 2016: 420, 2017: 410, 2018: 525. Calculate the sample lag 2 autocorrelation.</p>
    `,
    options: {
      A: "Less than 0.00",
      B: "At least 0.00, but less than 0.05",
      C: "At least 0.05, but less than 0.10",
      D: "At least 0.10, but less than 0.15",
      E: "At least 0.15"
    },
    answer: "B",
    explanation: "$r_2 = 0.0205$, which is between $0.00$ and $0.05$."
  },
  {
    id: 16, topic: "1.1", difficulty: 3.2,
    stem: `<p>Angela uses a clustering method to group shoppers based on their shopping habits so similar advertisements can be targeted to similar patterns. Which best describes the type of problem Angela is solving?</p>`,
    options: { A: "Regression", B: "Classification", C: "Supervised", D: "Unsupervised", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: "Clustering without a response variable is unsupervised learning."
  },
  {
    id: 17, topic: "6.1", difficulty: 3.0,
    stem: `
      <p>PCA on three centered variables: PC1 loadings for $X_1, X_2$ are $0.350, 0.880$ ($X_3$ negative). PC2 loadings for $X_2, X_3$ are $0.270, 0.944$.</p>
      <p>Calculate the second PC score for $X_1 = -1.0,\\; X_2 = 1.8,\\; X_3 = 0.6$.</p>
    `,
    options: { A: "0.68", B: "0.86", C: "1.04", D: "1.24", E: "1.74" },
    answer: "B",
    explanation: "$\\phi_{12} = +0.1896$ by orthogonality with PC1. Score $= 0.1896(-1.0) + 0.270(1.8) + 0.944(0.6) = 0.863 \\approx 0.86$."
  },
  {
    id: 18, topic: "2.2", difficulty: 2.6,
    stem: `
      <p>For $Y = \\beta_0 + \\beta_1 x + \\varepsilon$ ($n=20$): $\\hat{\\beta}_1 = -1.104,\\; \\sum(x_i-\\bar{x})^2 = 10,668,\\; \\sum e_i^2 = 7,832$. Determine the shortest 95% confidence interval for $\\beta_1$.</p>
    `,
    options: { A: "$(-2.1, -0.1)$", B: "$(-1.9, -0.3)$", C: "$(-1.7, -0.5)$", D: "$(-1.5, -0.7)$", E: "$(-1.3, -0.9)$" },
    answer: "D",
    explanation: "$\\text{SE}(\\hat{\\beta}_1) = 0.202$, $t_{0.025, 18} = 2.101 \\implies (-1.53, -0.68) \\approx (-1.5, -0.7)$."
  },
  {
    id: 19, topic: "1.1", difficulty: 2.1,
    stem: `
      <p>Cubic spline flexibility chart (number of knots on x-axis): W is U-shaped, X decreases steadily, Y increases steadily, Z decreases gently.</p>
      <p>Determine which set of statistics best describes each line.</p>
    `,
    options: {
      A: "W is Test MSE ; X is Variance ; Y is Squared Bias ; Z is Train MSE",
      B: "W is Variance ; X is Squared Bias ; Y is Test MSE ; Z is Train MSE",
      C: "W is Train MSE ; X is Test MSE ; Y is Variance ; Z is Squared Bias",
      D: "W is Test MSE ; X is Train MSE ; Y is Variance ; Z is Squared Bias"
    },
    answer: "D",
    explanation: "Test MSE (W) is U-shaped, Train MSE (X) decreases, Variance (Y) increases, Squared Bias (Z) decreases."
  },
  {
    id: 20, topic: "2.3", difficulty: 4.1,
    stem: `
      <p>Rainfall regression (Temp $60..85$, Wind $5..20$, Weekend $\\in\\{0,1\\}$): Intercept $= 14.542$, Temp $= -0.187$, Wind $= 0.390$, Weekend $= -7.775$, Temp × Weekend $= 0.082$.</p>
      <ol type="I">
        <li>A higher temperature always leads to a lower predicted rainfall after fixing the other predictors.</li>
        <li>A weekend always has a lower predicted rainfall than a weekday after fixing the wind speed.</li>
        <li>A weekend always has a lower predicted rainfall than a weekday after fixing the other predictors.</li>
      </ol>
      <p>Determine which statements are true.</p>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "I and III are true."
  },
  {
    id: 21, topic: "2.4", difficulty: 2.9,
    stem: `<p>In a 2-predictor OLS regression, $x_1$ has $p=0.0399 < 0.05$ while the overall $F$-test has $p=0.1138 > 0.05$. Determine the best explanation.</p>`,
    options: {
      A: "One of the p-values is incorrect.",
      B: "The 5% significance level is too low.",
      C: "Those two p-values do not have conflicting conclusions. The two conclusions are based on two different sets of hypotheses.",
      D: "Both x1 and x2 are statistically significant at 5%.",
      E: "Either x1 or x2 is not statistically significant at 5%."
    },
    answer: "C",
    explanation: "The $t$-test and overall $F$-test test different null hypotheses."
  },
  {
    id: 22, topic: "1.1", difficulty: 5.8,
    stem: `<p>Which of the following situations demonstrates the use of modeling for inference?</p>`,
    options: {
      A: "Identifying individuals who will respond positively to a marketing campaign.",
      B: "Finding out if a house is undervalued or overvalued.",
      C: "Estimating the salary of a football player.",
      D: "Predicting the yield of corn crops.",
      E: "Researchers in a clinical trial use statistical learning to identify the largest risk factor for heart diseases."
    },
    answer: "E",
    explanation: "Identifying risk factors (understanding predictor-response relationships) is inference."
  },
  {
    id: 23, topic: "5.2", difficulty: 2.8,
    stem: `
      <p>Nested classification trees: Model I (2 leaves, 47/200 train err, 71/100 test acc), Model II (7 leaves, 30/200 train err, 77/100 test acc), Model III (17 leaves, 18/200 train err, 74/100 test acc).</p>
      <p>Determine which statement best describes the result.</p>
    `,
    options: {
      A: "Model I is less flexible than Model II.",
      B: "Model II is the most flexible model.",
      C: "Model II is the best decision tree because it has the highest test error.",
      D: "Model III is the best decision tree because it has the lowest training error.",
      E: "None of the statements above are true."
    },
    answer: "A",
    explanation: "Model I has fewer terminal nodes (2 vs 7), so it is less flexible than Model II."
  },
  {
    id: 24, topic: "2.7", difficulty: 5.8,
    stem: `<p>Determine which one of the following statements about ridge regression is false.</p>`,
    options: {
      A: "As $\\lambda \\to \\infty$, the coefficients tend to zero.",
      B: "Minimizes $\\text{RSS} + \\lambda \\sum_{j=1}^p \\beta_j^2$.",
      C: "Ridge regression coefficients are not scale equivariant.",
      D: "The shrinkage penalty is applied to all coefficient estimates except for the intercept.",
      E: "Ridge regression shrinks the coefficient estimates, which has the benefit of reducing the bias."
    },
    answer: "E",
    explanation: "Shrinkage reduces variance, not bias."
  },
  {
    id: 25, topic: "5.1", difficulty: 3.4,
    stem: `
      <p>Which of the following are parametric statistical learning tools?</p>
      <ol type="I"><li>Logistic Regression</li><li>Regression Tree</li><li>KNN</li></ol>
    `,
    options: { A: "I only", B: "I and II only", C: "II and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "Only Logistic Regression is parametric."
  },
  {
    id: 26, topic: "3.2", difficulty: 0.6,
    stem: `<p>A simple linear model for probability produces predictions outside $[0, 1]$. What is the most appropriate way to address this?</p>`,
    options: {
      A: "Limit the data to observations expected to be in [0,1].",
      B: "Clip predictions below 0 to 0 and above 1 to 1.",
      C: "Use a logit function to transform the linear model into only predicting values between 0 and 1.",
      D: "Use the Poisson canonical link.",
      E: "None of the above."
    },
    answer: "C",
    explanation: "The logit link maps $\\mathbb{R} \\to (0, 1)$."
  },
  {
    id: 27, topic: "4.1", difficulty: 4.4,
    stem: `
      <p>For a stationary time series $\\{y_t\\}$ ($t \\ne s$):</p>
      <ol type="I">
        <li>$E(y_{t+4}) = E(y_{s+5})$</li>
        <li>$\\text{Cov}(y_t, y_{t+3}) = \\text{Cov}(y_{s+3}, y_s)$</li>
        <li>$\\text{Var}(y_t) = \\text{Var}(y_{s+2})$</li>
      </ol>
      <p>Determine which equations are true.</p>
    `,
    options: { A: "I and II only", B: "I and III only", C: "II and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: "All three follow from weak stationarity."
  },
  {
    id: 28, topic: "4.3", difficulty: 3.1,
    stem: `
      <p>Moving average smoothing with length $k$:</p>
      <ol type="I">
        <li>$k = 1$ results in no smoothing.</li>
        <li>It is risky to choose a small value for $k$ due to oversmoothing.</li>
        <li>When used for forecasting, it is called a globally constant mean model.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "Only I is true."
  },
  {
    id: 29, topic: "5.1", difficulty: 1.9,
    stem: `
      <p>Jenny's 15 observations: $X \\in \\{2,3,9,10,18,41,53,56,59,63,67,71,73,75,79\\}$, $Y \\in \\{5,11,38,39,44,59,63,66,71,90,96,104,119,143,145\\}$. OLS gives $a$ at $X=50$; regression tree ($X<66$ vs $X\\ge 66$) gives $b$ at $X=50$. Calculate $|a - b|$.</p>
    `,
    options: { A: "31", B: "39", C: "42", D: "49", E: "79" },
    answer: "A",
    explanation: "$a \\approx 79.4$, $b = 48.6$, $|a-b| \\approx 31$."
  },
  {
    id: 30, topic: "2.4", difficulty: 4.7,
    stem: `
      <p>Executive compensation regression ($\\alpha = 0.10$): INTERCEPT ($p<0.001$), AGEMINUS35 ($p<0.001$), GENDER ($p=0.676$), LARGECITY ($p=0.217$), MBA ($p<0.001$), YEARSEXP ($p<0.001$). Which variable(s) should be removed first?</p>
    `,
    options: { A: "(INTERCEPT)", B: "AGEMINUS35, MBA, and YEARSEXP", C: "GENDER", D: "GENDER and LARGECITY", E: "YEARSEXP" },
    answer: "C",
    explanation: "Backward elimination removes the single variable with the largest $p$-value above $0.10$, which is GENDER ($0.676$)."
  },
  {
    id: 31, topic: "2.6", difficulty: 2.9,
    stem: `
      <p>Model 1 (mean 5-fold CV MSE $= 34,195.8$) vs Model 2 (mean 5-fold CV MSE $= 34,388.2$). Using the superior model (Model 1: Intercept $212$, RC $0.03$, Roof $0.15$, Precip $120$, RC×Roof $0.0010$), predict loss for RC $= 500$, Roof $= 2,000$, Precip $= 0.89$, Baths $= 3$.</p>
    `,
    options: {
      A: "Less than 1,000",
      B: "At least 1,000, but less than 1,500",
      C: "At least 1,500, but less than 2,000",
      D: "At least 2,000, but less than 2,500",
      E: "At least 2,500"
    },
    answer: "C",
    explanation: "Model 1 predicts $212 + 0.03(500) + 0.15(2000) + 120(0.89) + 0.0010(500)(2000) = 1,633.8$."
  },
  {
    id: 32, topic: "4.3", difficulty: 2.6,
    stem: `
      <p>Simple moving average ($k$) vs exponential smoothing ($w$):</p>
      <ol type="I">
        <li>Larger $k$ gives a smoother series.</li>
        <li>$w = a^2$ is smoother than $w = a$ ($a \\ne 0, 1$).</li>
        <li>$k = 1$ and $w = 0$ give the same smoothed series.</li>
      </ol>
    `,
    options: { A: "I and II only", B: "I and III only", C: "II and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "I and III are true."
  },
  {
    id: 33, topic: "2.1", difficulty: 4.1,
    stem: `<p>Simple linear regression with $y_i = i$ for $i=1\\dots 5$ and residual standard error $s = 1$. Calculate $R^2$.</p>`,
    options: { A: "0.1", B: "0.3", C: "0.5", D: "0.6", E: "0.7" },
    answer: "E",
    explanation: "$\\text{SST} = 10$, $\\text{SSE} = (5-2)(1^2) = 3$, $R^2 = 1 - 3/10 = 0.7$."
  },
  {
    id: 34, topic: "5.3", difficulty: 3.3,
    stem: `
      <p>Random forest with $p$ features and $m$ features per split:</p>
      <ol type="I">
        <li>When $m = p$, random forest and bagging are the same.</li>
        <li>$(p-m)/p$ is the probability a split will not consider the strongest predictor.</li>
        <li>Typical choice of $m$ is $p/2$.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "I and II are true; typical $m$ is $\\sqrt{p}$ or $p/3$."
  },
  {
    id: 35, topic: "5.3", difficulty: 5.5,
    stem: `
      <p>Tree-based methods:</p>
      <ol type="I">
        <li>The main difference between bagging and random forests is $m$ at each split.</li>
        <li>Single decision trees generally have higher variance than random forests.</li>
        <li>Random forests improve over bagging because trees are less correlated.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: "All three statements are true."
  }
];
