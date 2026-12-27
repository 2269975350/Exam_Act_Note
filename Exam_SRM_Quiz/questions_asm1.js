// Exam SRM - ASM Practice Exam 1 (ASM Sample)
// 题目来源: ASM Sample/Practice Exam 01 (Questions + Solutions).pdf
// 35 道选择题，含题干、A-E 选项、官方答案与解析（ASM Exam SRM Study Manual 2022）。

window.PRACTICE_EXAM_ASM1 = [
  {
    id: 1, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>A life insurance company is underwriting a potential insured as Preferred or Standard, for the purpose of determining the premium. Insureds with lower expected mortality rates are Preferred. The company will use factors such as credit rating, occupation, and blood pressure. The company constructs a decision tree, based on its past experience, to determine whether the potential insured is Preferred or Standard.</p><p>Determine, from a statistical learning perspective, which of the following describes this underwriting method.</p><ol type="I"><li>Classification setting</li><li>Parametric</li><li>Supervised</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `Classification setting—the company is choosing a class. Supervised—there is something being predicted. But decision trees are not parametric.`
  },
  {
    id: 2, topic: "3.1", modelCategory: "glm", difficulty: 3.5,
    stem: `<p>An insurance company is modeling the probability of a claim using logistic regression. The explanatory variable is vehicle value. Vehicle value is banded, and the value of the variable is 1, 2, 3, 4, 5, or 6, depending on the band. Band 1 is the reference level.</p><p>The fitted value of the $\\beta$ corresponding to band 4 is $-0.695$.</p><p>Let $O_1$ be the odds of a claim for a policy in band 1, and $O_4$ the odds of a claim for a policy in band 4.</p><p>Determine $O_4/O_1$.</p>`,
    options: { A: "0.30", B: "0.35", C: "0.40", D: "0.45", E: "0.50" },
    answer: "E",
    explanation: `In logistic regression, $g(\\mu)$ is the logarithm of the odds, so we must exponentiate $\\beta$ to obtain the odds ratio: $e^{-0.695} = 0.4991 \\approx 0.50$.`
  },
  {
    id: 3, topic: "3.1", modelCategory: "glm", difficulty: 2.5,
    stem: `<p>Auto liability claim size is modeled using a generalized linear model. Based on an analysis of the data, it is believed that the coefficient of variation of claim size is constant.</p><p>Which of the following response distributions would be most appropriate to use?</p>`,
    options: { A: "Poisson", B: "Normal", C: "Gamma", D: "Inverse Gamma", E: "Inverse Gaussian" },
    answer: "C",
    explanation: `The square of the coefficient of variation is the variance divided by the square of the mean. If it is constant, then variance is proportional to mean squared, which is the Gamma variance function.`
  },
  {
    id: 4, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>You are given the following output from a GLM to estimate loss size:</p><p>(i) Distribution selected is Inverse Gaussian.</p><p>(ii) The link is $g(\\mu) = 1/\\mu^2$.</p><table class="q-table"><thead><tr><th>Parameter</th><th>$\\hat\\beta$</th></tr></thead><tbody><tr><td>Intercept</td><td>0.00279</td></tr><tr><td colspan="2">Vehicle Body</td></tr><tr><td>Coupe</td><td>0.002</td></tr><tr><td>Sedan</td><td>-0.001</td></tr><tr><td>SUV</td><td>0.003</td></tr><tr><td>Vehicle Value (000)</td><td>-0.00007</td></tr><tr><td colspan="2">Area</td></tr><tr><td>B</td><td>-0.025</td></tr><tr><td>C</td><td>0.015</td></tr><tr><td>D</td><td>0.005</td></tr></tbody></table><p>Calculate mean loss size for a sedan with value 25,000 from Area A.</p>`,
    options: { A: "80", B: "160", C: "320", D: "640", E: "1280" },
    answer: "B",
    explanation: `Area A is the base level, so nothing is added to $g(\\mu)$ for it. $g(\\mu) = 0.00279 - 0.001 + 25(-0.00007) = 0.00004$, so $1/\\mu^2 = 0.00004$ and $\\mu = \\sqrt{1/0.00004} = 158.11$.`
  },
  {
    id: 5, topic: "2.6", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>For a generalized linear model,</p><ol type="i"><li>There are 72 observations.</li><li>There are 25 parameters.</li><li>The loglikelihood is $-361.24$.</li></ol><p>You are considering adding a cubic polynomial variable. Determine the lowest loglikelihood for which this additional variable would not be rejected at 1% significance.</p>`,
    options: { A: "-358", B: "-356", C: "-354", D: "-352", E: "-350" },
    answer: "B",
    explanation: `A cubic polynomial adds 3 parameters. The 99th percentile of chi-square with 3 df is 11.345; twice the difference in log-likelihoods must exceed 11.345, so the loglikelihood must increase by more than 5.67. Then $-361.24 + 5.67 = -355.57$.`
  },
  {
    id: 6, topic: "6.1", modelCategory: "pca", difficulty: 4.5,
    stem: `<p>In a principal components analysis, there are 2 variables. The loading of the first principal component on the first variable is $-0.6$ and the loading of the first principal component on the second variable is positive. The variables have been centered at 0.</p><p>For the observation $(0.4, x_2)$, the first principal component score is 0.12.</p><p>Determine $x_2$.</p>`,
    options: { A: "0.25", B: "0.30", C: "0.35", D: "0.40", E: "0.45" },
    answer: "E",
    explanation: `The second loading is $\\sqrt{1-0.6^2} = 0.8$, so $-0.6(0.4) + 0.8x_2 = 0.12$, giving $x_2 = 0.45$.`
  },
  {
    id: 7, topic: "2.7", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>Determine which of the following statements is/are true.</p><ol type="I"><li>The lasso is a more flexible approach than linear regression.</li><li>Flexible approaches lead to more accurate predictions.</li><li>Generally, more flexible approaches result in less bias.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I is false: the lasso is more restrictive than linear regression. II is false: flexible approaches may overfit and not lead to more accurate predictions. III is true: greater flexibility generally reduces bias.`
  },
  {
    id: 8, topic: "2.6", modelCategory: "linear_model", difficulty: 5.5,
    stem: `<p>A generalized linear model for automobile insurance with 40 observations has the following explanatory variables:</p><ul><li>SEX (male or female)</li><li>AGE (4 levels)</li><li>TYPE OF VEHICLE (sedan, coupe, SUV, van)</li><li>MILES DRIVEN (continuous variable)</li><li>USE (business, pleasure, farm)</li></ul><p>Model I includes all of these variables and an intercept. Model II is the same as Model I except that it excludes USE. You have the following statistics from these models:</p><table class="q-table"><thead><tr><th></th><th>Deviance</th><th>AIC</th></tr></thead><tbody><tr><td>Model I</td><td>23.12</td><td>58.81</td></tr><tr><td>Model II</td><td></td><td>62.61</td></tr></tbody></table><p>Using the likelihood ratio test, which of the following statements is correct?</p>`,
    options: {
      A: "Reject Model II at 0.5% significance.",
      B: "Reject Model II at 1.0% significance but not at 0.5% significance.",
      C: "Reject Model II at 2.5% significance but not at 1.0% significance.",
      D: "Reject Model II at 5.0% significance but not at 2.5% significance.",
      E: "Do not reject Model II at 5.0% significance."
    },
    answer: "C",
    explanation: `USE has 3 levels, so Model II has 2 fewer parameters than Model I. Since $AIC = -2\\ell + 2k$ (up to a constant), $AIC_{II} - AIC_{I} = 2(\\ell_{I} - \\ell_{II}) - 2(2) = 62.61 - 58.81 = 3.80$, giving the likelihood ratio statistic $2(\\ell_{I} - \\ell_{II}) = 7.80$. With 2 degrees of freedom, the critical values are 7.378 at 2.5% and 9.210 at 1%, so $7.378 < 7.80 < 9.210$: reject Model II at 2.5% significance but not at 1%. (Model II's deviance is not provided.)`
  },
  {
    id: 9, topic: "6.2", modelCategory: "clustering", difficulty: 4.5,
    stem: `<p>You are given the following two clusters:</p><p>$\\{(8,2), (9,7), (12,5)\\}$ and $\\{(10,3), (11,1)\\}$.</p><p>Calculate the dissimilarity measure between the clusters using Euclidean distance and average linkage.</p>`,
    options: { A: "3.6", B: "3.7", C: "3.8", D: "3.9", E: "4.0" },
    answer: "C",
    explanation: `Average all 6 pairwise Euclidean distances: $\\frac{1}{6}(\\sqrt{5}+\\sqrt{17}+\\sqrt{8}+\\sqrt{10}+\\sqrt{40}+\\sqrt{17}) = 3.7996 \\approx 3.8$.`
  },
  {
    id: 10, topic: "2.1", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>A normal linear model with 2 variables and an intercept is based on 45 observations. $\\hat{y}_i$ is the fitted value of $y_i$, and $\\hat{y}_{(i)}$ is the fitted value of $y_i$ if observation $i$ is removed. You are given:</p><ol type="i"><li>$\\sum_{i=1}^{45}(y_i - \\hat{y}_{(i)})^2 = 4.1$</li><li>The leverage of the first observation is 0.15.</li></ol><p>Determine $|\\hat{e}_1|$, the absolute value of the first residual of the regression with no observation removed.</p>`,
    options: { A: "3.9", B: "4.4", C: "4.9", D: "5.4", E: "5.9" },
    answer: "B",
    explanation: `Using $\\dfrac{\\hat{e}_1^2}{(s\\sqrt{1-h_{11}})^2} = \\dfrac{4.1}{\\left(s\\sqrt{1-0.15}/(3(0.85))\\right)^2}$ gives $\\hat{e}_1^2 = \\dfrac{4.1(0.85^2)}{0.15} = 19.7483$, so $|\\hat{e}_1| = 4.4439 \\approx 4.4$.`
  },
  {
    id: 11, topic: "2.6", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>A least squares model with a large number of predictors is fitted to 90 observations. To reduce the number of predictors, forward stepwise selection is performed.</p><p>For a model with $d$ predictors, $\\text{RSS} = c_d$.</p><p>The estimated variance of the error for the fit is $\\hat\\sigma^2 = 40$.</p><p>Determine the value of $c_d - c_{d+1}$ for which you would be indifferent between the $d+1$-predictor model and the $d$-predictor model based on Mallows' $C_p$.</p>`,
    options: { A: "40", B: "50", C: "60", D: "70", E: "80" },
    answer: "E",
    explanation: `Using $C_p = \\frac{1}{n}(\\text{RSS} + 2d\\hat\\sigma^2)$, indifference between the $d$- and $(d+1)$-predictor models requires $c_d + 2d(40) = c_{d+1} + 2(d+1)(40)$, hence $c_d - c_{d+1} = 2(40) = 80$.`
  },
  {
    id: 12, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.5,
    stem: `<p>A classification response variable has three possible values: A, B, and C.</p><p>A split of a node with 100 observations in a classification tree resulted in the following two groups:</p><table class="q-table"><thead><tr><th>Group</th><th>Number of A</th><th>Number of B</th><th>Number of C</th></tr></thead><tbody><tr><td>I</td><td>40</td><td>10</td><td>10</td></tr><tr><td>II</td><td>5</td><td>25</td><td>10</td></tr></tbody></table><p>Calculate the cross-entropy for this split.</p>`,
    options: { A: "0.72", B: "0.76", C: "0.80", D: "0.84", E: "0.88" },
    answer: "E",
    explanation: `Weight by group proportions 0.6 and 0.4: $D = -0.6\\left(\\frac{2}{3}\\ln\\frac{2}{3} + \\frac{1}{6}\\ln\\frac{1}{6} + \\frac{1}{6}\\ln\\frac{1}{6}\\right) - 0.4\\left(\\frac{1}{8}\\ln\\frac{1}{8} + \\frac{5}{8}\\ln\\frac{5}{8} + \\frac{1}{4}\\ln\\frac{1}{4}\\right) = 0.88064$.`
  },
  {
    id: 13, topic: "5.2", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements are true regarding cost complexity pruning.</p><ol type="I"><li>A higher $\\alpha$ corresponds to higher MSE for the training data.</li><li>A higher $\\alpha$ corresponds to higher bias for the test data.</li><li>A higher $\\alpha$ corresponds to a higher $|T|$.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `Higher $\\alpha$ means more tree pruning and fewer nodes, which increases training MSE and raises test bias; $|T|$ (number of terminal nodes) decreases.`
  },
  {
    id: 14, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>Determine which of the following constitutes data snooping.</p>`,
    options: { A: "Using personal data without authorization of the individuals.", B: "Using large amounts of low-quality data.", C: "Using an excessive number of variables to fit a model.", D: "Fitting an excessive number of models to one set of data.", E: "Validating a model with a large number of validation sets." },
    answer: "D",
    explanation: `Data snooping refers to fitting an excessive number of models to one set of data (D).`
  },
  {
    id: 15, topic: "5.1", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements are true regarding K-nearest neighbors (KNN) regression.</p><ol type="I"><li>KNN tends to perform better as the number of predictors increases.</li><li>KNN is easier to interpret than linear regression.</li><li>KNN becomes more flexible as $1/K$ increases.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `I is false: KNN tends to perform worse as the number of predictors increases since points tend to be further apart. II is false: linear regression is easier to interpret. III is true: KNN is most flexible as $K$ gets smaller (or $1/K$ increases). So only III is true.`
  },
  {
    id: 16, topic: "6.2", modelCategory: "clustering", difficulty: 3.5,
    stem: `<p>A department store is conducting a cluster analysis to help focus its marketing. The store sells many different products, including food, clothing, furniture, and computers. Management would like the clusters to group together customers with similar shopping patterns.</p><p>Determine which of the following statements regarding cluster analysis for this department store is/are true.</p><ol type="I"><li>The clusters will depend on whether the input data is unit sales or dollar amounts sold.</li><li>Hierarchical clustering would be preferable to K-means clustering.</li><li>If a correlation-based dissimilarity measure is used, frequent and infrequent shoppers will be grouped together.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `I is true: furniture sales have low units but high dollar amounts, and food is the other way around, so input data matter. II is true: a correlation-based dissimilarity measure is much easier to use with hierarchical clustering. III is true: correlation is scale-free, so frequent and infrequent shoppers with the same shopping patterns are grouped together.`
  },
  {
    id: 17, topic: "6.1", modelCategory: "pca", difficulty: 2.5,
    stem: `<p>Determine which of the following statements regarding principal components analysis is/are true.</p><ol type="I"><li>Principal components analysis is a method to visualize data.</li><li>Principal components are in the direction in which the data is most variable.</li><li>Principal components are orthogonal.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `All three statements are true.`
  },
  {
    id: 18, topic: "4.1", modelCategory: "time_series", difficulty: 3.0,
    stem: `<p>A random walk is the cumulative sum of a white noise process $c_t$. You are given that $c_t$ is normally distributed with mean 0 and variance $\\sigma^2$.</p><p>Which of the following statements are true?</p><ol type="I"><li>The mean of the random walk does not vary with time.</li><li>At time 50, the variance is $50\\sigma^2$.</li><li>Differences of the random walk form a stationary time series.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `All three statements are true. The mean of $c_t$ is 0, so the mean of the sums of $c_t$ is 0, a constant; the variance at time $t$ is $t\\sigma^2$, here $50\\sigma^2$; and the differences of the series are white noise, which is stationary.`
  },
  {
    id: 19, topic: "2.1", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>You are given the following regression model, based on 22 observations:</p><p>$$y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\beta_3 x_3 + \\beta_4 x_4 + \\beta_5 x_5 + \\varepsilon$$</p><p>The residual sum of squares for this model is 156.</p><p>If the variables $x_4$ and $x_5$ are removed, the error sum of squares is 310.</p><p>Calculate the $F$ ratio to determine the significance of the variables $x_4$ and $x_5$.</p>`,
    options: { A: "3.9", B: "4.9", C: "5.9", D: "6.9", E: "7.9" },
    answer: "E",
    explanation: `There are $n = 22$ observations, $k + 1 = 6$ coefficients in the unrestricted model, and $q = 2$ restrictions: $F_{2,16} = \\dfrac{(310-156)/2}{156/16} = 7.897$.`
  },
  {
    id: 20, topic: "4.2", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>You are given the following time series:</p><p>$20,\\quad 22,\\quad 21,\\quad 24,\\quad 23$</p><p>The time series is fitted to an AR(1) process with $y_t = 20.325 + 0.1 y_{t-1}$.</p><p>Calculate the estimated variance of the residuals.</p>`,
    options: { A: "1.3", B: "1.7", C: "2.1", D: "2.5", E: "2.9" },
    answer: "D",
    explanation: `The residuals are $-0.325, -1.525, 1.575, 0.275$ with mean 0. Thus $s^2 = \\frac{1}{2}\\left((-0.325)^2 + (-1.525)^2 + 1.575^2 + 0.275^2\\right) = 2.49375 \\approx 2.5$.`
  },
  {
    id: 21, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following algorithms is greedy.</p><ol type="I"><li>Hierarchical clustering algorithm</li><li>Recursive binary splitting algorithm for decision trees</li><li>Forward subset selection algorithm</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `II and III are greedy in that they select the best choice at each step without considering later steps. Hierarchical clustering selects the least dissimilar cells at each iteration, but there is no particular measure that would indicate whether a better clustering is possible with a different choice, so it is not considered greedy. Hence (II and III only) is not listed among A–D.`
  },
  {
    id: 22, topic: "5.3", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements about boosting is/are true.</p><ol type="I"><li>Selecting $B$ too high can result in overfitting.</li><li>Selecting a low shrinkage parameter tends to lead to selecting a lower $B$.</li><li>If $d = 1$, the model is an additive model.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I and III are true. The opposite of II is true: a low shrinkage parameter leads to selecting a higher $B$, since more trees are needed.`
  },
  {
    id: 23, topic: "4.3", modelCategory: "time_series", difficulty: 4.0,
    stem: `<p>To validate a time series model based on 20 observations, the first 15 observations were used as a model development subset and the remaining 5 observations were used as a validation subset. The actual and fitted values for those 5 observations are:</p><table class="q-table"><thead><tr><th>$t$</th><th>$y_t$</th><th>$\\hat{y}_t$</th></tr></thead><tbody><tr><td>16</td><td>7</td><td>10</td></tr><tr><td>17</td><td>9</td><td>12</td></tr><tr><td>18</td><td>12</td><td>14</td></tr><tr><td>19</td><td>18</td><td>16</td></tr><tr><td>20</td><td>22</td><td>18</td></tr></tbody></table><p>Calculate the MSE.</p>`,
    options: { A: "7.4", B: "8.4", C: "9.5", D: "10.5", E: "11.5" },
    answer: "B",
    explanation: `MSE is the mean square error, with division by 5 rather than 4. The residuals are $-3, -3, -2, 2, 4$, so $\\text{MSE} = \\dfrac{3^2+3^2+2^2+2^2+4^2}{5} = 8.4$.`
  },
  {
    id: 24, topic: "3.3", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>In a hurdle model, the probability of overcoming the hurdle is 0.7. If the hurdle is overcome, the count distribution is $k g(l)$, where $g(l)$ is the probability function of a Poisson distribution with parameter $\\lambda = 0.6$.</p><p>Calculate the probability of 1.</p>`,
    options: { A: "0.23", B: "0.31", C: "0.39", D: "0.45", E: "0.51" },
    answer: "E",
    explanation: `$p_1 = \\left(\\dfrac{1-\\pi}{1-g(0)}\\right) g(1) = \\dfrac{0.7}{1-e^{-0.6}} \\cdot 0.6e^{-0.6} = 0.510875$.`
  },
  {
    id: 25, topic: "3.1", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>For a generalized linear model, you are given:</p><ol type="i"><li>The negative loglikelihood of the model is 74.88.</li><li>The deviance of the model is 8.70.</li><li>The maximized loglikelihood of the minimal model is $-90.31$.</li></ol><p>Calculate the pseudo-$R^2$ statistic.</p>`,
    options: { A: "0.64", B: "0.68", C: "0.71", D: "0.74", E: "0.78" },
    answer: "E",
    explanation: `The deviance is twice the excess of $l_{max}$ over $l(b)$, so $2(l_{max} - l(b)) = 8.70$ gives $l_{max} = -70.53$. Then $\\text{pseudo-}R^2 = \\dfrac{l(b)-l_0}{l_{max}-l_0} = \\dfrac{-74.88+90.31}{-70.53+90.31} = 0.78$.`
  },
  {
    id: 26, topic: "3.2", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>The number of policies sold by an agent in a year, $y$, is modeled as a function of the number of years of experience, $x$. The model is a Poisson regression with a log link. The fitted coefficient of $x$ is $\\hat\\beta_1 = 0.06$.</p><p>The expected number of policies sold after 2 years of experience is $a$ and the expected number of policies sold after 5 years of experience is $b$.</p><p>Calculate $b/a$.</p>`,
    options: { A: "1.18", B: "1.19", C: "1.20", D: "1.21", E: "1.22" },
    answer: "C",
    explanation: `In a Poisson regression with a log link, the ratio of expected values is the exponential of the difference of the $x$'s: $e^{0.06(5-2)} = 1.1972 \\approx 1.20$.`
  },
  {
    id: 27, topic: "6.1", modelCategory: "pca", difficulty: 3.0,
    stem: `<p>Determine which of the following statements is/are true.</p><ol type="I"><li>Partial Least Squares is a supervised method of dimension reduction.</li><li>Partial Least Squares directions are linear combinations of the original variables.</li><li>Partial Least Squares can be used for feature selection.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `I is true: PLS takes the response into account when determining coefficients. II is true: in both dimension reduction methods studied, the selected directions are linear combinations of the original variables. III is false: PLS creates new variables that are functions of the original ones, so it does not perform feature selection.`
  },
  {
    id: 28, topic: "3.1", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>Disability income claims are modeled using linear regression. The model has two explanatory variables:</p><ol type="1"><li><em>Occupational class</em>. This may be (1) professional with rare exposure to hazards, (2) professional with some exposure to hazards, (3) light manual labor, (4) heavy manual labor.</li><li><em>Health</em>. This may be (1) excellent, (2) good, (3) fair.</li></ol><p>The model includes an intercept and all possible interactions.</p><p>Determine the number of interaction parameters $\\hat\\beta_i$ in the model.</p>`,
    options: { A: "6", B: "8", C: "9", D: "11", E: "12" },
    answer: "A",
    explanation: `For each explanatory variable there is a base level: 3 non-base occupational classes and 2 non-base health classes. Thus there are $3 \\times 2 = 6$ interaction parameters.`
  },
  {
    id: 29, topic: "6.2", modelCategory: "clustering", difficulty: 4.0,
    stem: `<p>Consider the vector $(5, -3, 8, -2, 4)$.</p><p>Calculate the absolute difference between the $\\ell_2$ norm and $\\ell_1$ norm of this vector.</p>`,
    options: { A: "Less than 12", B: "At least 12, but less than 15", C: "At least 15, but less than 18", D: "At least 18, but less than 21", E: "At least 21" },
    answer: "A",
    explanation: `$\\|v\\|_1 = 5+3+8+2+4 = 22$, $\\|v\\|_2 = \\sqrt{5^2+3^2+8^2+2^2+4^2} = 10.8628$, so the absolute difference is $|22 - 10.8628| = 11.1372 < 12$.`
  },
  {
    id: 30, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a simple linear regression of $y$ on $x$:</p><ol type="i"><li>There are 25 observations.</li><li>$\\bar{x} = 32$.</li><li>The unbiased sample variance of $x$ is 20.</li><li>$x_4 = 22$.</li></ol><p>Calculate the leverage of $x_4$.</p>`,
    options: { A: "0.21", B: "0.23", C: "0.25", D: "0.27", E: "0.29" },
    answer: "C",
    explanation: `$h_{ii} = \\dfrac{1}{n} + \\dfrac{(x_i-\\bar{x})^2}{\\sum_{j=1}^{n}(x_j-\\bar{x})^2} = \\dfrac{1}{25} + \\dfrac{(22-32)^2}{20(24)} = 0.24833 \\approx 0.25$.`
  },
  {
    id: 31, topic: "4.2", modelCategory: "time_series", difficulty: 5.0,
    stem: `<p>You are given the time series:</p><p>$182,\\quad 138,\\quad 150,\\quad 192,\\quad 177$</p><p>The series is smoothed using exponential smoothing with $\\omega = 0.8$.</p><p>Calculate the sum of squared one-step prediction errors.</p>`,
    options: { A: "2042", B: "2555", C: "3038", D: "3589", E: "3966" },
    answer: "C",
    explanation: `The predictions are $\\hat{x}_{2|1} = 182$, $\\hat{x}_{3|2} = 0.2(138)+0.8(182) = 173.2$, $\\hat{x}_{4|3} = 168.56$, $\\hat{x}_{5|4} = 173.248$, giving SSE $= (-44)^2 + (-23.2)^2 + 23.44^2 + (-3.752)^2 = 3037.751 \\approx 3038$.`
  },
  {
    id: 32, topic: "5.2", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements about classification trees is/are true.</p><ol type="I"><li>Classification error is not sensitive enough for growing trees.</li><li>Classification error is preferred for pruning trees.</li><li>The predicted values of two terminal nodes coming out of a split are different.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: `I is true, but classification error (Gini index or cross-entropy) is preferred for pruning trees since that is the measure of predictive accuracy; II is false. III is false: the predicted values of two terminal nodes coming out of a split may be the same due to different levels of node purity.`
  },
  {
    id: 33, topic: "6.2", modelCategory: "clustering", difficulty: 4.5,
    stem: `<p>Hierarchical clustering is performed on 7 observations, resulting in the following dendrogram:</p><p><img src="images/asm1_q33_dendrogram.png" class="q-img" alt="dendrogram for 7 observations" /></p><p>Determine which of the following statements is/are true.</p><ol type="I"><li>Centroid linkage was used.</li><li>Observation 3 is closer to observation 4 than to observation 7.</li><li>Observations 3 and 4 are closer to each other than observations 1 and 2.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: `I is true: there is an inversion—the split between {4} and {5,6,7} is at a lower level than the split between {5} and {6,7}, and of the four linkages studied only centroid can have inversions. II is false: the fused clusters show 4 is closer to the centroid of {5,6,7} than to {3}. III is false: knowing {3} and {4} fuse later than {1} and {2} does not imply III.`
  },
  {
    id: 34, topic: "2.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>For a simple linear regression of the form $y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$, you are given:</p><ol type="i"><li>$\\bar{y} = 100$</li><li>$\\sum_{i=1}^{8} y_i^2 = 81{,}004$</li><li>$\\sum_{i=1}^{8} \\hat{y}_i^2 = 80{,}525$</li></ol><p>Calculate $R^2$.</p>`,
    options: { A: "0.46", B: "0.48", C: "0.50", D: "0.52", E: "0.54" },
    answer: "D",
    explanation: `Total SS $= 81{,}004 - 8(100^2) = 1{,}004$; Regression SS $= 80{,}525 - 8(100^2) = 525$; hence $R^2 = 525/1004 = 0.52$.`
  },
  {
    id: 35, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>Determine which of the following are results of overfitting models.</p><ol type="I"><li>The residual standard error may increase.</li><li>The model may be more difficult to interpret.</li><li>The variables may be collinear.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `All three statements are true.`
  }
];
