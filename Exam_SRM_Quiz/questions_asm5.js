// Exam SRM - ASM Practice Exam 5 (ASM Sample)
// 题目来源: ASM Sample/Practice Exam 05 (Questions + Solutions).pdf
// 35 道选择题，含题干、A-E 选项、官方答案与解析（ASM Exam SRM Study Manual 2022）。

window.PRACTICE_EXAM_ASM5 = [
  {
    id: 1, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>Determine which of the following increases the flexibility of a model.</p><ol type="I"><li>Increasing the number of predictors in a linear regression model.</li><li>Increasing the tuning parameter of a lasso.</li><li>Increasing the number of bootstrap samples used for bagging.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: `Increasing the number of predictors increases flexibility, while increasing the lasso tuning parameter forces fewer predictors and decreases flexibility. Increasing the number of bootstrap samples does not increase flexibility.`
  },
  {
    id: 2, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>An actuarial department is estimating the probability that students will end up in one of the following areas:</p><ol type="1"><li>Pricing</li><li>Financial Reporting</li><li>Investments</li></ol><p>A nominal logistic model is constructed. Explanatory variables are major in college and score on Exam SRM. Pricing is the reference level. The estimated parameters are:</p><table class="q-table"><thead><tr><th>Variable</th><th>Estimated $b$ for level 2</th><th>Estimated $b$ for level 3</th></tr></thead><tbody><tr><td>Intercept</td><td>-1.5</td><td>-1.1</td></tr><tr><td colspan="3">College Major</td></tr><tr><td>Math</td><td>1.2</td><td>0.8</td></tr><tr><td>Economics</td><td>0.2</td><td>1.8</td></tr><tr><td>Other</td><td>0.7</td><td>0.4</td></tr><tr><td colspan="3">Score on Exam SRM</td></tr><tr><td>Under 6</td><td>0.4</td><td>-0.4</td></tr><tr><td>6, 7</td><td>0.9</td><td>0.2</td></tr><tr><td>Over 7</td><td>0.5</td><td>0.9</td></tr></tbody></table><p>Calculate the probability that a math major who scored 8 on Exam SRM will end up in Investments.</p>`,
    options: { A: "0.40", B: "0.45", C: "0.50", D: "0.55", E: "0.60" },
    answer: "B",
    explanation: `$\\ln \\dfrac{\\pi_2}{\\pi_1} = -1.5 + 1.2 + 0.5 = 0.2$ and $\\ln \\dfrac{\\pi_3}{\\pi_1} = -1.1 + 0.8 + 0.9 = 0.6$. Hence $\\pi_1 = \\dfrac{1}{1+e^{0.2}+e^{0.6}} = 0.247309$ and $\\pi_3 = 0.247309 e^{0.6} = 0.450627$.`
  },
  {
    id: 3, topic: "4.1", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>You are given the first ten observations of a random walk, $y_1, \\ldots, y_{10}$:</p><p>$15,\\quad 18,\\quad 23,\\quad 25,\\quad 24,\\quad 28,\\quad 31,\\quad 32,\\quad 37,\\quad 40$</p><p>Calculate the width of an approximate 95% prediction interval for $y_{13}$.</p>`,
    options: { A: "7.7", B: "9.9", C: "11.1", D: "13.3", E: "15.5" },
    answer: "D",
    explanation: `The differences are $3, 5, 2, -1, 4, 3, 1, 5, 3$, with standard deviation $s_c = 1.9221$. The width is $4 s_c \\sqrt{3} = 13.3167$.`
  },
  {
    id: 4, topic: "3.1", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>The grade on Exam SRM is modeled as an ordinal random variable with four categories: Fail, 6, 7, 8+. The explanatory variable is hours of study ($x$) and the proportional cumulative odds model is used. The fitted parameters are</p><table class="q-table"><thead><tr><th>Variable</th><th>Estimated parameter</th></tr></thead><tbody><tr><td>Intercept</td><td></td></tr><tr><td>Fail</td><td>1.2</td></tr><tr><td>6</td><td>1.6</td></tr><tr><td>7</td><td>1.8</td></tr><tr><td>Hours of study</td><td>-0.01</td></tr></tbody></table><p>Calculate the probability of 7 or higher with 150 hours of study.</p>`,
    options: { A: "0.28", B: "0.33", C: "0.38", D: "0.43", E: "0.48" },
    answer: "E",
    explanation: `The systematic component for grade 6 is $-0.01(150) = -1.5$, so the cumulative odds of 6 or less are $e^{1.6-1.5} = 1.105171$ and $P(\\text{6 or less}) = 0.524979$. Thus $P(\\text{7 or higher}) = 0.475021 \\approx 0.48$.`
  },
  {
    id: 5, topic: "2.1", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>The following model relates $Y$ to $X$:</p><p>$$Y = \\exp(\\beta_0 + \\beta_1 X + \\varepsilon_i)$$</p><p>For 10 observations, you are given:</p><ol type="i"><li>$\\sum X_i = 13.5$</li><li>$\\sum \\ln Y_i = 9.681$</li><li>$\\sum X_i^2 = 19.57$</li><li>$\\sum (\\ln Y_i)^2 = 9.690$</li><li>$\\sum X_i \\ln Y_i = 13.697$</li></ol><p>Calculate the prediction of $Y$ when $X = 2$.</p>`,
    options: { A: "3.2", B: "3.6", C: "4.0", D: "4.4", E: "4.8" },
    answer: "B",
    explanation: `Regressing $\\ln Y$ on $X$ gives $\\hat\\beta_1 = 0.46665$ and $\\hat\\beta_0 = 0.33812$. The prediction when $X=2$ is $\\exp(0.33812 + 0.46665(2)) = 3.566$.`
  },
  {
    id: 6, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following is/are differences between $K$-means clustering and hierarchical clustering.</p><ol type="I"><li>One method forces every observation into a cluster; the other method allows for outliers.</li><li>One method uses within-cluster similarity; the other method uses between-cluster dissimilarity.</li><li>One method requires an initial assignment of clusters; the other method does not.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `I is false: both methods force every observation into a cluster. II and III are true, so (II and III only) is not listed.`
  },
  {
    id: 7, topic: "5.1", modelCategory: "decision_tree", difficulty: 5.0,
    stem: `<p>The variable $Y$ is modeled as a function of $X_1$ and $X_2$ using $K$-nearest neighbors regression with $K = 2$. The model is based on the following three pairs of observations:</p><p>$(5,9)\\quad (6,15)\\quad (8,12)$</p><p>At the point $(5,9)$, $Y = 102$.</p><p>Based on this model:</p><ol type="i"><li>When $X_1 = 4$ and $X_2 = 12$, then $\\hat Y = 91$</li><li>When $X_1 = 5$ and $X_2 = 12$, then $\\hat Y = 98$</li></ol><p>Determine the value of $\\hat Y$ when $X_1 = 7$ and $X_2 = 12$.</p>`,
    options: { A: "87.0", B: "91.0", C: "95.0", D: "99.5", E: "104.5" },
    answer: "A",
    explanation: `Let $x, y, z$ be the $Y$ values at $(5,9), (6,15), (8,12)$ with $x = 102$. From the two given points, averaging the two closest gives $\\frac{102+y}{2} = 91 \\Rightarrow y = 80$ and $\\frac{102+z}{2} = 98 \\Rightarrow z = 94$. At $(7,12)$ the two closest are $(6,15)$ and $(8,12)$, so $\\hat Y = (80+94)/2 = 87$.`
  },
  {
    id: 8, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>For a binomial generalized linear model based on 45 observations, the explanatory variables are:</p><ul><li>Time in system (continuous)</li><li>Time in system squared</li><li>Sex (male or female)</li><li>Department (4 levels)</li><li>Interaction of sex and department</li><li>The model has an intercept.</li></ul><p>The loglikelihood of the minimal model is $-182$ and the max-scaled $R^2$ is 0.361774.</p><p>Calculate the AIC.</p>`,
    options: { A: "Less than 365", B: "At least 365, but less than 375", C: "At least 375, but less than 385", D: "At least 385, but less than 395", E: "At least 395" },
    answer: "A",
    explanation: `There are $1 + 2 + 1 + 3 + (2-1)(4-1) = 10$ parameters. From $R^2 = 0.361774$, $l(b) = -171.9$, so $\\text{AIC} = 2(171.9 + 10) = 363.8$.`
  },
  {
    id: 9, topic: "6.1", modelCategory: "pca", difficulty: 4.0,
    stem: `<p>Observations of 3 variables are studied using principal component analysis. The loading matrix $\\phi_{ij}$ is</p><p>$$\\begin{pmatrix} 0.732 & 0.307 & 0.609 \\\\ 0.437 & 0.475 & -0.764 \\\\ -0.523 & 0.825 & 0.213 \\end{pmatrix}$$</p><p>where $\\phi_{ij}$ is the loading of $x_i$ on the $j^{\\text{th}}$ principal component.</p><p>The scores of the three components on the first observation are, in order, $1.220, 0.002, -1.279$.</p><p>Calculate an approximation of the first component of the first observation, $x_{11}$.</p>`,
    options: { A: "0.11", B: "0.22", C: "0.25", D: "0.58", E: "1.56" },
    answer: "A",
    explanation: `Using the first row of loadings: $x_{11} \\approx 1.220(0.732) + 0.002(0.307) - 1.279(0.609) = 0.1147$.`
  },
  {
    id: 10, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>A response variable has 2 possible values, A and B. A node of a classification tree has 100 observations with 65 As and 35 Bs. It is split into two groups. The first group has 60 As and 15 Bs and the second group has the remaining observations.</p><p>Calculate the decrease in cross-entropy resulting from the split.</p>`,
    options: { A: "0.06", B: "0.09", C: "0.12", D: "0.15", E: "0.18" },
    answer: "D",
    explanation: `Before the split, cross-entropy is $-0.65\\ln 0.65 - 0.35\\ln 0.35 = 0.64745$. After the split it is $-0.75(0.8\\ln 0.8 + 0.2\\ln 0.2) - 0.25(0.8\\ln 0.8 + 0.2\\ln 0.2) = 0.50040$. The decrease is $0.1470$.`
  },
  {
    id: 11, topic: "3.1", modelCategory: "glm", difficulty: 3.5,
    stem: `<p>A binomial generalized linear model uses a probit link. The form of the model is</p><p>$$g(\\pi) = \\beta_0 + \\beta_1 x_1$$</p><p>The estimated values are $\\hat\\beta_0 = 1$, $\\hat\\beta_1 = -0.1$.</p><p>Calculate the estimated mean when $x_1 = 4$.</p>`,
    options: { A: "0.1", B: "0.3", C: "0.5", D: "0.7", E: "0.9" },
    answer: "D",
    explanation: `With the probit link, $\\pi = \\Phi(\\beta_0 + \\beta_1 x_1) = \\Phi(1 - 0.1(4)) = \\Phi(0.6) = 0.7257$.`
  },
  {
    id: 12, topic: "4.3", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>To validate a time series model based on 20 observations, the first 16 observations were used as a model development subset and the remaining 4 observations were used as a validation subset. The actual and fitted values for those 4 observations are</p><table class="q-table"><thead><tr><th>$t$</th><th>$y_t$</th><th>$\\hat{y}_t$</th></tr></thead><tbody><tr><td>17</td><td>8</td><td>9</td></tr><tr><td>18</td><td>12</td><td>15</td></tr><tr><td>19</td><td>14</td><td>18</td></tr><tr><td>20</td><td>22</td><td>20</td></tr></tbody></table><p>Calculate the MAPE.</p>`,
    options: { A: "14.8", B: "15.8", C: "16.8", D: "17.8", E: "18.8" },
    answer: "E",
    explanation: `$\\text{MAPE} = \\dfrac{100}{4}\\left(\\dfrac{1}{8} + \\dfrac{3}{12} + \\dfrac{4}{14} + \\dfrac{2}{22}\\right) = 18.79$.`
  },
  {
    id: 13, topic: "4.3", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>The time series $y_t$ follows an AR(1) process of the form</p><p>$$y_t = 0.6 y_{t-1} + \\varepsilon_t$$</p><p>with $\\text{Var}(\\varepsilon_t) = 100$.</p><p>Calculate the variance of a 3-step ahead forecast.</p>`,
    options: { A: "136", B: "149", C: "153", D: "160", E: "196" },
    answer: "B",
    explanation: `$\\text{Var}(\\hat y_{T+3}) = s_e^2\\sum_{i=1}^{3} 0.6^{2(i-1)} = 100(1 + 0.6^2 + 0.6^4) = 148.96$.`
  },
  {
    id: 14, topic: "3.3", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>A generalized linear model for drivers is based on 5 observations. Drivers are in Class 0 or Class 1. The response variable is Bernoulli. Actual and fitted values are</p><table class="q-table"><thead><tr><th>Actual class</th><th>0</th><th>0</th><th>0</th><th>1</th><th>1</th></tr></thead><tbody><tr><th>Fitted probability of Class 1</th><th>0.16</th><th>0.24</th><th>$x$</th><th>0.56</th><th>0.68</th></tr></tbody></table><p>The deviance statistic is 3.3255. Determine $x$.</p>`,
    options: { A: "0.22", B: "0.23", C: "0.24", D: "0.25", E: "0.26" },
    answer: "A",
    explanation: `Half the deviance is $1.66275 = -\\ln(1-0.16) + \\ln(1-0.24) + \\ln(1-x) + \\ln 0.56 + \\ln 0.68$, so $-\\ln(1-x) = 0.24848$ and $x = 0.22$.`
  },
  {
    id: 15, topic: "6.2", modelCategory: "clustering", difficulty: 5.0,
    stem: `<p>You are performing a $K$-means cluster analysis on a set of data. The data has been initialized with 3 clusters as follows:</p><table class="q-table"><thead><tr><th>Cluster</th><th>Data Point</th></tr></thead><tbody><tr><td>A</td><td>(3,5)</td></tr><tr><td>A</td><td>(6,2)</td></tr><tr><td>A</td><td>(9,2)</td></tr><tr><td>A</td><td>(10,7)</td></tr><tr><td>B</td><td>(2,6)</td></tr><tr><td>B</td><td>(2,8)</td></tr><tr><td>B</td><td>(4,3)</td></tr><tr><td>B</td><td>(8,1)</td></tr><tr><td>C</td><td>(5,1)</td></tr><tr><td>C</td><td>(6,6)</td></tr><tr><td>C</td><td>(8,4)</td></tr><tr><td>C</td><td>(9,3)</td></tr></tbody></table><p>A single iteration of the algorithm is performed using squared Euclidean distance between points.</p><p>Calculate the number of data points that move from one cluster to another.</p>`,
    options: { A: "4", B: "5", C: "6", D: "7", E: "8" },
    answer: "C",
    explanation: `The centroids are A: $(7,4)$, B: $(4,4.5)$, C: $(7,3.5)$. Reassigning by nearest centroid gives A: $(10,7), (6,6)^*, (8,4)^*$; B: $(3,5)^*, (2,6), (2,8), (4,3)$; C: $(6,2)^*, (9,2)^*, (8,1)^*, (5,1), (9,3)$ — 6 points move.`
  },
  {
    id: 16, topic: "6.1", modelCategory: "pca", difficulty: 4.5,
    stem: `<p>Principal component analysis is applied to a set of observations of 2 variables. The score of the observation $(4,3)$ on the first principal component is 4.3077. The loading of the first principal component on the first variable is greater than 0 and less than 0.5.</p><p>Calculate the loading of the first principal component on the first variable.</p>`,
    options: { A: "0.32", B: "0.34", C: "0.36", D: "0.38", E: "0.40" },
    answer: "D",
    explanation: `Let $\\phi$ be the first loading. Then $4.3077 = 4\\phi + 3\\sqrt{1-\\phi^2}$. Solving $25\\phi^2 - 34.4616\\phi + 9.5563 = 0$ gives $\\phi = 0.3846$.`
  },
  {
    id: 17, topic: "5.3", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements about bagging is/are true.</p><ol type="I"><li>In out-of-bag validation, approximately $B/3$ predictions are made for each observation.</li><li>The test MSE for out-of-bag validation is U shaped as a function of $B$.</li><li>For $B$ sufficiently large, out-of-bag error is virtually equivalent to leave-one-out-cross-validation error.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I and III are true, but II is false: as $B$ grows larger, test error settles down and becomes flat.`
  },
  {
    id: 18, topic: "3.3", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>In a heterogeneity model</p><ol type="i"><li>The distribution of $y_i | a_i$ is Poisson with mean 0.2.</li><li>The log link is used.</li><li>$e^{a_i}$ follows a gamma distribution with mean 0.1 and variance 0.6.</li></ol><p>Calculate the overdispersion factor.</p>`,
    options: { A: "1.06", B: "1.12", C: "1.24", D: "1.30", E: "1.36" },
    answer: "B",
    explanation: `$\\text{E}[y_i] = 0.2$ and $\\text{Var}(y_i) = 0.2 + 0.2^2(0.6) = 0.224$, so the overdispersion factor is $0.224/0.2 = 1.12$.`
  },
  {
    id: 19, topic: "2.6", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>In a linear model with an intercept, variables are selected using subset selection. The model is based on 100 observations. The total sum of squares is 4184. The RSS when all 15 predictors are included in the model is 252.</p><p>Mallows' $C_p$ is used to select the best model among models with different numbers of predictors.</p><p>The model with 6 predictors is selected. The RSS for the best model with 5 predictors is less than $x$.</p><p>Determine the highest possible value of $x$.</p>`,
    options: { A: "422", B: "430", C: "442", D: "454", E: "468" },
    answer: "E",
    explanation: `Adding 1 to $p$ increases $C_p$ by 2, so the RSS must decrease by $2s^2$, where $s^2 = \\dfrac{252}{100-15-1} = 3$. Hence RSS must decrease by 6, so the highest possible value of $x$ is $474 - 6 = 468$.`
  },
  {
    id: 20, topic: "2.1", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>For a linear regression with 2 variables and an intercept based on 5 observations, you are given</p><table class="q-table"><thead><tr><th>$i$</th><th>Leverage</th><th>Residual</th></tr></thead><tbody><tr><td>1</td><td>0.8831</td><td>0.7737</td></tr><tr><td>2</td><td>0.3534</td><td>-1.8664</td></tr><tr><td>3</td><td>0.5246</td><td>0.9216</td></tr><tr><td>4</td><td>0.3670</td><td>0.5549</td></tr><tr><td>5</td><td>0.8738</td><td>-0.3838</td></tr></tbody></table><p>Calculate the PRESS statistic.</p>`,
    options: { A: "11", B: "13", C: "15", D: "55", E: "66" },
    answer: "E",
    explanation: `$\\text{PRESS} = \\sum\\left(\\dfrac{e_i}{1-h_i}\\right)^2 = \\left(\\dfrac{0.7737}{1-0.8831}\\right)^2 + \\cdots + \\left(\\dfrac{-0.3838}{1-0.8738}\\right)^2 = 65.9115$.`
  },
  {
    id: 21, topic: "2.7", modelCategory: "linear_model", difficulty: 3.0,
    stem: `<p>With respect to shrinkage methods, which of the following statements are true?</p><ol type="I"><li>The Bayesian interpretation of the lasso is to assign the double-exponential distribution as a prior for the coefficients $\\beta_j$.</li><li>Ridge regression may be used for feature selection.</li><li>For all shrinkage methods, variance is a non-increasing function of the tuning parameter.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I and III are true. Ridge regression shrinks coefficients but does not set them equal to 0, so II is false.`
  },
  {
    id: 22, topic: "3.3", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>For a Poisson regression, you are given the following actual and fitted values:</p><table class="q-table"><thead><tr><th>$k$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><th>$y_k$</th><th>1</th><th>2</th><th>3</th><th>3</th><th>2</th></tr><tr><th>$\\hat{y}_k$</th><th>0.7</th><th>1.6</th><th>2.5</th><th>3.5</th><th>2.5</th></tr></tbody></table><p>Determine the observation with the highest deviance residual in absolute value.</p>`,
    options: { A: "$k = 1$", B: "$k = 2$", C: "$k = 3$", D: "$k = 4$", E: "$k = 5$" },
    answer: "A",
    explanation: `The squared deviance residuals are $d_1^2 = 0.1133$, $d_2^2 = 0.0926$, $d_3^2 = 0.0939$, $d_4^2 = 0.0751$, $d_5^2 = 0.1074$, so $k=1$ has the largest absolute deviance residual.`
  },
  {
    id: 23, topic: "2.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>For a regression model of the form $y = \\beta_0 + \\beta_1 x + \\varepsilon$ based on 89 observations, you are given:</p><ol type="i"><li>$\\bar{x} = 85.19$</li><li>$s_x = 9.02$</li><li>$x_{35} = 92.03$</li></ol><p>Calculate the leverage of $x_{35}$.</p>`,
    options: { A: "0.015", B: "0.016", C: "0.017", D: "0.018", E: "0.019" },
    answer: "D",
    explanation: `$h_{35,35} = \\dfrac{1}{89} + \\dfrac{(92.03-85.19)^2}{9.02^2(88)} = 0.01777 \\approx 0.018$.`
  },
  {
    id: 24, topic: "2.7", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>A linear regression model based on 5 observations is of the form $y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\varepsilon_i$. The values of the variables are</p><table class="q-table"><thead><tr><th>$i$</th><th>$x_{i1}$</th><th>$x_{i2}$</th><th>$y_i$</th></tr></thead><tbody><tr><td>1</td><td>3</td><td>24</td><td>60</td></tr><tr><td>2</td><td>5</td><td>29</td><td>64</td></tr><tr><td>3</td><td>8</td><td>34</td><td>70</td></tr><tr><td>4</td><td>9</td><td>38</td><td>79</td></tr><tr><td>5</td><td>10</td><td>50</td><td>87</td></tr></tbody></table><p>$\\bar{x}_1 = 7$, $\\bar{x}_2 = 35$, $\\sum(x_{i1}-\\bar{x}_1)^2 = 34$, $\\sum(x_{i2}-\\bar{x}_2)^2 = 392$, $\\bar{y} = 72$, $\\sum(y_i-\\bar{y})^2 = 486$.</p><p>Calculate the VIF of $x_1$.</p>`,
    options: { A: "5.2", B: "5.7", C: "6.4", D: "6.8", E: "7.3" },
    answer: "C",
    explanation: `$\\sum x_{i1}x_{i2} = 1331$, so $\\sum(x_{i1}-\\bar x_1)(x_{i2}-\\bar x_2) = 1331 - 5(7)(35) = 106$. Then $R_{1\\cdot 2}^2 = \\dfrac{106^2}{34(392)} = 0.843037$ and $\\text{VIF}_1 = \\dfrac{1}{1-0.843037} = 6.3709$.`
  },
  {
    id: 25, topic: "2.1", modelCategory: "linear_model", difficulty: 3.5,
    stem: `<p>In a normal linear regression model, you are given:</p><ol type="i"><li>There are 18 observations.</li><li>There are 3 explanatory variables and an intercept.</li><li>The unbiased sample variance of the response variable is 32.8.</li><li>The deviance is $D = 302$.</li></ol><p>Calculate $R^2$.</p>`,
    options: { A: "0.46", B: "0.56", C: "0.66", D: "0.76", E: "0.86" },
    answer: "A",
    explanation: `Total SS $= 32.8(17) = 557.6$ and Error SS $= 302$, so $R^2 = 1 - \\dfrac{302}{557.6} = 0.4584$.`
  },
  {
    id: 26, topic: "4.3", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>For a GARCH model, you are given:</p><ol type="i"><li>The unconditional variance of the error term is 220.</li><li>$$\\sigma_t^2 = 0.22\\sigma_{t-1}^2 - 0.08\\sigma_{t-2}^2 - w + 0.35\\varepsilon_{t-1}^2 + 0.15\\varepsilon_{t-2}^2$$</li></ol><p>Determine $w$.</p>`,
    options: { A: "44", B: "48", C: "66", D: "88", E: "96" },
    answer: "A",
    explanation: `The unconditional variance satisfies $220 = \\dfrac{w}{1 - 0.22 - 0.08 - 0.35 - 0.15} = \\dfrac{w}{0.2}$, hence $w = 0.2(220) = 44$.`
  },
  {
    id: 27, topic: "2.1", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>A linear regression model has the form $y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\varepsilon_i$.</p><p>You are given:</p><ol type="i"><li>There are 28 observations.</li><li>The fitted value of $\\hat\\beta_2$ is 12.456.</li><li>$(X'X)^{-1} = \\begin{pmatrix} -0.566 & -0.322 & -1.478 \\\\ -0.322 & 0.011 & -0.014 \\\\ -1.478 & 0.048 & 0.241 \\end{pmatrix}$</li><li>The residual standard deviation is 8.0882.</li></ol><p>Calculate the partial correlation of $y$ and $x_2$.</p>`,
    options: { A: "0.09", B: "0.20", C: "0.31", D: "0.42", E: "0.53" },
    answer: "E",
    explanation: `$se(\\hat\\beta_2) = 8.0882\\sqrt{0.241} = 3.9706$, so $t = 12.456/3.9706 = 3.1371$. The partial correlation is $\\dfrac{t}{\\sqrt{t^2 + 28 - (2+1)}} = 0.5315$.`
  },
  {
    id: 28, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>A linear regression model has the form $y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\varepsilon_i$.</p><p>You are given:</p><ol type="i"><li>There are 15 observations.</li><li>The fitted value of $\\hat\\beta_1$ is 4.986.</li><li>$(X'X)^{-1} = \\begin{pmatrix} 0.825 & -0.029 & -0.065 \\\\ -0.029 & 0.010 & -0.014 \\\\ -0.065 & -0.014 & 0.035 \\end{pmatrix}$</li><li>The residual standard deviation is 11.155.</li></ol><p>The null hypothesis is $H_0: \\beta_1 = 3$. The alternative hypothesis is $H_1: \\beta_1 > 3$.</p><p>Determine which of the following statements is true.</p>`,
    options: {
      A: "Do not reject $H_0$ at 10% significance.",
      B: "Reject $H_0$ at 10% significance but not at 5% significance.",
      C: "Reject $H_0$ at 5% significance but not at 2.5% significance.",
      D: "Reject $H_0$ at 2.5% significance but not at 1% significance.",
      E: "Reject $H_0$ at 1% significance."
    },
    answer: "B",
    explanation: `$se(\\hat\\beta_1) = 11.155\\sqrt{0.010} = 1.1155$, so $t = \\dfrac{4.986-3}{1.1155} = 1.7804$ with 12 df. This is between 1.7823 (95th percentile) and 1.3562 (90th percentile), so reject at 10% but not 5%.`
  },
  {
    id: 29, topic: "5.3", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding bagging is/are true.</p><ol type="I"><li>Each training data set used in bagging has $n$ components.</li><li>Choosing $B$ too high can result in overfitting.</li><li>Bagging is not useful for classification settings.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: `I is true, although the $\\pi$ components may (and usually do) include duplicates. II and III are not true.`
  },
  {
    id: 30, topic: "2.6", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>A least squares model with a large number of predictors is fitted to 92 observations. To reduce the number of predictors, forward stepwise selection is performed.</p><p>For a model with $k$ predictors, $\\text{RSS} = c_k$. The estimated variance of the error is $\\hat\\sigma^2 = 25$.</p><p>Determine the value of $c_d - c_{d+1}$ for which you would be indifferent between the $d+1$-predictor model and the $d$-predictor model based on BIC.</p>`,
    options: { A: "108", B: "113", C: "118", D: "123", E: "128" },
    answer: "B",
    explanation: `Using $\\text{BIC} = \\dfrac{n}{s^2}\\left(\\text{RSS} + \\frac{\\ln n}{n} d s^2\\right)$, indifference requires $c_d + d\\ln(92)(25) = c_{d+1} + (d+1)\\ln(92)(25)$, hence $c_d - c_{d+1} = \\ln(92)(25) = 113.0$.`
  },
  {
    id: 31, topic: "6.1", modelCategory: "pca", difficulty: 4.5,
    stem: `<p>Linear regression is performed based on 5 observations. The regression is based on 2 predictors and an intercept. To reduce the dimension, principal component regression is performed. Only the first principal component is used in the regression.</p><p>You are given</p><table class="q-table"><thead><tr><th>$i$</th><th>$x_{i1}$</th><th>$x_{i2}$</th><th>$y_i$</th></tr></thead><tbody><tr><td>1</td><td>-1</td><td>0</td><td>-4</td></tr><tr><td>2</td><td>-2</td><td>4</td><td>-2</td></tr><tr><td>3</td><td>-1</td><td>1</td><td>0</td></tr><tr><td>4</td><td>1</td><td>-3</td><td>2</td></tr><tr><td>5</td><td>3</td><td>-2</td><td>4</td></tr></tbody></table><p>The loadings of the principal component are $-0.6$ on $x_1$, $0.8$ on $x_2$.</p><p>Calculate the fitted coefficient of $z_1$, the first principal component, in the regression.</p>`,
    options: { A: "-0.73", B: "-0.62", C: "-0.51", D: "-0.42", E: "-0.31" },
    answer: "A",
    explanation: `Since all means are 0, $z_1 = -0.6x_1 + 0.8x_2$, giving $z = (0.6, 4.4, 1.4, -3, -3.4)$; then $\\hat\\beta = \\dfrac{\\sum z_i y_i}{\\sum z_i^2} = -0.72917$.`
  },
  {
    id: 32, topic: "2.7", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>A regression model for auto collision claim costs is of the form $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\varepsilon$, where $x_1$ is the CPI and $x_2$ is an index of the cost of gasoline. The model is based on the following 5 observations:</p><table class="q-table"><thead><tr><th>Claim costs</th><th>CPI</th><th>Gas cost index</th></tr></thead><tbody><tr><td>100</td><td>2.651</td><td>3.045</td></tr><tr><td>102</td><td>2.782</td><td>2.974</td></tr><tr><td>105</td><td>2.805</td><td>3.146</td></tr><tr><td>109</td><td>2.873</td><td>3.357</td></tr><tr><td>116</td><td>2.904</td><td>3.104</td></tr></tbody></table><p>To test whether the two explanatory variables are collinear, the VIF is calculated. You are given:</p><ol type="i"><li>$s_{x_1}^2 = 0.009625$</li><li>$s_{x_2}^2 = 0.0209767$</li><li>$\\sum(x_{i1}-\\bar x_1)(x_{i2}-\\bar x_2) = 0.029492$</li></ol><p>Calculate the VIF of $x_1$.</p>`,
    options: { A: "1.4", B: "1.6", C: "1.8", D: "2.0", E: "2.2" },
    answer: "A",
    explanation: `$R^2 = \\dfrac{0.029492^2}{4(0.009625)(0.0209767)} = 0.26820$, so $\\text{VIF} = \\dfrac{1}{1-0.26820} = 1.3665 \\approx 1.4$.`
  },
  {
    id: 33, topic: "6.2", modelCategory: "clustering", difficulty: 4.5,
    stem: `<p>You are given the following six observations of a single variable:</p><p>$21,\\quad 30,\\quad 40,\\quad 51,\\quad 63,\\quad x$</p><p>They are analyzed using hierarchical cluster analysis with average linkage and Euclidean distance. After two fusions, the clusters are $\\{21,30\\}, \\{40,51\\}, \\{63\\}$, and $\\{x\\}$.</p><p>Determine the highest integer value of $x$ for which the next fusion would be $\\{63, x\\}$.</p>`,
    options: { A: "76", B: "78", C: "80", D: "82", E: "84" },
    answer: "C",
    explanation: `The distance between $\\{21,30\\}$ and $\\{40,51\\}$ is $0.25(19+30+10+21) = 20$, whereas the distance between $\\{40,51\\}$ and $\\{63\\}$ is $0.5(23+12) = 17.5$. As long as $x - 63 \\le 17.5$, i.e. $x \\le 80.5$, $\\{x\\}$ links to $\\{63\\}$ at the next iteration, so the highest integer value is 80.`
  },
  {
    id: 34, topic: "4.3", modelCategory: "time_series", difficulty: 4.5,
    stem: `<p>The Holt-Winters model is used to forecast a time series. The last available value of the series is for period 20.</p><p>You are given:</p><ol type="i"><li>$y_{19} = 185$ and $y_{20} = 199$</li><li>$b_{0,19} = 190$ and $b_{1,19} = 2$</li><li>$\\omega_1 = 0.6$ and $\\omega_2 = 0.7$</li><li>The series is not seasonal; $\\omega_3 = 0$.</li></ol><p>Determine the predicted value of the series for period 21.</p>`,
    options: { A: "196", B: "198", C: "200", D: "202", E: "204" },
    answer: "B",
    explanation: `First generate $b_{0,20} = 0.4(199) + 0.6(190 + 2) = 194.8$ and $b_{1,20} = 0.3(194.8 - 190) + 0.7(2) = 2.84$. The forecast is $194.8 + 2.84 = 197.64 \\approx 198$.`
  },
  {
    id: 35, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding hierarchical clustering is/are true.</p><ol type="I"><li>If two different people are given the same data and perform one iteration of the algorithm, their results at that point will be the same, regardless of the linkage they used.</li><li>At each iteration of the algorithm, the number of clusters will be greater than the number of clusters in the previous iteration of the algorithm.</li><li>The algorithm needs to be run only once, regardless of how many clusters are ultimately decided to use.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I is true since the distance between single points is the same regardless of linkage. II is false: the number of clusters goes down by 1 at each iteration. III is true.`
  }
];
