// Exam SRM - SOA Sample Questions (SOA Sample)
// 题目来源: exam-srm-sample-questions.pdf (SOA Exam SRM Sample Questions and Solutions, 75 页)
// 共 71 道题（PDF 中 17、28、47、65 题标注 DELETED，已跳过；id 保留原 SOA 题号）。
// 每题包含题干、A-E 选项、官方答案 (Key) 与官方解析，数学公式为 LaTeX，图片位于 Exam_SRM_Quiz/images/。
//
// 题目对象字段: id (原 SOA 题号), topic, modelCategory, difficulty, sourceLabel,
//   stem (HTML + $LaTeX$), options {A..E}, answer, explanation (HTML + $LaTeX$)
// modelCategory 取值: linear_model | glm | time_series | decision_tree | pca | clustering

window.PRACTICE_EXAM_SOA = [
  {
    "id": 1,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given the following four pairs of observations:</p><p>$$x_1 = (-1,0), \\quad x_2 = (1,1), \\quad x_3 = (2,-1), \\text{ and } x_4 = (5,10).$$</p><p>A hierarchical clustering algorithm is used with complete linkage and Euclidean distance.</p><p>Calculate the intercluster dissimilarity between $\\{x_1, x_2\\}$ and $\\{x_4\\}$.</p>",
    "options": {
      "A": "2.2",
      "B": "3.2",
      "C": "9.9",
      "D": "10.8",
      "E": "11.7"
    },
    "answer": "E",
    "explanation": "<p>First, calculate the distance between pairs of elements in each set. There are two pairs here:</p><p>$$x_1, x_4 : \\sqrt{(-1-5)^2 + (0-10)^2} = \\sqrt{136} = 11.66$$</p><p>$$x_2, x_4 : \\sqrt{(1-5)^2 + (1-10)^2} = \\sqrt{97} = 9.85.$$</p><p>For complete linkage, the dissimilarity measure used is the maximum, which is 11.66.</p>"
  },
  {
    "id": 2,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements is/are true.</p><ol type=\"I\"><li>The number of clusters must be pre-specified for both $K$-means and hierarchical clustering.</li><li>The $K$-means clustering algorithm is less sensitive to the presence of outliers than the hierarchical clustering algorithm.</li><li>The $K$-means clustering algorithm requires random assignments while the hierarchical clustering algorithm does not.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II and II",
      "E": "The correct answer is not given by (A), (B), (C), or (D)"
    },
    "answer": "C",
    "explanation": "<p>I is false because the number of clusters is pre-specified in the $K$-means algorithm but not for the hierarchical algorithm.</p><p>II is also false because both algorithms force each observation to a cluster so that both may be heavily distorted by the presence of outliers.</p><p>III is true.</p>"
  },
  {
    "id": 3,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given:</p><ol type=\"i\"><li>The random walk model<p>$$y_t = y_0 + c_1 + c_2 + \\cdots + c_t$$</p><p>where $c_t, t = 0, 1, 2, \\ldots, T$ denote observations from a white noise process.</p></li><li>The following nine observed values of $c_t$:<table class=\"q-table\"><thead><tr><th>$t$</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th><th>17</th><th>18</th><th>19</th></tr></thead><tbody><tr><td>$c_t$</td><td>2</td><td>3</td><td>5</td><td>3</td><td>4</td><td>2</td><td>4</td><td>1</td><td>2</td></tr></tbody></table></li><li>The average value of $c_1, c_2, \\ldots, c_{10}$ is 2.</li><li>The 9 step ahead forecast of $y_{19}$, $\\hat{y}_{19}$, is estimated based on the observed value of $y_{10}$.</li></ol><p>Calculate the forecast error, $y_{19} - \\hat{y}_{19}$.</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "8",
      "E": "18"
    },
    "answer": "D",
    "explanation": "<p>$$y_{10} = y_0 + c_1 + \\cdots + c_{10} = y_0 + 20$$</p><p>$$y_{19} = y_{10} + c_{11} + \\cdots + c_{19} = y_0 + 20 + c_{11} + \\cdots + c_{19} = y_0 + 20 + 26 = y_0 + 46$$</p><p>$$\\hat{y}_{19} = y_{10} + \\hat{c}_{11} + \\cdots + \\hat{c}_{19} = y_0 + 20 + 9(2) = y_0 + 38$$</p><p>$$y_{19} - \\hat{y}_{19} = (y_0 + 46) - (y_0 + 38) = 8.$$</p>"
  },
  {
    "id": 4,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given:</p><ol type=\"i\"><li>The random walk model<p>$$y_t = y_0 + c_1 + c_2 + \\cdots + c_t$$</p><p>where $c_t, t = 0, 1, 2, \\ldots, T$ denote observations from a white noise process.</p></li><li>The following ten observed values of $y_t$.<table class=\"q-table\"><thead><tr><th>$t$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><td>$y_t$</td><td>2</td><td>5</td><td>10</td><td>13</td><td>18</td><td>20</td><td>24</td><td>25</td><td>27</td><td>30</td></tr></tbody></table></li><li>$y_0 = 0$</li></ol><p>Calculate the standard error of the 9 step-ahead forecast, $\\hat{y}_{19}$.</p>",
    "options": {
      "A": "4/3",
      "B": "4",
      "C": "9",
      "D": "12",
      "E": "16"
    },
    "answer": "B",
    "explanation": "<p>$c_t = y_t - y_{t-1}$ and hence $c_1, c_2, \\ldots, c_{10} = 2, 3, 5, 3, 5, 2, 4, 1, 2, 3$.</p><p>The mean of the $c$ values is 3, the variance is $(1+0+4+0+4+1+1+4+1+0)/9 = 16/9$. The standard deviation is $4/3$. The standard error of the forecast is $(4/3)\\sqrt{9} = 4$.</p>"
  },
  {
    "id": 5,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Consider the following statements:</p><ol type=\"I\"><li>Principal Component Analysis (PCA) provide low-dimensional linear surfaces that are closest to the observations.</li><li>The first principal component is the line in $p$-dimensional space that is closest to the observations.</li><li>PCA finds a low dimension representation of a dataset that contains as much variation as possible.</li><li>PCA serves as a tool for data visualization.</li></ol><p>Determine which of the statements are correct.</p>",
    "options": {
      "A": "Statements I, II, and III only",
      "B": "Statements I, II, and IV only",
      "C": "Statements I, III, and IV only",
      "D": "Statements II, III, and IV only",
      "E": "Statements I, II, III, and IV are all correct"
    },
    "answer": "E",
    "explanation": "<p>Statement I is correct &ndash; Principal components provide low-dimensional linear surfaces that are closest to the observations.</p><p>Statement II is correct &ndash; The first principal component is the line in p-dimensional space that is closest to the observations.</p><p>Statement III is correct &ndash; PCA finds a low dimension representation of a dataset that contains as much variation as possible.</p><p>Statement IV is correct &ndash; PCA serves as a tool for data visualization.</p>"
  },
  {
    "id": 6,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Consider the following statements:</p><ol type=\"I\"><li>The proportion of variance explained by an additional principal component never decreases as more principal components are added.</li><li>The cumulative proportion of variance explained never decreases as more principal components are added.</li><li>Using all possible principal components provides the best understanding of the data.</li><li>A scree plot provides a method for determining the number of principal components to use.</li></ol><p>Determine which of the statements are correct.</p>",
    "options": {
      "A": "Statements I and II only",
      "B": "Statements I and III only",
      "C": "Statements I and IV only",
      "D": "Statements II and III only",
      "E": "Statements II and IV only"
    },
    "answer": "E",
    "explanation": "<p>Statement I is incorrect &ndash; The proportion of variance explained by an additional principal component decreases or stays the same as more principal components are added.</p><p>Statement II is correct &ndash; The cumulative proportion of variance explained increases or stays the same as more principal components are added.</p><p>Statement III is incorrect &ndash; We want to use the least number of principal components required to get the best understanding of the data.</p><p>Statement IV is correct &ndash; Typically, the number of principal components is chosen based on a scree plot.</p>"
  },
  {
    "id": 7,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 1.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following pairs of distribution and link function is the most appropriate to model if a person is hospitalized or not.</p>",
    "options": {
      "A": "Normal distribution, identity link function",
      "B": "Normal distribution, logit link function",
      "C": "Binomial distribution, linear link function",
      "D": "Binomial distribution, logit link function",
      "E": "It cannot be determined from the information given."
    },
    "answer": "D",
    "explanation": "<p>The intent is to model a binary outcome, thus a classification model is desired. In GLM, this is equivalent to binomial distribution. The link function should be one that restricts values to the range zero to one. Of linear and logit, only logit has this property.</p>"
  },
  {
    "id": 8,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements describe the advantages of using a subset selection process, such as backward selection.</p><ol type=\"I\"><li>Doing so will likely result in a simpler model</li><li>Doing so will likely improve prediction accuracy</li><li>The results are likely to be easier to interpret</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)"
    },
    "answer": "D",
    "explanation": "<p>Subset selection procedures will tend to remove the irrelevant variables from the predictors, thus resulting in a simpler and easier to interpret model. Accuracy will likely be improved due to reduction in variance.</p>"
  },
  {
    "id": 9,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>A classification tree is being constructed to predict if an insurance policy will lapse. A random sample of 100 policies contains 30 that lapsed. You are considering two splits:</p><p>Split 1: One node has 20 observations with 12 lapses and one node has 80 observations with 18 lapses.</p><p>Split 2: One node has 10 observations with 8 lapses and one node has 90 observations with 22 lapses.</p><p>The total Gini index after a split is the weighted average of the Gini index at each node, with the weights proportional to the number of observations in each node.</p><p>The total entropy after a split is the weighted average of the entropy at each node, with the weights proportional to the number of observations in each node.</p><p>Determine which of the following statements is/are true.</p><ol type=\"I\"><li>Split 1 is preferred based on the total Gini index.</li><li>Split 1 is preferred based on the total entropy.</li><li>Split 1 is preferred based on having fewer classification errors.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "E",
    "explanation": "<p>The total Gini index for Split 1 is $2[20(12/20)(8/20) + 80(18/80)(62/80)]/100 = 0.375$ and for Split 2 is $2[10(8/10)(2/10) + 90(22/90)(68/90)]/100 = 0.3644$. Smaller is better, so Split 2 is preferred. The factor of 2 is due to summing two identical terms (which occurs when there are only two classes).</p><p>The total entropy for Split 1 is $-[20(12/20)\\ln(12/20) + 20(8/20)\\ln(8/20) + 80(18/80)\\ln(18/80) + 80(62/80)\\ln(62/80)]/100 = 0.5611$ and for Split 2 is $-[10(8/10)\\ln(8/10) + 10(2/10)\\ln(2/10) + 90(22/90)\\ln(22/90) + 90(68/90)\\ln(68/90)]/100 = 0.5506$. Smaller is better, so Split 2 is preferred.</p><p>For Split 1, there are $8 + 18 = 26$ errors and for Split 2 there are $2 + 22 = 24$ errors. With fewer errors, Split 2 is preferred.</p>"
  },
  {
    "id": 10,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements about random forests is/are true.</p><ol type=\"I\"><li>If the number of predictors used at each split is equal to the total number of available predictors, the result is the same as using bagging.</li><li>When building a specific tree, the same subset of predictor variables is used at each split.</li><li>Random forests are an improvement over bagging because the trees are decorrelated.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "C",
    "explanation": "<p>II is false because with random forest a new subset of predictors is selected for each split.</p>"
  },
  {
    "id": 11,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 1.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given the following results from a regression model.</p><table class=\"q-table\"><thead><tr><th>Observation number ($i$)</th><th>$y_i$</th><th>$\\hat{f}(x_i)$</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>4</td></tr><tr><td>2</td><td>5</td><td>3</td></tr><tr><td>3</td><td>6</td><td>9</td></tr><tr><td>4</td><td>8</td><td>3</td></tr><tr><td>5</td><td>4</td><td>6</td></tr></tbody></table><p>Calculate the sum of squared errors (SSE).</p>",
    "options": {
      "A": "$-35$",
      "B": "$-5$",
      "C": "5",
      "D": "35",
      "E": "46"
    },
    "answer": "E",
    "explanation": "<p>Solution: SSE is the sum of the squared differences between the observed and predicted values. That is, $[(2-4)^2 + (5-3)^2 + (6-9)^2 + (8-3)^2 + (4-6)^2] = 46$.</p>"
  },
  {
    "id": 12,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements is true.</p>",
    "options": {
      "A": "Linear regression is a flexible approach",
      "B": "Lasso is more flexible than a linear regression approach",
      "C": "Bagging is a low flexibility approach",
      "D": "There are methods that have high flexibility and are also easy to interpret",
      "E": "None of (A), (B), (C), or (D) are true"
    },
    "answer": "E",
    "explanation": "<p>A is false, linear regression is considered inflexible because the number of possible models is restricted to a certain form.</p><p>B is false, the lasso determines the subset of variables to use while linear regression allows the analyst discretion regarding adding or moving variables.</p><p>C is false, bagging provides additional flexibility.</p><p>D is false, there is a tradeoff between being flexible and easy to interpret.</p>"
  },
  {
    "id": 13,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements is/are true for a simple linear relationship, $y = \\beta_0 + \\beta_1 x + \\varepsilon$.</p><ol type=\"I\"><li>If $\\varepsilon = 0$, the 95% confidence interval is equal to the 95% prediction interval.</li><li>The prediction interval is always at least as wide as the confidence interval.</li><li>The prediction interval quantifies the possible range for $E(y \\mid x)$.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "E",
    "explanation": "<p>I is true. The prediction interval includes the irreducible error, but in this case it is zero.</p><p>II is true. Because it includes the irreducible error, the prediction interval is at least as wide as the confidence interval.</p><p>III is false. It is the confidence interval that quantifies this range.</p>"
  },
  {
    "id": 14,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>From an investigation of the residuals of fitting a linear regression by ordinary least squares it is clear that the spread of the residuals increases as the predicted values increase. Observed values of the dependent variable range from 0 to 100.</p><p>Determine which of the following statements is/are true with regard to transforming the dependent variable to make the variance of the residuals more constant.</p><ol type=\"I\"><li>Taking the logarithm of one plus the value of the dependent variable may make the variance of the residuals more constant.</li><li>A square root transformation may make the variance of the residuals more constant.</li><li>A logit transformation may make the variance of the residuals more constant.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "B",
    "explanation": "<p>Adding a constant to the dependent variable avoids the problem of the logarithm of zero being negative infinity. In general, a log transformation may make the variance constant. Hence I is true. Power transformations with the power less than one, such as the square root transformation, may make the variance constant. Hence II is true. A logit transformation requires that the variable take on values between 0 and 1 and hence cannot be used here.</p>"
  },
  {
    "id": 15,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are performing a $K$-means clustering algorithm on a set of data. The data has been initialized randomly with 3 clusters as follows:</p><table class=\"q-table\"><thead><tr><th>Cluster</th><th>Data Point</th></tr></thead><tbody><tr><td>A</td><td>$(2, -1)$</td></tr><tr><td>A</td><td>$(-1, 2)$</td></tr><tr><td>A</td><td>$(-2, 1)$</td></tr><tr><td>A</td><td>$(1, 2)$</td></tr><tr><td>B</td><td>$(4, 0)$</td></tr><tr><td>B</td><td>$(4, -1)$</td></tr><tr><td>B</td><td>$(0, -2)$</td></tr><tr><td>B</td><td>$(0, -5)$</td></tr><tr><td>C</td><td>$(-1, 0)$</td></tr><tr><td>C</td><td>$(3, 8)$</td></tr><tr><td>C</td><td>$(-2, 0)$</td></tr><tr><td>C</td><td>$(0, 0)$</td></tr></tbody></table><p>A single iteration of the algorithm is performed using the Euclidian distance between points and the cluster containing the fewest number of data points is identified.</p><p>Calculate the number of data points in this cluster.</p>",
    "options": {
      "A": "0",
      "B": "1",
      "C": "2",
      "D": "3",
      "E": "4"
    },
    "answer": "D",
    "explanation": "<p>The cluster centers are A: $(0, 1)$, B: $(2, -2)$, and C: $(0, 2)$. The new assignments are:</p><table class=\"q-table\"><thead><tr><th>Cluster</th><th>Data Point</th><th>New Cluster</th></tr></thead><tbody><tr><td>A</td><td>$(2, -1)$</td><td>B</td></tr><tr><td>A</td><td>$(-1, 2)$</td><td>C</td></tr><tr><td>A</td><td>$(-2, 1)$</td><td>A</td></tr><tr><td>A</td><td>$(1, 2)$</td><td>C</td></tr><tr><td>B</td><td>$(4, 0)$</td><td>B</td></tr><tr><td>B</td><td>$(4, -1)$</td><td>B</td></tr><tr><td>B</td><td>$(0, -2)$</td><td>B</td></tr><tr><td>B</td><td>$(0, -5)$</td><td>B</td></tr><tr><td>C</td><td>$(-1, 0)$</td><td>A</td></tr><tr><td>C</td><td>$(3, 8)$</td><td>C</td></tr><tr><td>C</td><td>$(-2, 0)$</td><td>A</td></tr><tr><td>C</td><td>$(0, 0)$</td><td>A</td></tr></tbody></table><p>Cluster C has the fewest points with three.</p>"
  },
  {
    "id": 16,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements is applicable to $K$-means clustering and is not applicable to hierarchical clustering.</p>",
    "options": {
      "A": "If two different people are given the same data and perform one iteration of the algorithm, their results at that point will be the same.",
      "B": "At each iteration of the algorithm, the number of clusters will be greater than the number of clusters in the previous iteration of the algorithm.",
      "C": "The algorithm needs to be run only once, regardless of how many clusters are ultimately decided to use.",
      "D": "The algorithm must be initialized with an assignment of the data points to a cluster.",
      "E": "None of (A), (B), (C), or (D) meet the meet the stated criterion."
    },
    "answer": "D",
    "explanation": "<p>(A) For $K$-means the initial cluster assignments are random. Thus different people can have different clusters, so the statement is not true for $K$-means clustering.</p><p>(B) For $K$-means the number of clusters is set in advance and does not change as the algorithm is run. For hierarchical clustering the number of clusters is determined after the algorithm is completed.</p><p>(C) For $K$-means the algorithm needs to be re-run if the number of clusters is changed. This is not the case for hierarchical clustering.</p><p>(D) This is true for $K$-means clustering. Agglomerative hierarchical clustering starts with each data point being its own cluster.</p>"
  },
  {
    "id": 18,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 1.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>For a simple linear regression model the sum of squares of the residuals is $\\sum_{i=1}^{25} e_i^2 = 230$ and the $R^2$ statistic is 0.64.</p><p>Calculate the total sum of squares (TSS) for this model.</p>",
    "options": {
      "A": "605.94",
      "B": "638.89",
      "C": "690.77",
      "D": "701.59",
      "E": "750.87"
    },
    "answer": "B",
    "explanation": "<p>$$TSS = \\frac{\\text{Residual Sum of Squares}}{1 - R^2} = \\frac{230}{1 - 0.64} = 638.89$$</p>"
  },
  {
    "id": 19,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>The regression model $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_1 X_2 + \\varepsilon$ is being investigated.</p><p>The following maximized log-likelihoods are obtained:</p><ul><li>Using only the intercept term: $-1126.91$</li><li>Using only the intercept term, $X_1$, and $X_2$: $-1122.41$</li><li>Using all four terms: $-1121.91$</li></ul><p>The null hypothesis $H_0: \\beta_1 = \\beta_2 = \\beta_3 = 0$ is being tested at the 5% significance level using the likelihood ratio test.</p><p>Determine which of the following is true.</p>",
    "options": {
      "A": "The test statistic is equal to 1 and the hypothesis cannot be rejected.",
      "B": "The test statistic is equal to 9 and the hypothesis cannot be rejected",
      "C": "The test statistic is equal to 10 and the hypothesis cannot be rejected.",
      "D": "The test statistic is equal to 9 and the hypothesis should be rejected.",
      "E": "The test statistic is equal to 10 and the hypothesis should be rejected."
    },
    "answer": "E",
    "explanation": "<p>The only two models that need to be considered are the full model with all four coefficients and the null model with only the intercept term. The test statistic is twice the difference of the log-likelihoods, which is 10.</p><p>The number of degrees of freedom is the difference in the number of coefficients in the two models, which is three.</p><p>At 5% significance with three degrees of freedom, the test statistic of 10 exceeds the 7.81 threshold, so the null hypothesis should be rejected.</p>"
  },
  {
    "id": 20,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 1.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>An analyst is modeling the probability of a certain phenomenon occurring. The analyst has observed that the simple linear model currently in use results in predicted values less than zero and greater than one.</p><p>Determine which of the following is the most appropriate way to address this issue.</p>",
    "options": {
      "A": "Limit the data to observations that are expected to result in predicted values between 0 and 1.",
      "B": "Consider predicted values below 0 as 0 and values above 1 as 1.",
      "C": "Use a logit function to transform the linear model into only predicting values between 0 and 1.",
      "D": "Use the canonical link function for the Poisson distribution to transform the linear model into only predicting values between 0 and 1.",
      "E": "None of the above."
    },
    "answer": "C",
    "explanation": "<p>(A) is not appropriate because removing data will likely bias the model estimates.</p><p>(B) is not appropriate because altering data will likely bias the model estimates.</p><p>(C) is correct.</p><p>(D) is not appropriate because the canonical link function is the logarithm, which will not restrict values to the range zero to one.</p>"
  },
  {
    "id": 21,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>A random walk is expressed as</p><p>$$y_t = y_{t-1} + c_t \\text{ for } t = 1, 2, \\ldots$$</p><p>where</p><p>$$E(c_t) = \\mu_c \\quad \\text{and} \\quad \\operatorname{Var}(c_t) = \\sigma_c^2, \\quad t = 1, 2, \\ldots$$</p><p>Determine which statements is/are true with respect to a random walk model.</p><ol type=\"I\"><li>If $\\mu_c \\neq 0$, then the random walk is nonstationary in the mean.</li><li>If $\\sigma_c^2 = 0$, then the random walk is nonstationary in the variance.</li><li>If $\\sigma_c^2 > 0$, then the random walk is nonstationary in the variance.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "C",
    "explanation": "<p>I is true because the mean $E(y_t) = y_0 + t\\mu_c$ depends on $t$.</p><p>II is false because the variance $\\operatorname{Var}(y_t) = t\\sigma_c^2 = 0$ does not depend in $t$.</p><p>III is true because the variance depends on $t$.</p>"
  },
  {
    "id": 22,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>A stationary autoregressive model of order one can be written as</p><p>$$y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t, \\quad t = 1, 2, \\ldots$$</p><p>Determine which of the following statements about this model is NOT true.</p>",
    "options": {
      "A": "The parameter $\\beta_0$ must not equal 1.",
      "B": "The absolute value of the parameter $\\beta_1$ must be less than 1.",
      "C": "If the parameter $\\beta_1 = 0$, then the model reduces to a white noise process.",
      "D": "If the parameter $\\beta_1 = 1$, then the model is a random walk.",
      "E": "Only the immediate past value, $y_{t-1}$, is used as a predictor for $y_t$."
    },
    "answer": "A",
    "explanation": "<p>The intercept term may be any value, hence (A) is false.</p>"
  },
  {
    "id": 23,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Toby observes the following coffee prices in his company cafeteria:</p><ul><li>12 ounces for 1.00</li><li>16 ounces for 1.20</li><li>20 ounces for 1.40</li></ul><p>The cafeteria announces that they will begin to sell any amount of coffee for a price that is the value predicted by a simple linear regression using least squares of the current prices on size.</p><p>Toby and his co-worker Karen want to determine how much they would save each day, using the new pricing, if, instead of each buying a 24-ounce coffee, they bought a 48-ounce coffee and shared it.</p><p>Calculate the amount they would save.</p>",
    "options": {
      "A": "It would cost them 0.40 more.",
      "B": "It would cost the same.",
      "C": "They would save 0.40.",
      "D": "They would save 0.80.",
      "E": "They would save 1.20."
    },
    "answer": "C",
    "explanation": "<p>The regression line is $y = 0.40 + 0.05x$. This can be obtained by either using the formula for the regression coefficients or by observing that the three points lie on a straight line and hence that line must be the solution. A 24-ounce cup costs 1.60. Two of them cost 3.20. A 48-ounce cup costs 2.80. So the savings is 0.40.</p>"
  },
  {
    "id": 24,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Sarah performs a regression of the return on a mutual fund ($y$) on four predictors plus an intercept. She uses monthly returns over 105 months.</p><p>Her software calculates the $F$ statistic for the regression as $F = 20.0$, but then it quits working before it calculates the value of $R^2$. While she waits on hold with the help desk, she tries to calculate $R^2$ from the $F$-statistic.</p><p>Determine which of the following statements about the attempted calculation is true.</p>",
    "options": {
      "A": "There is insufficient information, but it could be calculated if she had the value of the residual sum of squares (RSS).",
      "B": "There is insufficient information, but it could be calculated if she had the value of the total sum of squares (TSS) and RSS.",
      "C": "$R^2 = 0.44$",
      "D": "$R^2 = 0.56$",
      "E": "$R^2 = 0.80$"
    },
    "answer": "C",
    "explanation": "<p>Even though the formula for $R^2$ involves RSS and TSS, she just needs their ratio, which can be obtained from $F$.</p><p>$$F = \\frac{(TSS - RSS)/4}{RSS/(105 - 4 - 1)} = 20$$</p><p>$$\\frac{TSS - RSS}{RSS} = 20(4)/100 = 0.80$$</p><p>$$\\frac{TSS}{RSS} = 1.80$$</p><p>$$\\frac{RSS}{TSS} = \\frac{1}{1.80}$$</p><p>$$R^2 = 1 - \\frac{RSS}{TSS} = 1 - \\frac{1}{1.80} = \\frac{0.80}{1.80} = 0.44$$</p>"
  },
  {
    "id": 25,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements concerning decision tree pruning is/are true.</p><ol type=\"I\"><li>The recursive binary splitting method can lead to overfitting the data.</li><li>A tree with more splits tends to have lower variance.</li><li>When using the cost complexity pruning method, $\\alpha = 0$ results in a very large tree.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "C",
    "explanation": "<p>I is true because the method optimizes with respect to the training set, but may perform poorly on the test set.</p><p>II is false because additional splits tends to increase variance due to adding to the complexity of the model.</p><p>III is true because in this case only the training error is measured.</p>"
  },
  {
    "id": 26,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Each picture below represents a two-dimensional space where observations are classified into two categories. The categories are representing by light and dark shading. A classification tree is to be constructed for each space.</p><p>Determine which space can be modeled with no error by a classification tree.</p><p>I. <img src=\"images/soa_p019_q26_spaceI.png\" class=\"q-img\" alt=\"Space I: dark shaded L-shaped region, with a light shaded rectangle in the lower right\" /></p><p>II. <img src=\"images/soa_p019_q26_spaceII.png\" class=\"q-img\" alt=\"Space II: dark shaded region above a smooth concave boundary, light shaded region below\" /></p><p>III. <img src=\"images/soa_p019_q26_spaceIII.png\" class=\"q-img\" alt=\"Space III: dark shaded triangular region above a diagonal boundary, light shaded region below\" /></p>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "A",
    "explanation": "<p>Each step must divide the one the existing regions into two parts, using either a vertical or a horizontal line. Only I can be created this way.</p>"
  },
  {
    "id": 27,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Trevor is modeling monthly incurred dental claims. Trevor has 48 monthly claims observations and three potential predictors:</p><ul><li>Number of weekdays in the month</li><li>Number of weekend days in the month</li><li>Average number of insured members during the month</li></ul><p>Trevor obtained the following results from a linear regression:</p><table class=\"q-table\"><thead><tr><th></th><th>Coefficient</th><th>Standard Error</th><th>$t$ Stat</th><th>$p$-value</th></tr></thead><tbody><tr><td>Intercept</td><td>-45,765,767.76</td><td>20,441,816.55</td><td>-2.24</td><td>0.0303</td></tr><tr><td>Number of weekdays</td><td>513,280.76</td><td>233,143.23</td><td>2.20</td><td>0.0330</td></tr><tr><td>Number of weekend days</td><td>280,148.46</td><td>483,001.55</td><td>0.58</td><td>0.5649</td></tr><tr><td>Average number of members</td><td>38.64</td><td>6.42</td><td>6.01</td><td>0.0000</td></tr></tbody></table><p>Determine which of the following predictors should be dropped, using a 5% significance level.</p>",
    "options": {
      "A": "None",
      "B": "Number of weekdays only",
      "C": "Number of weekend days only",
      "D": "Average number of members",
      "E": "All three predictors should be dropped"
    },
    "answer": "C",
    "explanation": "<p>Only variables with a $p$-value greater than 0.05 should be considered. Because only one of the variables (Number of weekend days) meets this criterion, it should be dropped.</p>"
  },
  {
    "id": 29,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following considerations may make decision trees preferable to other statistical learning methods.</p><ol type=\"I\"><li>Decision trees are easily interpretable.</li><li>Decision trees can be displayed graphically.</li><li>Decision trees are easier to explain than linear regression methods.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "E",
    "explanation": "<p>All three statements are true. See Section 8.1 of <em>An Introduction to Statistical Learning</em>. The statement that trees are easier to explain than linear regression methods may not be obvious. For those familiar with regression but just learning about trees, the reverse may be the case. However, for those not familiar with regression, relating the dependent variable to the independent variables, especially if the dependent variable has been transformed, can be difficult to explain.</p>"
  },
  {
    "id": 30,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Principal component analysis is applied to a large data set with four variables. Loadings for the first four principal components are estimated.</p><p>Determine which of the following statements is/are true with respect the loadings.</p><ol type=\"I\"><li>The loadings are unique.</li><li>For a given principal component, the sum of the squares of the loadings across the four variables is one.</li><li>Together, the four principal components explain 100% of the variance.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>I is false because the loadings are unique only up to a sign flip.</p><p>II is true. Principal components are designed to maximize variance. If there are no constraints on the magnitude of the loadings, the variance can be made arbitrarily large. The PCA algorithm's constraint is that the sum of the squares of the loadings equals 1.</p><p>III is true because four components can capture all the variation in four variables, provided there are at least four data points (note that the problem states that the data set is large).</p>"
  },
  {
    "id": 31,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following indicates that a nonstationary time series can be represented as a random walk</p><ol type=\"I\"><li>A control chart of the series detects a linear trend in time and increasing variability.</li><li>The differenced series follows a white noise model.</li><li>The standard deviation of the original series is greater than the standard deviation of the differenced series.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>See Page 242 of <em>Regression Modeling with Actuarial and Financial Applications</em>.</p><p>I is true because a random walk is characterized by a linear trend and increasing variability.</p><p>II is true because differencing removes the linear trend and stabilizes the variance.</p><p>III is true as both the linear trend and the increasing variability contribute to a higher standard deviation.</p>"
  },
  {
    "id": 32,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given a set of $n$ observations, each with $p$ features.</p><p>Determine which of the following statements is/are true with respect to clustering methods.</p><ol type=\"I\"><li>The $n$ observations can be clustered on the basis of the $p$ features to identify subgroups among the observations.</li><li>The $p$ features can be clustered on the basis of the $n$ observations to identify subgroups among the features.</li><li>Clustering is an unsupervised learning method and is often performed as part of an exploratory data analysis.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "E",
    "explanation": "<p>I and II are both true because the roles of rows and columns can be reversed in the clustering algorithm. (See Section 10.3 of <em>An Introduction to Statistical Learning</em>.)</p><p>III is true. Clustering is unsupervised learning because there is no dependent (target) variable. It can be used in exploratory data analysis to learn about relationships between observations or features.</p>"
  },
  {
    "id": 33,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>The regression tree shown below was produced from a dataset of auto claim payments. Age Category (agecat: 1, 2, 3, 4, 5, 6) and Vehicle Age (veh_age: 1, 2, 3, 4, &hellip;) are both predictor variables, and log of claim amount (LCA) is the dependent variable.</p><p><img src=\"images/soa_p023_q33_tree.png\" class=\"q-img\" alt=\"Regression tree for auto claim payments\" /></p><p>Consider three autos I, II, III:</p><p>I: An Auto in Age Category 1 and Vehicle Age 4</p><p>II: An Auto in Age Category 5 and Vehicle Age 5</p><p>III: An Auto in Age Category 5 and Vehicle Age 3</p><p>Rank the estimated LCA of Autos I, II, and III.</p>",
    "options": {
      "A": "$\\mathrm{LCA(I)} < \\mathrm{LCA(II)} < \\mathrm{LCA(III)}$",
      "B": "$\\mathrm{LCA(I)} < \\mathrm{LCA(III)} < \\mathrm{LCA(II)}$",
      "C": "$\\mathrm{LCA(II)} < \\mathrm{LCA(I)} < \\mathrm{LCA(III)}$",
      "D": "$\\mathrm{LCA(II)} < \\mathrm{LCA(III)} < \\mathrm{LCA(I)}$",
      "E": "$\\mathrm{LCA(III)} < \\mathrm{LCA(II)} < \\mathrm{LCA(I)}$"
    },
    "answer": "E",
    "explanation": "$$\\begin{aligned}\\mathrm{LCA(I)} &= 8.146\\\\ \\mathrm{LCA(II)} &= 8.028\\\\ \\mathrm{LCA(III)} &= 7.771\\end{aligned}$$"
  },
  {
    "id": 34,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements is/are true about clustering methods.</p><ol type=\"I\"><li>If $K$ is held constant, $K$-means clustering will always produce the same cluster assignments.</li><li>Given a linkage and a dissimilarity measure, hierarchical clustering will always produce the same cluster assignments for a specific number of clusters.</li><li>Given identical data sets, cutting a dendrogram to obtain five clusters produces the same cluster assignments as $K$-means clustering with $K = 5$.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "B",
    "explanation": "<p>I is false. $K$-means clustering is subject to the random initial assignment of clusters.</p><p>II is true. Hierarchical clustering is deterministic, not requiring a random initial assignment.</p><p>III is false. The two methods differ in their approaches and hence may not yield the same clusters.</p>"
  },
  {
    "id": 35,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Consider the following scree plot.</p><p><img src=\"images/soa_p025_q35_scree.png\" class=\"q-img\" alt=\"Scree plot of proportion of variance explained versus principal component\" /></p><p>Determine the minimum number of principal components that are needed to explain at least $80\\%$ of the variance of the original dataset.</p>",
    "options": {
      "A": "One",
      "B": "Two",
      "C": "Three",
      "D": "Four",
      "E": "It cannot be determined from the information given."
    },
    "answer": "B",
    "explanation": "<p>The first PC explains about $62\\%$ of the variance. The second PC explains about $23\\%$ of the variance. Combined they explain about $85\\%$ of the variance, and hence two PCs are sufficient.</p>"
  },
  {
    "id": 36,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements about hierarchical clustering is/are true.</p><ol type=\"I\"><li>The method may not assign extreme outliers to any cluster.</li><li>The resulting dendrogram can be used to obtain different numbers of clusters.</li><li>The method is not robust to small changes in the data.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>I is false. All observations are assigned to a cluster.</p><p>II is true. By cutting the dendrogram at different heights, any number of clusters can be obtained.</p><p>III is true. Clustering methods have high variance, that is, having a different random sample from the population can lead to different clustering.</p>"
  },
  {
    "id": 37,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 4.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Analysts W, X, Y, and Z are each performing Principal Components Analysis on the same data set with three variables. They use different programs with their default settings and discover that they have different factor loadings for the first principal component. Their loadings are:</p><table class=\"q-table\"><thead><tr><th></th><th>Variable 1</th><th>Variable 2</th><th>Variable 3</th></tr></thead><tbody><tr><td>W</td><td>$-0.549$</td><td>$-0.594$</td><td>$0.587$</td></tr><tr><td>X</td><td>$-0.549$</td><td>$0.594$</td><td>$0.587$</td></tr><tr><td>Y</td><td>$0.549$</td><td>$-0.594$</td><td>$-0.587$</td></tr><tr><td>Z</td><td>$0.140$</td><td>$-0.570$</td><td>$-0.809$</td></tr></tbody></table><p>Determine which of the following is/are plausible explanations for the different loadings.</p><ol type=\"I\"><li>Loadings are unique up to a sign flip and hence X's and Y's programs could make different arbitrary sign choices.</li><li>Z's program defaults to not scaling the variables while Y's program defaults to scaling them.</li><li>Loadings are unique up to a sign flip and hence W's and X's programs could make different arbitrary sign choices.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "B",
    "explanation": "<p>I is true. Uniqueness up to a sign flip means all three signs must be flipped. This is true for X and Y.</p><p>II is true. The presence of absence of scaling can change the loadings.</p><p>III is false. Uniqueness up to a sign flip means all three signs must be flipped. For W and X only the second loading is flipped.</p>"
  },
  {
    "id": 38,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given two models:</p><p>Model L: $$y_t = \\beta_0 + \\beta_1 t + \\varepsilon_t$$</p><p>where $\\{\\varepsilon_t\\}$ is a white noise process, for $t = 0, 1, 2, \\ldots$</p><p>Model M: $$y_t = y_0 + \\mu_c t + u_t$$</p>$$c_t = y_t - y_{t-1}$$$$u_t = \\sum_{j=1}^{t} \\varepsilon_j$$<p>where $\\{\\varepsilon_t\\}$ is a white noise process, for $t = 0, 1, 2, \\ldots$</p><p>Determine which of the following statements is/are true.</p><ol type=\"I\"><li>Model L is a linear trend in time model where the error component is not a random walk.</li><li>Model M is a random walk model where the error component of the model is also a random walk.</li><li>The comparison between Model L and Model M is not clear when the parameter $\\mu_c = 0$.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>I is true. See formula (7.8) in the Frees text.</p><p>II. is true. See formula (7.9) in the Frees text.</p><p>III is true. The only difference is the error terms, which are difficult to compare. See page 243 in the Frees text.</p>"
  },
  {
    "id": 39,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given a dataset with two variables, which is graphed below. You want to predict $y$ using $x$.</p><p><img src=\"images/soa_p029_q39_scatter.png\" class=\"q-img\" alt=\"Scatter plot of y versus x showing a quadratic relationship\" /></p><p>Determine which statement regarding using a generalized linear model (GLM) or a random forest is true.</p>",
    "options": {
      "A": "A random forest is appropriate because the dataset contains only quantitative variables.",
      "B": "A random forest is appropriate because the data does not follow a straight line.",
      "C": "A GLM is not appropriate because the variance of $y$ given $x$ is not constant.",
      "D": "A random forest is appropriate because there is a clear relationship between $y$ and $x$.",
      "E": "A GLM is appropriate because it can accommodate polynomial relationships."
    },
    "answer": "E",
    "explanation": "<p>(A) is false. Trees work better with qualitative data.</p><p>(B) is false. While trees accommodate nonlinear relations, as seen in (E) a linear model can work very well here.</p><p>(C) is false. The variance is constant, so that is not an issue here.</p><p>(D) is false. There is a clear relationship as noted in answer (E).</p><p>(E) is true. The points appear to lie on a quadratic curve so a model such as $y = \\beta_0 + \\beta_1 x + \\beta_2 x^2$ can work well here. Recall that linear models must be linear in the coefficients, not necessarily linear in the variables.</p>"
  },
  {
    "id": 40,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements about clustering is/are true.</p><ol type=\"I\"><li>Cutting a dendrogram at a lower height will not decrease the number of clusters.</li><li>$K$-means clustering requires plotting the data before determining the number of clusters.</li><li>For a given number of clusters, hierarchical clustering can sometimes yield less accurate results than $K$-means clustering.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "C",
    "explanation": "<p>I is true. At the lowest height, each observation is its own cluster. The number of clusters decreases as the height increases.</p><p>II is false. There is no need to plot the data to perform $K$-means clustering.</p><p>III is true. $K$-means does a fresh analysis for each value of $K$ while for hierarchical clustering, reduction in the number of clusters is tied to clusters already made. This can miss cases where the clusters are not nested.</p>"
  },
  {
    "id": 41,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>For a random forest, let $p$ be the total number of features and $m$ be the number of features selected at each split.</p><p>Determine which of the following statements is/are true.</p><ol type=\"I\"><li>When $m = p$, random forest and bagging are the same procedure.</li><li>$\\dfrac{p-m}{p}$ is the probability a split will not consider the strongest predictor.</li><li>The typical choice of $m$ is $\\dfrac{p}{2}$.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "B",
    "explanation": "<p>I is true. Random forests differ from bagging by setting $m < p$.</p><p>II is true. $p - m$ represents the splits not chosen.</p><p>III is false. Typical choices are the square root of $p$ or $p/3$.</p>"
  },
  {
    "id": 42,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements is NOT true about the linear probability, logistic, and probit regression models for binary dependent variables.</p>",
    "options": {
      "A": "The three major drawbacks of the linear probability model are poor fitted values, heteroscedasticity, and meaningless residual analysis.",
      "B": "The logistic and probit regression models aim to circumvent the drawbacks of linear probability models.",
      "C": "The logit function is given by $\\pi(z) = e^z/(1 + e^z)$.",
      "D": "The probit function is given by $\\pi(z) = \\Phi(z)$ where $\\Phi$ is the standard normal distribution function.",
      "E": "The logit and probit functions are substantially different."
    },
    "answer": "E",
    "explanation": "<p>The logit and probit models are similar (see page 307 of Frees, which also discusses items A-D).</p>"
  },
  {
    "id": 43,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements about clustering methods is NOT true.</p>",
    "options": {
      "A": "Clustering is used to discover structure within a data set.",
      "B": "Clustering is used to find homogeneous subgroups among the observations within a data set.",
      "C": "Clustering is an unsupervised learning method.",
      "D": "Clustering is used to reduce the dimensionality of a dataset while retaining explanation for a good fraction of the variance.",
      "E": "In $K$-means clustering, it is necessary to pre-specify the number of clusters."
    },
    "answer": "D",
    "explanation": "<p>Item D is a statement about principal components analysis, not clustering.</p>"
  },
  {
    "id": 44,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Two actuaries are analyzing dental claims for a group of $n = 100$ participants. The predictor variable is sex, with 0 and 1 as possible values.</p><p>Actuary 1 uses the following regression model:</p><p>$$Y = \\beta + \\varepsilon.$$</p><p>Actuary 2 uses the following regression model:</p><p>$$Y = \\beta_0 + \\beta_1 \\times \\text{Sex} + \\varepsilon.$$</p><p>The residual sum of squares for the regression of Actuary 2 is 250,000 and the total sum of squares is 490,000.</p><p>Calculate the $F$-statistic to test whether the model of Actuary 2 is a significant improvement over the model of Actuary 1.</p>",
    "options": {
      "A": "92",
      "B": "93",
      "C": "94",
      "D": "95",
      "E": "96"
    },
    "answer": "C",
    "explanation": "<p>The model of Actuary 1 is the null model and hence values from it are not needed. The solution is</p><p>$$F = \\frac{(TSS - RSS)/1}{RSS/(n - 2)} = \\frac{490{,}000 - 250{,}000}{250{,}000/98} = 94.08$$</p>"
  },
  {
    "id": 45,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>The actuarial student committee of a large firm has collected data on exam scores. A generalized linear model where the target is the exam score on a 0-10 scale is constructed using a log link, resulting in the following estimated coefficients</p><table class=\"q-table\"><thead><tr><th>Predictor Variables</th><th>Coefficient</th></tr></thead><tbody><tr><td>Intercept</td><td>$-0.1$</td></tr><tr><td>Study Time (in units of 100 hours)</td><td>0.5</td></tr><tr><td>Attempt (1 for first attempt, else 0)</td><td>0.5</td></tr><tr><td>Master's degree (1 for Yes, 0 for No)</td><td>$-0.1$</td></tr><tr><td>Interaction of Attempt and Master's degree</td><td>0.2</td></tr></tbody></table><p>The company is about to offer a job to an applicant who has a Master's degree and for whom the exam would be a first attempt. It would like to offer half of the study time that will result in an expected exam score of 6.0.</p><p>Calculate the amount of study time that the company should offer.</p>",
    "options": {
      "A": "123 hours",
      "B": "126 hours",
      "C": "129 hours",
      "D": "132 hours",
      "E": "135 hours"
    },
    "answer": "C",
    "explanation": "<p>Let $T$ be the study time offered. The equation to solve is</p><p>$$6.0 = \\exp[-0.1 + 0.5(2T) + 0.5 - 0.1 + 0.2] = \\exp(0.5 + T)$$</p><p>$$1.79176 = 0.5 + T$$</p><p>$$T = 1.29176 \\text{ or } 129 \\text{ hours.}$$</p>"
  },
  {
    "id": 46,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>A time series was observed at times 0, 1, &hellip;, 100. The last four observations along with estimates based on exponential and double exponential smoothing with $w = 0.8$ are:</p><table class=\"q-table\"><thead><tr><th>Time ($t$)</th><th>97</th><th>98</th><th>99</th><th>100</th></tr></thead><tbody><tr><td>Observation ($y_t$)</td><td>96.9</td><td>98.1</td><td>99.0</td><td>100.2</td></tr><tr><td>Estimates ($\\hat{s}_t^{(1)}$)</td><td>93.1</td><td>94.1</td><td>95.1</td><td></td></tr><tr><td>Estimates ($\\hat{s}_t^{(2)}$)</td><td>88.9</td><td>89.9</td><td></td><td></td></tr></tbody></table><p>All forecasts should be rounded to one decimal place and the trend should be rounded to three decimal places.</p><p>Let $F$ be the predicted value of $y_{102}$ using exponential smoothing with $w = 0.8$.</p><p>Let $G$ be the predicted value of $y_{102}$ using double exponential smoothing with $w = 0.8$.</p><p>Calculate the absolute difference between $F$ and $G$, $|F - G|$.</p>",
    "options": {
      "A": "0.0",
      "B": "2.1",
      "C": "4.2",
      "D": "6.3",
      "E": "8.4"
    },
    "answer": "D",
    "explanation": "<p>The smoothed forecast at 100 is $0.2(100.2) + 0.8(95.1) = 96.1$. This is also the forecast at 102.</p><p>The smoothed values are at 99: $0.2(95.1) + 0.8(89.9) = 90.9$. At 100: $0.2(96.1) + 0.8(90.9) = 91.9$. The trend is $0.2(96.1 - 91.9)/.8 = 1.05$. The intercept (value at 100) is $2(96.1) - 91.9 = 100.3$. The forecast at time 102 is $100.3 + 2(1.05) = 102.4$.</p><p>The difference is 6.3.</p>"
  },
  {
    "id": 48,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 4.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>The following tree was constructed using recursive binary splitting with the left branch indicating that the inequality is true.</p><p><img src=\"images/soa_p035_q48_tree.png\" class=\"q-img\" alt=\"Binary tree: split x1 &lt; t1 (true branch left) leads to leaf A on the right and to split x2 &lt; t2 on the left; that split leads to leaf B on the right and to split x1 &lt; t3 on the left; that split leads to leaf C (left) and leaf D (right).\" /></p><p>Determine which of the following plots represents this tree.</p>",
    "options": {
      "A": "<img src=\"images/soa_p035_q48_optA.png\" class=\"q-img\" alt=\"Option A plot: horizontal axis X2, vertical axis X1 with tick t3 above tick t1; region A on top, then C above D in the lower strip, and B in the right-hand part of the strip between t3 and t1.\" />",
      "B": "<img src=\"images/soa_p035_q48_optB.png\" class=\"q-img\" alt=\"Option B plot: horizontal axis X2, vertical axis X1 with tick t1 above tick t3; region A on top, then D above C in the lower strip, and B in the right-hand part of the strip between t1 and t3.\" />",
      "C": "<img src=\"images/soa_p035_q48_optC.png\" class=\"q-img\" alt=\"Option C plot: horizontal axis X1, vertical axis X2 with tick t1 above tick t3; region A on top, then B in the left-hand part of the strip between t1 and t3, with D above C to its right.\" />",
      "D": "<img src=\"images/soa_p035_q48_optD.png\" class=\"q-img\" alt=\"Option D plot: horizontal axis X1, vertical axis X2 with tick t3 above tick t1; region A on top, then B in the left-hand part of the strip between t3 and t1, with D above C to its right.\" />",
      "E": "<img src=\"images/soa_p035_q48_optE.png\" class=\"q-img\" alt=\"Option E plot: horizontal axis X2, vertical axis X1 with tick t1 above tick t3; region A on top, then C above D in the lower strip, and B in the right-hand part of the strip between t1 and t3.\" />"
    },
    "answer": "B",
    "explanation": "<p>The first split is $X_1 < t_1$. This requires a horizontal line at $t_1$ on the vertical axis. Graphs B, C, and E have such a line.</p><p>The second split is the case where the first split is true. That means all further action is below the line just described. All three graphs do that. The second split is $x_2 < t_2$. This requires a vertical line at $t_2$ on the horizontal axis with the line only going up to $t_1$. Again, all three graphs have this.</p><p>The third split is when the second split is true. That means all further action is to the left of the line just described. That rules out graph C. The only difference between graphs B and E is which part relates to node C and which to node D. The third split indicates that node C is the case when $x_1 < t_3$. Only graph B has this region marked as C.</p>"
  },
  {
    "id": 49,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Trish runs a regression on a data set of $n$ observations. She then calculates a 95% confidence interval $(t, u)$ on $y$ for a given set of predictors. She also calculates a 95% prediction interval $(v, w)$ on $y$ for the same set of predictors.</p><p>Determine which of the following must be true.</p><ol type=\"I\"><li>$\\lim_{n \\to \\infty} (u - t) = 0$</li><li>$\\lim_{n \\to \\infty} (w - v) = 0$</li><li>$w - v > u - t$</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "C",
    "explanation": "<p>I is true. A confidence interval reflects the error in estimating the expected value. With an infinite amount of data, the error goes to zero.</p><p>II is false. A prediction interval also reflects the uncertainty in the predicted observation. That uncertainty is independent of the sample size and thus the interval cannot go to zero.</p><p>III is true. The additional uncertainty in making predictions about a future value as compared to estimating its expected value leads to a wider interval.</p>"
  },
  {
    "id": 50,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements regarding statistical learning methods is/are true.</p><ol type=\"I\"><li>Methods that are highly interpretable are more likely to be highly flexible.</li><li>When inference is the goal, there are clear advantages to using a lasso method versus a bagging method.</li><li>Using a more flexible method will produce a more accurate prediction against unseen data.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "B",
    "explanation": "<p>I is false. Highly flexible models are harder to interpret. For example, a ninth degree polynomial is harder to interpret than a straight line.</p><p>II is true. Inference is easier when using simple and relatively inflexible methods. Lasso is simpler and less flexible than bagging.</p><p>III is false. Flexible methods tend to overfit the training set and be less accurate when applied to unseen data.</p>"
  },
  {
    "id": 51,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given the following regression tree predicting the weight of ducks in kilograms (kg):</p><p><img src=\"images/soa_p037_q51_tree.png\" class=\"q-img\" alt=\"regression tree for duck weight with splits on Age, Gender, and Wing Span\" /></p><p>You predict the weight of the following three ducks:</p><ul><li>X: Wing Span = 5.5 cm, Male, Age = 7 years</li><li>Y: Wing Span = 5.8 cm, Female, Age = 5 years</li><li>Z: Wing Span = 5.7 cm, Male, Age = 8 years</li></ul><p>Determine the order of the predicted weights of the three ducks.</p>",
    "options": {
      "A": "$X &lt; Y &lt; Z$",
      "B": "$X &lt; Z &lt; Y$",
      "C": "$Y &lt; X &lt; Z$",
      "D": "$Y &lt; Z &lt; X$",
      "E": "$Z &lt; X &lt; Y$"
    },
    "answer": "C",
    "explanation": "<p>For duck X: Age = 7 =&gt; go left. Gender = Male =&gt; go right. Prediction = 0.90 kg.</p><p>For duck Y: Age = 5 =&gt; go left. Gender = Female =&gt; go left. Prediction = 0.80 kg.</p><p>For duck Z: Age = 8 =&gt; go right. Gender = Male =&gt; go right. Wing Span = 5.7 =&gt; go right. Prediction = 1.25.</p><p>Y &lt; X &lt; Z.</p>"
  },
  {
    "id": 52,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements is/are true about Pearson residuals.</p><ol type=\"I\"><li>They can be used to calculate a goodness-of-fit statistic.</li><li>They can be used to detect if additional variables of interest can be used to improve the model specification.</li><li>They can be used to identify unusual observations.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>I is true. See Page 348 of Frees.</p><p>II is true. See Page 347 of Frees.</p><p>III is true. See Page 347 of Frees.</p>"
  },
  {
    "id": 53,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements is NOT true about the equation</p><p>$$Y = \\beta_0 + \\beta_1 X + \\varepsilon.$$</p>",
    "options": {
      "A": "$\\beta_0$ is the expected value of $Y$.",
      "B": "$\\beta_1$ is the average increase in $Y$ associated with a one-unit increase in $X$.",
      "C": "The error term, $\\varepsilon$, is typically assumed to be independent of $X$.",
      "D": "The equation defines the population regression line.",
      "E": "The method of least squares is commonly used to estimate the coefficients $\\beta_0$ and $\\beta_1$."
    },
    "answer": "A",
    "explanation": "<p>(A) is false. $\\beta_0$ is the expected value of $Y$ when $X = 0$.</p><p>The other four statements are true (see Page 63 of James, et al.)</p>"
  },
  {
    "id": 54,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>For a regression model of executive compensation, you are given:</p><p>i) The following statistics:</p><table class=\"q-table\"><thead><tr><th colspan=\"5\">Executive Compensation</th></tr><tr><th>Coefficients:</th><th>Estimate</th><th>Std. Error</th><th>$t$-statistic</th><th>$p$-value</th></tr></thead><tbody><tr><td>(INTERCEPT)</td><td>−28,595.5</td><td>220.5</td><td>−129.7</td><td>&lt;0.001</td></tr><tr><td>AGEMINUS35</td><td>7,366.3</td><td>12.5</td><td>588.1</td><td>&lt;0.001</td></tr><tr><td>TOPSCHOOL</td><td>50.0</td><td>119.7</td><td>0.4</td><td>0.676</td></tr><tr><td>LARGECITY</td><td>147.9</td><td>119.7</td><td>1.2</td><td>0.217</td></tr><tr><td>MBA</td><td>2,490.9</td><td>119.7</td><td>20.8</td><td>&lt;0.001</td></tr><tr><td>YEARSEXP</td><td>15,286.6</td><td>7.2</td><td>2132.8</td><td>&lt;0.001</td></tr></tbody></table><p>ii) The acceptable significance level is $\\alpha = 0.10$.</p><p>Determine which predictor or predictors should be removed first prior to rerunning the model.</p>",
    "options": {
      "A": "AGEMINUS35",
      "B": "AGEMINUS35, MBA, and YEARSEXP",
      "C": "TOPSCHOOL",
      "D": "TOPSCHOOL and LARGECITY",
      "E": "YEARSEXP"
    },
    "answer": "C",
    "explanation": "<p>The variables TOPSCHOOL and LARGECITY both lack significance and are candidates for removal. However, only one variable should be removed at a time, and it should be the one with the highest $p$-value, which is TOPSCHOOL. After removing TOPSCHOOL and rerunning the model it is possible that LARGECITY will become significant.</p>"
  },
  {
    "id": 55,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given the following eight observations from a time series that follows a random walk model:</p><table class=\"q-table\"><tbody><tr><td>Time ($t$)</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr><tr><td>Observation ($y_t$)</td><td>3</td><td>5</td><td>7</td><td>8</td><td>12</td><td>15</td><td>21</td><td>22</td></tr></tbody></table><p>You plan to fit this model to the first five observations and then evaluate it against the last three observations using one-step forecast residuals. The estimated mean of the white noise process is 2.25.</p><p>Let $F$ be the mean error (ME) of the three predicted observations.</p><p>Let $G$ be the mean square error (MSE) of the three predicted observations.</p><p>Calculate the absolute difference between $F$ and $G$, $|F - G|$.</p>",
    "options": {
      "A": "3.48",
      "B": "4.31",
      "C": "5.54",
      "D": "6.47",
      "E": "7.63"
    },
    "answer": "B",
    "explanation": "<p>The three one-step predicted values are $12 + 2.25 = 14.25$; $15 + 2.25 = 17.25$; and $21 + 2.25 = 23.25$. The errors are $15 - 14.25 = 0.75$; $21 - 17.25 = 3.75$; and $22 - 23.25 = -1.25$.</p><p>$F = (0.75 + 3.75 - 1.25)/3 = 1.083$</p><p>$G = (0.75^2 + 3.75^2 + 1.25^2)/3 = 5.396$</p><p>The absolute difference is 4.313.</p>"
  },
  {
    "id": 56,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements about prediction is true.</p>",
    "options": {
      "A": "Each of several candidate regression models must produce the same prediction.",
      "B": "When making predictions, it is assumed that the new observation follows the same model as the one used in the sample.",
      "C": "A point prediction is more reliable than an interval prediction.",
      "D": "A wider prediction interval is more informative than a narrower prediction interval.",
      "E": "A prediction interval should not contain the single point prediction."
    },
    "answer": "B",
    "explanation": "<p>A is false because different models are likely to produce different results.</p><p>B is true because using the fitted model implies that this model continues to apply.</p><p>C is false as there is no easy way to compare reliability of the two approaches.</p><p>D is false in that a narrower interval provides more useful information about the true value.</p><p>E is false in that the interval contains the most likely values with the point prediction being the single most likely point.</p>"
  },
  {
    "id": 57,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given:</p><p>i) The following observed values of the response variable, $R$, and predictor variables $X$, $Y$, $Z$:</p><table class=\"q-table\"><tbody><tr><td>$R$</td><td>4.75</td><td>4.67</td><td>4.67</td><td>4.56</td><td>4.53</td><td>3.91</td><td>3.90</td><td>3.90</td><td>3.89</td></tr><tr><td>$X$</td><td>M</td><td>F</td><td>M</td><td>F</td><td>M</td><td>F</td><td>F</td><td>M</td><td>M</td></tr><tr><td>$Y$</td><td>A</td><td>A</td><td>D</td><td>D</td><td>B</td><td>C</td><td>B</td><td>D</td><td>B</td></tr><tr><td>$Z$</td><td>2</td><td>4</td><td>1</td><td>3</td><td>2</td><td>2</td><td>5</td><td>5</td><td>1</td></tr></tbody></table><p>ii) The following plot of the corresponding regression tree:</p><p><img src=\"images/soa_p042_q57_tree.png\" class=\"q-img\" alt=\"regression tree with root split Z &le; 3, left split Y=A,B giving T1 and T2, and right split X=F giving T3 and T4\" /></p><p>Calculate the Mean Response (MR) for each of the end nodes.</p>",
    "options": {
      "A": "MR(T1) = 4.39, MR(T2) = 4.38, MR(T3) = 4.29, MR(T4) = 3.90",
      "B": "MR(T1) = 4.26, MR(T2) = 4.38, MR(T3) = 4.62, MR(T4) = 3.90",
      "C": "MR(T1) = 4.26, MR(T2) = 4.39, MR(T3) = 3.90, MR(T4) = 4.29",
      "D": "MR(T1) = 4.64, MR(T2) = 4.29, MR(T3) = 4.38, MR(T4) = 3.90",
      "E": "MR(T1) = 4.64, MR(T2) = 4.38, MR(T3) = 4.39, MR(T4) = 3.90"
    },
    "answer": "A",
    "explanation": "<p>T1 has observations with $Z \\le 3$ and $Y = A$ or $B$, which are observations 1, 5, and 9. The values are 4.75, 4.53, and 3.89, which average to 4.39.</p><p>T2 has observations with $Z \\le 3$ and $Y = C$ or $D$, which are observations 3, 4, and 6. The values are 4.67, 4.56, and 3.91, which average to 4.38.</p><p>T3 has observations with $Z &gt; 3$ and $X = F$, which are observations 2 and 7. The values are 4.67 and 3.90, which average to 4.29.</p><p>T4 has observations with $Z &gt; 3$ and $X = M$, which is observation 8. The value is 3.90.</p>"
  },
  {
    "id": 58,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 4.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given the following six observed values of the autoregressive model of order one time series</p><p>$$y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t \\quad \\text{with} \\quad \\operatorname{Var}(\\varepsilon_t) = \\sigma^2.$$</p><table class=\"q-table\"><tbody><tr><td>$t$</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><td>$y_t$</td><td>31</td><td>35</td><td>37</td><td>41</td><td>45</td><td>51</td></tr></tbody></table><p>The approximation to the conditional least squares method is used to estimate $\\beta_0$ and $\\beta_1$.</p><p>Calculate the mean squared error $s^2$ that estimates $\\sigma^2$.</p>",
    "options": {
      "A": "13",
      "B": "21",
      "C": "22",
      "D": "26",
      "E": "35"
    },
    "answer": "C",
    "explanation": "<p>The estimate of $\\beta_1$ is</p><p>$$b_1 = r_1 = \\frac{(31-40)(35-40)+(35-40)(37-40)+(37-40)(41-40)+(41-40)(45-40)+(45-40)(51-40)}{(31-40)^2+(35-40)^2+(37-40)^2+(41-40)^2+(45-40)^2+(51-40)^2} = \\frac{117}{262} = 0.4466.$$</p><p>The estimator of $\\beta_0$ is $b_0 = \\bar{y}(1 - r_1) = 22.136$.</p><p>The residuals are then</p><p>$$\\begin{aligned}e_2 &= 35 - (22.136 + 0.4466 \\times 31) = -0.9806\\\\e_3 &= 37 - (22.136 + 0.4466 \\times 35) = -0.7670\\\\e_4 &= 41 - (22.136 + 0.4466 \\times 37) = 2.3398\\\\e_5 &= 45 - (22.136 + 0.4466 \\times 41) = 4.5534\\\\e_6 &= 51 - (22.136 + 0.4466 \\times 45) = 8.7670.\\end{aligned}$$</p><p>The average residual is $\\bar{e} = 2.78252$ and then the mean square error is</p><p>$$s^2 = \\frac{(-0.9806 - 2.78252)^2 + (-0.7670 - 2.78252)^2 + (2.3398 - 2.78252)^2 + (4.5534 - 2.78252)^2 + (8.7670 - 2.78252)^2}{6-3} = 21.969.$$</p>"
  },
  {
    "id": 59,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You apply 2-means clustering to a set of five observations with two features. You are given the following initial cluster assignments:</p><table class=\"q-table\"><thead><tr><th>Observation</th><th>$X1$</th><th>$X2$</th><th>Initial cluster</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>3</td><td>1</td></tr><tr><td>2</td><td>0</td><td>4</td><td>1</td></tr><tr><td>3</td><td>6</td><td>2</td><td>1</td></tr><tr><td>4</td><td>5</td><td>2</td><td>2</td></tr><tr><td>5</td><td>1</td><td>6</td><td>2</td></tr></tbody></table><p>Calculate the total within-cluster variation of the initial cluster assignments, based on Euclidean distance measure.</p>",
    "options": {
      "A": "32.0",
      "B": "70.3",
      "C": "77.3",
      "D": "118.3",
      "E": "141.0"
    },
    "answer": "C",
    "explanation": "<p>The means for cluster 1 are $(1 + 0 + 6)/3 = 2.3333$ for $X1$ and $(3 + 4 + 2)/3 = 3$ for $X2$ and the variation is</p><p>$$(1-2.3333)^2 + (3-3)^2 + (0-2.3333)^2 + (4-3)^2 + (6-2.3333)^2 + (2-3)^2 = 22.6667.$$</p><p>The means for cluster 2 are $(5 + 1)/2 = 3$ for $X1$ and $(2 + 6)/2 = 4$ for $X2$ and the variation is $(5-3)^2 + (2-4)^2 + (1-3)^2 + (6-4)^2 = 16$.</p><p>The total within-cluster variation is (per equation (10.12) in the first edition of <em>ISLR</em>) $2(22.6667 + 16) = 77.33$.</p>"
  },
  {
    "id": 60,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements about selecting the optimal number of clusters in $K$-means clustering is/are true.</p><ol type=\"I\"><li>$K$ should be set equal to $n$, the number of observations.</li><li>Choose $K$ such that the total within-cluster variation is minimized.</li><li>The determination of $K$ is subjective and there does not exist one method to determine the optimal number of clusters.</li></ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "C",
    "explanation": "<p>I is false. Setting $K = n$ will almost certainly overfit as there are unlikely to be that many true clusters.</p><p>II is false. Within-cluster variation is minimized when $K = n$, which as noted above is unlikely to be optimal.</p><p>III is true. There is no exact method for determining the optimal value of $K$.</p>"
  },
  {
    "id": 61,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>A linear model has been fit to a dataset containing six predictor variables, F, G, H, I, J, and K.</p><p>Determine which of the following statements regarding using Akaike information criterion (AIC) or Bayesian information criterion (BIC) to select an optimal set of predictor variables for this linear model is/are true.</p><ol type=\"I\"><li>AIC and BIC provide a direct estimate of the test error.</li><li>When choosing between the subsets $\\{F, G, H\\}$ and $\\{I, J, K\\}$, AIC will always select the same subset as BIC.</li><li>For large sample sizes ($n > 7$), the number of variables selected by BIC will be less than or equal to the number selected by AIC.</li></ol>",
    "options": {
      "A": "None",
      "B": "I and II only",
      "C": "I and III only",
      "D": "II and III only",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>I is false, AIC and BIC make an indirect estimate by adjusting the training error.</p><p>II is true, for a fixed value of the number of predictors, the two provide the same ranking.</p><p>III is true as for $n > 7$, BIC provides a greater penalty for additional variables, and hence will select a number less than equal to that selected by AIC.</p>"
  },
  {
    "id": 62,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>In a simple linear regression model based on over 100 observations, you are given the following estimates.</p><ol type=\"i\"><li>The estimated slope is $-1.03$.</li><li>The standard error of the estimated slope is $0.06$.</li></ol><p>Calculate the 95% confidence interval for the slope.</p>",
    "options": {
      "A": "$(-1.15, -0.91)$",
      "B": "$(-1.13, -0.93)$",
      "C": "$(-1.11, -0.95)$",
      "D": "$(-1.09, -0.97)$",
      "E": "$(-1.07, -0.99)$"
    },
    "answer": "A",
    "explanation": "<p>Using the rule of thumb $t$-value of 2 produces and interval of $-1.03 \\pm 2(0.06)$ for an interval of $(-1.15, -0.91)$. Note that if the more precise value of 1.96 is used, the same answer (to two decimal places) is obtained.</p>"
  },
  {
    "id": 63,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You have constructed the following regression tree predicting unit sales (in thousands) of car seats. The variable ShelveLoc has possible values Good, Medium, and Bad.</p><p><img src=\"images/soa_p047_q63_tree.png\" class=\"q-img\" alt=\"Regression tree predicting unit sales of car seats\" /></p><table class=\"q-table\"><thead><tr><th>Variable</th><th>Observed Value</th></tr></thead><tbody><tr><td>ShelveLoc</td><td>Good</td></tr><tr><td>Price</td><td>120</td></tr><tr><td>Age</td><td>57</td></tr><tr><td>Advertising</td><td>12</td></tr></tbody></table><p>Determine the predicted unit sales (in thousands) for the above observation based on the regression tree.</p>",
    "options": {
      "A": "4.7",
      "B": "6.6",
      "C": "7.4",
      "D": "9.2",
      "E": "9.4"
    },
    "answer": "D",
    "explanation": "<p>For the first split, ShelveLoc = Good, the answer is no, and the branch to the right is taken. For the second split, Price = 120 $\\ge$ 110, the answer is yes, and the branch to the left is taken. The node has a predicted value of 9.2.</p>"
  },
  {
    "id": 64,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given a stationary AR(1) model, $y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t, \\quad t = 2, \\ldots, T$.</p><p>Determine which or the following is always true.</p>",
    "options": {
      "A": "$\\beta_0 \\ne 0$",
      "B": "$\\beta_0 = 1$",
      "C": "$\\beta_1 = 0$",
      "D": "$\\beta_1 = 1$",
      "E": "$|\\beta_1| < 1$"
    },
    "answer": "E",
    "explanation": "<p>From the definition of a stationary AR(1) process on Page 254 of Frees, the parameter $\\beta_0$ can be any fixed constant, ruling out answers (A) and (B). To be stationary it is necessary that $-1 < \\beta_1 < 1$, which makes answer (E) correct.</p>"
  },
  {
    "id": 66,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are given the following regression tree (where the inequality represents the values in the left-hand branch of a split.</p><p><img src=\"images/soa_p049_q66_tree.png\" class=\"q-img\" alt=\"Regression tree with terminal regions R1 through R5\" /></p><p>Determine the set of regions that represents this regression tree.</p>",
    "options": {
      "A": "Region 1: $\\{X|\\, X_1 \\le 5,\\ X_2 \\le 40\\}$<br />Region 2: $\\{X|\\, X_1 \\le 5,\\ X_2 > 40\\}$<br />Region 3: $\\{X|\\, X_1 > 5\\}$<br />Region 4: $\\{X|\\, X_1 > 10,\\ X_2 \\le 60\\}$<br />Region 5: $\\{X|\\, X_1 > 10,\\ X_2 > 60\\}$",
      "B": "Region 1: $\\{X|\\, X_1 \\le 5,\\ X_2 \\le 40\\}$<br />Region 2: $\\{X|\\, X_1 \\le 5,\\ X_2 > 40\\}$<br />Region 3: $\\{X|\\, X_1 > 5,\\ X_2 \\le 60\\}$<br />Region 4: $\\{X|\\, X_1 > 10,\\ X_2 \\le 60\\}$<br />Region 5: $\\{X|\\, X_1 > 10,\\ X_2 > 60\\}$",
      "C": "Region 1: $\\{X|\\, X_1 \\le 5,\\ X_2 > 40\\}$<br />Region 2: $\\{X|\\, X_1 \\le 5,\\ X_2 \\le 40\\}$<br />Region 3: $\\{X|\\, 5 < X_1 \\le 10\\}$<br />Region 4: $\\{X|\\, X_1 > 10,\\ X_2 \\le 60\\}$<br />Region 5: $\\{X|\\, X_1 > 10,\\ X_2 > 60\\}$",
      "D": "Region 1: $\\{X|\\, X_1 \\le 5,\\ X_2 \\le 40\\}$<br />Region 2: $\\{X|\\, X_1 \\le 5,\\ X_2 > 40\\}$<br />Region 3: $\\{X|\\, 5 < X_1 \\le 10\\}$<br />Region 4: $\\{X|\\, X_1 > 10,\\ X_2 \\le 60\\}$<br />Region 5: $\\{X|\\, X_1 > 10,\\ X_2 > 60\\}$",
      "E": "Region 1: $\\{X|\\, X_1 \\le 5,\\ X_2 \\le 40$<br />Region 2: $\\{X|\\, X_1 \\le 5,\\ X_2 > 40\\}$<br />Region 3: $\\{X|\\, X_1 > 5,\\ X_2 \\le 60\\}$<br />Region 4: $\\{X|\\, X_1 > 10,\\ X_2 > 60\\}$<br />Region 5: $\\{X|\\, X_1 > 10,\\ X_2 \\le 60\\}$"
    },
    "answer": "D",
    "explanation": "<p>To be in Region 1, $X_1$ must be $\\le 5$ and $X_2$ must be $\\le 40$. This eliminates answer C</p><p>To be in Region 2, $X_1$ must be $\\le 5$ and $X_2$ must be $> 40$. This also eliminates answer C.</p><p>To be in Region 3, $X_1$ must be $> 5$ and be $\\le 10$. This eliminates answers A, B, and E. That leaves only answer D as possible. To confirm:</p><p>To be in Region 4, $X_1$ must be $> 10$ and $X_2$ must be $\\le 60$.</p><p>To be in Region 5, $X_1$ must be $> 10$ and $X_2$ must be $> 60$.</p><p>Both of these are satisfied by answer D.</p>"
  },
  {
    "id": 67,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 4.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>A and B each attempt a task 10 times. A is successful 8 out of 10 times while B is successful 2 out of 10 times. They fit a logistic regression model to predict an individual's success with linear term $\\beta_0 + \\beta_1 X$, where $X$ is an indicator variable for individual A.</p><p>The full model estimates that A will be successful 80% of the time and B will be successful 20% of the time. Under the null hypothesis that $\\beta_1 = 0$, the estimate is that both A and B will be successful 50% of the time. The likelihood ratio test is applied to the logistic regression model.</p><p>Determine the lowest available significance level at which the null hypothesis is rejected.</p>",
    "options": {
      "A": "0.100",
      "B": "0.050",
      "C": "0.025",
      "D": "0.010",
      "E": "0.005"
    },
    "answer": "D",
    "explanation": "<p>In the full model, there are 16 outcomes with a probability of 0.8 and 4 outcomes with a probability of 0.2, so the loglikelihood is $16\\ln 0.8 + 4\\ln 0.2 = -10.01$. In the reduced model, the probability of each of the 20 outcomes is 0.5, so the loglikelihood is $20\\ln 0.5 = -13.86$.</p><p>The likelihood ratio test statistic (equal to twice the difference in loglikelihoods) has a chi-square distribution with degrees of freedom equal to the difference in the number of explanatory variables, in this case 1. The test statistic is $2(-10.01 - (-13.86)) = 7.71$. The critical values for one degree of freedom are 6.635 and 7.879 for $p = 0.010$ and 0.005 respectively, so the null hypothesis can be rejected at 0.010 but not 0.005.</p>"
  },
  {
    "id": 68,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are fitting a boosted regression tree with shrinkage parameter $\\lambda = 0.08$.</p><p>There is a single numeric predictor variable, $x$, and the target variable is $y$. Each tree is to have a single split. The first tree, built using all the training data has the following split:</p><ul><li>If $x < 17.5$, then the predicted value of $y$ is 125.4.</li><li>If $x \\ge 17.5$, then the predicted value of $y$ is 350.5.</li></ul><p>The following are three observations from the training set:</p><table class=\"q-table\"><thead><tr><th>Observation</th><th>$x$</th><th>$y$</th></tr></thead><tbody><tr><td>1</td><td>15.2</td><td>139</td></tr><tr><td>2</td><td>12.9</td><td>156</td></tr><tr><td>3</td><td>23.6</td><td>289</td></tr></tbody></table><p>Calculate the updated residuals for these three observations $(r_1, r_2, r_3)$.</p>",
    "options": {
      "A": "$(-406.1, -389.1, -31.1)$",
      "B": "$(-211.4, -194.4, 163.6)$",
      "C": "$(10.0, 10.0, 28.0)$",
      "D": "$(111.0, 128.0, 279.0)$",
      "E": "$(129.0, 146.0, 261.0)$"
    },
    "answer": "E",
    "explanation": "<p>The initial residuals are the observations $(139, 156, 289)$. They are updated by subtracting $\\lambda$ times the prediction from the tree. For the three observations the predictions are 125.4, 125.4, and 350.5. The updated residuals are $139 - 0.08(125.4) = 129.0$, $156 - 0.08(125.4) = 146.0$, and $289 - 0.08(350.5) = 261.0$.</p>"
  },
  {
    "id": 69,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are fitting a boosted regression tree with shrinkage parameter $\\lambda = 0.08$.</p><p>There is a single numeric predictor variable, $x$, and the target variable is $y$. Each tree is to have a single split. The first tree, built using all the training data has the following split:</p><ul><li>If $x < 17.5$, then the predicted value of $y$ is 125.4.</li><li>If $x \\ge 17.5$, then the predicted value of $y$ is 350.5.</li></ul><p>The following are three observations from the training set:</p><table class=\"q-table\"><thead><tr><th>Observation</th><th>$x$</th><th>$y$</th></tr></thead><tbody><tr><td>1</td><td>15.2</td><td>139</td></tr><tr><td>2</td><td>12.9</td><td>156</td></tr><tr><td>3</td><td>23.6</td><td>289</td></tr></tbody></table><p>Calculate the updated predictions for these three observations $(\\hat{f}(x_1), \\hat{f}(x_2), \\hat{f}(x_3))$.</p>",
    "options": {
      "A": "$(-406.1, -389.1, -31.1)$",
      "B": "$(-211.4, -194.4, 163.6)$",
      "C": "$(10.0, 10.0, 28.0)$",
      "D": "$(111.0, 128.0, 279.0)$",
      "E": "$(129.0, 146.0, 261.0)$"
    },
    "answer": "C",
    "explanation": "<p>The initial fitted values are all zero They are updated by adding $\\lambda$ times the prediction from the tree. For the three observations the predictions are 125.4, 125.4, and 350.5. The updated predictions are $0 + 0.08(125.4) = 10.0$, $0 + 0.08(125.4) = 10.0$, and $0 + 0.08(350.5) = 28.0$.</p>"
  },
  {
    "id": 70,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>A dataset has 100 observations with six predictor variables, X1, X2, X3, X4, X5, and X6 and a response variable, Y. Three ordinary regression models have been run, with the following results:</p><table class=\"q-table\"><thead><tr><th>Model Number</th><th>Variables Used</th><th>Residual Sum of Squares</th><th>Residual Standard Error</th></tr></thead><tbody><tr><td>I</td><td>X1 only</td><td>183,663.30</td><td>43.2911</td></tr><tr><td>II</td><td>X1 and X2 only</td><td>8,826.47</td><td>9.5391</td></tr><tr><td>III</td><td>X1, X2, X3, X4, X5, and X6</td><td>8,319.59</td><td>9.4582</td></tr></tbody></table><p>The Akaike Information Criterion (AIC) is to be used to select the best model from these three choices.</p><p>Determine which of the following statements is true.</p>",
    "options": {
      "A": "Select Model I with an AIC value of 1,838.42",
      "B": "Select Model I with an AIC value of 1,874.12",
      "C": "Select Model II with an AIC value of 91.84",
      "D": "Select Model II with an AIC value of 91.90",
      "E": "Select Model III with an AIC value of 93.93"
    },
    "answer": "C",
    "explanation": "<p>The AIC formula uses the estimated variance from the full model, $\\hat{\\sigma}^2 = 9.4582^2 = 89.45755$. For each model, the AIC is:</p><p>Model I: $[183{,}663.30 + 2(1)(89.45755]/100 = 1{,}836.42$</p><p>Model II: $[8{,}826.47 + 2(2)(89.45755]/100 = 91.84$</p><p>Model III: $[8{,}319.59 + 2(6)(89.45755]/100 = 93.93$</p><p>The model with the smallest AIC should be selected, which is Model II with AIC = 91.84.</p><p>Note that the residual standard error did not have to be given. It can be calculated from the residual sum of squares, the sample size, and the number of predictors.</p>"
  },
  {
    "id": 71,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements regarding the effect of omitting important variables from the regression model specification is NOT true.</p>",
    "options": {
      "A": "It will result in underfitting.",
      "B": "It will increase the width of prediction intervals.",
      "C": "The coefficient estimates will remain unbiased.",
      "D": "The estimate of the variance, $s^2$, is inflated.",
      "E": "The total sum of squares remains unchanged."
    },
    "answer": "C",
    "explanation": "<p>Per Frees (page 197), the estimates will be biased.</p>"
  },
  {
    "id": 72,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 2.0,
    "sourceLabel": "SOA Sample",
    "stem": "<p>An actuary is investigating the probability of a policyholder incurring positive medical expenditures. Using a sample of data from the company's claims files, a logistic regression model is fit and produces the following table of estimates:</p><table class=\"q-table\"><thead><tr><th>Predictor Variable</th><th>Coefficient Estimate</th><th>Standard error</th><th>$p$-value</th></tr></thead><tbody><tr><td>Age</td><td>0.257</td><td>0.102</td><td>0.0117</td></tr><tr><td>Sex</td><td>$-0.955$</td><td>0.542</td><td>0.0781</td></tr><tr><td>Education</td><td>0.103</td><td>0.069</td><td>0.1355</td></tr><tr><td>Log(Income)</td><td>$-0.516$</td><td>0.157</td><td>0.0010</td></tr></tbody></table><p>Determine which of the following predictor variables are significant, using a 5% level of significance.</p>",
    "options": {
      "A": "Log(Income) only",
      "B": "Education only",
      "C": "Age and Log(Income) only",
      "D": "Sex and Education only",
      "E": "All four are significant"
    },
    "answer": "C",
    "explanation": "<p>Any variable with a $p$-value less than 0.05 is significant. Hence, Age and Log(Income) are the only significant variables.</p>"
  },
  {
    "id": 73,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>You are using cost complexity pruning to determine the optimal regression tree, using Mean Squared Error as the measure of prediction error.</p><p>The graph provides the Mean Squared Error for three different approaches.</p><p><img src=\"images/soa_p055_q73_mse_plot.png\" class=\"q-img\" alt=\"Mean squared error versus tree size for the cross-validation, test, and training approaches\" /></p><p>Determine the tree size of the optimal pruned tree,</p>",
    "options": {
      "A": "2",
      "B": "5",
      "C": "6",
      "D": "9",
      "E": "10"
    },
    "answer": "B",
    "explanation": "<p>Cost-complexity pruning minimizes the cross-validation MSE. The minimum occurs at a tree of size five.</p>"
  },
  {
    "id": 74,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 2.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>In a random forest, a random sample of $m$ predictors is selected from the full set of $p$ predictors. Determine which of the following statements are true:</p><ol type=\"I\"><li>The $m$ predictors are sampled with replacement.</li><li>The $m$ predictors are sampled without replacement.</li><li>A fresh sample of $m$ predictors are selected for each split.</li><li>A fresh sample of $m$ predictors are selected for each tree, but not for each split.</li></ol>",
    "options": {
      "A": "Only I and III are true.",
      "B": "Only I and IV are true.",
      "C": "Only II and III are true.",
      "D": "Only II and IV are true.",
      "E": "Fewer than two of the statements are true."
    },
    "answer": "C",
    "explanation": "<p>II and III are true. Random forests require that the predictors be sampled without replacement. If not, the same predictor could be selected more than once and thus fewer than $m$ predictors would be used. While it is possible to draw a fresh sample for each tree, that is not the definition of a random forest.</p>"
  },
  {
    "id": 75,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.5,
    "sourceLabel": "SOA Sample",
    "stem": "<p>Determine which of the following statements about the Tweedie distribution with $1 < p < 2$ is NOT true.</p>",
    "options": {
      "A": "Its variance is $\\phi\\mu^p$.",
      "B": "The probability mass at zero is $e^{-\\lambda}$.",
      "C": "It is a member of the linear exponential family.",
      "D": "The Poisson distribution is a special case of this Tweedie distribution.",
      "E": "This Tweedie distribution is a Poisson sum of gamma random variables."
    },
    "answer": "D",
    "explanation": "<p>D is not correct. As $p$ approaches 1, this distribution approaches the Poisson distribution. Thus, Poisson is a limiting, not a special, case of this Tweedie distribution. Note that there are definitions of this distribution that allow values outside $1 < p < 2$. Then $p = 1$ is a special case. For this question $p$ was specifically set in that interval.</p>"
  }
];
