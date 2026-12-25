// Exam SRM - ASM Practice Exam 2 (ASM Sample)
// 题目来源: ASM Sample/Practice Exam 02 (Questions + Solutions).pdf
// 35 道选择题，含题干、A-E 选项、官方答案与解析（ASM Exam SRM Study Manual 2022）。

window.PRACTICE_EXAM_ASM2 = [
  {
    id: 1, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>With regard to statistical learning, determine which of the following is/are parametric approaches.</p><ol type="I"><li>Ridge regression</li><li>$K$-nearest neighbors regression</li><li>Principal components analysis</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: `Ridge regression is parametric, but $K$-nearest neighbors regression depends on each point of data. Principal components analysis is not a supervised method so it is not parametric.`
  },
  {
    id: 2, topic: "2.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>For a linear regression model of the form</p><p>$$y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\beta_3 x_{i1}x_{i2} + \\varepsilon_i$$</p><p>you are given:</p><ol type="i"><li>There are 65 observations.</li><li>The total sum of squares is 8016.</li><li>$R^2 = 0.625$.</li></ol><p>Calculate the residual standard error.</p>`,
    options: { A: "6.8", B: "6.9", C: "7.0", D: "7.1", E: "7.2" },
    answer: "C",
    explanation: `$R^2 = 1 - \\dfrac{\\text{Error SS}}{\\text{Total SS}}$, so Error SS $= 0.375(8016) = 3006$. There are 4 parameters and $65-4 = 61$ degrees of freedom, giving $\\text{RSE} = \\sqrt{3006/61} = 7.0199$.`
  },
  {
    id: 3, topic: "4.1", modelCategory: "time_series", difficulty: 3.0,
    stem: `<p>Determine which of the following factors are drawbacks to using causal models for time series.</p><ol type="I"><li>Time series patterns may induce or mask relationships between variables.</li><li>Causal models cannot properly handle non-linear relationships.</li><li>Forecasting the variable of interest requires forecasting independent variables.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "E",
    explanation: `I and III are true. Causal models can include polynomials and other functions, so II is false. Thus (I and III only) is not given among A–D.`
  },
  {
    id: 4, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a simple linear regression $y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$, you are given:</p><ol type="i"><li>There are 20 observations.</li><li>The fitted value of $\\hat\\beta_1$ is 3.2465.</li><li>$\\sum_{i=1}^{20} x_i^2 = 23{,}720$.</li><li>$\\sum_{i=1}^{20} x_i y_i = 72{,}559$.</li><li>$\\bar{x} = 31.5$.</li></ol><p>Calculate the fitted value of $\\hat\\beta_0$.</p>`,
    options: { A: "-7", B: "-3", C: "0", D: "3", E: "7" },
    answer: "A",
    explanation: `$\\hat\\beta_1 = \\dfrac{72{,}559 - 20\\bar{y}(31.5)}{23{,}720 - 20(31.5^2)} = 3.2465$ gives $\\bar{y} = 95.2045$, so $\\hat\\beta_0 = 95.2045 - 3.2465(31.5) = -7.0603$.`
  },
  {
    id: 5, topic: "1.1", modelCategory: "linear_model", difficulty: 2.5,
    stem: `<p>A medical research project is studying the probability of getting a certain type of cancer, based on genetic traits. The probability is modeled using logistic regression. The number of traits is greater than the number of individuals in the study, so it is necessary to select a subset of the traits.</p><p>Determine which of the following characteristics of statistical learning pertain to this study.</p><ol type="I"><li>Classification setting</li><li>Supervised learning</li><li>Parametric</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `The study is a classification setting (someone either gets cancer or doesn't), supervised (there is a response variable), and logistic regression is a parametric approach.`
  },
  {
    id: 6, topic: "3.1", modelCategory: "glm", difficulty: 5.5,
    stem: `<p>A survey is made of the importance of an automatic high beam system in a car. Importance levels are 1 (not important), 2 (important), and 3 (very important).</p><p>A proportional cumulative odds model is used to model the responses. Explanatory variables are sex (male or female) and age group (18–23, 24–40, > 40). The model is of the form</p><p>$$\\ln o_i = \\beta_{0i} + \\sum_{j=1}^{p} \\beta_j x_j$$</p><p>where $i$ is the importance level and $o_i$ is the odds of $i$.</p><p>The estimated values of $\\hat\\beta_{0i}$ are 0.64 and 1.22 for $i = 1$ and 2 respectively.</p><p>The fitted probability that a male in age group 24–40 considers automatic high beam not important is 0.20.</p><p>Calculate the fitted probability that a male in age group 24–40 considers high beam very important.</p>`,
    options: { A: "Less than 0.3", B: "At least 0.3, but less than 0.4", C: "At least 0.4, but less than 0.5", D: "At least 0.5, but less than 0.6", E: "At least 0.6" },
    answer: "E",
    explanation: `The odds of level 1 are $0.20/0.80 = 0.25$ and $o_1 = e^{0.64 + \\sum \\beta_j x_j}$. Cumulative odds of 1 or 2 are $o_2 = e^{1.22 - 0.64}(0.25) = 0.446510$, so $\\pi_1+\\pi_2 = \\dfrac{0.446510}{1.446510} = 0.308681$ and $\\pi_3 = 0.691319$.`
  },
  {
    id: 7, topic: "4.2", modelCategory: "time_series", difficulty: 4.5,
    stem: `<p>You are given the following time series:</p><p>$4,\\quad 5,\\quad 6,\\quad 12,\\quad 5,\\quad 10,\\quad 9,\\quad 15$</p><p>Calculate the double-smoothed moving average at the last observation time, $s^{(2)}_8$, using a running average length of 4.</p>`,
    options: { A: "8.5", B: "8.6875", C: "8.75", D: "8.875", E: "9.75" },
    answer: "A",
    explanation: `First calculate moving averages: $s_5 = 7$, $s_6 = 8.25$, $s_7 = 9$, $s_8 = 9.75$. Then $s^{(2)}_8 = \\dfrac{7+8.25+9+9.75}{4} = 8.5$.`
  },
  {
    id: 8, topic: "2.1", modelCategory: "linear_model", difficulty: 3.5,
    stem: `<p>For a linear regression based on 28 observations, there are 4 explanatory variables and an intercept. You are given:</p><ol type="i"><li>The residual standard deviation is 12.4.</li><li>The leverage of the first observation is 0.04.</li><li>The first residual is 6.2.</li></ol><p>Calculate the first standardized residual.</p>`,
    options: { A: "0.50", B: "0.51", C: "0.52", D: "1.1", E: "2.5" },
    answer: "B",
    explanation: `$r_1 = \\dfrac{e_1}{s\\sqrt{1-h_{11}}} = \\dfrac{6.2}{12.4\\sqrt{1-0.04}} = 0.51031$.`
  },
  {
    id: 9, topic: "6.2", modelCategory: "clustering", difficulty: 4.5,
    stem: `<p>$K$-means clustering is performed on the following six observations:</p><p>$(5,15)\\quad (6,12)\\quad (6,20)\\quad (9,12)\\quad (11,4)\\quad (11,16)$</p><p>The observations are to be grouped into two clusters. Initially, the first three points are grouped into one cluster and the last three points into the other cluster.</p><p>Calculate the initial value of the objective function that is minimized by the clustering algorithm.</p>`,
    options: { A: "27", B: "111", C: "221", D: "332", E: "664" },
    answer: "C",
    explanation: `The algorithm minimizes the sum of within-cluster squared Euclidean distance divided by cluster size. Sum of squared distances between points in the first cluster is $2^2+5^2 = 29$ and in the second cluster $8^2+12^2+4^2 = 224$; dividing by 3 in each cluster and doubling gives $221\\tfrac{1}{3}$.`
  },
  {
    id: 10, topic: "2.1", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>For a simple linear regression based on 18 observations,</p><ol type="i"><li>The fitted value of $\\hat\\beta_1$ is 4.637.</li><li>The sample standard deviation of the independent variable is 6.280.</li><li>The residual standard deviation is 50.24.</li></ol><p>The independent variable is tested for significance using the $t$ ratio.</p><p>Determine which of the following statements is correct.</p>`,
    options: {
      A: "Accept the variable at 1% significance.",
      B: "Reject the variable at 1% significance but not at 2% significance.",
      C: "Reject the variable at 2% significance but not at 5% significance.",
      D: "Reject the variable at 5% significance but not at 10% significance.",
      E: "Reject the variable at 10% significance."
    },
    answer: "C",
    explanation: `$\\text{se}(\\hat\\beta_1) = \\dfrac{50.24}{6.280\\sqrt{17}} = 1.9403$, giving $t = 4.637/1.9403 = 2.3900$ with 16 df. This lies between the critical values 2.1199 (5%) and 2.5835 (2%), so (C).`
  },
  {
    id: 11, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>A logistic regression models the probability of a claim. The model includes the following explanatory variables:</p><ul><li><strong>Driver's age</strong>: a categorical variable with 6 bands. Level 3 is the base level.</li><li><strong>Area</strong>: a categorical variable with 3 bands. Area A is the base level.</li><li><strong>Vehicle value</strong>: a continuous variable.</li></ul><p>The following is the model fit:</p><table class="q-table"><thead><tr><th>Parameter</th><th>Estimate($\\hat b$)</th></tr></thead><tbody><tr><td>Intercept</td><td>-2.521</td></tr><tr><td>Driver's age 1</td><td>0.345</td></tr><tr><td>2</td><td>0.102</td></tr><tr><td>3</td><td>0.000</td></tr><tr><td>4</td><td>-0.050</td></tr><tr><td>5</td><td>-0.173</td></tr><tr><td>6</td><td>-0.124</td></tr><tr><td>Area A</td><td>0.000</td></tr><tr><td>B</td><td>0.155</td></tr><tr><td>C</td><td>0.374</td></tr><tr><td>Vehicle value ($000's)</td><td>0.007</td></tr></tbody></table><p>Calculate the odds of a claim by a driver in Area B, age band 4, driving a vehicle with value $30,000.</p>`,
    options: { A: "0.11", B: "0.13", C: "0.15", D: "0.17", E: "0.19" },
    answer: "A",
    explanation: `Sum the factors including the intercept and exponentiate: $-2.521 - 0.050 + 0.155 + 30(0.007) = -2.206$, so $e^{-2.206} = 0.1101$.`
  },
  {
    id: 12, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.0,
    stem: `<p>A classification tree is built based on 9 observations. There is a response and one predictor. The values of the variables are:</p><table class="q-table"><thead><tr><th>$X$</th><th>2</th><th>5</th><th>6</th><th>8</th><th>12</th><th>16</th><th>19</th><th>25</th><th>30</th></tr></thead><tbody><tr><th>$Y$</th><th>No</th><th>No</th><th>Yes</th><th>No</th><th>Yes</th><th>No</th><th>Yes</th><th>Yes</th><th>Yes</th></tr></tbody></table><p>Determine which of these splits is/are best using classification error as the criterion.</p><ol type="I"><li>Between 6 and 8</li><li>Between 8 and 12</li><li>Between 12 and 16</li></ol>`,
    options: { A: "I only", B: "II only", C: "I and II only", D: "I and III only", E: "II and III only" },
    answer: "B",
    explanation: `Weighted classification errors: split I $= \\frac{1}{3}\\cdot\\frac{1}{3} + \\frac{2}{3}\\cdot\\frac{1}{3} = \\frac{1}{3}$; split II $= \\frac{4}{9}\\cdot\\frac{1}{4} + \\frac{5}{9}\\cdot\\frac{1}{5} = \\frac{2}{9}$; split III $= \\frac{5}{9}\\cdot\\frac{2}{5} + \\frac{4}{9}\\cdot\\frac{1}{4} = \\frac{1}{3}$. Split II is best (B).`
  },
  {
    id: 13, topic: "5.2", modelCategory: "decision_tree", difficulty: 4.5,
    stem: `<p>You are using cost complexity pruning to prune a regression tree. One of the terminal nodes has the following values for the response variable: $(3,6,8,9)$. Another terminal node has the following values for the response variable: $(6,10,12,14)$. These two terminal nodes are on branches from an intermediate node. We are considering pruning these branches.</p><p>Determine the lowest value of $\\alpha$ for which these branches are pruned.</p>`,
    options: { A: "12", B: "18", C: "22", D: "28", E: "32" },
    answer: "E",
    explanation: `Sum of squared differences from the mean is 21 for $(3,6,8,9)$ and 35 for $(6,10,12,14)$, total 56. Combined $(3,6,8,9,6,10,12,14)$ has sum of squared differences 88. Pruning occurs when $56 + 2\\alpha \\ge 88 + \\alpha$, i.e. $\\alpha \\ge 32$.`
  },
  {
    id: 14, topic: "2.6", modelCategory: "linear_model", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding subset selection is/are true.</p><ol type="I"><li>At each iteration of forward subset selection, a variable is added to the model. The variable chosen is the one that minimizes the test RSS based on cross-validation.</li><li>Forward subset selection may be used even if the number of variables is greater than the number of observations.</li><li>Adjusted $R^2$ is not as well motivated in statistical theory as AIC and BIC.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `I is false: forward selection minimizes training RSS at each step, not test RSS. II and III are true.`
  },
  {
    id: 15, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a set of 35 observations, the following two models are under consideration:</p><p>Model I: $y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\beta_3 x_{i3} + \\beta_4 x_{i4}^2 + \\beta_5 x_{i1}x_{i2} + \\varepsilon_i$</p><p>Model II: $y_i = \\gamma_0 + \\gamma_1 x_{i1} + \\gamma_2 x_{i2} + \\gamma_3 x_{i3} + \\varepsilon_i'$</p><p>$R^2$ for Model I is 0.900. $R^2$ for Model II is 0.860.</p><p>Calculate the $F$ ratio to test the significance of the two additional parameters of Model I.</p>`,
    options: { A: "5.2", B: "5.8", C: "6.4", D: "6.8", E: "7.4" },
    answer: "B",
    explanation: `$F_{2,29} = 14.5\\left(\\dfrac{R^2_I - R^2_{II}}{1 - R^2_I}\\right) = 14.5\\left(\\dfrac{0.900-0.860}{1-0.900}\\right) = 5.8$.`
  },
  {
    id: 16, topic: "4.2", modelCategory: "time_series", difficulty: 3.5,
    stem: `<p>An AR(1) process is defined by</p><p>$$y_t = 10 + 0.2 y_{t-1} + \\varepsilon_t$$</p><p>The variance of the error term is 4.</p><p>Calculate the variance of $y_t$.</p>`,
    options: { A: "4.00", B: "4.17", C: "6.25", D: "11.11", E: "100.00" },
    answer: "B",
    explanation: `$\\text{Var}(y_t) = \\dfrac{\\text{Var}(\\varepsilon_t)}{1-\\phi_1^2} = \\dfrac{4}{1-0.2^2} = 4.167$.`
  },
  {
    id: 17, topic: "3.1", modelCategory: "glm", difficulty: 4.0,
    stem: `<p>The probability of a claim on a policy, $\\pi$, is modeled with probit regression, using several predictors. The probability of a claim given specific values of $x_1, x_2, \\ldots, x_k$ is 0.2.</p><p>The fitted value of $\\hat\\beta_1$ is 0.25.</p><p>Calculate the probability of a claim if $x_1$ is increased by 1 and the other variables are unchanged.</p>`,
    options: { A: "0.24", B: "0.26", C: "0.28", D: "0.30", E: "0.32" },
    answer: "C",
    explanation: `Initially $\\eta = \\Phi^{-1}(0.2) = -0.84$. Increasing $x_1$ by 1 raises $\\eta$ by $0.25(1) = 0.25$ to $-0.59$; the new probability is $\\Phi(-0.59) = 0.2776$.`
  },
  {
    id: 18, topic: "5.1", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements is/are true.</p><ol type="I"><li>For $K$-nearest neighbor regression, higher $K$ leads to lower bias.</li><li>For $K$-means clustering, higher $K$ leads to lower bias.</li><li>For regression trees, higher $|T|$ leads to higher bias.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: `I is false: lower $K$ lowers bias in KNN. II is false: clustering is not a supervised method, so bias is not applicable. III is false: for regression trees, greater $|T|$ (more terminal nodes) lowers bias.`
  },
  {
    id: 19, topic: "5.3", modelCategory: "decision_tree", difficulty: 3.0,
    stem: `<p>Determine which of the following statements about boosting is/are true.</p><ol type="I"><li>The number of terminal nodes in each tree is $d$, the number of splits parameter.</li><li>Each tree depends on the previous trees.</li><li>At each node, all available predictors are considered.</li></ol>`,
    options: { A: "None", B: "I and II only", C: "I and III only", D: "II and III only", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `The number of terminal nodes is $d+1$, not $d$, so I is false. II and III are true.`
  },
  {
    id: 20, topic: "4.2", modelCategory: "time_series", difficulty: 3.5,
    stem: `<p>A time series follows the process</p><p>$$x_t = 0.6 x_{t-1} + \\varepsilon_t$$</p><p>with $\\text{Var}(\\varepsilon_t) = 6$.</p><p>Determine the variance of terms in this series.</p>`,
    options: { A: "8.125", B: "9.375", C: "15.000", D: "22.250", E: "37.500" },
    answer: "B",
    explanation: `For a stationary AR(1) process, $\\text{Var}(y_t) = \\dfrac{\\sigma^2}{1-\\phi_1^2} = \\dfrac{6}{1-0.6^2} = 9.375$.`
  },
  {
    id: 21, topic: "3.2", modelCategory: "glm", difficulty: 3.5,
    stem: `<p>A Poisson regression model uses a log link. The systematic component is an intercept only: $g(\\mu) = \\beta_0$.</p><p>Five observations are 0, 0, 1, 0, 1.</p><p>Calculate the fitted value of $\\hat\\beta_0$ using maximum likelihood.</p>`,
    options: { A: "-0.5", B: "-0.1", C: "0.1", D: "0.6", E: "1.8" },
    answer: "A",
    explanation: `The observations follow a Poisson distribution whose likelihood is maximized at the sample mean, 0.6. Now $g(\\mu) = \\ln \\mu = \\beta_0$, so $\\hat\\beta_0 = \\ln 0.6 = -0.51083$.`
  },
  {
    id: 22, topic: "6.2", modelCategory: "clustering", difficulty: 4.5,
    stem: `<p>You are given the following observations of a variable:</p><p>$21,\\quad 30,\\quad 40,\\quad 51,\\quad 63,\\quad 76$</p><p>Hierarchical clustering is performed using Euclidean distance. Complete linkage is used.</p><p>The points are then split into two clusters.</p><p>Determine which of the following is one of the two clusters.</p>`,
    options: { A: "[21]", B: "[21,30]", C: "[21,30,40]", D: "[21,30,40,51]", E: "[21,30,40,51,63]" },
    answer: "D",
    explanation: `21 and 30 are closest and linked first (distance 9). Complete linkage takes maximum distance: 40 is 19 from [21,30], so it links to [21,30]. Next link is [63,76] (distance 13). At that point [21,30,40] and [51] are at distance 30 while [40,51] and [63,76] are at distance 36, so [21,30,40,51] is fused.`
  },
  {
    id: 23, topic: "2.1", modelCategory: "linear_model", difficulty: 4.5,
    stem: `<p>For a regression model of the form</p><p>$$y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\beta_3 x_3 + \\beta_4 x_4 + \\varepsilon$$</p><p>based on 15 observations:</p><ol type="i"><li>The error sum of squares is 123.</li><li>If variable $x_4$ is removed, the error sum of squares is 177.</li></ol><p>Which of the following statements is true?</p>`,
    options: {
      A: "$x_4$ is not significant at 10% significance.",
      B: "$x_4$ is significant at 10% significance but not at 5% significance.",
      C: "$x_4$ is significant at 5% significance but not at 2% significance.",
      D: "$x_4$ is significant at 2% significance but not at 1% significance.",
      E: "$x_4$ is significant at 1% significance."
    },
    answer: "B",
    explanation: `$F_{1,10} = \\dfrac{177-123}{123/10} = 4.390$, so $|t| = 2.095$ with 10 df. This lies between 1.8125 (10%) and 2.2622 (5%).`
  },
  {
    id: 24, topic: "2.6", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>Linear regression models are fitted using subsets of 4 variables. The resulting values of RSS are:</p><table class="q-table"><thead><tr><th>Variables</th><th>RSS</th><th>Variables</th><th>RSS</th><th>Variables</th><th>RSS</th><th>Variables</th><th>RSS</th></tr></thead><tbody><tr><td>None</td><td>160</td><td>$X_4$</td><td>72</td><td>$X_2,X_3$</td><td>63</td><td>$X_1,X_2,X_4$</td><td>55</td></tr><tr><td>$X_1$</td><td>66</td><td>$X_1,X_2$</td><td>59</td><td>$X_2,X_4$</td><td>61</td><td>$X_1,X_3,X_4$</td><td>52</td></tr><tr><td>$X_2$</td><td>67</td><td>$X_1,X_3$</td><td>62</td><td>$X_3,X_4$</td><td>67</td><td>$X_2,X_3,X_4$</td><td>50</td></tr><tr><td>$X_3$</td><td>69</td><td>$X_1,X_4$</td><td>60</td><td>$X_1,X_2,X_3$</td><td>57</td><td>$X_1,X_2,X_3,X_4$</td><td>30</td></tr></tbody></table><p>Determine the two-variable model selected by backward stepwise selection.</p>`,
    options: { A: "$X_1, X_2$", B: "$X_1, X_3$", C: "$X_1, X_4$", D: "$X_2, X_3$", E: "$X_2, X_4$" },
    answer: "E",
    explanation: `First, among the 3-variable models, $\\{X_2,X_3,X_4\\}$ has the lowest RSS (50), so it is selected. Among models with three of these variables, $\\{X_2,X_4\\}$ has the lowest RSS (61), so it is selected.`
  },
  {
    id: 25, topic: "6.2", modelCategory: "clustering", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding hierarchical clustering is/are true.</p><ol type="I"><li>Complete linkage is based on minimal intercluster dissimilarity.</li><li>Single linkage is based on maximal intercluster dissimilarity.</li><li>Single linkage may result in extended trailing clusters.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I and II are reversed: complete linkage is based on maximal intercluster dissimilarity and single linkage on minimal dissimilarity. III is true.`
  },
  {
    id: 26, topic: "6.1", modelCategory: "pca", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding principal components analysis is/are true.</p><ol type="I"><li>Each principal component has $n$ loadings, one for each data point.</li><li>Each principal component has $p$ loadings, one for each variable.</li><li>The sum of the squares of the loadings equals 1.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `I and II are reversed: there are $p$ loadings and $n$ scores. III is true—otherwise there would be no limit to the variance of the components.`
  },
  {
    id: 27, topic: "5.1", modelCategory: "decision_tree", difficulty: 4.5,
    stem: `<p>A classification variable $Y$ can have the value 0 or 1. It is modeled as a function of two variables, $X_1$ and $X_2$. You are given the following observations:</p><table class="q-table"><thead><tr><th>$X_1$</th><th>$X_2$</th><th>$Y$</th></tr></thead><tbody><tr><td>2</td><td>4</td><td>0</td></tr><tr><td>3</td><td>2</td><td>0</td></tr><tr><td>3</td><td>5</td><td>1</td></tr><tr><td>4</td><td>1</td><td>0</td></tr><tr><td>4</td><td>4</td><td>1</td></tr><tr><td>4</td><td>6</td><td>1</td></tr><tr><td>5</td><td>3</td><td>0</td></tr><tr><td>5</td><td>6</td><td>1</td></tr><tr><td>6</td><td>5</td><td>0</td></tr></tbody></table><p>Use $K$-nearest neighbors with $K = 3$ to predict values.</p><p>Determine which of the following statements regarding the predicted value of $Y$ are true.</p><ol type="I"><li>$X_1 = 4, X_2 = 4: \\hat{Y} = 1$</li><li>$X_1 = 4, X_2 = 2: \\hat{Y} = 1$</li><li>$X_1 = 3, X_2 = 6: \\hat{Y} = 0$</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "A",
    explanation: `I: the 3 nearest points to (4,4) are (4,4) itself, (3,5), and (5,3), two of which have $Y=1$. II: nearest to (4,2) are (4,1), (3,2), (5,3), two of which have $Y=0$. III: nearest to (3,6) are (3,5), (4,6), (5,6), all having $Y=1$.`
  },
  {
    id: 28, topic: "3.1", modelCategory: "glm", difficulty: 5.0,
    stem: `<p>A distribution is a member of the exponential family with density</p><p>$$f(y) = \\exp\\left(\\dfrac{y\\theta - b(\\theta)}{\\phi} + S(y,\\phi)\\right)$$</p><p>with $b(\\theta) = e^\\theta$ and $\\phi = 1$.</p><p>A generalized linear model is created with this distribution as the response variable. Summary statistics of the results are:</p><p>$\\sum y_i = 1035$, $\\sum \\ln y_i = 92$, $\\sum y_i \\ln y_i = 2047$, $\\sum \\hat{y}_i = 1030$, $\\sum \\ln \\hat{y}_i = 90$, $\\sum y_i \\ln \\hat{y}_i = 2015$.</p><p>Calculate the deviance.</p>`,
    options: { A: "50", B: "54", C: "58", D: "62", E: "68" },
    answer: "B",
    explanation: `Here $b(\\theta) = e^\\theta = \\lambda$ gives a Poisson distribution. $D = 2\\sum (y_i \\ln y_i - y_i \\hat\\lambda_i - (y_i - \\hat\\lambda_i)) = 2(2047 - 2015 - 1035 + 1030) = 54$.`
  },
  {
    id: 29, topic: "2.6", modelCategory: "linear_model", difficulty: 5.0,
    stem: `<p>A generalized linear model for amount of sales per agent, based on 65 observations, has the following explanatory variables, all categorical:</p><ul><li>REGION: North, South, East, West</li><li>AGE OF AGENT: Under 30, 30–39, 40–49, 50–59, 60 and over</li><li>YEARS OF EXPERIENCE OF AGENT: 1–5, 6–10, over 10</li></ul><p>The model is run with and without the REGION variable. The BIC is 123.52 with the REGION variable and 121.08 without it.</p><p>Determine which of the following statements is true based on the likelihood ratio statistic.</p>`,
    options: {
      A: "Accept REGION at 1% significance.",
      B: "Accept REGION at 2.5% significance but not at 1% significance.",
      C: "Accept REGION at 5% significance but not at 2.5% significance.",
      D: "Accept REGION at 10% significance but not at 5% significance.",
      E: "Reject REGION at 10% significance."
    },
    answer: "B",
    explanation: `REGION has 3 parameters. The BIC penalty of $3\\ln 65 = 12.52$ must be removed: for the full model twice the negative loglikelihood is $123.52 - 10\\ln 65 = 81.776$, and for the reduced model $121.08 - 7\\ln 65 = 91.859$. The difference is 10.083 with 3 df, between critical values 9.348 (2.5%) and 11.345 (1%).`
  },
  {
    id: 30, topic: "2.1", modelCategory: "linear_model", difficulty: 3.0,
    stem: `<p>Determine which of the following statements regarding collinearity are true.</p><ol type="I"><li>Collinearity causes the residual standard error to increase.</li><li>Collinearity causes $t$ statistics of collinear variables to be low.</li><li>Collinearity is indicated by a low VIF.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "B",
    explanation: `Collinearity does not affect the residual standard error, but causes higher standard errors for coefficients and hence lower $t$ statistics. Collinearity is indicated by a high VIF.`
  },
  {
    id: 31, topic: "2.1", modelCategory: "linear_model", difficulty: 4.0,
    stem: `<p>For a regression on 50 observations, you are given:</p><ol type="i"><li>The upper $3 \\times 3$ submatrix of the hat matrix is $$\\begin{pmatrix} 0.525 & 0.075 & 0.035 \\\\ 0.075 & 0.425 & 0.293 \\\\ 0.293 & 0.425 & 0.091 \\end{pmatrix}$$</li><li>The standard error of the regression is 6.100.</li><li>$y_1 = 80$ and $\\hat{y}_1 = 81$.</li></ol><p>Calculate the first standardized residual.</p>`,
    options: { A: "-0.5", B: "-0.4", C: "-0.3", D: "-0.2", E: "-0.1" },
    answer: "D",
    explanation: `$r_1 = \\dfrac{\\hat e_1}{s\\sqrt{1-h_{11}}} = \\dfrac{80-81}{6.100\\sqrt{1-0.525}} = -0.2379$.`
  },
  {
    id: 32, topic: "6.1", modelCategory: "pca", difficulty: 2.5,
    stem: `<p>Determine which of the following purposes a scree plot can serve.</p><ol type="I"><li>Visualizing the directions of the principal components.</li><li>Understanding how the data relates to the principal components.</li><li>Deciding how many principal components to use.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "C",
    explanation: `A scree plot shows the percentage of variance explained by each principal component, so it is suited only for III.`
  },
  {
    id: 33, topic: "4.3", modelCategory: "time_series", difficulty: 4.5,
    stem: `<p>In an ARCH model:</p><ol type="i"><li>The long term volatility parameter is 10.</li><li>$\\gamma_1 = 0.4$, $\\gamma_2 = 0.2$, $\\gamma_3 = 0.1$.</li><li>Residuals are $\\varepsilon_5 = 1.5$, $\\varepsilon_6 = -0.5$, $\\varepsilon_7 = 0.8$.</li></ol><p>Calculate the conditional variance of the error term at time 8 given the historical information.</p>`,
    options: { A: "10.37", B: "10.43", C: "10.47", D: "10.53", E: "10.57" },
    answer: "D",
    explanation: `$\\sigma_8^2 = 10 + 0.4(0.8)^2 + 0.2(-0.5)^2 + 0.1(1.5)^2 = 10.531$.`
  },
  {
    id: 34, topic: "3.2", modelCategory: "glm", difficulty: 4.5,
    stem: `<p>A generalized linear model for claim counts uses a Poisson distribution. You are given:</p><ol type="i"><li>The link function is log.</li><li>The output of the model is</li></ol><table class="q-table"><thead><tr><th>Parameter</th><th>$b$</th></tr></thead><tbody><tr><td>Intercept</td><td>-0.73</td></tr><tr><td>Gender—Male</td><td>0.07</td></tr><tr><td>Marital Status—Single</td><td>0.03</td></tr><tr><td>Interaction of Gender and Marital Status</td><td>0.02</td></tr><tr><td colspan="2">Area</td></tr><tr><td>B</td><td>0.12</td></tr><tr><td>C</td><td>0.05</td></tr><tr><td>D</td><td>-0.04</td></tr></tbody></table><p>Calculate the probability of 2 or more claims for a married male in Area D.</p>`,
    options: { A: "0.09", B: "0.11", C: "0.13", D: "0.15", E: "0.17" },
    answer: "A",
    explanation: `The interaction applies only to a male single person, so $g(\\mu) = -0.73 + 0.07 - 0.04 = -0.70$ and $\\mu = e^{-0.70} = 0.496585$. Then $P(N \\ge 2) = 1 - e^{-0.496585}(1 + 0.496585) = 0.0892$.`
  },
  {
    id: 35, topic: "3.3", modelCategory: "glm", difficulty: 3.0,
    stem: `<p>Determine which of the following statements are true regarding residuals of non-linear models.</p><ol type="I"><li>Anscombe residuals are based on transforming the response variable to make it approximately normal.</li><li>Pearson residuals are based on defining a residual function such that the residuals are approximately normal.</li><li>Deviance residuals are close to Anscombe residuals in many cases.</li></ol>`,
    options: { A: "I only", B: "II only", C: "III only", D: "I, II, and III", E: "The correct answer is not given by (A), (B), (C), or (D)." },
    answer: "D",
    explanation: `All three statements are true.`
  }
];
