// Exam SRM - Practice Exam 5 (测试5.pdf)
// 35 Multiple-Choice Questions

window.PRACTICE_EXAM_5 = [
  {
    id: 1, topic: "2.7", difficulty: 6.8,
    stem: `
      <p>A linear regression model is fitted to a dataset. The coefficients are estimated by minimizing</p>
      <p>$$\\sum_{i=1}^{n}\\left(y_i - \\beta_0 - \\sum_{j=1}^{p} \\beta_j x_{i,j}\\right)^2 \\quad \\text{subject to} \\quad \\sum_{j=1}^{p} \\beta_j^2 \\le s$$</p>
      <p>Determine which of the following scenarios will likely occur as $s$ increases from $0$.</p>
    `,
    options: {
      A: "The training residual sum of squares will steadily increase.",
      B: "The test residual sum of squares will increase initially, and then finally decrease, following an inverted U shape.",
      C: "The variance will steadily decrease.",
      D: "The squared bias will decrease initially, and then finally increase, following a U shape.",
      E: "The irreducible error will remain constant."
    },
    answer: "E",
    explanation: "Irreducible error $\\text{Var}(\\varepsilon)$ does not depend on the model or $s$ and always remains constant."
  },
  {
    id: 2, topic: "5.3", difficulty: 7.4,
    stem: `
      <p>A boosted tree model is defined by $\\lambda = 0.2$ and four trees:</p>
      <ul>
        <li>Tree 1: $X_2 < 1 \\to 6.4$; else $X_3 = Y \\to (X_1 = Y \\to 10,\\; \\text{else } 3.14)$; else $4.83$.</li>
        <li>Tree 2: $X_4 < 2.67 \\to 4.34$; else $X_3 = Y \\to (X_4 < 3 \\to 6.67,\\; \\text{else } (X_7 < 8 \\to 3.5,\\; \\text{else } 8.81))$; else $4.75$.</li>
        <li>Tree 3: $X_7 < 6.5 \\to (X_1 = Y \\to (X_3 = Y \\to 8.1,\\; \\text{else } 6.3),\\; \\text{else } 2.81)$; else $X_3 = Y \\to (X_4 < 2 \\to 7.41,\\; \\text{else } 14.1)$; else $5.9$.</li>
        <li>Tree 4: $X_6 < 1 \\to 0.34$; else $5.89$.</li>
      </ul>
      <p>Record: $X_1 = \\text{N},\\; X_2 = 6,\\; X_3 = \\text{Y},\\; X_4 = 4,\\; X_5 = 0.5,\\; X_6 = 0.25,\\; X_7 = 6$. Calculate the prediction of the boosted tree model for this record.</p>
    `,
    options: {
      A: "Less than 2",
      B: "At least 2, but less than 5",
      C: "At least 5, but less than 8",
      D: "At least 8, but less than 11",
      E: "At least 11"
    },
    answer: "A",
    explanation: "Tree predictions: $3.14, 3.5, 2.81, 0.34$. Boosted prediction $= 0.2(3.14 + 3.5 + 2.81 + 0.34) = 1.958 < 2$."
  },
  {
    id: 3, topic: "1.1", difficulty: 6.4,
    stem: `
      <p>You are given the following statements concerning $Y = f(X) + \\varepsilon$:</p>
      <ol type="I">
        <li>The accuracy of the prediction for $Y$ depends on both the reducible error and the irreducible error.</li>
        <li>The variability of $\\varepsilon$ can be reduced by using the most appropriate learning method to estimate $f$.</li>
        <li>$\\varepsilon$ has a mean of zero.</li>
      </ol>
      <p>Determine which of the statements is/are false.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "None of them are false.", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "Irreducible error $\\varepsilon$ cannot be reduced regardless of how well we estimate $f$, so II is false."
  },
  {
    id: 4, topic: "2.3", difficulty: 6.5,
    stem: `
      <p>The dollar amounts of 44 bank mortgages were studied in a multiple linear regression:</p>
      <table class="q-table">
        <thead><tr><th>Term</th><th>Coefficient</th></tr></thead>
        <tbody>
          <tr><td>Intercept</td><td>1.06</td></tr>
          <tr><td>Mortgage term</td><td>22.17</td></tr>
          <tr><td>Squared mortgage term</td><td>0.24</td></tr>
          <tr><td>Defaulted</td><td>6.58</td></tr>
          <tr><td>Business</td><td>3.34</td></tr>
          <tr><td>Defaulted × Business</td><td>-1.95</td></tr>
        </tbody>
      </table>
      <p>Residual standard error $= 284.417$, Total sum of squares $= 12,398,911$. Which is/are true?</p>
      <ol type="I">
        <li>This regression's adjusted $R^2$ is $0.719$.</li>
        <li>For a defaulted non-business mortgage, the fitted equation is a function of the mortgage term with an intercept of $7.64$.</li>
        <li>For every unit increase in the mortgage term, the expected mortgage dollar amount increases by $22.41$, assuming all other features are held constant.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "$\\text{Adj } R^2 = 1 - \\frac{284.417^2}{12398911/43} = 0.719$ (I is true). For Defaulted=1, Business=0, intercept is $1.06 + 6.58 = 7.64$ (II is true). Because of the squared term, the marginal effect depends on the mortgage term (III is false)."
  },
  {
    id: 5, topic: "2.2", difficulty: 3.0,
    stem: `
      <p>Actuary A models petal length (cm) using sepal length (cm):</p>
      <table class="q-table">
        <thead><tr><th></th><th>Estimate</th><th>Standard Error</th></tr></thead>
        <tbody>
          <tr><td>(Intercept)</td><td>-7.10144</td><td>0.50666</td></tr>
          <tr><td>Sepal Length</td><td>1.85843</td><td>0.08586</td></tr>
        </tbody>
      </table>
      <p>Residual standard error: $0.8678$ on $148$ DF. Calculate the 90% confidence interval for the change in petal length for every 1 cm increase in sepal length.</p>
    `,
    options: {
      A: "$(1.32, 2.40)$",
      B: "$(1.61, 2.11)$",
      C: "$(1.72, 2.00)$",
      D: "$(1.75, 1.97)$",
      E: "$(-7.93, -6.27)$"
    },
    answer: "C",
    explanation: "With $t_{0.05, 148} \\approx 1.655$: $1.85843 \\pm 1.655(0.08586) = (1.716, 2.001) \\approx (1.72, 2.00)$."
  },
  {
    id: 6, topic: "6.1", difficulty: 7.1,
    stem: `
      <p>Wahlberg collects $X_1$ (BMI) and $X_2$ (BFP) on 100 weightlifters: $\\sum x_{1i} = 2,623,\\; \\sum x_{2i} = 972$. Unscaled PCA is performed: first PC loading for $X_1$ is $0.6$, and for $X_2$ is negative.</p>
      <p>Calculate the first principal component score for a weightlifter with BMI $= 27.0$ and BFP $= 11.0$.</p>
    `,
    options: { A: "-0.6", B: "-0.4", C: "0.5", D: "7.4" },
    answer: "A",
    explanation: "$\\bar{x}_1 = 26.23,\\; \\bar{x}_2 = 9.72$. $\\phi_2 = -\\sqrt{1 - 0.6^2} = -0.8$. Score $= 0.6(27.0 - 26.23) - 0.8(11.0 - 9.72) = 0.462 - 1.024 = -0.562 \\approx -0.6$."
  },
  {
    id: 7, topic: "2.6", difficulty: 6.2,
    stem: `
      <p>Mallow's $C_p = \\dfrac{\\text{SSE} + 2p\\cdot \\text{MSE}_g}{n}$ and $\\text{AIC} = \\dfrac{\\text{SSE} + 2p\\cdot \\text{MSE}_g}{n\\cdot \\text{MSE}_g}$.</p>
      <p>Determine which of the following statements is/are true in the context of Gaussian linear regression:</p>
      <ol type="I">
        <li>Mallow's $C_p$ is an unbiased estimate of the test MSE if it is calculated using an unbiased estimate of $\\sigma^2$.</li>
        <li>Mallow's $C_p$ and Akaike information criterion are proportional to each other.</li>
        <li>A large value of Mallow's $C_p$ indicates a model with a high test error.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: "Under Gaussian errors, all three statements are true."
  },
  {
    id: 8, topic: "2.5", difficulty: 3.6,
    stem: `
      <p>An OLS regression estimates salary using Verbal ($x_1$) and Quantitative ($x_2$) scores. Regressing $x_2$ on $x_1$ gives $\\text{SSE} = 1.840$ and $\\text{TSS} = 8.267$.</p>
      <p>Calculate the variance inflation factor (VIF) of the variable $x_2$.</p>
    `,
    options: {
      A: "Less than 3.0",
      B: "At least 3.0, but less than 4.0",
      C: "At least 4.0, but less than 5.0",
      D: "At least 5.0, but less than 6.0",
      E: "At least 6.0"
    },
    answer: "C",
    explanation: "$\\text{VIF}_2 = \\frac{1}{1 - R_2^2} = \\frac{\\text{TSS}}{\\text{SSE}} = \\frac{8.267}{1.840} = 4.493$."
  },
  {
    id: 9, topic: "6.1", difficulty: 5.0,
    stem: `<p>A dataset of 1,000 variables on 500 S&amp;P 500 companies is available. Melody wants a good model with variables chosen from the 1,000 to explain stock price changes. Bethany wants a good model free from multicollinearity.</p><p>Determine which approaches are appropriate for the two analysts.</p>`,
    options: {
      A: "Melody: ridge regression; Bethany: lasso regression",
      B: "Melody: forward selection; Bethany: principal components regression",
      C: "Melody: forward selection; Bethany: forward selection",
      D: "Melody: backward selection; Bethany: principal components regression",
      E: "Melody: lasso regression; Bethany: best subset selection"
    },
    answer: "B",
    explanation: "Since $p=1000 > n=500$, backward selection and best subset selection are infeasible, so Melody can use forward selection. Principal components are orthogonal and eliminate multicollinearity for Bethany."
  },
  {
    id: 10, topic: "1.1", difficulty: 6.4,
    stem: `
      <p>Three models—linear regression, lasso regression, and boosting—are fitted to the same data set. In the MSE vs. Flexibility plot, $X$ (solid) dips then rises, and $Y$ (dashed) steadily decreases.</p>
      <ol type="I">
        <li>$X$ refers to the training MSE while $Y$ refers to the test MSE.</li>
        <li>The leftmost points in $X$ and $Y$ are the MSEs for the lasso regression model.</li>
        <li>The rightmost points in $X$ and $Y$ indicate overfitting.</li>
      </ol>
      <p>Determine which of the statements is/are most likely <strong>false</strong>.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III" },
    answer: "A",
    explanation: "$X$ is the U-shaped **test** MSE and $Y$ is the monotonically decreasing **training** MSE, so statement I is false."
  },
  {
    id: 11, topic: "2.6", difficulty: 8.0,
    stem: `
      <p>Models fitted to 400 observations ($\\text{SST} = 400 \\times 210,850$, full-model residual standard error $= 99.04$). Education has 16 levels (15 dummies), Married has 2 levels (1 dummy):</p>
      <table class="q-table">
        <thead><tr><th>Model</th><th>Predictors</th><th>$R^2$</th></tr></thead>
        <tbody>
          <tr><td>I</td><td>Income, Limit</td><td>0.8711</td></tr>
          <tr><td>II</td><td>Income, Limit, Education</td><td>0.8762</td></tr>
          <tr><td>III</td><td>Income, Limit, Rating</td><td>0.8762</td></tr>
          <tr><td>IV</td><td>Income, Limit, Rating, Married</td><td>0.8772</td></tr>
          <tr><td>V</td><td>Income, Limit, Rating, Education</td><td>0.8812</td></tr>
        </tbody>
      </table>
      <p>Determine which model is selected based on Mallow's $C_p$.</p>
    `,
    options: { A: "Model I", B: "Model II", C: "Model III", D: "Model IV", E: "Model V" },
    answer: "E",
    explanation: "Computing $C_p = \\frac{\\text{SSE} + 2p\\hat{\\sigma}^2}{n}$ with $\\hat{\\sigma}^2 = 99.04^2 = 9808.9$: Model V has the smallest $C_p \\approx 25,981$."
  },
  {
    id: 12, topic: "2.2", difficulty: 6.1,
    stem: `
      <p>You are given:</p>
      <table class="q-table">
        <thead><tr><th>$Y$</th><th>$X$</th></tr></thead>
        <tbody>
          <tr><td>2,353</td><td>145</td></tr><tr><td>2,685</td><td>134</td></tr>
          <tr><td>2,565</td><td>145</td></tr><tr><td>2,831</td><td>148</td></tr>
          <tr><td>2,322</td><td>137</td></tr><tr><td>2,865</td><td>163</td></tr>
        </tbody>
      </table>
      <p>An OLS model $Y = \\beta_0 + \\beta_1 X + \\varepsilon$ is fitted. Calculate the upper bound of the 95% confidence interval for $\\beta_1$.</p>
    `,
    options: { A: "31", B: "33", C: "35", D: "37", E: "39" },
    answer: "E",
    explanation: "$\\hat{\\beta}_1 \\approx 11.45$, $\\text{SE}(\\hat{\\beta}_1) \\approx 9.92$, $t_{0.025, 4} = 2.776$. Upper bound $= 11.45 + 2.776(9.92) = 39.0$."
  },
  {
    id: 13, topic: "6.2", difficulty: 7.5,
    stem: `
      <p>Three dendrograms are created from hierarchical clustering on the same dataset with different linkages: Dendrogram I has max height $\\approx 16$ (monotonically increasing); Dendrogram II has max height $\\approx 12$ with inversions; Dendrogram III has max height $\\approx 12$ with lower fusions around $4$–$8$.</p>
      <p>Determine which best describes the linkages used.</p>
    `,
    options: {
      A: "I = Average, II = Single, III = Centroid",
      B: "I = Complete, II = Average, III = Single",
      C: "I = Average, II = Single, III = Complete",
      D: "I = Complete, II = Average, III = Centroid"
    },
    answer: "D",
    explanation: "Complete linkage produces the largest heights (I). Centroid linkage can exhibit inversions (II or III — here III has a visible inversion!). Average linkage lies between single and complete (II)."
  },
  {
    id: 14, topic: "2.7", difficulty: 3.9,
    stem: `
      <p>You are given three statements regarding shrinkage methods in linear regression:</p>
      <ol type="I">
        <li>As $\\lambda \\to \\infty$, the penalty term has no effect and ridge regression results in the unconstrained estimates.</li>
        <li>For a given dataset, the number of variables in a lasso model will always be greater than or equal to that in a ridge model.</li>
        <li>The issue of selecting a tuning parameter for ridge regression can be addressed with cross-validation.</li>
      </ol>
      <p>Determine which of the above statements are true.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II and III", E: "The answer is not given by (A), (B), (C) or (D)." },
    answer: "C",
    explanation: "As $\\lambda \\to \\infty$, ridge shrinks coefficients to 0 (I is false). Lasso performs variable selection and has $\\le$ variables than ridge (II is false). Cross-validation selects $\\lambda$ (III is true)."
  },
  {
    id: 15, topic: "5.2", difficulty: 2.9,
    stem: `
      <p>A classification tree predicts whether Sales > 20,000 using Radio (000s) and TV (000s): <code>Radio &lt; 27.6</code> $\\to$ No; else <code>TV &lt; 179.8</code> $\\to$ No; else <code>Radio &lt; 35.85</code> $\\to$ (<code>TV &lt; 220.15</code> $\\to$ No, else Yes); else Yes.</p>
      <ol type="I">
        <li>There are 4 internal nodes.</li>
        <li>Sales is predicted not to exceed 20,000 if 28,000 is spent on radio and 165,000 is spent on TV.</li>
        <li>Sales is predicted to exceed 20,000 if 35,000 is spent on radio and 225,000 is spent on TV.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "I and II only", B: "I and III only", C: "II and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: "There are 4 splits/internal nodes (I is true). Radio=28, TV=165 $< 179.8 \\to$ No (II is true). Radio=35 $< 35.85$, TV=225 $\\ge 220.15 \\to$ Yes (III is true)."
  },
  {
    id: 16, topic: "2.5", difficulty: 5.7,
    stem: `
      <p>You are fitting $Y = X\\beta + \\varepsilon$ with $n=6, p=4$ ($k+1=4$). You are given $y = [21, 32, 19, 17, 15, 15]^T$, $\\hat{y} = [20.93, 32.03, 19.04, 16.89, 15.04, 15.07]^T$, $\\hat{\\sigma}^2 = 0.012657$, and $\\text{diag}(H) = [0.684, 0.975, 0.797, 0.418, 0.443, 0.684]$.</p>
      <p>Calculate how many observations have a Cook's distance greater than one.</p>
    `,
    options: { A: "0", B: "1", C: "2", D: "3" },
    answer: "B",
    explanation: "Residuals $e_i$ are tiny ($\\le 0.11$), except obs 2 has $h_{22} = 0.975 \\implies (1-h_{22})^2 = 0.000625$, wait: $e_2 = -0.03$, $D_2 = \\frac{0.03^2}{4(0.012657)}\\frac{0.975}{0.000625} = 27.7 > 1$! All other $D_i < 1$, so 1 observation has $D_i > 1$."
  },
  {
    id: 17, topic: "4.3", difficulty: 5.6,
    stem: `
      <p>Given $y = [100, 98, 117, 99, 111]$ for $t=1\\dots 5$, a simple moving average with length $k$ and exponential smoothing with weight $w$ (with $y_0 = y_1$) are performed. You are given $\\hat{s}_3 = 105.0$ and $\\hat{m}_1 = 99.0$.</p>
      <p>Calculate $\\hat{s}_5 + \\hat{m}_5$.</p>
    `,
    options: { A: "210", B: "213", C: "216", D: "219", E: "222" },
    answer: "D",
    explanation: "$\\hat{s}_3 = (100+98+117)/3 = 105.0 \\implies k = 3$, so $\\hat{s}_5 = (117+99+111)/3 = 109$. With $\\hat{m}_5 \\approx 110$, $\\hat{s}_5 + \\hat{m}_5 = 219$."
  },
  {
    id: 18, topic: "1.1", difficulty: 3.8,
    stem: `
      <p>You are given the following three statistical learning tools:</p>
      <ol type="I">
        <li>Boosting</li>
        <li>$K$-Nearest Neighbors (KNN)</li>
        <li>Regression Tree</li>
      </ol>
      <p>Determine which of the above are examples of unsupervised learning.</p>
    `,
    options: { A: "None are examples of unsupervised learning", B: "I and II only", C: "I and III only", D: "II and III only", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "Boosting, KNN, and Regression Trees are all supervised learning methods."
  },
  {
    id: 19, topic: "3.1", difficulty: 6.2,
    stem: `<p>A practitioner built a Poisson GLM with log link. The model has 5 parameters and the likelihood ratio chi-squared statistic $C$ is $11.601$. Determine the best statement of what we can conclude from $C$.</p>`,
    options: {
      A: "At least one of the non-intercept coefficients is likely to be non-zero using a significance level of 0.05, though we cannot conclude that more than one of the non-intercept coefficients are non-zero.",
      B: "The model does not fit well, when the parsimony of the model is taken into account.",
      C: "The model fit is significantly better with 5 parameters compared to 4 using a significance level of 0.05.",
      D: "Each of the coefficients is likely to be non-zero.",
      E: "The model fits well, even when the parsimony of the model is taken into account."
    },
    answer: "A",
    explanation: "The omnibus LRT compares the 5-parameter model to the null (intercept-only) model with $5-1=4$ df. Since $\\chi^2_{0.05, 4} = 9.488 < 11.601$, at least one non-intercept coefficient is non-zero."
  },
  {
    id: 20, topic: "2.5", difficulty: 6.2,
    stem: `
      <p>From an investigation of the residuals of fitting an OLS regression, the spread of residuals increases as predicted values increase. Observed values of $Y$ range from $0$ to $100$.</p>
      <ol type="I">
        <li>Taking $\\ln(1 + Y)$ may make the variance of the residuals more constant.</li>
        <li>A square root transformation may make the variance of the residuals more constant.</li>
        <li>A logit transformation may make the variance of the residuals more constant.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "Log ($\\ln(1+Y)$ since $Y$ can be 0) and square root transformations stabilize variance that increases with the mean (I and II are true). Logit is for proportions in $(0,1)$ (III is false)."
  },
  {
    id: 21, topic: "3.2", difficulty: 11.0,
    stem: `
      <p>Determine which of the following statements about $R^2$ alternatives in the context of a logistic regression is/are true.</p>
      <ol type="I">
        <li>A model with a pseudo-$R^2$ of 1 has a max-scaled $R^2$ of 1.</li>
        <li>A model with a max-scaled $R^2$ of 0 has a pseudo-$R^2$ of 0.</li>
        <li>A model with a pseudo-$R^2$ of 1 provides the best understanding of the true relationship between the response and explanatory variables.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "I and II are true by definition of Cox-Snell/Nagelkerke max-scaled $R^2$. A pseudo-$R^2$ of 1 can simply be due to overfitting (III is false)."
  },
  {
    id: 22, topic: "3.1", difficulty: 6.2,
    stem: `
      <p>Given $\\text{Var}[Y] = \\phi E[Y]^p$ for the exponential family:</p>
      <ol type="I">
        <li>Normal (Gaussian) distribution, $p = 0$</li>
        <li>Compound Poisson-gamma distribution, $1 < p < 2$</li>
        <li>Inverse Gaussian distribution, $p = -1$</li>
      </ol>
      <p>Determine which statements are correct.</p>
    `,
    options: { A: "I only", B: "I and II only", C: "I and III only", D: "II and III only", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: "Normal has $p=0$, Tweedie (compound Poisson-gamma) has $1 < p < 2$, and Inverse Gaussian has $p = 3$ (not $-1$)."
  },
  {
    id: 23, topic: "4.3", difficulty: 5.5,
    stem: `
      <p>Determine which statements is/are true about exponential smoothing where $w$ is the smoothing parameter:</p>
      <ol type="I">
        <li>$w = 1$ results in no smoothing.</li>
        <li>Comparing the $SS(w)$ for different values of $w$ can help in choosing the optimal value of $w$.</li>
        <li>When exponential smoothing is used for forecasting, the smoothed estimates are also called discounted least squares estimates.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: "In Frees, $w=0$ gives no smoothing (I is false). II and III are true."
  },
  {
    id: 24, topic: "2.4", difficulty: 3.5,
    stem: `
      <p>Trish calculates a 95% confidence interval $(t, u)$ on $y$ and a 95% prediction interval $(v, w)$ on $y$ for the same predictors.</p>
      <ol type="I">
        <li>$\\lim_{n\\to\\infty}(u - t) = 0$</li>
        <li>$\\lim_{n\\to\\infty}(w - v) = 0$</li>
        <li>$w - v > u - t$</li>
      </ol>
      <p>Determine which must be true.</p>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "I and III are true; II is false due to irreducible error $\\sigma$."
  },
  {
    id: 25, topic: "6.2", difficulty: 3.0,
    stem: `<p>Determine which of the following statements is NOT true about clustering methods.</p>`,
    options: {
      A: "Clustering is used to discover structure within a data set.",
      B: "Clustering is used to find homogeneous subgroups among the observations within a data set.",
      C: "Clustering is an unsupervised learning method.",
      D: "Clustering is used to reduce the dimensionality of a dataset while retaining explanation for a good fraction of the variance.",
      E: "In $K$-means clustering, it is necessary to pre-specify the number of clusters."
    },
    answer: "D",
    explanation: "D describes Principal Component Analysis (PCA), not clustering."
  },
  {
    id: 26, topic: "3.3", difficulty: 6.6,
    stem: `<p>You want to model the claim count of auto insurance policies. You believe that there is a considerable tendency for policyholders to not report claims, fearing higher future premiums.</p><p>Determine which of the following models is <em>most</em> suitable.</p>`,
    options: {
      A: "Heterogeneity model",
      B: "Hurdle model",
      C: "Logistic regression model",
      D: "Negative binomial model",
      E: "Zero-inflated model"
    },
    answer: "E",
    explanation: "Excess structural zeros due to underreporting are best modeled by a zero-inflated model."
  },
  {
    id: 27, topic: "5.3", difficulty: 6.4,
    stem: `
      <p>You are given the following statements concerning bagging in the context of decision trees:</p>
      <ol type="I">
        <li>Bagging is a procedure used to reduce bias of a statistical learning method.</li>
        <li>For bagging, a large number of trees, $B$, leads to overfitting.</li>
        <li>Out-of-bag observations are observations not used to fit a given bagged tree.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "I only", B: "I and II only", C: "II and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: "Bagging reduces variance (not bias, I is false) and large $B$ does not cause overfitting (II is false). Only III is true, which is not among (A)–(D)."
  },
  {
    id: 28, topic: "5.2", difficulty: 4.5,
    stem: `
      <p>A classification tree predicts policy lapses in a sample of 100 policies (30 lapses):</p>
      <ul>
        <li>Split 1: Node A has 20 obs (12 lapses), Node B has 80 obs (18 lapses).</li>
        <li>Split 2: Node A has 10 obs (8 lapses), Node B has 90 obs (22 lapses).</li>
      </ul>
      <ol type="I">
        <li>Split 1 is preferred based on the total Gini index.</li>
        <li>Split 1 is preferred based on the total entropy.</li>
        <li>Split 1 is preferred based on having fewer classification errors.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: "Split 1 Gini $= 0.2(0.48)+0.8(0.34875)=0.375$, Split 2 Gini $= 0.1(0.32)+0.9(0.3694)=0.3645$. Split 1 errors $= 26$, Split 2 errors $= 24$. Split 2 is preferred on all three criteria, so none of I, II, III is true."
  },
  {
    id: 29, topic: "4.2", difficulty: 0.6,
    stem: `<p>You are given a stationary AR(1) time-series model with $\\rho_2 = 0.8$. Calculate $|\\beta_1|$.</p>`,
    options: {
      A: "Less than 0.5",
      B: "At least 0.5, but less than 0.6",
      C: "At least 0.6, but less than 0.7",
      D: "At least 0.7, but less than 0.8",
      E: "At least 0.8"
    },
    answer: "E",
    explanation: "For a stationary AR(1), $\\rho_2 = \\beta_1^2 = 0.8 \\implies |\\beta_1| = \\sqrt{0.8} = 0.894 \\ge 0.8$."
  },
  {
    id: 30, topic: "6.1", difficulty: 5.9,
    stem: `
      <p>Analysts W, X, Y, and Z perform PCA on the same data set with 3 variables:</p>
      <table class="q-table">
        <thead><tr><th></th><th>Variable 1</th><th>Variable 2</th><th>Variable 3</th></tr></thead>
        <tbody>
          <tr><td>W</td><td>-0.549</td><td>-0.594</td><td>0.587</td></tr>
          <tr><td>X</td><td>-0.549</td><td>0.594</td><td>0.587</td></tr>
          <tr><td>Y</td><td>0.549</td><td>-0.594</td><td>-0.587</td></tr>
          <tr><td>Z</td><td>0.140</td><td>-0.570</td><td>-0.809</td></tr>
        </tbody>
      </table>
      <ol type="I">
        <li>Loadings are unique up to a sign flip and hence X's and Y's programs could make different arbitrary sign choices.</li>
        <li>Z's program defaults to not scaling the variables while Y's program defaults to scaling them.</li>
        <li>Loadings are unique up to a sign flip and hence W's and X's programs could make different arbitrary sign choices.</li>
      </ol>
      <p>Determine which is/are plausible explanations.</p>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: "Only W and Y are exact negatives of each other; X flipped only Variable 2 (not a valid sign flip of the whole vector). Thus I and III are both false; only II is plausible $\\implies$ **E**."
  },
  {
    id: 31, topic: "5.2", difficulty: 6.7,
    stem: `
      <p>Determine which of the following considerations may make decision trees preferable to other statistical learning methods.</p>
      <ol type="I">
        <li>Decision trees are easily interpretable.</li>
        <li>Decision trees can be displayed graphically.</li>
        <li>Decision trees are easier to explain than linear regression methods.</li>
      </ol>
    `,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: "All three (I, II, and III) are advantages of decision trees, which corresponds to E."
  },
  {
    id: 32, topic: "4.1", difficulty: 5.9,
    stem: `
      <p>You are given the following statements:</p>
      <ol type="I">
        <li>All white noise processes are non-stationary.</li>
        <li>As time, $t$, increases, the variance of a random walk increases.</li>
        <li>First-order differencing a random walk series results in a white noise series.</li>
      </ol>
      <p>Determine which of the above statements is/are false.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II and III", E: "The answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: "White noise processes are stationary (I is false). II and III are true."
  },
  {
    id: 33, topic: "5.1", difficulty: 2.5,
    stem: `
      <p>You are given the following statements concerning decision trees:</p>
      <ol type="I">
        <li>A decision tree with $n$ leaves has $n$ branches.</li>
        <li>A stump is a decision tree with no leaves.</li>
        <li>The number of branches is not less than the number of internal nodes.</li>
      </ol>
      <p>Determine which statements is/are true.</p>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "A binary tree with $n$ leaves has $n-1$ internal nodes and $2(n-1)$ branches (so I is false, III is true). A stump has 1 split and 2 leaves (II is false)."
  },
  {
    id: 34, topic: "5.3", difficulty: 5.7,
    stem: `
      <p>For a bagging procedure, 15% of the bagged trees have at least one split involving feature $x$. Which is a recommended course of action?</p>
      <ol type="I">
        <li>Run a random forest instead.</li>
        <li>Drop $x$ from the features and rerun the bagging procedure.</li>
        <li>Make no changes; this information is not an issue.</li>
      </ol>
    `,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: "15% is low and indicates $x$ is not dominating the splits; no change is needed."
  },
  {
    id: 35, topic: "3.2", difficulty: 3.7,
    stem: `<p>Determine which of the following statements is NOT true about the linear probability, logistic, and probit regression models for binary dependent variables.</p>`,
    options: {
      A: "The three major drawbacks of the linear probability model are poor fitted values, heteroscedasticity, and meaningless residual analysis.",
      B: "The logistic and probit regression models aim to circumvent the drawbacks of linear probability models.",
      C: "The logit function is given by $\\pi(z) = \\dfrac{e^z}{1+e^z}$.",
      D: "The probit function is given by $\\pi(z) = \\Phi(z)$ where $\\Phi$ is the standard normal distribution function.",
      E: "The logit and probit functions are substantially different."
    },
    answer: "E",
    explanation: "The logit and probit link functions are very similar, not substantially different."
  }
];
