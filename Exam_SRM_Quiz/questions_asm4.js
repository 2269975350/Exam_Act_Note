// Exam SRM - ASM Practice Exam 4 (ASM Sample)
// 题目来源: ASM Sample/Practice Exam 04 (Questions + Solutions).pdf
// 35 道选择题，含题干、A-E 选项、官方答案与解析（ASM Exam SRM Study Manual 2022）。

window.PRACTICE_EXAM_ASM4 = [
  {
    id: 1, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>With regard to statistical learning, determine which of the following statements is true.</p><ol type="I"><li>Increasing flexibility results in decreasing training MSE.</li><li>Increasing flexibility results in decreasing test bias.</li><li>Increasing flexibility results in decreasing test variance.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `Increasing flexibility results in increasing test variance, but the other two statements are true.`
  },
  {
    id: 2, topic: "3.3", modelCategory: "glm", difficulty: 3.5,
    stem: `<p>In a generalized linear model, the response distribution is Poisson. You are given:</p><ol type="i"><li>$y_{22} = 2$</li><li>$\\hat{y}_{22} = 2.5$</li></ol><p>Calculate the deviance residual for observation 22.</p>`,
    options: { A: "-0.39", B: "-0.36", C: "-0.33", D: "-0.30", E: "-0.27" },
    answer: "C",
    explanation: `With a negative sign because $y_{22} - \\hat y_{22} < 0$, $d_{22} = -\\sqrt{2\\left(2\\ln\\dfrac{2}{2.5} - (2 - 2.5)\\right)} = -0.3278$.`
  },
  {
    id: 3, topic: "4.1", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>The first ten observations of a white noise series, $y_1, \\ldots, y_{10}$, are</p><p>$21,\\quad 24,\\quad 22,\\quad 18,\\quad 23,\\quad 22,\\quad 16,\\quad 18,\\quad 21,\\quad 22$</p><p>Calculate the upper bound of a 95% forecast interval for $y_{12}$.</p>`,
    options: { A: "25.6", B: "25.8", C: "26.4", D: "26.6", E: "26.7" },
    answer: "E",
    explanation: `The sample mean is $\\bar y = 20.7$ and the sample standard deviation (dividing by 9) is 2.5408. With $t_{0.025,9} = 2.2622$, the upper bound is $20.7 + 2.2622(2.5408)\\sqrt{1 + 1/10} = 26.73$.`
  },
  {
    id: 4, topic: "2.1", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>For a simple linear regression based on 18 observations of the form $Y = \\beta_0 + \\beta_1 X + \\varepsilon$, the width of a 95% prediction interval for $Y$ when $X = \\bar{x}$ is 30.</p><p>Let $s_x$ be the unbiased standard deviation of $X$.</p><p>Calculate the width of a 95% prediction interval for $Y$ when $X = \\bar{x} + s_x$.</p>`,
    options: { A: "30.4", B: "30.8", C: "31.3", D: "31.7", E: "32.1" },
    answer: "B",
    explanation: `The squared width at $x^*$ is $(2t_{1-\\alpha/2,n-2}s)^2\\left(1 + \\dfrac1n + \\dfrac{(x^*-\\bar x)^2}{\\sum(x_i-\\bar x)^2}\\right)$. With $n=18$, going from $\\bar x$ to $\\bar x + s_x$ multiplies the bracket by $\\dfrac{1+1/18+1/17}{1+1/18} = 1.05573$, so the width is $\\sqrt{900(1.05573)} = 30.82$.`
  },
  {
    id: 5, topic: "3.3", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>For a logistic regression model for a binary response, actual and fitted values are as follows:</p><table class="q-table"><thead><tr><th>$y_i$</th><th>$\\hat\\pi_i$</th></tr></thead><tbody><tr><td>0</td><td>0.32</td></tr><tr><td>0</td><td>0.47</td></tr><tr><td>0</td><td>0.02</td></tr><tr><td>0</td><td>0.09</td></tr><tr><td>0</td><td>0.15</td></tr><tr><td>1</td><td>0.58</td></tr><tr><td>1</td><td>0.82</td></tr><tr><td>1</td><td>0.73</td></tr><tr><td>1</td><td>0.64</td></tr><tr><td>1</td><td>0.98</td></tr></tbody></table><p>Calculate the Pearson chi-square statistic.</p>`,
    options: { A: "1.7", B: "2.2", C: "2.6", D: "3.1", E: "3.6" },
    answer: "E",
    explanation: `The variance of a Bernoulli is $\\pi_i(1-\\pi_i)$, so $X^2 = \\sum\\dfrac{(y_i-\\hat\\pi_i)^2}{\\hat\\pi_i(1-\\hat\\pi_i)} = 3.550$.`
  },
  {
    id: 6, topic: "2.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>A linear regression model with 5 variables and an intercept is fitted to 105 observations. You are given:</p><ol type="i"><li>The $21^{\\text{st}}$ standardized residual is 0.934.</li><li>The leverage of the $21^{\\text{st}}$ observation is 0.13.</li></ol><p>Calculate Cook's distance for the $21^{\\text{st}}$ observation.</p>`,
    options: { A: "Less than 0.03", B: "At least 0.03, but less than 0.04", C: "At least 0.04, but less than 0.05", D: "At least 0.05, but less than 0.06", E: "At least 0.06" },
    answer: "A",
    explanation: `There are $k+1 = 6$ coefficients, so $D_{21} = r_{21}^2\\dfrac{h_{21}}{(k+1)(1-h_{21})} = (0.934)^2\\dfrac{0.13}{6(1-0.13)} = 0.0217$.`
  },
  {
    id: 7, topic: "5.3", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>For a set of 10 observations in a regression setting, a response variable's values are $8, 7, 4, 6, 10, 14, 16, 13, 17, 15$.</p><p>The response variable is modeled using a regression tree with boosting. The boosting parameters are $d = 1$, $\\lambda = 0.1$, and $B = 100$.</p><p>At the first iteration, the tree is split into two groups: the first 5 observations and the second 5 observations.</p><p>Calculate the revised value of the first observation that is used for the second tree.</p>`,
    options: { A: "6.9", B: "7.0", C: "7.1", D: "7.2", E: "7.3" },
    answer: "E",
    explanation: `The fitted value for the first 5 observations is their average, $(8+7+4+6+10)/5 = 7$. Subtracting 7 from the first observation and rescaling by $\\lambda$ gives $8 - 0.1(7) = 7.3$.`
  },
  {
    id: 8, topic: "6.2", modelCategory: "clustering", difficulty: 4.0,
    stem: `<p>Hierarchical cluster analysis with centroid linkage and Euclidean distance dissimilarity is performed. The following four clusters result:</p><p>$(10,10), (18,10)\\quad (18,16), (20,20)\\quad (8,25), (8,30)\\quad (15,24)$</p><p>Determine the two clusters that get fused at the next iteration of the algorithm.</p>`,
    options: {
      A: "$(10,10), (18,10)$ and $(18,16), (20,20)$",
      B: "$(10,10), (18,10)$ and $(8,25), (8,30)$",
      C: "$(10,10), (18,10)$ and $(15,24)$",
      D: "$(18,16), (20,20)$ and $(15,24)$",
      E: "$(8,25), (8,30)$ and $(15,24)$"
    },
    answer: "D",
    explanation: `The centroids are, in order, $(14,10)$, $(19,18)$, $(8,27.5)$, and $(15,24)$. Distances between centroid pairs: $\\sqrt{89}$, $\\sqrt{197}$, $\\sqrt{211.25}$, $\\sqrt{61.25}$, $\\sqrt{52}$; the lowest is $\\sqrt{52}$ between $(18,16),(20,20)$ and $(15,24)$.`
  },
  {
    id: 9, topic: "6.1", modelCategory: "pca", difficulty: 3.5,
    stem: `<p>A set of 100 observations of 4 variables is analyzed using principal components analysis. The loadings of the first three variables on the first principal component are 0.68, 0.65, and 0.32. The fourth loading is negative.</p><p>Calculate the first principal component score of the observation $(2, -1, 3, 5)$.</p>`,
    options: { A: "0.3", B: "0.7", C: "1.1", D: "1.3", E: "1.7" },
    answer: "C",
    explanation: `The fourth loading is $-\\sqrt{1 - 0.68^2 - 0.65^2 - 0.32^2} = -0.1127$. The score is $0.68(2) + 0.65(-1) + 0.32(3) - 0.1127(5) = 1.107$.`
  },
  {
    id: 10, topic: "2.7", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>A linear regression of the form $y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\beta_3 x_{i3} + \\varepsilon_i$ is based on 35 observations. You are given:</p><ol type="i"><li>The residual standard deviation is 8.25.</li><li>$se(\\hat\\beta_1) = 0.86$.</li><li>The sample standard deviation of $x_1$ is 2.70.</li></ol><p>Calculate the VIF of $x_1$.</p>`,
    options: { A: "1.2", B: "1.6", C: "2.0", D: "2.3", E: "2.7" },
    answer: "E",
    explanation: `Using $s_{\\hat\\beta_1} = \\dfrac{s\\sqrt{\\text{VIF}_1}}{s_{x_1}\\sqrt{n-1}}$, $\\text{VIF}_1 = \\left(\\dfrac{0.86(2.70)\\sqrt{34}}{8.25}\\right)^2 = 2.693$.`
  },
  {
    id: 11, topic: "6.2", modelCategory: "clustering", difficulty: 4.0,
    stem: `<p>$K$-means clustering is performed on the following five observations:</p><p>$(10,0)\\quad (8,3)\\quad (5,6)\\quad (12,4)\\quad (11,9)$</p><p>The observations are to be grouped into two clusters. Initially, the first three points are grouped into one cluster and the last two points into the other cluster.</p><p>Calculate the initial value of the objective function that is minimized by the clustering algorithm.</p>`,
    options: { A: "87", B: "113", C: "142", D: "175", E: "236" },
    answer: "A",
    explanation: `Squared Euclidean distances in the first cluster are $13, 61, 18$; in the second cluster 26. The objective value is $\\dfrac{1}{3}(13+61+18) + \\dfrac{1}{2}(26) = 87\\tfrac{1}{3}$.`
  },
  {
    id: 12, topic: "6.1", modelCategory: "pca", difficulty: 4.0,
    stem: `<p>You are given the following biplot for a principal components analysis of sales of life insurance, health insurance, dental insurance, and disability insurance by agents:</p><p><img src="images/asm4_q12_biplot.png" class="q-img" alt="PCA biplot of insurance sales" /></p><p>You are given the following possible inferences from the biplot:</p><ol type="I"><li>Life, health, and dental insurance sales are correlated.</li><li>Bob did not sell a lot of life insurance.</li><li>Sue sold a lot of dental insurance.</li></ol><p>Determine which of these inferences are correct.</p>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The answer is not given by (A), (B), (C), or (D)" },
    answer: "A",
    explanation: `I can be deduced. II: Bob may have sold a lot of life insurance but very little health and dental. III: it is not clear whether Sue sold a lot of dental insurance or had a high first principal component score because she sold a lot of life or health insurance.`
  },
  {
    id: 13, topic: "2.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>In a multiple regression model of the form $y = \\beta_1 + \\beta_2 x_2 + \\beta_3 x_3 + \\beta_4 x_4 + \\varepsilon$, the value of $\\hat\\beta_3$ is estimated as 2.6, based on 10 data points. You are testing the hypothesis $H_0: \\beta_3 = 2$ against $H_1: \\beta_3 > 2$. The standard error of $\\hat\\beta_3$ is 0.2.</p><p>Which of the following statements is true?</p>`,
    options: {
      A: "Reject $H_0$ at 0.5% significance.",
      B: "Reject $H_0$ at 1% significance but not at 0.5% significance.",
      C: "Reject $H_0$ at 2.5% significance but not at 1% significance.",
      D: "Reject $H_0$ at 5% significance but not at 2.5% significance.",
      E: "Do not reject $H_0$ at 5% significance."
    },
    answer: "C",
    explanation: `The $t$ statistic is $T = \\dfrac{2.6-2}{0.2} = 3$ with $10 - 4 = 6$ degrees of freedom. Since 3 is between 2.4469 and 3.1427 (the 97.5th and 99th percentiles of $t_6$), reject $H_0$ at 2.5% but not at 1% significance.`
  },
  {
    id: 14, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>The relationship between type of claim on an auto insurance policy and type of vehicle is modeled using a cumulative proportional odds model.</p><p>Type of claim is an ordinal variable with the following categories:</p><ol type="1"><li>Property damage only</li><li>Bodily injury, no fatality</li><li>Fatality</li></ol><p>Type of car is a categorical variable with values coupe, sedan, SUV, and van.</p><p>Based on this model:</p><ol type="i"><li>The probability of claim type 1 for a sedan is 0.21.</li><li>The probability of claim type 2 for a sedan is 0.06.</li><li>The probability of claim type 1 for an SUV is 0.28.</li></ol><p>Determine the probability of claim type 2 for an SUV.</p>`,
    options: { A: "0.071", B: "0.074", C: "0.077", D: "0.080", E: "0.083" },
    answer: "A",
    explanation: `Cumulative odds of type 1 for a sedan are $0.21/0.79 = 0.265823$; cumulative odds of type 2 for a sedan are $0.27/0.73 = 0.369863$. Their ratio $0.718889$ is the relative cumulative odds of SUV to sedan. For an SUV, cumulative odds of type 2 are $0.28/0.72 = 0.388889$, so cumulative odds of type 2 are $0.541096$, giving $\\tau_2 = 0.541096/1.541096 = 0.351111$ and $P(\\text{type }2) = 0.351111 - 0.28 = 0.071111$.`
  },
  {
    id: 15, topic: "3.1", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>A generalized linear model uses a complementary log-log link. The form of the model is $g(\\pi) = \\beta_0 + \\beta_1 x_1$.</p><p>The estimated values are $\\hat\\beta_0 = 0.6$, $\\hat\\beta_1 = 0.4$.</p><p>Calculate the estimated mean when $x_1 = 0.8$.</p>`,
    options: { A: "0.92", B: "0.93", C: "0.94", D: "0.95", E: "0.96" },
    answer: "A",
    explanation: `Under the complementary log-log link, $g(\\pi) = \\ln(-\\ln(1-\\pi))$, so $\\pi = 1 - \\exp(-e^{\\beta_0+\\beta_1 x_1}) = 1 - e^{-2.5993} = 0.9187$.`
  },
  {
    id: 16, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>$Y$ is a Tweedie distribution, and $\\text{Var}(Y) = \\phi\\mu^{1.5}$.</p><p>Determine the canonical link function for $Y$.</p>`,
    options: { A: "$g(\\mu) = \\mu^{-2/3}$", B: "$g(\\mu) = \\mu^{-1/2}$", C: "$g(\\mu) = \\mu^{1/3}$", D: "$g(\\mu) = \\mu^{2/5}$", E: "$g(\\mu) = \\mu^{1/2}$" },
    answer: "B",
    explanation: `The canonical link is the inverse of $b'(\\theta)$, the mean. Since $\\text{Var}(Y) = \\phi(b')'(\\theta) = \\phi (b'(\\theta))^{1.5}$, letting $f = b'(\\theta)$ and solving $\\dfrac{df}{f^{1.5}} = d\\theta$ gives $f(\\theta) = 4/\\theta^2$, hence $g(\\mu) = 1/\\sqrt{\\mu}$.`
  },
  {
    id: 17, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>At a node in a classification tree, there are 30 observations of "yes" and 10 observations of "No". This node is split into two groups, one with 20 observations of "Yes" and 4 observations of "No" and the other group with the remainder of the observations.</p><p>Calculate the reduction in the overall Gini index from this split.</p>`,
    options: { A: "0.02", B: "0.04", C: "0.06", D: "0.08", E: "0.10" },
    answer: "A",
    explanation: `Before the split, the Gini index is $2\\left(\\dfrac{3}{4}\\right)\\left(\\dfrac{1}{4}\\right) = \\dfrac{3}{8}$. After the split, it is $0.6\\left(2\\left(\\dfrac{5}{6}\\right)\\left(\\dfrac{1}{6}\\right)\\right) + 0.4\\left(2\\left(\\dfrac{5}{8}\\right)\\left(\\dfrac{3}{8}\\right)\\right) = 0.354167$. The reduction is $0.375 - 0.354167 = 0.020833$.`
  },
  {
    id: 18, topic: "4.1", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>You are given the time series $2, 4, 7, 9, 6, 4, 8, 16$.</p><p>Calculate the lag 2 autocorrelation statistic.</p>`,
    options: { A: "-0.42", B: "-0.36", C: "-0.31", D: "-0.26", E: "-0.20" },
    answer: "C",
    explanation: `The sample mean is 7. The denominator is $(2-7)^2 + (4-7)^2 + \\cdots + (16-7)^2 = 130$. The numerator is $(-5)(0) + (-3)(-2) + (0)(-1) + (2)(-3) + (-1)(1) + (-3)(9) = -40$, so $r_2 = -40/130 = -0.3077$.`
  },
  {
    id: 19, topic: "3.2", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>A generalized linear model for a count variable is based on 8 observations. The response distribution is Poisson. The observed values are</p><p>$0,\\quad 0,\\quad 0,\\quad 0,\\quad 1,\\quad 1,\\quad 2,\\quad 4$</p><p>The identity link is selected. Calculate $l_0$, the maximized loglikelihood of the minimal model.</p>`,
    options: { A: "-11.9", B: "-11.0", C: "-10.1", D: "-9.4", E: "-8.7" },
    answer: "A",
    explanation: `The minimal model has only an intercept; for a Poisson model the likelihood is maximized at $\\hat\\lambda = \\bar y = 1$. Summing $-1 + y_i\\ln 1 - \\ln y_i!$ over all 8 observations gives $-8(1) - \\ln 2 - \\ln 24 = -11.8712$.`
  },
  {
    id: 20, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.5,
    stem: `<p>You are given the following 11 observations:</p><table class="q-table"><thead><tr><th>$x_1$</th><th>$x_2$</th><th>$y$</th></tr></thead><tbody><tr><td>10</td><td>4</td><td>15</td></tr><tr><td>12</td><td>2</td><td>14</td></tr><tr><td>12</td><td>10</td><td>19</td></tr><tr><td>12</td><td>16</td><td>24</td></tr><tr><td>15</td><td>6</td><td>8</td></tr><tr><td>15</td><td>17</td><td>30</td></tr><tr><td>17</td><td>4</td><td>27</td></tr><tr><td>17</td><td>13</td><td>15</td></tr><tr><td>19</td><td>15</td><td>30</td></tr><tr><td>20</td><td>3</td><td>18</td></tr><tr><td>20</td><td>10</td><td>24</td></tr></tbody></table><p>A decision tree splits the region up as follows:</p><p><img src="images/asm4_q20_tree.png" class="q-img" alt="decision tree partition of x1-x2 plane" /></p><p>Calculate the predicted value of $y$ for $x_1 = 18, x_2 = 11$.</p>`,
    options: { A: "19", B: "20", C: "21", D: "23", E: "24" },
    answer: "D",
    explanation: `(18,11) is in the bottom right rectangle ($16 < x_1 \\le 25$, $x_2 \\le 12$), whose training observations are $(17,4), (20,3), (20,10)$ with $y$ values 27, 18, 24. The average is $(27+18+24)/3 = 23$.`
  },
  {
    id: 21, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding dendrograms is/are true.</p><ol type="I"><li>The number of clusters is determined by the height of the split.</li><li>The closeness of observations is determined by their horizontal distance.</li><li>Observations that fuse at the bottom of the tree are similar.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `Closeness is determined by how high they fuse vertically, so II is false. I and III are true.`
  },
  {
    id: 22, topic: "5.1", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>A real-valued variable $Y$ is modeled as a function of two variables, $X_1$ and $X_2$. You are given the following observations:</p><table class="q-table"><thead><tr><th>$X_1$</th><th>$X_2$</th><th>$Y$</th></tr></thead><tbody><tr><td>2</td><td>4</td><td>23</td></tr><tr><td>3</td><td>2</td><td>32</td></tr><tr><td>3</td><td>5</td><td>36</td></tr><tr><td>4</td><td>1</td><td>27</td></tr><tr><td>4</td><td>4</td><td>39</td></tr><tr><td>4</td><td>6</td><td>44</td></tr><tr><td>5</td><td>3</td><td>28</td></tr><tr><td>5</td><td>6</td><td>50</td></tr><tr><td>6</td><td>5</td><td>41</td></tr></tbody></table><p>Use $K$-nearest neighbors regression with $K = 4$ to predict values.</p><p>Calculate the predicted value of $Y$ at $(4, 2)$.</p>`,
    options: { A: "29.5", B: "31.5", C: "33.5", D: "35.5", E: "37.5" },
    answer: "B",
    explanation: `The 4 nearest points are $(4,1), (3,2), (5,3), (4,4)$ with $Y$ values 27, 32, 28, 39; their average is $(27+32+28+39)/4 = 31.5$.`
  },
  {
    id: 23, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>The following two models were fit to 20 observations:</p><ul><li>Model 1: $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\varepsilon$</li><li>Model 2: $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\beta_4 X_4 + \\varepsilon$</li></ul><p>You are given:</p><ol type="i"><li>The $F$ statistic for testing $\\beta_3 = \\beta_4 = 0$ is 1.875.</li><li>$R^2$ for Model 1 is 0.589.</li></ol><p>Calculate $R^2$ for Model 2.</p>`,
    options: { A: "0.63", B: "0.64", C: "0.65", D: "0.66", E: "0.67" },
    answer: "E",
    explanation: `From the $F$ statistic, $1.875 = 7.5\\left(\\dfrac{R_2^2 - R_1^2}{1 - R_2^2}\\right)$; solving $0.25 - 0.25R_2^2 = R_2^2 - 0.589$ gives $R_2^2 = 0.6712$.`
  },
  {
    id: 24, topic: "3.1", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>For a generalized linear model for the probability of a claim:</p><ol type="i"><li>The Binomial distribution is selected.</li><li>The complementary log-log link is selected.</li><li>The model output is</li></ol><table class="q-table"><thead><tr><th>Parameter</th><th>$b$</th></tr></thead><tbody><tr><td>Intercept</td><td>-2.05</td></tr><tr><td>Gender—Male</td><td>0.40</td></tr><tr><td colspan="2">Age group</td></tr><tr><td>Under 25</td><td>1.55</td></tr><tr><td>Over 65</td><td>0.25</td></tr><tr><td colspan="2">Vehicle body</td></tr><tr><td>Coupe</td><td>-0.07</td></tr><tr><td>SUV</td><td>0.32</td></tr></tbody></table><p>Calculate the odds of a claim from a 34-year-old male driving an SUV.</p>`,
    options: { A: "0.25", B: "0.30", C: "0.35", D: "0.40", E: "0.45" },
    answer: "B",
    explanation: `First compute $g(\\pi) = -2.05 + 0.40 + 0.32 = -1.33$. For the complementary log-log link, $\\pi = 1 - \\exp(-e^{g(\\pi)}) = 0.232393$, so the odds are $\\pi/(1-\\pi) = 0.30275$.`
  },
  {
    id: 25, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>For a generalized linear model, which of the following would make it more likely that the model is accepted?</p><ol type="I"><li>Higher AIC</li><li>Higher BIC</li><li>Higher deviance</li><li>Higher Pearson chi-square statistic</li></ol>`,
    options: { A: "None", B: "I only", C: "II only", D: "III only", E: "IV only" },
    answer: "A",
    explanation: `For all of these statistics, the lower the value, the better the model.`
  },
  {
    id: 26, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding $K$-means clustering is/are true.</p><ol type="I"><li>$K$-means clustering is robust to perturbations in the data.</li><li>At each iteration of the algorithm, $Kn$ distances are calculated, where $n$ is the number of observations.</li><li>The algorithm may be used for distance measures such as correlation.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `I is false: no clustering method is robust to perturbations in the data. II is true. III is false: the $K$-means algorithm only works for squared Euclidean distance.`
  },
  {
    id: 27, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a linear regression of the form $y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$, you are given:</p><ol type="i"><li>There are 21 observations.</li><li>The fitted value of $\\hat\\beta_1$ is 1.674.</li><li>The residual sum of squares is 25.882.</li><li>$\\sum (x_i - \\bar{x})^2 = 30.12$.</li></ol><p>Calculate the upper bound of a 95% confidence interval for $\\beta_1$.</p>`,
    options: { A: "2.04", B: "2.06", C: "2.08", D: "2.10", E: "2.12" },
    answer: "B",
    explanation: `There are $21 - 2 = 19$ degrees of freedom, and $se(\\hat\\beta_1) = \\dfrac{\\sqrt{25.882/19}}{\\sqrt{30.12}} = 0.2127$. The 97.5th percentile of $t_{19}$ is 2.0930, so the upper bound is $1.674 + 2.0930(0.2127) = 2.1192$.`
  },
  {
    id: 28, topic: "4.2", modelCategory: "time_series", difficulty: 4.5,
    stem: `<p>A time series with 15 terms has been double exponentially smoothed. You are given:</p><ol type="1"><li>The smoothing parameter $\\omega = 0.3$.</li><li>$s_{15} = 72$.</li><li>$s_{15}^{(2)} = 56$.</li></ol><p>Calculate the forecast of $y_{18}$.</p>`,
    options: { A: "136", B: "152", C: "168", D: "184", E: "200" },
    answer: "E",
    explanation: `Holt's linear trend coefficients are $b_{0,15} = 2s_{15} - s_{15}^{(2)} = 88$ and $b_{1,15} = \\dfrac{1-\\omega}{\\omega}(s_{15} - s_{15}^{(2)}) = 37\\tfrac{1}{3}$. Then $\\hat y_{18} = 88 + 3(37\\tfrac{1}{3}) = 200$.`
  },
  {
    id: 29, topic: "3.3", modelCategory: "glm", difficulty: 3.5,
    stem: `<p>A zero-inflated model consists of a Poisson distribution with mean $\\lambda$ and a 0 component. The Poisson component has a weight of 0.8.</p><p>Determine which of the following statements is true for this model.</p><ol type="I"><li>The probability of 0 is 0.2.</li><li>The mean of the distribution is $0.8\\lambda$.</li><li>The probability of 2 is $\\lambda/2$ times the probability of 1.</li></ol>`,
    options: { A: "I and II only", B: "I and III only", C: "II and III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I is false: $P(0) = 0.2 + 0.8e^{-\\lambda}$. II is true by the double expectation formula. III is true since $P(2)/P(1) = \\lambda/2$ for the Poisson component.`
  },
  {
    id: 30, topic: "2.6", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>Linear regression models are fitted based on 15 observations. Four predictors are considered. Subset selection is used to select the most significant variables. The best models for each number of predictors are</p><table class="q-table"><thead><tr><th>Number of predictors</th><th>Lowest RSS</th></tr></thead><tbody><tr><td>0</td><td>82.4</td></tr><tr><td>1</td><td>41.3</td></tr><tr><td>2</td><td>37.5</td></tr><tr><td>3</td><td>33.8</td></tr><tr><td>4</td><td>30.3</td></tr></tbody></table><p>Determine the number of predictors in the model selected using adjusted $R^2$.</p>`,
    options: { A: "0", B: "1", C: "2", D: "3", E: "4" },
    answer: "E",
    explanation: `With Total SS $= 82.4$, adjusted $R^2 = 1 - \\dfrac{\\text{RSS}/(15-d-1)}{82.4/14}$. For $d = 4$: $1 - \\dfrac{30.3/10}{82.4/14} = 0.4852$, which is the maximum, so the 4-predictor model is selected.`
  },
  {
    id: 31, topic: "5.3", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements about random forests is/are true.</p><ol type="I"><li>Overfitting does not result no matter how high $B$ is.</li><li>A fixed number of predictors is considered at every split.</li><li>Random forests reduce variance.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `All three statements are true. III is true since the variance of the average of decorrelated trees is lower than the variance of the average of correlated trees.`
  },
  {
    id: 32, topic: "1.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>The random variable $X$ has four possible values: A, B, C, and D. The random variable $Y$ has three possible values: 1, 2, and 3. The probabilities of these values are as follows:</p><table class="q-table"><thead><tr><th>$x$</th><th>$\\Pr(X=x)$</th><th>$\\Pr(Y=1\\mid X=x)$</th><th>$\\Pr(Y=2\\mid X=x)$</th><th>$\\Pr(Y=3\\mid X=x)$</th></tr></thead><tbody><tr><td>A</td><td>0.40</td><td>0.45</td><td>0.25</td><td>0.30</td></tr><tr><td>B</td><td>0.30</td><td>0.35</td><td>0.40</td><td>0.25</td></tr><tr><td>C</td><td>0.20</td><td>0.30</td><td>0.35</td><td>0.35</td></tr><tr><td>D</td><td>0.10</td><td>0.20</td><td>0.50</td><td>0.30</td></tr></tbody></table><p>Calculate the Bayes error rate for a prediction of $Y$ based on $X$.</p>`,
    options: { A: "0.50", B: "0.55", C: "0.56", D: "0.57", E: "0.58" },
    answer: "E",
    explanation: `For A choose $Y=1$ (error 0.55), B choose $Y=2$ (error 0.6), C choose $Y=2$ or 3 (error 0.65), D choose $Y=2$ (error 0.5). Bayes error $= 0.4(0.55) + 0.3(0.6) + 0.2(0.65) + 0.1(0.5) = 0.58$.`
  },
  {
    id: 33, topic: "4.2", modelCategory: "time_series", difficulty: 3.5,
    stem: `<p>The time series $y_t$ is an AR(1) process of the form $y_t = 2 - 0.7 y_{t-1} + \\varepsilon_t$.</p><p>$y_T = 4$.</p><p>Calculate the 4-step ahead forecast, $\\hat{y}_{T+4}$.</p>`,
    options: { A: "1.18", B: "1.40", C: "1.62", D: "1.85", E: "2.02" },
    answer: "D",
    explanation: `$\\hat y_{T+1} = 2 - 0.7(4) = -0.8$, $\\hat y_{T+2} = 2 - 0.7(-0.8) = 2.56$, $\\hat y_{T+3} = 2 - 0.7(2.56) = 0.208$, $\\hat y_{T+4} = 2 - 0.7(0.208) = 1.8544$.`
  },
  {
    id: 34, topic: "3.2", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>For a generalized linear model for claim frequency, you are given:</p><ul><li>Response variable: Claim frequency</li><li>Response distribution: Negative binomial, overdispersion parameter = 1.3</li><li>Link: log</li></ul><table class="q-table"><thead><tr><th>Parameter</th><th>df</th><th>$b$</th></tr></thead><tbody><tr><td>Intercept</td><td>1</td><td>0.205</td></tr><tr><td colspan="3">Territory</td></tr><tr><td>A</td><td>2</td><td>0.000</td></tr><tr><td>B</td><td></td><td>0.132</td></tr><tr><td>C</td><td></td><td>0.198</td></tr><tr><td colspan="3">Number of Claims, Previous Year</td></tr><tr><td>0</td><td>2</td><td>0.000</td></tr><tr><td>1</td><td></td><td>0.405</td></tr><tr><td>2+</td><td></td><td>1.101</td></tr></tbody></table><p>Calculate the variance of the number of claims by an insured in Territory B who submitted one claim in the previous year.</p>`,
    options: { A: "2.1", B: "2.3", C: "2.5", D: "2.7", E: "2.9" },
    answer: "D",
    explanation: `$\\ln\\mu = 0.205 + 0.132 + 0.405 = 0.742$, so $\\mu = e^{0.742} = 2.100$. The variance is $1.3\\mu = 2.73$.`
  },
  {
    id: 35, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>Determine which of the following statements is/are true.</p><ol type="I"><li>Underfitting a model results in biased estimates.</li><li>Overfitting a model results in biased estimates.</li><li>Severe censoring of data results in biased estimates.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `Overfitting a model does not result in biased estimates, but underfitting and severe censoring do result in biased estimates.`
  }
];
