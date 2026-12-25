// Exam SRM - ASM Practice Exam 3 (ASM Sample)
// 题目来源: ASM Sample/Practice Exam 03 (Questions + Solutions).pdf
// 35 道选择题，含题干、A-E 选项、官方答案与解析（ASM Exam SRM Study Manual 2022）。

window.PRACTICE_EXAM_ASM3 = [
  {
    id: 1, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.5,
    stem: `<p>A regression tree is built based on two predictors using cost complexity pruning. Cross-validation is used to select the best value of $\\alpha$.</p><p>For $\\alpha = 5$, the following tree is built based on the training data:</p><p><img src="images/asm3_q1_tree.png" class="q-img" alt="pruned regression tree" /></p><p>The test data is</p><table class="q-table"><thead><tr><th>$X_1$</th><th>$X_2$</th><th>$Y$</th></tr></thead><tbody><tr><td>70</td><td>45</td><td>4</td></tr><tr><td>110</td><td>50</td><td>10</td></tr><tr><td>160</td><td>70</td><td>11</td></tr><tr><td>180</td><td>40</td><td>13</td></tr></tbody></table><p>Calculate the mean squared prediction error on the test data.</p>`,
    options: { A: "4.5", B: "5.5", C: "6.5", D: "7.5", E: "8.5" },
    answer: "A",
    explanation: `The fitted values for the four points of test data are 5.5, 7.2, 12.0, and 10.4 respectively. MSE $= \\dfrac{(4-5.5)^2 + (10-7.2)^2 + (11-12.0)^2 + (13-10.4)^2}{4} = 4.4625$.`
  },
  {
    id: 2, topic: "6.1", modelCategory: "pca", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding principal components analysis is/are true.</p><ol type="I"><li>The first two principal components span the plane that is closest to the data.</li><li>The coordinates of the projected values of the data are the principal component scores.</li><li>Principal components are independent of the scale of the variables.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `I and II are true. III is false: principal components depend on the scale of the variables. (I and II only) is not listed.`
  },
  {
    id: 3, topic: "2.6", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>A Poisson regression model is used to model claim counts on auto insurance. Explanatory variables are the following categorical variables:</p><ul><li>USE (business, pleasure, farm)</li><li>AGE GROUP (under 25, 25–44, 45–64, 65 and over)</li><li>SEX (male, female)</li><li>MARITAL STATUS (single, married)</li></ul><p>The deviances of two regressions are as follows:</p><table class="q-table"><thead><tr><th>Model</th><th>Parameters</th><th>Deviance</th></tr></thead><tbody><tr><td>Model 1</td><td>USE + SEX + MARITAL STATUS</td><td>4865.0</td></tr><tr><td>Model 2</td><td>USE + AGE GROUP + SEX + MARITAL STATUS</td><td>4856.6</td></tr></tbody></table><p>The likelihood ratio test determines which model is preferred. Which of the following statements is true regarding Model 1?</p>`,
    options: {
      A: "Reject at 0.5% significance.",
      B: "Reject at 1% significance but not at 0.5% significance.",
      C: "Reject at 2.5% significance but not at 1% significance.",
      D: "Reject at 5% significance but not at 2.5% significance.",
      E: "Do not reject at 5% significance."
    },
    answer: "D",
    explanation: `AGE GROUP has 3 parameters. The likelihood ratio statistic is $4865.0 - 4856.6 = 8.4$ with 3 df; the 95th percentile is 7.815 and the 97.5th percentile is 9.348, so reject at 5% but not at 2.5%.`
  },
  {
    id: 4, topic: "2.6", modelCategory: "linear_model", difficulty: 3.0,
    stem: `<p>Which of the following statements are true regarding cross-validation?</p><ol type="I"><li>5-fold cross-validation has higher variance than 10-fold cross-validation.</li><li>5-fold cross-validation is more computationally efficient than 10-fold cross-validation.</li><li>LOOCV when used to validate polynomial regression is computationally efficient.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `I is false: with more repeated observations, 10-fold cross-validation generally has higher variance than 5-fold cross-validation. II is true: 5-fold requires 5 runs rather than 10. III is true: for polynomial or linear regression, LOOCV can be computed from a single expression. Hence (II and III only), which is not listed among A–D.`
  },
  {
    id: 5, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a linear regression model on 20 observations, you are given:</p><ul><li>The unbiased sample variance of the response variable is 88.</li><li>The deviance is 44.</li><li>There are 3 predictor variables and an intercept.</li></ul><p>Calculate adjusted $R^2$.</p>`,
    options: { A: "0.93", B: "0.94", C: "0.95", D: "0.96", E: "0.97" },
    answer: "E",
    explanation: `Adjusted $R^2 = 1 - \\dfrac{44/(20-4)}{88} = 0.96875 \\approx 0.97$.`
  },
  {
    id: 6, topic: "4.2", modelCategory: "time_series", difficulty: 3.0,
    stem: `<p>Determine which of the following statements are true with regard to AR(1) processes.</p><ol type="I"><li>A random walk is a special case of an AR(1) process.</li><li>White noise is a special case of an AR(1) process.</li><li>For stationary AR(1) processes, autocorrelation is a decreasing function of lag.</li><li>For stationary AR(1) processes, the variance of the terms equals the variance of the error.</li></ol>`,
    options: { A: "I, II, and III only", B: "I, II, and IV only", C: "I, III, and IV only", D: "II, III, and IV only", E: "I, II, III, and IV" },
    answer: "A",
    explanation: `A random walk is AR(1) with $\\phi_1 = 1$; white noise is AR(1) with $\\phi_1 = 0$. For stationary AR(1), autocorrelation is $\\phi_1^k$, decreasing in the lag, and the variance is $\\sigma_e^2/(1-\\phi_1^2)$, which equals the error variance only when $\\phi_1 = 0$.`
  },
  {
    id: 7, topic: "3.3", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>For an inverse Gaussian regression with $\\text{Var}(Y) = \\text{E}[Y]^3/5$, you are given that $y_1 = 68.5$ and $\\hat{y}_1 = 57.3$.</p><p>Calculate the Pearson chi-square residual.</p>`,
    options: { A: "Less than 0.05", B: "At least 0.05, but less than 0.06", C: "At least 0.06, but less than 0.07", D: "At least 0.07, but less than 0.08", E: "At least 0.08" },
    answer: "B",
    explanation: `The Pearson chi-square residual is $\\dfrac{y_i - \\hat\\mu_i}{\\sqrt{\\hat\\mu_i^3/5}} = \\dfrac{68.5 - 57.3}{\\sqrt{57.3^3/5}} = 0.0577$.`
  },
  {
    id: 8, topic: "2.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>Claim severity is modeled with a normal linear model. The current model does not have AGE as an explanatory variable. You are considering adding AGE as an explanatory variable. The model is run with and without AGE. You are given the following excerpt from an ANOVA table compiled from the two runs:</p><table class="q-table"><thead><tr><th>Source of Variation</th><th>Degrees of Freedom</th><th>Sum of Squares</th></tr></thead><tbody><tr><td>Model without AGE</td><td>12</td><td>1111.06</td></tr><tr><td>Improvement from adding AGE</td><td>3</td><td>92.55</td></tr><tr><td>Residual</td><td></td><td>302.88</td></tr><tr><td>Total</td><td>38</td><td></td></tr></tbody></table><p>Determine the $F$ ratio for testing the significance of AGE.</p>`,
    options: { A: "2.343", B: "2.382", C: "2.475", D: "2.524", E: "2.568" },
    answer: "A",
    explanation: `Residual has $38 - 12 - 3 = 23$ degrees of freedom. Mean square is $92.55/3 = 30.85$ for AGE and $302.88/23 = 13.169$ for residual, so $F = 30.85/13.169 = 2.343$.`
  },
  {
    id: 9, topic: "6.2", modelCategory: "clustering", difficulty: 4.0,
    stem: `<p>You are given the following observations of a variable:</p><p>$21,\\quad 30,\\quad 40,\\quad 51,\\quad 63,\\quad 76$</p><p>Hierarchical clustering is performed using Euclidean distance. Single linkage is used. The points are then split into two clusters.</p><p>Determine which of the following is one of the two clusters.</p>`,
    options: { A: "[21]", B: "[21,30]", C: "[21,30,40]", D: "[21,30,40,51]", E: "[21,30,40,51,63]" },
    answer: "E",
    explanation: `21 and 30 are closest and linked first (distance 9). With single linkage, 40 is 10 from [21,30], and 51 is 11 from [21,30,40], while 63 and 76 are linked at distance 13. At that point [21,30,40,51] and [63,76] are at distance 12, so they fuse; the trailing cluster is [21,30,40,51,63].`
  },
  {
    id: 10, topic: "6.1", modelCategory: "pca", difficulty: 3.0,
    stem: `<p>With regard to dimension reduction methods, determine which of the following statements are applicable to principal component regression but not partial least squares.</p><ol type="I"><li>The new predictors are linear combinations of the original predictors.</li><li>The method of creating predictors is unsupervised.</li><li>The original predictors should be standardized.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `I and III apply to both principal component regression and partial least squares. Only II is unique to principal component regression.`
  },
  {
    id: 11, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding hierarchical clustering is/are true.</p><ol type="I"><li>The height of the cut serves the same purpose as $K$ in $K$-means clustering.</li><li>The centroid linkage may lead to inversions.</li><li>There are $2^n$ reorderings of a dendrogram, where $n$ is the number of leaves.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `I and II are true. In III, $2^n$ should be $2^{n-1}$ reorderings.`
  },
  {
    id: 12, topic: "4.3", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>An AR(1) process is fitted to a set of 10 observations. To test this model, the first 6 observations are used as a model development set and the last 4 observations are the validation set. The resulting model is $y_t = 6 - 0.2 y_{t-1} + \\varepsilon_t$. The last 5 observations are $7, 6, 4, 5, 5$.</p><p>Calculate the MAE statistic.</p>`,
    options: { A: "0.2", B: "0.4", C: "0.6", D: "0.8", E: "1.0" },
    answer: "C",
    explanation: `The 4 validation predictions are $4.6, 4.8, 5.2, 5.0$ and actual values $6, 4, 5, 5$, so MAE $= \\dfrac{1.4 + 0.8 + 0.2 + 0}{4} = 0.6$.`
  },
  {
    id: 13, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>A classification response variable has three possible values: A, B, and C. A split of a node with 100 observations in a classification tree resulted in the following two groups:</p><table class="q-table"><thead><tr><th>Group</th><th>Number of A</th><th>Number of B</th><th>Number of C</th></tr></thead><tbody><tr><td>I</td><td>40</td><td>10</td><td>10</td></tr><tr><td>II</td><td>5</td><td>25</td><td>10</td></tr></tbody></table><p>Calculate the Gini index for this split.</p>`,
    options: { A: "0.4625", B: "0.4875", C: "0.5125", D: "0.5375", E: "0.5500" },
    answer: "C",
    explanation: `Weighting each group's Gini index by 0.6 and 0.4: $G = 0.6\\left(1 - \\frac{2}{3}^2 - \\frac{1}{6}^2 - \\frac{1}{6}^2\\right) + 0.4\\left(1 - \\frac{1}{8}^2 - \\frac{5}{8}^2 - \\frac{1}{4}^2\\right) = 0.5125$.`
  },
  {
    id: 14, topic: "3.2", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>A count variable is modeled as a function of two predictors using Poisson regression with a log link. The model has an intercept. There are 5 observations. The results of the model are</p><table class="q-table"><thead><tr><th>$i$</th><th>$y_i$</th><th>$\\hat\\mu_i$</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>1.2</td></tr><tr><td>2</td><td>2</td><td>2.2</td></tr><tr><td>3</td><td>1</td><td>1.8</td></tr><tr><td>4</td><td>3</td><td>4.0</td></tr><tr><td>5</td><td>2</td><td>0.8</td></tr></tbody></table><p>It is believed that variance is greater than the mean, so an overdispersion parameter $\\phi$ is specified. Calculate the estimate of $\\phi$.</p>`,
    options: { A: "1.0", B: "1.2", C: "1.3", D: "1.5", E: "1.6" },
    answer: "D",
    explanation: `$\\hat\\phi = \\dfrac{1}{5-(2+1)}\\left(\\dfrac{0.8^2}{1.2}+\\dfrac{0.2^2}{2.2}+\\dfrac{0.8^2}{1.8}+\\dfrac{1^2}{4}+\\dfrac{1.2^2}{0.8}\\right) = 1.479 \\approx 1.5$.`
  },
  {
    id: 15, topic: "5.1", modelCategory: "decision_tree", difficulty: 2.5,
    stem: `<p>Determine which of the following are advantages of regression trees over linear models.</p><ol type="I"><li>Easier to interpret</li><li>More robust</li><li>Easier to handle qualitative predictors</li><li>Predictions are more accurate</li></ol>`,
    options: { A: "I and II only", B: "I and III only", C: "I and IV only", D: "II and III only", E: "II and IV only" },
    answer: "B",
    explanation: `Regression trees are easier to interpret and easier to handle qualitative predictors; they are generally not more robust, and not more accurate than linear models.`
  },
  {
    id: 16, topic: "2.7", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a linear regression with 2 explanatory variables and an intercept, you are given:</p><ol type="i"><li>There are 50 observations.</li><li>The sample standard deviation of $x_2$ is 2.204.</li><li>If $x_2$ is regressed on $x_1$, the standard error of the regression is 1.284.</li></ol><p>Determine the VIF of $x_2$.</p>`,
    options: { A: "2.5", B: "3.0", C: "3.5", D: "4.0", E: "4.5" },
    answer: "B",
    explanation: `Total SS of $x_2$ is $49(2.204^2) = 238.0232$ and Error SS is $48(1.284^2) = 79.1355$, so $R^2_{2\\cdot 1} = 1 - 79.1355/238.0232 = 0.66753$ and $\\text{VIF}_2 = 1/(1-0.66753) = 3.008$.`
  },
  {
    id: 17, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>House sales is the continuous response variable of a normal model that is based on 11 observations. Explanatory variables are:</p><ul><li>Interest rates</li><li>Unemployment rate</li></ul><p>Model I uses only interest rates as an explanatory variable, while Model II uses both interest rates and unemployment rate. Both models have an intercept. The results of the models are:</p><table class="q-table"><thead><tr><th>Model I</th><th>Sum of Squares</th><th>Model II</th><th>Sum of Squares</th></tr></thead><tbody><tr><td>Regression</td><td>14,429</td><td>Regression</td><td>17,347</td></tr><tr><td>Error</td><td>12,204</td><td>Error</td><td>9,286</td></tr></tbody></table><p>The $t$ test is used to evaluate the significance of unemployment rate. Determine the significance level at which unemployment rate is included in the model.</p>`,
    options: {
      A: "Include at 1%.",
      B: "Include at 2% but not at 1%.",
      C: "Include at 5% but not at 2%.",
      D: "Include at 10% but not at 5%.",
      E: "Do not include at 10%."
    },
    answer: "E",
    explanation: `$F_{1,8} = \\dfrac{12{,}204 - 9{,}286}{9{,}286/8} = 2.514$, so $|t| = 1.5855$, which is less than the 95th percentile of $t_8$ (1.8595). For a 2-sided test, unemployment rate is not included at 10% significance.`
  },
  {
    id: 18, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>An insurance company is studying its field force, the agents that sell its products. There are many factors that may characterize agents: age, sex, number of years at the company, number of years of experience as an agent, annual production, region, etc. The insurance company would like to summarize all of these characteristics into a small number of variables.</p><p>Determine which of the following characteristics of statistical learning that this study has.</p><ol type="I"><li>Classification setting</li><li>Supervised learning</li><li>Parametric</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: `The company is doing principal components analysis: unsupervised, no classification setting, not parametric.`
  },
  {
    id: 19, topic: "2.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>A linear regression based on 52 observations has 5 explanatory variables plus an intercept. You are given:</p><ol type="i"><li>The residual standard error is 8.25.</li><li>The studentized first residual is 0.895.</li><li>The standardized first residual is 0.823.</li></ol><p>Calculate the residual standard error if the first observation is removed.</p>`,
    options: { A: "7.59", B: "7.91", C: "8.18", D: "8.60", E: "8.97" },
    answer: "A",
    explanation: `With $r_1 = \\dfrac{e_1}{s\\sqrt{1-h_{11}}} = 0.823$ and $r_1' = \\dfrac{e_1}{s_{(1)}\\sqrt{1-h_{11}}} = 0.895$, we have $s_{(1)} = s\\dfrac{r_1}{r_1'} = 8.25\\cdot\\dfrac{0.823}{0.895} = 7.586$.`
  },
  {
    id: 20, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>A classification tree is built based on 9 observations. There is a response and one predictor. The values of the variables are:</p><table class="q-table"><thead><tr><th>$X$</th><th>2</th><th>5</th><th>6</th><th>8</th><th>12</th><th>16</th><th>19</th><th>25</th><th>30</th></tr></thead><tbody><tr><th>$Y$</th><th>No</th><th>No</th><th>Yes</th><th>No</th><th>Yes</th><th>No</th><th>Yes</th><th>Yes</th><th>Yes</th></tr></tbody></table><p>Determine which of the following splits is/are best using the Gini index as the criterion.</p><ol type="I"><li>Between 6 and 8</li><li>Between 8 and 12</li><li>Between 12 and 16</li></ol>`,
    options: { A: "I only", B: "II only", C: "I and II only", D: "I and III only", E: "II and III only" },
    answer: "B",
    explanation: `Half-Gini values: split I $=\\frac{2}{9}$; split II $=\\frac{4}{9}\\cdot\\frac{1}{4}\\cdot\\frac{3}{4} + \\frac{5}{9}\\cdot\\frac{1}{5}\\cdot\\frac{4}{5} = 0.172222$; split III $= 0.216667$. Lower is better, so split II.`
  },
  {
    id: 21, topic: "2.6", modelCategory: "linear_model", difficulty: 3.0,
    stem: `<p>For cross-validation, determine which of the following are advantages of $k$-fold cross-validation with $k < n$ over LOOCV.</p><ol type="I"><li>$k$-fold cross-validation does not overestimate the test error rate as much as LOOCV.</li><li>$k$-fold cross-validation has lower bias than LOOCV.</li><li>Performing $k$-fold cross-validation multiple times produces the same results.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `I and III are true: $k$-fold cross-validation has smaller training sets than LOOCV and thus overestimates the test error rate more (higher bias), and the folds are chosen randomly so results may differ. (I and III only) is not listed.`
  },
  {
    id: 22, topic: "6.1", modelCategory: "pca", difficulty: 4.5,
    stem: `<p>You are given the following 3 observations of 2 variables:</p><p>$(1, 0.4)\\quad (0, 0.4)\\quad (-1, -0.8)$</p><p>Principal component analysis results in a principal component with loadings 0.836 on the first variable and 0.549 on the second variable.</p><p>Calculate the proportion of variance explained by this principal component.</p>`,
    options: { A: "0.88", B: "0.90", C: "0.92", D: "0.94", E: "0.96" },
    answer: "D",
    explanation: `Total variance is $\\frac{1}{3}(1^2+0.4^2+0^2+0.4^2+(-1)^2+(-0.8)^2) = 2.96/3$. The scores are 1.0556, 0.2196, $-1.2752$, with variance $2.78865/3$. The proportion is $2.78865/2.96 = 0.9421$.`
  },
  {
    id: 23, topic: "4.1", modelCategory: "time_series", difficulty: 3.0,
    stem: `<p>Determine which of the following are drawbacks of regression models for time series that fit trends in time.</p><ol type="I"><li>Too much weight is placed on early observations.</li><li>Seasonal patterns cannot be incorporated.</li><li>Other sources of information are not considered.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I is true: influential points are the ones furthest from the mean in time. II is false: seasonal patterns may be incorporated with dummy variables or trigonometric functions. III is true.`
  },
  {
    id: 24, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a linear regression model based on 4 observations, you are given:</p><ol type="i"><li>There is one explanatory variable and an intercept.</li><li>The residuals are $-2.3, 0.1, -2.1$, and 4.3.</li><li>The hat matrix is $$\\begin{pmatrix} 0.3 & 0.4 & 0.1 & 0.2 \\\\ 0.4 & 0.7 & -0.2 & 0.1 \\\\ 0.1 & -0.2 & 0.7 & 0.4 \\\\ 0.2 & 0.1 & 0.4 & 0.3 \\end{pmatrix}$$</li><li>$\\hat\\sigma^2 = 14.1$</li></ol><p>Calculate Cook's distance for the third observation.</p>`,
    options: { A: "1.2", B: "2.3", C: "2.7", D: "3.2", E: "3.6" },
    answer: "A",
    explanation: `The diagonal sums to $k+1$, so $k = 1$. $r_3^2 = \\dfrac{e_3^2}{\\hat\\sigma^2(1-h_{33})} = \\dfrac{(-2.1)^2}{14.1(1-0.7)} = 1.04255$, so $D_3 = 1.04255\\left(\\dfrac{0.7}{2(1-0.7)}\\right) = 1.21631$.`
  },
  {
    id: 25, topic: "3.2", modelCategory: "glm", difficulty: 3.5,
    stem: `<p>A Poisson regression model is of the form</p><p>$$g(\\mu) = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2$$</p><p>and uses the log link. The fitted values of $\\beta$ are $(0.15, 0.04, 0.12)$.</p><p>Determine the fitted mean when $x_1 = 1$ and $x_2 = 0$.</p>`,
    options: { A: "1.0", B: "1.1", C: "1.2", D: "1.3", E: "1.4" },
    answer: "C",
    explanation: `$\\hat\\mu = e^{0.15+0.04(1)+0.12(0)} = e^{0.19} = 1.2092$.`
  },
  {
    id: 26, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>Determine which of the following methods may be used in a classification setting.</p><ol type="I"><li>Logistic regression</li><li>$K$-nearest neighbors</li><li>Boosting</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `Any of these methods may be used in a classification setting.`
  },
  {
    id: 27, topic: "5.1", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>A classification variable assuming the values of 1 and 2 is modeled as a function of $X$ using $K$-nearest neighbors with $K = 3$. The training data is</p><table class="q-table"><thead><tr><th>$X$</th><th>10</th><th>19</th><th>30</th><th>39</th><th>43</th><th>45</th></tr></thead><tbody><tr><th>$Y$</th><th>1</th><th>1</th><th>2</th><th>2</th><th>1</th><th>2</th></tr></tbody></table><p>The test data is</p><table class="q-table"><thead><tr><th>$X$</th><th>15</th><th>25</th><th>37</th><th>50</th></tr></thead><tbody><tr><th>$Y$</th><th>1</th><th>2</th><th>2</th><th>2</th></tr></tbody></table><p>Calculate the error rate on the test data.</p>`,
    options: { A: "0", B: "0.25", C: "0.50", D: "0.75", E: "1" },
    answer: "A",
    explanation: `For $X = 15$, the 3 nearest training points are 10, 19, 30 giving $\\hat Y = 1$; for $X = 25$: 19, 30, 39 giving $\\hat Y = 2$; for $X = 37$: 30, 39, 43 giving $\\hat Y = 2$; for $X = 50$: 39, 43, 45 giving $\\hat Y = 2$. All 4 predictions are correct.`
  },
  {
    id: 28, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>A binomial generalized linear model for the probability of a claim has an intercept and the following variables:</p><ol type="i"><li>Deductible: can be 250, 500, or 1000.</li><li>Gender: can be male or female.</li><li>Age group: there are 5 age groups.</li></ol><p>There are 85 observations. The AIC for the best fit is 261.53.</p><p>Calculate the BIC.</p>`,
    options: { A: "277", B: "279", C: "281", D: "283", E: "285" },
    answer: "C",
    explanation: `The penalty $k$ for AIC is 16 and for BIC is $8\\ln 85 = 35.54$, so $\\text{BIC} = 261.53 - 16 + 35.54 = 281.07$.`
  },
  {
    id: 29, topic: "4.2", modelCategory: "time_series", difficulty: 5.0,
    stem: `<p>You are given the time series $y_2 = 105,\\quad y_3 = 109,\\quad y_4 = 122,\\quad y_5 = 104$.</p><p>Exponential smoothing with smoothing parameter $\\omega = 0.4$ is performed on this series. The resulting value of $\\hat{s}_5$ is 108.78.</p><p>Determine $\\hat{s}_1$.</p>`,
    options: { A: "102", B: "104", C: "106", D: "108", E: "110" },
    answer: "A",
    explanation: `Iterating $\\hat{s}_t = \\omega y_t + (1-\\omega)\\hat{s}_{t-1}$ gives $108.78 = 0.4(104) + 0.24(122) + 0.096(109) + 0.0576(105) + 0.1296\\hat{s}_1$, hence $\\hat{s}_1 = 101.7188 \\approx 102$.`
  },
  {
    id: 30, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding $K$-means clustering is/are true.</p><ol type="I"><li>Clusters are selected to maximize the sum of the distances between points of different clusters.</li><li>A simple algorithm finds a local optimum.</li><li>The number of clusters must be specified in advance.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `I is false: clusters are selected to minimize the average squared distance of points within each cluster. II and III are true.`
  },
  {
    id: 31, topic: "3.3", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>A generalized linear model uses a gamma distribution. The model is based on 8 observations. The results of the model are</p><table class="q-table"><thead><tr><th>$i$</th><th>$y_i$</th><th>$\\hat\\mu_i$</th></tr></thead><tbody><tr><td>1</td><td>5</td><td>3</td></tr><tr><td>2</td><td>7</td><td>15</td></tr><tr><td>3</td><td>8</td><td>10</td></tr><tr><td>4</td><td>11</td><td>5</td></tr><tr><td>5</td><td>15</td><td>16</td></tr><tr><td>6</td><td>15</td><td>10</td></tr><tr><td>7</td><td>17</td><td>20</td></tr><tr><td>8</td><td>20</td><td>18</td></tr></tbody></table><p>The dispersion parameter is $\\phi = 1.4$.</p><p>Calculate the Pearson chi-square statistic for this model.</p>`,
    options: { A: "1.84", B: "3.60", C: "12.69", D: "17.76", E: "14.87" },
    answer: "A",
    explanation: `For a gamma distribution the variance function is $\\mu^2$, so $X^2 = \\sum \\dfrac{(y_i - \\hat\\mu_i)^2}{1.4\\hat\\mu_i^2} = 1.836$.`
  },
  {
    id: 32, topic: "6.2", modelCategory: "clustering", difficulty: 4.0,
    stem: `<p>$K$-means clustering is performed on the following six observations:</p><p>$(5,15)\\quad (6,11)\\quad (7,10)\\quad (5,18)\\quad (6,14)\\quad (7,7)$</p><p>The observations are to be grouped into two clusters. Initially, the first three points are grouped into one cluster and the last three points into the other cluster.</p><p>Determine the number of points that move between clusters in the first iteration of the algorithm.</p>`,
    options: { A: "0", B: "1", C: "2", D: "3", E: "4" },
    answer: "C",
    explanation: `The first centroid is $(6,12)$ and the second is $(6,13)$. Points with second coordinate less than 12.5 go to the first cluster and those greater than 12.5 to the second: $(5,15)$ and $(7,7)$ move, so 2 points move.`
  },
  {
    id: 33, topic: "3.1", modelCategory: "glm", difficulty: 3.5,
    stem: `<p>You are given:</p><ol type="i"><li>A response variable $Y$ is in the exponential family:</li></ol><p>$$f(y) = \\exp\\left(\\dfrac{y\\theta - b(\\theta)}{\\phi} + S(y,\\phi)\\right)$$</p><ol type="ii" start="2"><li>$\\mu = \\text{E}[Y] = -\\dfrac{1}{\\theta}$</li><li>$\\phi = 1$</li></ol><p>Determine $\\text{Var}(Y)$.</p>`,
    options: { A: "$1/\\mu$", B: "1", C: "$\\mu$", D: "$\\mu^2$", E: "$\\mu^3$" },
    answer: "D",
    explanation: `The variance is $\\phi\\dfrac{d\\mu}{d\\theta}$. Since $\\mu = -1/\\theta$, $\\theta = -1/\\mu$ and $\\dfrac{d\\mu}{d\\theta} = \\dfrac{1}{\\theta^2} = \\mu^2$.`
  },
  {
    id: 34, topic: "3.1", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>In a generalized linear model, $Y_i$ follows a Tweedie distribution. You are given</p><p>$\\text{E}[Y_1] = 2,\\quad \\text{E}[Y_2] = 3,\\quad \\text{E}[Y_3] = 2.5,\\quad \\text{Var}(Y_1) = 7.0711,\\quad \\text{Var}(Y_2) = 12.9904$.</p><p>Determine $\\text{Var}(Y_3)$.</p>`,
    options: { A: "9.48", B: "9.58", C: "9.68", D: "9.78", E: "9.88" },
    answer: "E",
    explanation: `$\\text{Var}(Y_i) = a\\,\\text{E}[Y_i]^p$. Solving gives $p = 1.5$ and $a = 2.5$, so $\\text{Var}(Y_3) = 2.5(2.5^{1.5}) = 9.8821$.`
  },
  {
    id: 35, topic: "2.7", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>For a set of data with 40 observations, 2 predictors ($X_1$ and $X_2$), and one response ($Y$), the residual sum of squares has been calculated for several different estimates of a linear model with no intercept. Only integer values from 1 to 5 were considered for estimates of $\\hat\\beta_1$ and $\\hat\\beta_2$.</p><p>The grid below shows the residual sum of squares for every combination of the parameter estimates, after standardization:</p><table class="q-table"><thead><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><th>1</th><td>2,855.0</td><td>870.3</td><td>464.4</td><td>357.2</td><td>548.6</td></tr><tr><th>2</th><td>1,059.1</td><td>488.4</td><td>216.3</td><td>242.8</td><td>567.9</td></tr><tr><th>3</th><td>657.0</td><td>220.0</td><td>81.6</td><td>241.9</td><td>700.8</td></tr><tr><th>4</th><td>368.4</td><td>65.1</td><td>60.5</td><td>354.5</td><td>947.1</td></tr><tr><th>5</th><td>193.2</td><td>23.7</td><td>152.8</td><td>580.6</td><td>1,307.0</td></tr></tbody></table><p>Let $\\hat\\beta_1^R$ and $\\hat\\beta_2^R$ be the estimates of $\\beta_1$ and $\\beta_2$ using ridge regression with budget parameter $s = 25$.</p><p>Calculate the ratio $\\hat\\beta_1^R / \\hat\\beta_2^R$.</p>`,
    options: { A: "0.75", B: "1.0", C: "1.33", D: "2.0", E: "2.5" },
    answer: "C",
    explanation: `We are constrained by $\\hat\\beta_1^2 + \\hat\\beta_2^2 \\le 25$, so among the remaining choices 60.5 is the lowest RSS, with $\\hat\\beta_1^R = 4$ and $\\hat\\beta_2^R = 3$, giving $4/3$.`
  }
];
