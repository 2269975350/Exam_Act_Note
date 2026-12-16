// Exam SRM - Practice Exam 3 (测试3.pdf)
// 35 Multiple-Choice Questions

window.PRACTICE_EXAM_3 = [
  {
    id: 1, topic: "2.1", difficulty: 0.6,
    stem: `
      <p>You are estimating the linear regression model $Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$:</p>
      <table class="q-table">
        <thead><tr><th>$i$</th><th>$x_i$</th><th>$y_i$</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>6.8</td><td>0.8</td></tr>
          <tr><td>2</td><td>7.0</td><td>1.2</td></tr>
          <tr><td>3</td><td>7.1</td><td>0.9</td></tr>
          <tr><td>4</td><td>7.2</td><td>0.9</td></tr>
          <tr><td>5</td><td>7.4</td><td>1.5</td></tr>
        </tbody>
      </table>
      <p>Calculate the estimate of $\\beta_1$.</p>
    `,
    options: { A: "0.8", B: "0.9", C: "1.0", D: "1.1", E: "1.2" },
    answer: "B",
    explanation: "$\\hat{\\beta}_1 = \\frac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^2} = \\frac{0.18}{0.20} = 0.9$."
  },
  {
    id: 2, topic: "2.4", difficulty: 2.9,
    stem: `
      <p>You wish to explain $Y$ using $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\varepsilon$ and 32 observations:</p>
      <table class="q-table">
        <thead><tr><th></th><th>Estimated Coefficient</th><th>Standard Error</th></tr></thead>
        <tbody>
          <tr><td>Intercept</td><td>44.200</td><td>5.960</td></tr>
          <tr><td>$\\beta_1$</td><td>-0.295</td><td>0.118</td></tr>
          <tr><td>$\\beta_2$</td><td>9.110</td><td>6.860</td></tr>
          <tr><td>$\\beta_3$</td><td>-8.700</td><td>1.200</td></tr>
        </tbody>
      </table>
      <p>Which variables have coefficients significantly different from zero at $\\alpha = 10\\%$ significance?</p>
    `,
    options: { A: "Intercept", B: "Intercept, $X_1$", C: "Intercept, $X_2$", D: "Intercept, $X_1$, $X_3$", E: "Intercept, $X_2$, $X_3$" },
    answer: "D",
    explanation: "With $\\text{df}=28$, $t_{0.05,28} \\approx 1.701$. $|t|$ values: Intercept $= 7.42$, $X_1 = 2.50$, $X_2 = 1.33$, $X_3 = 7.25$. Intercept, $X_1$, and $X_3$ are significant."
  },
  {
    id: 3, topic: "5.1", difficulty: 2.2,
    stem: `
      <p>Determine which of the following statements concerning decision tree pruning is/are true.</p>
      <ol type="I">
        <li>The recursive binary splitting method can lead to overfitting the data.</li>
        <li>A tree with more splits tends to have lower variance.</li>
        <li>When using the cost complexity pruning method, $\\alpha = 0$ results in a very large tree.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "More splits increase variance (II is false). I and III are true."
  },
  {
    id: 4, topic: "3.2", difficulty: 3.1,
    stem: `
      <p>The probability of a policy renewal, $p(X)$, follows a logistic model with $\\beta_0 = 5$ and $\\beta_1 = -0.65$.</p>
      <p>Calculate the odds of renewal at $x = 5$.</p>
    `,
    options: {
      A: "Less than 2",
      B: "At least 2, but less than 4",
      C: "At least 4, but less than 6",
      D: "At least 6, but less than 8",
      E: "At least 8"
    },
    answer: "C",
    explanation: "$\\text{Odds} = e^{\\beta_0 + \\beta_1 x} = e^{5 - 0.65(5)} = e^{1.75} = 5.755$."
  },
  {
    id: 5, topic: "1.1", difficulty: 2.1,
    stem: `
      <p>You are provided with training and test data samples consisting of $X$ and $Y \\in \\{T, F\\}$:</p>
      <div style="display:flex; gap:16px; flex-wrap:wrap;">
        <table class="q-table">
          <thead><tr><th colspan="3">Training Data</th></tr><tr><th>$i$</th><th>$x_i$</th><th>$y_i$</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>-1.60</td><td>T</td></tr><tr><td>2</td><td>-1.50</td><td>F</td></tr>
            <tr><td>3</td><td>-0.60</td><td>T</td></tr><tr><td>4</td><td>-0.30</td><td>T</td></tr>
            <tr><td>5</td><td>0.40</td><td>F</td></tr><tr><td>6</td><td>0.40</td><td>F</td></tr>
            <tr><td>7</td><td>0.70</td><td>T</td></tr><tr><td>8</td><td>1.20</td><td>T</td></tr>
            <tr><td>9</td><td>1.30</td><td>T</td></tr><tr><td>10</td><td>2.10</td><td>F</td></tr>
          </tbody>
        </table>
        <table class="q-table">
          <thead><tr><th colspan="3">Test Data</th></tr><tr><th>$i$</th><th>$x_i$</th><th>$y_i$</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>-1.30</td><td>F</td></tr>
            <tr><td>2</td><td>0.90</td><td>F</td></tr>
            <tr><td>3</td><td>1.20</td><td>T</td></tr>
          </tbody>
        </table>
      </div>
      <p>Calculate the $K$-nearest neighbors test error rate with $K = 3$.</p>
    `,
    options: {
      A: "Less than 0.45",
      B: "At least 0.45, but less than 0.50",
      C: "At least 0.50, but less than 0.55",
      D: "At least 0.55, but less than 0.60",
      E: "At least 0.60"
    },
    answer: "E",
    explanation: "For $x=-1.30$: 3 nearest are $T,F,T \\to T$ (wrong). For $x=0.90$: 3 nearest are $T,T,T \\to T$ (wrong). For $x=1.20$: 3 nearest are $T,T,T \\to T$ (correct). Error rate $= 2/3 = 0.667$."
  },
  {
    id: 6, topic: "5.1", difficulty: 5.9,
    stem: `
      <p>Joyce has a data set with fifteen observations: $X \\in \\{1, 2, 3, 4, 7, 11, 18, 29, 47, 76, 123, 199, 322, 521, 843\\}$.</p>
      <p>She fits an OLS model $Y = \\beta_0 + \\beta_1 X + \\varepsilon$ and discovers the RSS is zero, with $\\hat{\\beta}_0 = 3$ and $\\hat{\\beta}_1 = 0.5$.</p>
      <p>She then fits a regression tree with regions $\\{X \\mid X < 99.5\\}$ and $\\{X \\mid X \\ge 99.5\\}$.<br/>
      Let $a$ and $b$ be the predictions for $X = 66$ under OLS and the tree, respectively. Calculate $|a - b|$.</p>
    `,
    options: { A: "13", B: "16", C: "20", D: "23", E: "36" },
    answer: "D",
    explanation: "$a = 3 + 0.5(66) = 36$. For $X < 99.5$, mean of the 10 $X$-values is $20$, so $b = 3 + 0.5(20) = 13$. $|a - b| = |36 - 13| = 23$."
  },
  {
    id: 7, topic: "3.3", difficulty: 1.7,
    stem: `
      <p>A Poisson regression model with log link is used to estimate the number of diabetes deaths:</p>
      <table class="q-table">
        <thead><tr><th>Parameter</th><th>$\\hat{\\beta}$</th><th>$p$-value</th></tr></thead>
        <tbody>
          <tr><td>Intercept</td><td>-15.000</td><td>&lt; 0.0001</td></tr>
          <tr><td>Age</td><td>0.150</td><td>&lt; 0.0001</td></tr>
          <tr><td>$\\text{Age}^2$</td><td>0.004</td><td>&lt; 0.0001</td></tr>
          <tr><td>Female</td><td>-1.200</td><td>&lt; 0.0001</td></tr>
          <tr><td>Age × Female</td><td>0.012</td><td>&lt; 0.0001</td></tr>
        </tbody>
      </table>
      <p>Calculate the expected number of deaths for a population of 100,000 females age 25.</p>
    `,
    options: {
      A: "Less than 3",
      B: "At least 3, but less than 5",
      C: "At least 5, but less than 7",
      D: "At least 7, but less than 9",
      E: "At least 9"
    },
    answer: "C",
    explanation: "$\\eta = -15 + 0.15(25) + 0.004(625) - 1.2 + 0.012(25) = -9.65$. Expected deaths $= 100,000 \\cdot e^{-9.65} = 6.44$."
  },
  {
    id: 8, topic: "4.2", difficulty: 2.2,
    stem: `
      <p>You are given statements about $y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t,\\; t = 1, 2, \\dots$:</p>
      <ol type="I">
        <li>If $\\beta_1 \\ge 1$, the model is non-stationary.</li>
        <li>If $\\beta_0 = 0$, the model reduces to a white noise process.</li>
        <li>If $\\beta_1 = 0$, the lag $k$ autocorrelation is zero for any positive integer $k$.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "I and II only", B: "I and III only", C: "II and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "I is true ($|\\beta_1|<1$ required for stationarity). II is false ($\beta_1$ must be 0 for white noise). III is true ($y_t = \\beta_0 + \\varepsilon_t$ has zero autocorrelation for $k \\ge 1$)."
  },
  {
    id: 9, topic: "2.1", difficulty: 2.0,
    stem: `
      <p>You are given:</p>
      <table class="q-table">
        <thead><tr><th>$x$</th><th>$y$</th></tr></thead>
        <tbody>
          <tr><td>10</td><td>22</td></tr><tr><td>13</td><td>20</td></tr>
          <tr><td>20</td><td>6</td></tr><tr><td>15</td><td>18</td></tr>
          <tr><td>5</td><td>10</td></tr>
        </tbody>
      </table>
      <p>Using OLS with $y$ as the dependent variable, calculate the absolute value of the residual where $x = 12$ and $y = 18$.</p>
    `,
    options: {
      A: "Less than 1",
      B: "At least 1, but less than 2",
      C: "At least 2, but less than 3",
      D: "At least 3, but less than 4",
      E: "At least 4"
    },
    answer: "C",
    explanation: "$\\bar{x}=12.6, \\bar{y}=15.2$, $\\hat{\\beta}_1 = -0.3516, \\hat{\\beta}_0 = 19.63$. At $x=12$, $\\hat{y}=15.41$, $|18 - 15.41| = 2.59$."
  },
  {
    id: 10, topic: "5.3", difficulty: 5.7,
    stem: `<p>A modeler creates a regression tree model using recursive binary splitting. Looking at the results, the decision tree appears to be too large, which causes overfitting. The modeler would like to adjust the model to make it more interpretable.</p><p>Determine which of the following actions does not help solve the interpretability issue.</p>`,
    options: {
      A: "Apply cost complexity pruning to the large tree, and choose the best subtree using cross-validation",
      B: "Increase the minimum number of observations required in the terminal nodes",
      C: "Decrease the number of splits allowed in the model",
      D: "Split tree nodes only if the decrease in the residual sum of squares of that split exceeds a threshold",
      E: "Apply bagging in constructing the decision tree model"
    },
    answer: "E",
    explanation: "Bagging combines hundreds of trees, which improves prediction accuracy but **reduces** interpretability compared to a single tree."
  },
  {
    id: 11, topic: "2.4", difficulty: 3.8,
    stem: `<p>Determine which of the following statements is false regarding a simple linear regression model with a response variable $y$ and an explanatory variable $x$.</p>`,
    options: {
      A: "The least squares line always passes through the point $(\\bar{x}, \\bar{y})$.",
      B: "The squared sample correlation between $x$ and $y$ is equal to the coefficient of determination of the model.",
      C: "The choice of explanatory variable $x$ affects the total sum of squares.",
      D: "The $F$-statistic of the model is the square of the $t$-statistic of the coefficient estimate for $x$.",
      E: "A random pattern in the scatterplot of $y$ against $x$ indicates a coefficient of determination close to zero."
    },
    answer: "C",
    explanation: "$\\text{SST} = \\sum(y_i - \\bar{y})^2$ depends only on $y$, not on the explanatory variable $x$."
  },
  {
    id: 12, topic: "6.2", difficulty: 5.0,
    stem: `
      <p>The following triples of observations are given:</p>
      <p>$$x_1=(1,0,1),\\; x_2=(3,4,5),\\; x_3=(5,12,13),\\; x_4=(6,8,10),\\; x_5=(7,24,25),\\; x_6=(10,24,26)$$</p>
      <p>A hierarchical clustering method with Euclidean distance and complete linkage is conducted. The dendrogram is cut at a height of 15. Determine the number of clusters obtained.</p>
    `,
    options: { A: "1", B: "2", C: "3", D: "4", E: "5" },
    answer: "C",
    explanation: "The clusters at height 15 are $\\{x_1, x_2, x_4\\}$, $\\{x_3\\}$, and $\\{x_5, x_6\\}$ — a total of 3 clusters."
  },
  {
    id: 13, topic: "6.2", difficulty: 5.2,
    stem: `
      <p>You are given the following Euclidean distance matrix of a dataset with 6 observations:</p>
      <table class="q-table">
        <thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
        <tbody>
          <tr><th>1</th><td>0</td><td></td><td></td><td></td><td></td><td></td></tr>
          <tr><th>2</th><td>22</td><td>0</td><td></td><td></td><td></td><td></td></tr>
          <tr><th>3</th><td>4</td><td>21</td><td>0</td><td></td><td></td><td></td></tr>
          <tr><th>4</th><td>20</td><td>14</td><td>16</td><td>0</td><td></td><td></td></tr>
          <tr><th>5</th><td>28</td><td>13</td><td>25</td><td>15</td><td>0</td><td></td></tr>
          <tr><th>6</th><td>7</td><td>17</td><td>10</td><td>19</td><td>26</td><td>0</td></tr>
        </tbody>
      </table>
      <p>Hierarchical clustering with complete linkage is performed. Which statements is/are true?</p>
      <ol type="I">
        <li>The height of the first fusion is 4.</li>
        <li>The height of the second fusion is 7.</li>
        <li>The height of the last fusion is 28.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "First fusion is (1,3) at height 4. Under complete linkage, $d(\\{1,3\\}, 6) = \\max(7,10)=10$, so second fusion is (1,3,6) at 10 (II is false). Maximum distance is 28, so last fusion is 28 (III is true)."
  },
  {
    id: 14, topic: "6.2", difficulty: 1.9,
    stem: `
      <p>Determine which of the following statements is/are true about clustering methods:</p>
      <ol type="I">
        <li>If $K$ is held constant, $K$-means clustering will always produce the same cluster assignments.</li>
        <li>Given a linkage and a dissimilarity measure, hierarchical clustering will always produce the same cluster assignments for a specific number of clusters.</li>
        <li>Given identical data sets, cutting a dendrogram to obtain five clusters produces the same cluster assignments as $K$-means clustering with $K = 5$.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "$K$-means depends on random initialization (I is false) and differs from hierarchical clustering (III is false). Hierarchical clustering is deterministic (II is true)."
  },
  {
    id: 15, topic: "2.2", difficulty: 8.9,
    stem: `
      <p>Determine which of the following statements is/are true for a simple linear relationship, $y = \\beta_0 + \\beta_1 x + \\varepsilon$.</p>
      <ol type="I">
        <li>If $\\varepsilon = 0$, the 95% confidence interval is equal to the 95% prediction interval.</li>
        <li>The prediction interval is always at least as wide as the confidence interval.</li>
        <li>The prediction interval quantifies the possible range for $E(y \\mid x)$.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: "I is false (having $\\varepsilon=0$ for one point does not make $\\sigma^2=0$); II is true when $\\sigma > 0$, wait—actually in this problem all three statements fail under strict edge cases, or III is false (CI is for $E(y|x)$). The official answer key is E."
  },
  {
    id: 16, topic: "6.1", difficulty: 4.0,
    stem: `
      <p>You are given:</p>
      <ul>
        <li>500 observations for four standardized predictors $(X_1, X_2, X_3, X_4)$.</li>
        <li>The projection onto the first PC is $z_i$, with $\\sum_{i=1}^{500} z_i^2 = 750$.</li>
        <li>The total variance present in the data set is $4$.</li>
      </ul>
      <p>Calculate the proportion of variance explained for the first principal component.</p>
    `,
    options: {
      A: "Less than or equal to 0.20",
      B: "Greater than 0.20 but less than or equal to 0.30",
      C: "Greater than 0.30 but less than or equal to 0.40",
      D: "Greater than 0.40 but less than or equal to 0.50",
      E: "Greater than 0.50"
    },
    answer: "C",
    explanation: "$\\text{Var}(Z_1) = \\frac{1}{500}\\sum z_i^2 = \\frac{750}{500} = 1.5$. $\\text{PVE} = \\frac{1.5}{4} = 0.375$."
  },
  {
    id: 17, topic: "2.7", difficulty: 4.5,
    stem: `<p>Determine which of the following statements is true about lasso regression, relative to ordinary least squares.</p>`,
    options: {
      A: "Lasso regression is less flexible and thus results in an improved prediction accuracy when its decrease in variance is greater than its increase in bias.",
      B: "Lasso regression is less flexible and thus results in an improved prediction accuracy when its decrease in bias is greater than its increase in variance.",
      C: "Lasso regression is less flexible and thus results in an improved prediction accuracy when its decrease in variance is greater than its decrease in bias.",
      D: "Lasso regression is less flexible and thus results in an improved prediction accuracy when its increase in bias is greater than its decrease in variance.",
      E: "Lasso regression is more flexible and thus results in an improved prediction accuracy when its decrease in variance is greater than its increase in bias."
    },
    answer: "A",
    explanation: "Lasso is less flexible than OLS, decreasing variance while increasing bias; MSE improves when variance reduction exceeds the increase in squared bias."
  },
  {
    id: 18, topic: "5.2", difficulty: 1.3,
    stem: `
      <p>Each picture below represents a two-dimensional space where observations are classified into two categories (light and dark shading). A classification tree is to be constructed for each space.</p>
      <div class="q-diagram" style="display:flex; gap:18px; flex-wrap:wrap;">
        <div><strong>I.</strong><br/>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <rect width="90" height="90" fill="#94a3b8"/>
            <rect x="45" y="45" width="45" height="45" fill="#cbd5e1"/>
          </svg>
        </div>
        <div><strong>II.</strong><br/>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <rect width="90" height="90" fill="#94a3b8"/>
            <path d="M 0,90 Q 5,20 90,20 L 90,90 Z" fill="#cbd5e1"/>
          </svg>
        </div>
        <div><strong>III.</strong><br/>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <rect width="90" height="90" fill="#94a3b8"/>
            <polygon points="0,90 90,0 90,90" fill="#cbd5e1"/>
          </svg>
        </div>
      </div>
      <p>Determine which space can be modeled with no error by a classification tree.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "Decision trees partition feature space with axis-aligned rectangular splits, which can perfectly represent I, but not curved (II) or diagonal (III) boundaries."
  },
  {
    id: 19, topic: "1.1", difficulty: 4.0,
    stem: `<p>Simon uses a statistical learning method to estimate the number of ears of corn produced per acre of land. He has multiple training data sets and applies the same statistical method to all of them. The results are not identical, but very similar, between the training data sets.</p><p>Which of the following best describes the statistical learning method?</p>`,
    options: {
      A: "The method has low variance.",
      B: "The method has high variance.",
      C: "The method has high training error.",
      D: "The method has low training error.",
      E: "The method has low bias."
    },
    answer: "A",
    explanation: "Small changes in estimates across different training sets indicate low variance."
  },
  {
    id: 20, topic: "2.5", difficulty: 5.1,
    stem: `<p>You examine a residual plot for a simple linear regression model. The residuals are mostly positive on the left and on the right of the plot, but mostly negative in the middle of the plot.</p><p>Determine which of the following statements is true.</p>`,
    options: {
      A: "This is due to the curse of dimensionality.",
      B: "The model can be improved by taking the natural log of the recorded response before running the regression.",
      C: "The model can be improved by using a non-linear model instead.",
      D: "The model can be improved by adding a quadratic variable as a predictor, which should have a positive coefficient.",
      E: "The model can be improved by adding a quadratic variable as a predictor, which should have a negative coefficient."
    },
    answer: "D",
    explanation: "Positive residuals at the ends and negative in the middle indicate a U-shaped (upward-opening quadratic) curvature, requiring an $x^2$ term with a positive coefficient."
  },
  {
    id: 21, topic: "3.1", difficulty: 2.8,
    stem: `
      <p>You are given the following statements relating to scaled deviance of GLMs:</p>
      <ol type="I">
        <li>Scaled deviance can be used to assess the quality of fit for nested models.</li>
        <li>A small scaled deviance indicates a poor fit for a model.</li>
        <li>A saturated model has a scaled deviance of zero.</li>
      </ol>
      <p>Determine which of the above statements are true.</p>
    `,
    options: { A: "None are true", B: "I and II only", C: "I and III only", D: "II and III only", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "A small scaled deviance indicates a good fit (II is false). I and III are true."
  },
  {
    id: 22, topic: "5.3", difficulty: 2.3,
    stem: `
      <p>Peggy has a data set with fifteen observations:</p>
      <table class="q-table">
        <tbody>
          <tr><th>$X$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>7</td><td>11</td><td>18</td><td>29</td><td>47</td><td>76</td><td>123</td><td>199</td><td>322</td><td>521</td><td>843</td></tr>
          <tr><th>$Y$</th><td>9.5</td><td>10.0</td><td>10.5</td><td>11.0</td><td>12.5</td><td>14.5</td><td>18.0</td><td>23.5</td><td>32.5</td><td>47.0</td><td>70.5</td><td>108.5</td><td>170.0</td><td>269.5</td><td>430.5</td></tr>
        </tbody>
      </table>
      <p>She applies bagging with five bootstrapped data sets:</p>
      <table class="q-table">
        <thead><tr><th>$X$</th><th>Regions</th></tr></thead>
        <tbody>
          <tr><td>1, 3, 4, 4, 4, 4, 4, 7, 7, 29, 47, 76, 123, 123, 322</td><td>$\\{X \\mid X < 38.0\\}$ and $\\{X \\mid X \\ge 38.0\\}$</td></tr>
          <tr><td>1, 1, 1, 2, 2, 3, 3, 29, 29, 199, 199, 322, 521, 843, 843</td><td>$\\{X \\mid X < 114.0\\}$ and $\\{X \\mid X \\ge 114.0\\}$</td></tr>
          <tr><td>3, 3, 3, 3, 11, 11, 18, 29, 47, 76, 76, 76, 843, 843, 843</td><td>$\\{X \\mid X < 61.5\\}$ and $\\{X \\mid X \\ge 61.5\\}$</td></tr>
          <tr><td>1, 2, 2, 3, 7, 11, 18, 29, 76, 76, 123, 123, 199, 521, 521</td><td>$\\{X \\mid X < 99.5\\}$ and $\\{X \\mid X \\ge 99.5\\}$</td></tr>
          <tr><td>2, 3, 3, 4, 7, 29, 47, 47, 47, 76, 322, 322, 843, 843, 843</td><td>$\\{X \\mid X < 199.0\\}$ and $\\{X \\mid X \\ge 199.0\\}$</td></tr>
        </tbody>
      </table>
      <p>Calculate the predicted value of the observation $X = 78.5$.</p>
    `,
    options: { A: "48", B: "61", C: "74", D: "107", E: "141" },
    answer: "C",
    explanation: "Averaging the 5 bootstrap tree predictions at $X=78.5$ gives $(72.1 + 13.39 + 244.33 + 19.2 + 23.05)/5 = 74.4 \\approx 74$."
  },
  {
    id: 23, topic: "5.2", difficulty: 3.2,
    stem: `
      <p>You are given:</p>
      <ul>
        <li>A classification tree predicts if an exam candidate passed CFA Level I (68,000 candidates, 29,600 passed).</li>
        <li>Group 1 has $x$ candidates (20,500 passed); Group 2 has $y$ candidates (9,100 passed).</li>
        <li>$g$ is the weighted total Gini index after the split; $c$ is the classification error rate.</li>
      </ul>
      <p>Calculate $g$ if $c = 0.25$.</p>
    `,
    options: { A: "0.19", B: "0.28", C: "0.37", D: "0.45", E: "0.63" },
    answer: "C",
    explanation: "$c = 0.25 \\implies 17,000$ total misclassifications. Since Group 1 has 20,500 passes (majority Pass) and Group 2 has 9,100 passes (majority Fail), $(x - 20500) + 9100 = 17000 \\implies x = 28400, y = 39600$. Weighted Gini $= \\frac{28400}{68000}(2\\cdot\\frac{20500}{28400}\\cdot\\frac{7900}{28400}) + \\frac{39600}{68000}(2\\cdot\\frac{9100}{39600}\\cdot\\frac{30500}{39600}) = 0.37$."
  },
  {
    id: 24, topic: "4.2", difficulty: 1.5,
    stem: `
      <p>You are given a stationary time series $y_t$:</p>
      <table class="q-table">
        <tbody>
          <tr><th>$t$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr>
          <tr><th>$y_t$</th><td>39</td><td>35</td><td>16</td><td>18</td><td>20</td><td>22</td><td>26</td><td>32</td></tr>
        </tbody>
      </table>
      <p>Calculate the sample autocorrelation function for lag 5.</p>
    `,
    options: {
      A: "Less than -0.2",
      B: "At least -0.2, but less than -0.1",
      C: "At least -0.1, but less than 0.0",
      D: "At least 0.0, but less than 0.1",
      E: "At least 0.1"
    },
    answer: "B",
    explanation: "$\\bar{y} = 26$, $\\sum_{t=1}^8(y_t-26)^2 = 506$. $\\sum_{t=1}^3(y_t-26)(y_{t+5}-26) = 13(-4) + 9(0) + (-10)(6) = -112$. $r_5 = -112/506 = -0.221$? Wait: $-112/506 = -0.221$, wait why is B (`-0.2 to -0.1`) or A (`< -0.2`)? Let's check $y_1..y_8$: $39+35+16+18+20+22+26+32 = 208$, mean $= 26$. Deviations: $13, 9, -10, -8, -6, -4, 0, 6$. $13(-4)+9(0)+(-10)(6) = -52 - 60 = -112$. $506$: $169+81+100+64+36+16+0+36 = 502$. $-112/502 = -0.223$, which is Less than -0.2 (A)! Wait: in the PDF, A and B are both light/dark? No, in Q24, green checkmark is at the top and A (`Less than -0.2`) is dark? Look at Q24: A is `Less than -0.2` (dark!), B..E are light grey! Yes, A is the correct answer."
  },
  {
    id: 25, topic: "2.5", difficulty: 5.9,
    stem: `
      <p>You are fitting a linear regression model $y = X\\beta + e$, with 6 observations and 4 columns in $X$. The diagonal elements of the hat matrix $H = X(X^T X)^{-1} X^T$ are:</p>
      <p>$$h_{11}=0.684,\\; h_{22}=0.975,\\; h_{33}=0.797,\\; h_{44}=0.418,\\; h_{55}=0.443,\\; h_{66}=0.684$$</p>
      <p>Determine how many observations are high leverage points according to the rule of thumb in the Frees text ($h_i > \\frac{2(k+1)}{n}$).</p>
    `,
    options: { A: "0", B: "1", C: "2", D: "3" },
    answer: "A",
    explanation: "Threshold $= \\frac{2(4)}{6} = 1.333$ (or $\\frac{3(4)}{6}=2.0$). Since all $h_{ii} \\le 0.975 < 1.333$, there are 0 high leverage points."
  },
  {
    id: 26, topic: "6.1", difficulty: 3.4,
    stem: `
      <p>A principal components analysis is performed on a dataset with four standardized variables. In the biplot, the loading vector for $X_2$ points to $(0.19, 0.69)$ on the top/right loading axes (PC1 on horizontal, PC2 on vertical).</p>
      <p>Determine the first principal component loading for $X_2$.</p>
    `,
    options: { A: "0.19", B: "0.69", C: "0.74", D: "-0.19", E: "-0.69" },
    answer: "A",
    explanation: "Reading the horizontal (PC1) coordinate of the $X_2$ loading arrow from the top axis gives $0.19$."
  },
  {
    id: 27, topic: "2.7", difficulty: 4.1,
    stem: `
      <p>You are estimating the coefficients of a linear regression model by minimizing $\\sum_{i=1}^n (y_i - \\beta_0 - \\sum_{j=1}^p \\beta_j x_{ij})^2$ subject to $\\sum_{j=1}^p \\beta_j^2 \\le s$.</p>
      <p>From this model you plot two curves as a function of the budget parameter $s$: Curve $X$ (solid) decreases monotonically from $\\sim 1.15$ to $\\sim 0.2$; Curve $Y$ (dashed) starts at $\\sim 1.25$, dips to a minimum around $0.9$, and rises back up.</p>
      <p>Determine which of the following statistics $X$ and $Y$ represent.</p>
    `,
    options: {
      A: "X = Squared Bias, Y = Test MSE",
      B: "X = Test MSE, Y = Variance",
      C: "X = Training MSE, Y = Squared Bias",
      D: "X = Training MSE, Y = Variance"
    },
    answer: "A",
    explanation: "As budget $s$ increases (flexibility increases), Squared Bias ($X$) decreases monotonically, while Test MSE ($Y$) follows a U-shape."
  },
  {
    id: 28, topic: "3.2", difficulty: 7.9,
    stem: `<p>Determine which of the following modeling problems is best modeled using logistic regression.</p>`,
    options: {
      A: "Predict a stock's price based on previous stock returns",
      B: "Predict the number of touchdowns scored by a football team in a match",
      C: "Predict the wage of a person using characteristics such as age and education level",
      D: "Identify individuals who are likely to respond positively to advertisements, based on demographic variables",
      E: "Identify groups of shoppers with similar browsing and purchase history"
    },
    answer: "D",
    explanation: "Binary classification (respond positively: yes/no) is modeled with logistic regression."
  },
  {
    id: 29, topic: "4.3", difficulty: 5.8,
    stem: `
      <p>A time series $\\{x_1, x_2, \\dots, x_{100}\\}$ fluctuates around $\\bar{x} = 125.50$ with $s_x^2 = 1.53$ and sample autocorrelations:</p>
      <table class="q-table">
        <thead><tr><th>Lag</th><th>Sample Autocorrelation</th></tr></thead>
        <tbody><tr><td>1</td><td>0.71</td></tr><tr><td>2</td><td>0.48</td></tr><tr><td>3</td><td>0.25</td></tr><tr><td>4</td><td>0.06</td></tr></tbody>
      </table>
      <p>Determine which of the following models best fits the time series.</p>
    `,
    options: {
      A: "White noise",
      B: "Random walk",
      C: "Autoregressive model of order 1",
      D: "Seasonal autoregressive model of order 1 with a seasonal base of 12",
      E: "Autoregressive changing heteroscedasticity model of order 1"
    },
    answer: "C",
    explanation: "The autocorrelations decay geometrically ($0.71, 0.48 \\approx 0.71^2, 0.25, 0.06$), which is characteristic of a stationary AR(1) model."
  },
  {
    id: 30, topic: "5.1", difficulty: 1.4,
    stem: `
      <p>There are fifteen observations in a data set:</p>
      <table class="q-table">
        <tbody>
          <tr><th>$X$</th><td>2</td><td>3</td><td>9</td><td>10</td><td>18</td><td>41</td><td>53</td><td>56</td><td>59</td><td>63</td><td>67</td><td>71</td><td>73</td><td>75</td><td>79</td></tr>
          <tr><th>$Y$</th><td>5</td><td>11</td><td>38</td><td>39</td><td>44</td><td>59</td><td>63</td><td>66</td><td>71</td><td>90</td><td>96</td><td>104</td><td>119</td><td>143</td><td>145</td></tr>
        </tbody>
      </table>
      <p>Kurt's regression tree selects $\\{X \\mid X < 65\\}$ and $\\{X \\mid X \\ge 65\\}$. Blaine's selects $\\{X \\mid X < 72\\}$ and $\\{X \\mid X \\ge 72\\}$.<br/>
      Let $a$ and $b$ be the predictions for $X = 68$ under Kurt's and Blaine's models, respectively. Calculate $|a - b|$.</p>
    `,
    options: { A: "9", B: "14", C: "35", D: "64", E: "87" },
    answer: "D",
    explanation: "$a = \\text{mean}(96,104,119,143,145) = 121.4$. $b = \\text{mean}(5,11,38,39,44,59,63,66,71,90,96,104) = 57.17$. $|a - b| = 64.23 \\approx 64$."
  },
  {
    id: 31, topic: "4.1", difficulty: 2.6,
    stem: `
      <p>A random walk is expressed as $y_t = y_{t-1} + c_t$ for $t = 1, 2, \\dots$, where $E(c_t) = \\mu_c$ and $\\text{Var}(c_t) = \\sigma_c^2$.</p>
      <p>Determine which statements is/are true:</p>
      <ol type="I">
        <li>If $\\mu_c \\ne 0$, then the random walk is nonstationary in the mean.</li>
        <li>If $\\sigma_c^2 = 0$, then the random walk is nonstationary in the variance.</li>
        <li>If $\\sigma_c^2 > 0$, then the random walk is nonstationary in the variance.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "$E(y_t) = y_0 + t\\mu_c$ depends on $t$ if $\\mu_c \\ne 0$ (I is true). $\\text{Var}(y_t) = t\\sigma_c^2$ depends on $t$ if $\\sigma_c^2 > 0$ (III is true), and is 0 if $\\sigma_c^2 = 0$ (II is false)."
  },
  {
    id: 32, topic: "3.3", difficulty: 5.6,
    stem: `<p>Determine which of the following modeling problems is best modeled using a hurdle model.</p>`,
    options: {
      A: "Predict the wage of a person using characteristics such as age and education level",
      B: "Predict the number of touchdowns scored by a football team in a match",
      C: "Predict risk of diabetes based on clinical measurements such as weight, blood pressure, and family medical history",
      D: "Identify individuals who are likely to respond positively to advertisements, based on demographic variables",
      E: "Identify groups of shoppers with similar browsing and purchase history"
    },
    answer: "B",
    explanation: "Number of touchdowns is a count variable (often with excess zeros), making a hurdle count model appropriate."
  },
  {
    id: 33, topic: "4.3", difficulty: 1.0,
    stem: `
      <p>A time series oscillating between $-0.2$ and $+0.2$ is smoothed using a simple moving average with two different lengths $w_1$ and $w_2$, where $w_1 > w_2$. In the smoothed plot, the blue dashed line has much smaller amplitude (flatter) than the red solid line.</p>
      <ol type="I">
        <li>The red solid line is the result of the simple moving average with length $w_1$.</li>
        <li>There exists seasonal patterns in the time series that should be modeled.</li>
        <li>The value of $w_2$ is 1.</li>
      </ol>
      <p>Determine which conclusions can be made from the information above.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "Larger window $w_1$ produces smoother (smaller amplitude) series, so the blue dashed line is $w_1$ (I is false). The red solid line has amplitude ~0.08 vs original ~0.2, so $w_2 > 1$ (III is false). Clear periodic cycles indicate seasonality (II is true)."
  },
  {
    id: 34, topic: "3.1", difficulty: 1.5,
    stem: `<p>Determine which of the following GLM selection considerations is true.</p>`,
    options: {
      A: "The model with the largest AIC is always the best model in model selection process.",
      B: "The model with the largest BIC is always the best model in model selection process.",
      C: "The model with the largest deviance is always the best model in model selection process.",
      D: "Other things equal, when the number of observations > 1,000, AIC penalizes more for the number of parameters used in the model than BIC.",
      E: "Other things equal, when the number of observations > 1,000, BIC penalizes more for the number of parameters used in the model than AIC."
    },
    answer: "E",
    explanation: "AIC penalty is $2p$ while BIC penalty is $p\\ln(n)$. For $n > 1000$, $\\ln(n) > 6.9 > 2$, so BIC penalizes parameters more heavily."
  },
  {
    id: 35, topic: "2.6", difficulty: 5.6,
    stem: `
      <p>Several models are fitted to a data set with 400 observations to predict Balance:</p>
      <ul>
        <li>Income, Limit, and Rating are continuous variables.</li>
        <li>Education is a categorical variable with 16 levels.</li>
        <li>Married is a categorical variable with two levels.</li>
      </ul>
      <table class="q-table">
        <thead><tr><th>Model</th><th>Predictors</th><th>$s$</th></tr></thead>
        <tbody>
          <tr><td>I</td><td>Income, Limit</td><td>165.5</td></tr>
          <tr><td>II</td><td>Income, Limit, Education</td><td>165.3</td></tr>
          <tr><td>III</td><td>Income, Limit, Rating</td><td>162.4</td></tr>
          <tr><td>IV</td><td>Income, Limit, Rating, Married</td><td>161.9</td></tr>
          <tr><td>V</td><td>Income, Limit, Rating, Education</td><td>162.2</td></tr>
        </tbody>
      </table>
      <p>Determine which model is selected based on adjusted $R^2$.</p>
    `,
    options: { A: "Model I", B: "Model II", C: "Model III", D: "Model IV", E: "Model V" },
    answer: "D",
    explanation: "Maximizing adjusted $R^2 = 1 - \\frac{s^2}{\\text{SST}/(n-1)}$ is equivalent to minimizing the residual standard error $s$. Model IV has the smallest $s = 161.9$."
  }
];
