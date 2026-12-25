// Exam SRM - ASM Practice Exam 6 (ASM Sample)
// 题目来源: ASM Sample/Practice Exam 06 (Questions + Solutions).pdf
// 35 道选择题，含题干、A-E 选项、官方答案与解析（ASM Exam SRM Study Manual 2022）。

window.PRACTICE_EXAM_ASM6 = [
  {
    id: 1, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>You are given the following results for the regression model $y = \\beta_0 + \\beta_1 x + \\varepsilon$:</p><table class="q-table"><thead><tr><th>Source of Variation</th><th>Degrees of Freedom</th><th>Sum of Squares</th></tr></thead><tbody><tr><td>Regression</td><td>1</td><td>5,012</td></tr><tr><td>Error</td><td>9</td><td>4,296</td></tr></tbody></table><p>You are also given that for the explanatory variable $x$, $\\sum(x_i - \\bar{x})^2 = 120$.</p><p>Determine the length of the symmetric 95% confidence interval for $\\beta_1$.</p>`,
    options: { A: "9.0", B: "9.1", C: "9.2", D: "9.3", E: "9.4" },
    answer: "A",
    explanation: `$s_{\\hat\\beta_1}^2 = \\dfrac{4296/9}{120} = 3.97778$, so the width is $2(2.262)\\sqrt{3.97778} = 9.0225$.`
  },
  {
    id: 2, topic: "3.1", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>A logistic regression model is used to model the color of a car as a function of the age of the owner ($x_2$). The color white is the base level. Other colors are black, gray, red, and blue. The fitted coefficients for the model are</p><table class="q-table"><thead><tr><th>Color</th><th>$b_1$</th><th>$b_2$</th></tr></thead><tbody><tr><td>Black</td><td>0.33</td><td>-0.009</td></tr><tr><td>Gray</td><td>-1.05</td><td>0.010</td></tr><tr><td>Red</td><td>1.50</td><td>-0.100</td></tr><tr><td>Blue</td><td>0.05</td><td>0.005</td></tr></tbody></table><p>Calculate the probability that a person aged 35 has a white car.</p>`,
    options: { A: "0.22", B: "0.26", C: "0.30", D: "0.34", E: "0.38" },
    answer: "B",
    explanation: `The relative odds of each color to white at $x_2 = 35$ are $e^{0.33-0.009(35)} = 1.0151$, $e^{-1.05+0.010(35)} = 0.4966$, $e^{1.50-0.100(35)} = 0.1353$, $e^{0.05+0.005(35)} = 1.2523$. Hence $P(\\text{white}) = \\dfrac{1}{1+1.0151+0.4966+0.1353+1.2523} = 0.2564$.`
  },
  {
    id: 3, topic: "1.1", modelCategory: "linear_model", difficulty: 3.0,
    stem: `<p>$Y$ is a classification variable that may be 0 or 1. $X$ is a random variable uniformly distributed on $[0,1]$. You are given</p><p>$$\\Pr(Y = 1 \\mid X = x) = x$$</p><p>Calculate the Bayes error rate.</p>`,
    options: { A: "0", B: "0.125", C: "0.250", D: "0.375", E: "0.500" },
    answer: "C",
    explanation: `The Bayes decision rule selects 0 when $X < 0.5$ and 1 when $X > 0.5$. The Bayes error rate is $\\int_0^{0.5} x\\,dx + \\int_{0.5}^1 (1-x)\\,dx = 0.125 + 0.125 = 0.25$.`
  },
  {
    id: 4, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>A classification tree is used for a variable with two classes. The tree has 5 terminal nodes. The number of observations in each class at each terminal node are as follows:</p><table class="q-table"><thead><tr><th>Node</th><th>Class A</th><th>Class B</th><th>Total</th></tr></thead><tbody><tr><td>1</td><td>45</td><td>10</td><td>55</td></tr><tr><td>2</td><td>32</td><td>8</td><td>40</td></tr><tr><td>3</td><td>10</td><td>30</td><td>40</td></tr><tr><td>4</td><td>5</td><td>45</td><td>50</td></tr><tr><td>5</td><td>3</td><td>52</td><td>55</td></tr><tr><td>Total</td><td>95</td><td>145</td><td>240</td></tr></tbody></table><p>Calculate the residual mean deviance, as calculated by R.</p>`,
    options: { A: "-0.82", B: "-0.80", C: "-0.78", D: "-0.72", E: "-0.70" },
    answer: "A",
    explanation: `Using the formula for residual mean deviance, $-2\\left(45\\ln\\frac{45}{55} + 10\\ln\\frac{10}{55} + \\cdots + 52\\ln\\frac{52}{55}\\right)\\big/(240-5) = -0.8211$.`
  },
  {
    id: 5, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>A regression model is of the form $\\hat y = \\hat\\beta_0 + \\hat\\beta_1 x_1 + \\hat\\beta_2 x_2 + \\varepsilon$. It is based on 6 observations. You are given:</p><ol type="i"><li>The leverages are $0.4514, 0.5626, 0.3111, 0.5584, 0.3732$, and $0.7433$.</li><li>The residuals are $-1.3009, 0.0923, 0.9145, 0.8649, -0.0974$, and $-0.4734$.</li></ol><p>Calculate PRESS.</p>`,
    options: { A: "10.3", B: "11.4", C: "12.5", D: "13.6", E: "14.7" },
    answer: "E",
    explanation: `$\\text{PRESS} = \\sum\\left(\\dfrac{e_i}{1-h_{ii}}\\right)^2 = \\left(\\dfrac{-1.3009}{1-0.4514}\\right)^2 + \\cdots + \\left(\\dfrac{-0.4734}{1-0.7433}\\right)^2 = 14.69$.`
  },
  {
    id: 6, topic: "3.1", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>The probability of a strike in an industry, $\\pi$, is modeled with logistic regression, using an economic index $x_1$ as a predictor. In the fitted model, $\\hat\\beta_1 = 0.1$. When $x_1 = 3$, the probability of a strike is 0.1.</p><p>Calculate the probability of a strike when $x_1 = 7$.</p>`,
    options: { A: "0.12", B: "0.13", C: "0.14", D: "0.15", E: "0.16" },
    answer: "C",
    explanation: `The odds of a strike when $x_1 = 7$ are $e^{4\\hat\\beta_1} = e^{0.4}$ times the odds when $x_1 = 3$: $\\dfrac{0.1}{0.9}e^{0.4} = 0.1658$, so $\\pi = \\dfrac{0.1658}{1.1658} = 0.1422$.`
  },
  {
    id: 7, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a simple linear regression $y = a + bx + \\varepsilon$ based on 12 observations, you are given:</p><ol type="i"><li>The fitted model is $\\hat y = 2.1 + 1.20x + \\varepsilon$.</li><li>$\\bar{x} = 25$.</li><li>$\\text{RSS} = 100$.</li><li>$se(b) = 1.425$.</li></ol><p>Calculate the lower bound of a 95% prediction interval for $y$ when $x = 32$.</p>`,
    options: { A: "15.9", B: "17.1", C: "18.3", D: "19.5", E: "20.7" },
    answer: "B",
    explanation: `The predicted value is $2.1 + 1.2(32) = 40.5$ and $s^2 = 100/10 = 10$. From $se(b) = \\dfrac{s}{\\sqrt{\\sum(x_i-\\bar x)^2}}$, $\\sum(x_i-\\bar x)^2 = 4.925$. The lower bound is $40.5 - 2.2281\\sqrt{10\\left(1+\\frac{1}{12}+\\frac{7^2}{4.925}\\right)} = 17.0960$.`
  },
  {
    id: 8, topic: "3.1", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>The following discrete distribution is in the linear exponential family:</p><p>$$f(y) = (y+1)(1-p)^y p^2,\\quad y = 0,1,2,\\ldots$$</p><p>Determine $b(\\theta)$.</p>`,
    options: { A: "$\\ln(1+e^\\theta)^2$", B: "$\\ln(1+e^{-\\theta})^2$", C: "$-\\ln(1+e^\\theta)^2$", D: "$\\ln(1-e^\\theta)^2$", E: "$-\\ln(1-e^\\theta)^2$" },
    answer: "E",
    explanation: `Write $f(y) = \\exp\\left(y\\ln(1-p) + \\ln p^2 + \\ln(y+1)\\right)$, and let $\\theta = \\ln(1-p)$ so $p = 1-e^\\theta$ and $S(y,\\phi) = \\ln(y+1)$. Then $-b(\\theta) = 2\\ln(1-e^\\theta)$, so $b(\\theta) = -2\\ln(1-e^\\theta) = -\\ln(1-e^\\theta)^2$.`
  },
  {
    id: 9, topic: "6.1", modelCategory: "pca", difficulty: 3.0,
    stem: `<p>You are given the following statements regarding principal component analysis.</p><ol type="I"><li>The sum of the loadings for each principal component must be 0.</li><li>The sum of the squared loadings for each principal component must be 1.</li><li>The sum of the scores of each principal component must be 0.</li></ol><p>Determine which of these statements are true.</p>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The answer is not given by (A), (B), (C), or (D)" },
    answer: "E",
    explanation: `I is not true. II is true since some constraint is needed when maximizing the variance to solve for the loadings. III is true since the principal components are linear combinations of the variables and all variables are assumed to be centered at 0. Hence (II and III only), which is not listed.`
  },
  {
    id: 10, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>House sales is the response variable of a normal model that is based on 11 observations. Explanatory variables are:</p><ul><li>Interest rates</li><li>Unemployment rate</li></ul><p>Model I uses only interest rates as an explanatory variable, while Model II uses both interest rates and unemployment rate. Both models have an intercept. The results of the models are:</p><table class="q-table"><thead><tr><th>Model I</th><th>Sum of Squares</th><th>Model II</th><th>Sum of Squares</th></tr></thead><tbody><tr><td>Regression</td><td>14,429</td><td>Regression</td><td>17,347</td></tr><tr><td>Error</td><td>12,204</td><td>Error</td><td>9,286</td></tr></tbody></table><p>Which of the following statements is correct?</p>`,
    options: {
      A: "Model II is accepted at 1% significance.",
      B: "Model II is accepted at 2% significance but not at 1% significance.",
      C: "Model II is accepted at 5% significance but not at 2% significance.",
      D: "Model II is accepted at 10% significance but not at 5% significance.",
      E: "Model II is rejected at 10% significance."
    },
    answer: "E",
    explanation: `There are $n-(k+1) = 11-3 = 8$ degrees of freedom in the unrestricted model. $F_{1,8} = \\dfrac{12{,}204-9{,}286}{9{,}286/8} = 2.5139$, so $t = 1.5855$. The 10% two-sided critical value is 1.8595, so unemployment rate is not significant at 10%.`
  },
  {
    id: 11, topic: "5.3", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding bagging is/are true.</p><ol type="I"><li>It is difficult to interpret the model arising from bagging.</li><li>At each split, all available predictors are considered.</li><li>Cost complexity pruning is used to reduce the variance of the trees.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `I and II are true. III is false: in bagging, trees are not pruned. Hence (I and II only) is not listed.`
  },
  {
    id: 12, topic: "5.1", modelCategory: "decision_tree", difficulty: 4.5,
    stem: `<p>$Y$ is a real-valued variable. It is modeled as a function of $X_1$ and $X_2$ using KNN regression, with $K = 2$. You are given the following training data:</p><table class="q-table"><thead><tr><th>$X_1$</th><th>10</th><th>12</th><th>12</th><th>15</th></tr></thead><tbody><tr><th>$X_2$</th><th>13</th><th>11</th><th>16</th><th>13</th></tr><tr><th>$Y$</th><th>2</th><th>5</th><th>10</th><th>6</th></tr></tbody></table><p>Calculate the mean squared error on the training data.</p>`,
    options: { A: "5.2", B: "5.4", C: "5.6", D: "5.8", E: "6.0" },
    answer: "A",
    explanation: `At (10,13), the two closest points are (10,13) and (12,11), average $Y = 3.5$. At (12,11): (12,11) and (10,13), average 3.5. At (12,16): (12,16) and (15,13), average 6. At (15,13): (15,13) and (12,16), average 5.5. MSE $= \\dfrac{(3.5-2)^2+(3.5-5)^2+(6-10)^2+(5.5-6)^2}{4} = 5.1875$.`
  },
  {
    id: 13, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding hierarchical clustering of $n$ observations is/are true.</p><ol type="I"><li>At each iteration of the algorithm, the number of clusters is reduced by 1.</li><li>At iteration $i$ of the algorithm, a comparison of $(n-i+1)(n-i)/2$ dissimilarities determines which clusters are fused.</li><li>The dissimilarity of clusters increases at each iteration.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `I and II are true. III is false: with centroid linkage, dissimilarity between clusters may decrease at an iteration.`
  },
  {
    id: 14, topic: "4.1", modelCategory: "time_series", difficulty: 3.0,
    stem: `<p>Determine which of the following methods may be used to model stochastic seasonal effects in time series.</p><ol type="I"><li>Trigonometric functions</li><li>Seasonal autoregression</li><li>Holt-Winter</li><li>Seasonal binary variables</li></ol>`,
    options: { A: "I and II only", B: "I and III only", C: "I and IV only", D: "II and III only", E: "II and IV only" },
    answer: "D",
    explanation: `II and III are stochastic seasonal effects; I and IV are fixed effects.`
  },
  {
    id: 15, topic: "6.2", modelCategory: "clustering", difficulty: 5.0,
    stem: `<p>In a hierarchical clustering analysis using Euclidean distance as the dissimilarity measure, the following 3 clusters have been formed:</p><p>$\\{(40,30), (40,40)\\}\\quad \\{(60,22)\\}\\quad \\{(75,41)\\}$</p><p>Consider the following linkages:</p><ol type="I"><li>Single</li><li>Average</li><li>Complete</li><li>Centroid</li></ol><p>Determine the linkages for which $\\{(60,22)\\}$ is fused with $\\{(40,30), (40,40)\\}$ at the next iteration.</p>`,
    options: { A: "I and II only", B: "I and III only", C: "I and IV only", D: "I, II, and IV only", E: "II, III, and IV only" },
    answer: "C",
    explanation: `The distance between $\\{(40,30),(40,40)\\}$ and $\\{(75,41)\\}$ is $\\sqrt{35^2+1^2} = \\sqrt{1226}$ for single, complete, and centroid linkages, or $\\frac{1}{2}(\\sqrt{1226}+\\sqrt{1225})$ for average linkage. The distance from $\\{(40,30),(40,40)\\}$ to $\\{(60,22)\\}$ is $\\sqrt{20^2+8^2} = \\sqrt{464}$ for single linkage, $\\frac{1}{2}(\\sqrt{464}+\\sqrt{484}) = 24.22995$ for average linkage, $\\sqrt{484} = 22$ for complete linkage, and $\\sqrt{20^2+13^2} = \\sqrt{569}$ for centroid linkage. Hence single and centroid linkages fuse $\\{(60,22)\\}$ with $\\{(40,30),(40,40)\\}$.`
  },
  {
    id: 16, topic: "5.2", modelCategory: "decision_tree", difficulty: 5.0,
    stem: `<p>Salaries of actuaries are modeled using a regression tree. Three variables are used:</p><ol type="1"><li>$X_1$ is the credentials of the actuary, which may be FSA, ASA, or student.</li><li>$X_2$ is number of years of experience.</li><li>$X_3$ is the region where the actuary works, which may be E, W, N, or S.</li></ol><p>This is the regression tree:</p><p><img src="images/asm6_q16_tree.png" class="q-img" alt="regression tree for actuary salaries" /></p><p>The total sum of squares is 9,865. After each split, the RSS is:</p><ol type="1"><li>9,075</li><li>8,302</li><li>7,845</li><li>7,411</li><li>7,026</li><li>6,798</li><li>6,502</li><li>6,398</li></ol><p>Using the deviance-related variable importance measure, rank the importance of the three variables from highest to lowest.</p>`,
    options: { A: "$X_1, X_2, X_3$", B: "$X_1, X_3, X_2$", C: "$X_2, X_1, X_3$", D: "$X_2, X_3, X_1$", E: "$X_3, X_1, X_2$" },
    answer: "E",
    explanation: `Total reduction in RSS for each variable: $X_1$: $(9865-9075)+(7411-7026)+(6798-6398) = 1175$; $X_2$: $(9075-8302)+(7026-6798) = 1001$; $X_3$: $(8302-7845)+(7845-7411)+(6502-6398) = 1291$. So $X_3 \\succ X_1 \\succ X_2$.`
  },
  {
    id: 17, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>You have fit a multiple regression model with $k$ explanatory variables and an intercept to 80 observations. You are given:</p><ol type="i"><li>Residual standard deviation is 8.</li><li>Leverage of $10^{\\text{th}}$ observation is 0.2.</li><li>$10^{\\text{th}}$ residual is 6.8.</li><li>Cook's distance $D_{10} = 0.0376$.</li></ol><p>Determine $k$.</p>`,
    options: { A: "4", B: "5", C: "6", D: "7", E: "8" },
    answer: "B",
    explanation: `The standardized $10^{\\text{th}}$ residual is $\\dfrac{6.8}{8\\sqrt{1-0.2}} = 0.903125$, whose square is 0.815625. Cook's distance gives $0.0376 = 0.815625\\dfrac{0.2}{(k+1)(1-0.2)}$, so $k+1 = 6$ and $k = 5$.`
  },
  {
    id: 18, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a linear model with 4 observations</p><ol type="i"><li>The hat matrix is $$\\begin{pmatrix} 0.35 & 0.45 & 0.05 & 0.15 \\\\ 0.45 & 0.65 & -0.15 & 0.05 \\\\ 0.05 & -0.15 & 0.65 & 0.45 \\\\ 0.15 & 0.05 & 0.45 & 0.35 \\end{pmatrix}$$</li><li>The response variable's values are $14, 12, 8, 3$.</li><li>The standard error of the regression is 4.1623.</li></ol><p>Calculate the standardized residual of the first observation.</p>`,
    options: { A: "0.65", B: "0.75", C: "0.85", D: "0.95", E: "1.05" },
    answer: "C",
    explanation: `The residuals are $\\hat e = (I-H)y = (2.85, -1.05, 2.55, -4.35)$, so $r_1 = \\dfrac{2.85}{4.1623\\sqrt{1-0.35}} = 0.8493$.`
  },
  {
    id: 19, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>Sales of insurance are modeled as a function of the number of agents in the field force. Let $Y$ be sales and let $X$ be the number of agents. The fitted model is</p><p>$$Y_i = \\beta_0 + \\beta_1 X_i + \\varepsilon_i$$</p><p>For 10 observations, you are given:</p><ol type="i"><li>The correlation between $Y$ and $X$ is 0.78.</li><li>The unbiased sample variance of $X$ is 105.6.</li><li>The fitted value of $\\hat\\beta_1$ is 87.36.</li></ol><p>Calculate the total sum of squares.</p>`,
    options: { A: "10 million", B: "11 million", C: "12 million", D: "13 million", E: "14 million" },
    answer: "C",
    explanation: `$s_x = \\sqrt{105.6}$ and $\\hat\\beta_1 = r_{yx}\\dfrac{s_y}{s_x}$, so $s_y = \\dfrac{87.36\\sqrt{105.6}}{0.78} = 1150.93$ and $s_y^2 = 1{,}324{,}646$. Total SS $= s_y^2(n-1) = 11{,}921{,}818 \\approx 12$ million.`
  },
  {
    id: 20, topic: "4.1", modelCategory: "time_series", difficulty: 3.5,
    stem: `<p>You are given the time series $y_t = \\{1, 0, 2, 0, 0\\}$.</p><p>Calculate the autocorrelation of $y_t$ at lag 1.</p>`,
    options: { A: "-0.49", B: "-0.42", C: "-0.35", D: "-0.28", E: "-0.21" },
    answer: "A",
    explanation: `The mean is 0.6, $\\sum_{t=1}^{5}(y_t-\\bar y)^2 = 3.2$, and $\\sum_{t=1}^{4}(y_t-\\bar y)(y_{t+1}-\\bar y) = -1.56$. Thus $r_1 = -1.56/3.2 = -0.4875$.`
  },
  {
    id: 21, topic: "3.3", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>A zero-inflated model consists of a mixture of a Poisson distribution with mean 0.8 and the constant 0. The constant 0 has a weight of 0.3.</p><p>Calculate the overdispersion of this model relative to a Poisson model.</p>`,
    options: { A: "1.06", B: "1.12", C: "1.18", D: "1.24", E: "1.30" },
    answer: "D",
    explanation: `The weight on the Poisson distribution is 0.7, so the mean is $0.7(0.8) = 0.56$. $\\text{E}[N^2] = 0.7(0.8 + 0.8^2) = 1.008$, so $\\text{Var}(N) = 1.008 - 0.56^2 = 0.6944$ and the overdispersion is $0.6944/0.56 = 1.24$.`
  },
  {
    id: 22, topic: "3.1", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>A generalized linear model is used to model claim size. You are given the following information about the model:</p><ol type="i"><li>Claim size follows a Gamma distribution.</li><li>The link function is $g(\\mu) = \\mu^{0.9}$.</li><li>The scale parameter is $\\phi = 1/5$.</li><li>Model output:</li></ol><table class="q-table"><thead><tr><th>Variable</th><th>$b$</th></tr></thead><tbody><tr><td>Intercept</td><td>500</td></tr><tr><td>Vehicle value (000)</td><td>15</td></tr><tr><td>Number of violations</td><td>200</td></tr><tr><td>Number of accidents</td><td>1000</td></tr><tr><td>Gender—Male</td><td>600</td></tr></tbody></table><p>Calculate the standard deviation of claim size for a vehicle with value 30,000 belonging to a male with 1 violation and no accidents.</p>`,
    options: { A: "1800", B: "2300", C: "2800", D: "3300", E: "3800" },
    answer: "A",
    explanation: `$g(\\mu) = 500 + 15(30) + 200 + 600 = 1750$, so $\\mu = 1750^{1/0.9} = 4012.136$. The standard deviation is $\\sqrt{\\phi\\mu^2} = \\dfrac{4012.136}{\\sqrt{5}} = 1794.28$.`
  },
  {
    id: 23, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a linear regression with $k$ variables and an intercept:</p><ol type="i"><li>There are 30 observations.</li><li>$\\sum(y_i-\\bar{y})^2 = 8{,}500$.</li><li>The residual sum of squares is 1,825.</li><li>The $F$ ratio for the regression is 22.860.</li></ol><p>Determine $k$.</p>`,
    options: { A: "2", B: "3", C: "4", D: "5", E: "6" },
    answer: "C",
    explanation: `$F_{k,29-k} = \\dfrac{(8500-1825)/k}{1825/(29-k)} = 22.860$, which simplifies to $\\dfrac{29-k}{k} = 3.6575$, giving $k = 4$.`
  },
  {
    id: 24, topic: "3.3", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>A hurdle model with a base Poisson count has 2 predictors. When $x_1 = 2$ and $x_2 = 3$, the Poisson parameter is 1.2 and overdispersion is 1.2.</p><p>Calculate the probability of 0 given that $x_1 = 2$ and $x_2 = 3$.</p>`,
    options: { A: "0.59", B: "0.63", C: "0.67", D: "0.71", E: "0.75" },
    answer: "A",
    explanation: `Overdispersion is $1 + (1-k)\\mu$: $1.2 = 1 + 0.8(1-k)(1.2)$ gives $k = 0.75$. Then $k = \\dfrac{1-\\pi}{1-h(0)}$ with $h(0) = e^{-0.8}$, so $\\pi = 1 - 0.75(1-e^{-0.8}) = 0.5870$.`
  },
  {
    id: 25, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>For a generalized linear model based on 100 observations:</p><ol type="i"><li>The model has 3 parameters: an intercept and 2 predictors.</li><li>The maximized loglikelihood of the minimal model is $-45.88$.</li><li>max-scaled $R^2 = 0.80$.</li></ol><p>Calculate the AIC of the model.</p>`,
    options: { A: "32.3", B: "35.3", C: "38.3", D: "41.3", E: "44.3" },
    answer: "A",
    explanation: `From $R^2 = 0.80\\left(1-e^{-(l(b)-l_0)/n}\\right)$ we get $l(b) = -13.1434$, so $\\text{AIC} = -2l(b) + 2p = 26.2868 + 6 = 32.29$.`
  },
  {
    id: 26, topic: "2.7", modelCategory: "linear_model", difficulty: 3.0,
    stem: `<p>With regard to shrinkage methods, determine which of the following statements is true.</p><ol type="I"><li>The penalty function in ridge regression is a function of the $\\ell_2$ norm of $\\beta$.</li><li>It is best to standardize predictors when using ridge regression or the lasso.</li><li>For both ridge regression and the lasso, the higher the budget parameter, the higher the variance.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `All three statements are true. In III, increasing the budget parameter decreases the tuning parameter, bringing the model closer to an unadjusted regression with higher variance.`
  },
  {
    id: 27, topic: "4.1", modelCategory: "time_series", difficulty: 3.0,
    stem: `<p>Determine which of the following characteristics distinguish a linear trend in time from a random walk.</p><ol type="I"><li>In a linear trend in time, consecutive terms are correlated but in a random walk they are not.</li><li>A linear trend in time has stationary variance but a random walk doesn't.</li><li>The differences of a linear trend in time are not stationary in the mean but the differences of a random walk are stationary in the mean.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `II is true, but I and III are false: consecutive terms are correlated in both types of time series; differences of a linear trend have constant mean $b_1$, and differences of a random walk have constant mean equal to the mean of the white noise.`
  },
  {
    id: 28, topic: "6.1", modelCategory: "pca", difficulty: 4.5,
    stem: `<p>A principal components analysis is performed on the following 4 observations of 3 variables:</p><p>$(1, 0.4, -0.6)\\quad (0.4, -0.1, 0)\\quad (-0.5, -0.4, 0)\\quad (-0.5, -0.4, 0.7)$</p><p>The scores of the four observations on the second principal component are $0.0016, 0.1074, -0.3432$, and $0.2342$.</p><p>Calculate the proportion of variance explained by the second principal component.</p>`,
    options: { A: "0.04", B: "0.05", C: "0.06", D: "0.07", E: "0.08" },
    answer: "C",
    explanation: `The sum of squared scores is $0.1842$. The total variance of the three variables divided by 4 is $\\dfrac{1}{4}\\left(1^2+0^2+(-0.5)^2+(-0.5)^2 + \\cdots + 0.7^2\\right) = 3$. Hence the proportion explained is $0.1842/3 = 0.0614$.`
  },
  {
    id: 29, topic: "2.7", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a set of 6 observations, you perform the following two regressions:</p><ol type="I"><li>$y_i = \\beta_0 + \\beta_1 x_{i1} + e_i$</li><li>$x_{i2} = \\gamma_0 + \\gamma_1 x_{i1} + e_i'$</li></ol><p>Residuals from these regressions are:</p><table class="q-table"><thead><tr><th>Observation Number</th><th>Residual from Regression I</th><th>Residual from Regression II</th></tr></thead><tbody><tr><td>1</td><td>2.022</td><td>-0.455</td></tr><tr><td>2</td><td>-2.587</td><td>-0.364</td></tr><tr><td>3</td><td>-2.391</td><td>-5.545</td></tr><tr><td>4</td><td>0.196</td><td>2.545</td></tr><tr><td>5</td><td>4.391</td><td>1.364</td></tr><tr><td>6</td><td>-1.630</td><td>2.455</td></tr></tbody></table><p>The residual standard deviation is 3.102 for Regression I and 3.371 for Regression II.</p><p>Calculate the partial correlation coefficient of $y$ and $x_2$.</p>`,
    options: { A: "0.342", B: "0.360", C: "0.377", D: "0.395", E: "0.412" },
    answer: "C",
    explanation: `$\\sum e_i e_i' = 15.767$, so the partial correlation is $\\dfrac{15.767}{4(3.102)(3.371)} = 0.377$.`
  },
  {
    id: 30, topic: "4.2", modelCategory: "time_series", difficulty: 4.5,
    stem: `<p>For a time series with 10 terms, you are given</p><ol type="i"><li>$\\sum_{t=1}^{10} y_t = 149$</li><li>$\\sum_{t=1}^{10} y_t^2 = 2287$</li><li>$\\sum_{t=2}^{10} y_t y_{t-1} = 1994$</li><li>$y_1 = 20$</li><li>$y_{10} = 11$</li></ol><p>The series is fitted to an AR(1) model, $y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t$.</p><p>Calculate the fitted value of $\\hat\\beta_1$.</p>`,
    options: { A: "0.26", B: "0.28", C: "0.30", D: "0.32", E: "0.34" },
    answer: "D",
    explanation: `Using $y_{t-1}$ as the explanatory variable over 9 observations: $\\sum x_i = 129$, $\\sum x_i^2 = 2166$, $\\sum z_i = 149-11 = 138$, $\\sum x_i z_i = 1994$. Then $\\hat\\beta_1 = \\dfrac{1994 - (138)(129)/9}{2166 - 129^2/9} = 0.32$.`
  },
  {
    id: 31, topic: "2.7", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>You are given 4 potential explanatory variables for a linear model, $x_1, x_2, x_3$, and $x_4$. The model is based on 32 observations. When $x_4$ is regressed with an intercept against the other three variables, the $F$ ratio for the model is 2.532.</p><p>Calculate the VIF for $x_4$.</p>`,
    options: { A: "1.17", B: "1.27", C: "1.37", D: "1.47", E: "1.57" },
    answer: "B",
    explanation: `With $k = 3$ and $n = 32$, $2.532 = \\dfrac{R^2/3}{(1-R^2)/28}$ gives $R^2 = 0.213395$, so $\\text{VIF} = \\dfrac{1}{1-0.213395} = 1.2713$.`
  },
  {
    id: 32, topic: "6.2", modelCategory: "clustering", difficulty: 4.5,
    stem: `<p>You are given the following 8 observations:</p><p>$2,\\quad 4,\\quad 7,\\quad 11,\\quad 16,\\quad 22,\\quad 29,\\quad 36$</p><p>$K$-means clustering groups these observations into 2 clusters.</p><p>Determine the minimum value of the objective function used for determining the clusters.</p>`,
    options: { A: "270.75", B: "448", C: "541.5", D: "631.5", E: "896" },
    answer: "B",
    explanation: `The two candidate partitions are $\\{2,4,7,11\\}, \\{16,22,29,36\\}$ with objective value 541.5, and $\\{2,4,7,11,16\\}, \\{22,29,36\\}$ with objective value 448. The minimum is 448.`
  },
  {
    id: 33, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>The variable $Y$ is modeled as a function of $X$ using a regression tree. You are given the following observations:</p><table class="q-table"><thead><tr><th>$X$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><th>$Y$</th><th>10</th><th>12</th><th>17</th><th>21</th><th>22</th><th>24</th></tr></tbody></table><p>Determine the first split of the feature space into two regions.</p>`,
    options: { A: "Between 1 and 2", B: "Between 2 and 3", C: "Between 3 and 4", D: "Between 4 and 5", E: "Between 5 and 6" },
    answer: "B",
    explanation: `The split between 2 and 3 gives $\\{1,2\\}$ with $\\bar y = 11$ and RSS $= 2$, and $\\{3,4,5,6\\}$ with $\\bar y = 21$ and RSS $= 28$, total 30. The split between 3 and 4 gives RSS $4\\frac{2}{3} + 26 = 30\\frac{2}{3}$, so the split between 2 and 3 has lower RSS.`
  },
  {
    id: 34, topic: "2.6", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a linear regression with 5 observations, you are given</p><table class="q-table"><thead><tr><th>$y_i$</th><th>$\\hat{y}_i$</th><th>$h_i$</th></tr></thead><tbody><tr><td>10</td><td>0.77</td><td>0.5403</td></tr><tr><td>9</td><td>10.78</td><td>0.3289</td></tr><tr><td>15</td><td>24.13</td><td>0.2036</td></tr><tr><td>30</td><td>44.16</td><td>0.3512</td></tr><tr><td>70</td><td>54.17</td><td>0.5760</td></tr></tbody></table><p>Calculate the leave-one-out cross-validation statistic.</p>`,
    options: { A: "Less than 300", B: "At least 300, but less than 350", C: "At least 350, but less than 400", D: "At least 400, but less than 450", E: "At least 450" },
    answer: "E",
    explanation: `LOOCV $= \\dfrac15\\sum\\left(\\dfrac{y_i-\\hat y_i}{1-h_i}\\right)^2 = 482.36$.`
  },
  {
    id: 35, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>Determine which of the following are reasons to use parametric approaches.</p><ol type="I"><li>Parametric approaches are more flexible than non-parametric approaches.</li><li>Parametric approaches require fewer observations than non-parametric approaches.</li><li>Parametric approaches are easier to interpret than non-parametric approaches.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `Parametric approaches are less flexible than non-parametric approaches, but they require fewer observations and are easier to interpret since they relate the response to the predictors in a simple way. Hence (II and III only), not listed among A–D.`
  }
];
