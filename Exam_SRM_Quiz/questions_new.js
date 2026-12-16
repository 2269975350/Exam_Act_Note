// Exam SRM - New Question Bank (随机题库)
// 题目来源: SRM+CoachingActuaries+Questions.pdf (Coaching Actuaries SRM Question Bank 截图, 共 86 页)
// 已转录整理题干、A-E 五个选项、正确答案与解析（去掉论坛评论/UI 元素；PDF 中重复出现 5 次的题目已去重）。
// 图片资源位于 Exam_SRM_Quiz/images/ 目录，由 <img class="q-img" src="images/..."> 引用。
//
// 后续可直接在本数组末尾追加新题目，字段说明：
//   id 序号, topic 主题编号, modelCategory 模型分类, difficulty 难度(1-5),
//   stem 题干 HTML(+$LaTeX$), options {A..E}, answer 正确选项, explanation 解析 HTML(+$LaTeX$)
// modelCategory 取值: linear_model | glm | time_series | decision_tree | pca | clustering

window.PRACTICE_EXAM_NEW = [
  {
    "id": 1,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 4.0,
    "stem": "<p>A normal regression with identity link and three continuous variables (and an intercept) variables is performed on a set of 20 observations.</p><p>You are given the following information on the fourth observation:</p><ul><li>The actual value and the estimated value of the fourth observation are $y = 27$ and $\\hat{y} = 23.6394$, respectively.</li><li>The standardized residual for the fourth observation, $r_4$, is $0.7936$.</li><li>The Cook's distance for the fourth observation is $0.15403$.</li></ul><p>Calculate the standard error of the regression.</p>",
    "options": {
      "A": "Less than 5.3",
      "B": "At least 5.3, but less than 5.4",
      "C": "At least 5.4, but less than 5.5",
      "D": "At least 5.5, but less than 5.6",
      "E": "At least 5.6"
    },
    "answer": "E",
    "explanation": "<p>Cook's distance for observation $i$ is</p><p>$$D_i = \\frac{r_i^2\\,h_{ii}}{(k+1)(1-h_{ii})}$$</p><p>where $k = 3$ is the number of explanatory variables, so $k + 1 = 4$ parameters (three variables plus the intercept). Solving for the leverage:</p><p>$$\\frac{h_{44}}{1-h_{44}} = \\frac{(k+1)D_4}{r_4^2} = \\frac{4(0.15403)}{0.7936^2} = 0.9783$$</p><p>so $h_{44} = \\frac{0.9783}{1.9783} = 0.4945$ and $1 - h_{44} = 0.5055$.</p><p>The standardized residual is $r_4 = \\dfrac{e_4}{s\\sqrt{1-h_{44}}}$ with $e_4 = y_4 - \\hat{y}_4 = 27 - 23.6394 = 3.3606$. Therefore the standard error of the regression is</p><p>$$s = \\frac{e_4}{r_4\\sqrt{1-h_{44}}} = \\frac{3.3606}{0.7936\\sqrt{0.5055}} = 5.956$$</p><p>Since $5.956 \\geq 5.6$, the correct choice is <strong>E</strong>.</p>",
    "sourceLabel": "CA SRM · Question 7"
  },
  {
    "id": 2,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "stem": "<p>You are given several models fitted to a data set with 200 observations.</p><p>The coefficient of determination for each model is given in the table below.</p><table class=\"q-table\"><thead><tr><th>Model</th><th>Predictors</th><th>$R^2$</th></tr></thead><tbody><tr><td>I</td><td>$Y = \\beta_0 + \\beta_1 X_1 + e$</td><td>0.2150</td></tr><tr><td>II</td><td>$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + e$</td><td>0.8711</td></tr><tr><td>III</td><td>$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + e$</td><td>0.8762</td></tr><tr><td>IV</td><td>$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\beta_4 X_4 + e$</td><td>0.8772</td></tr></tbody></table><p>The following hypothesis is tested: $H_0: \\beta_3 = \\beta_4 = 0$.</p><p>Calculate the $F$-test statistic.</p>",
    "options": {
      "A": "0.8",
      "B": "1.6",
      "C": "3.2",
      "D": "4.8",
      "E": "9.8"
    },
    "answer": "D",
    "explanation": "<p>To test the hypothesis, we compare Model II and Model IV. The test statistic is:</p><p>$$F = \\frac{(0.8772 - 0.8711)/2}{(1 - 0.8772)/(200 - 5)} = 4.84$$</p><p>which is closest to <strong>4.8</strong>, so the correct choice is <strong>D</strong>.</p>",
    "sourceLabel": "CA SRM · Question 9"
  },
  {
    "id": 3,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 2.0,
    "stem": "<p>You are performing a principal component analysis on a data set with two continuous variables, $X_1$ and $X_2$. A scatterplot of these two variables is shown below:</p><p><img src=\"images/ca_p002_pca_scatter.png\" class=\"q-img\" alt=\"scatter plot of X1 versus X2\" /></p><p>Which of the following lines represents the second principal component for this data?</p>",
    "options": {
      "A": "<img src=\"images/ca_p003_optA.png\" class=\"q-img\" alt=\"option A plot\" />",
      "B": "<img src=\"images/ca_p003_optB.png\" class=\"q-img\" alt=\"option B plot\" />",
      "C": "<img src=\"images/ca_p003_optC.png\" class=\"q-img\" alt=\"option C plot\" />",
      "D": "<img src=\"images/ca_p003_optD.png\" class=\"q-img\" alt=\"option D plot\" />",
      "E": "<img src=\"images/ca_p004_optE.png\" class=\"q-img\" alt=\"option E plot\" />"
    },
    "answer": "E",
    "explanation": "<p>The first principal component is the direction along which the data varies the most. In this case, this is represented by plot A. Then the second principal component must be perpendicular to the first; this is represented by plot E.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 4,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "stem": "<p>You fit a linear regression model with one explanatory variable to 47 observations and determine $\\hat{y} = 1.0 + 1.2x$.</p><p>The total sum of squares (SST), corrected for mean, is 54, and the regression sum of squares (SSR) is 7.</p><p>Determine the value of the $t$ statistic for testing $H_0: \\beta_1 = 0$ against $H_1: \\beta_1 \\neq 0$.</p>",
    "options": {
      "A": "0.4",
      "B": "1.2",
      "C": "2.2",
      "D": "2.6",
      "E": "6.7"
    },
    "answer": "D",
    "explanation": "<p>The $F$ statistic used to test the hypothesis is:</p><p>$$F_{1,45} = \\frac{7/1}{(54 - 7)/45} = 6.70213$$</p><p>The $t$ statistic is:</p><p>$$t_{45} = \\sqrt{6.70213} = 2.589$$</p><p>which is closest to <strong>2.6</strong>, so the correct choice is <strong>D</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 5,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.0,
    "stem": "<p>You are given information about two distributions, $Y_1$ and $Y_2$:</p><ul><li>$Y_1$ is a gamma distribution with mean $\\mu_1$ and variance $2\\mu_1^a$.</li><li>$Y_2$ is an inverse Gaussian distribution with mean $\\mu_2$ and variance $5\\mu_2^b$.</li><li>Both $Y_1$ and $Y_2$ have the same mean and variance.</li></ul><p>Calculate $\\mu_1 + \\mu_2$.</p>",
    "options": {
      "A": "Less than 1.0",
      "B": "At least 1.0, but less than 1.5",
      "C": "At least 1.5, but less than 2.0",
      "D": "At least 2.0, but less than 2.5",
      "E": "At least 2.5"
    },
    "answer": "A",
    "explanation": "<p>For a gamma distribution the variance is proportional to the square of the mean, so $a = 2$, and for an inverse Gaussian distribution the variance is proportional to the cube of the mean, so $b = 3$. Hence</p><p>$$\\operatorname{Var}(Y_1) = 2\\mu_1^2, \\qquad \\operatorname{Var}(Y_2) = 5\\mu_2^3.$$</p><p>Both distributions have the same mean, so $\\mu_1 = \\mu_2 = \\mu$. Equating the variances:</p><p>$$2\\mu^2 = 5\\mu^3 \\Rightarrow \\mu = \\frac{2}{5} = 0.4.$$</p><p>Therefore $\\mu_1 + \\mu_2 = 0.4 + 0.4 = 0.8$, which is less than 1.0. The correct choice is <strong>A</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 6,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 3.5,
    "stem": "<p>Jeremiah is investigating the performance of weightlifters in a tournament based on a set of variables. He collects the following information on the weightlifters:</p><ul><li>$X_1$: Body mass index, BMI</li><li>$X_2$: Body fat percentage, BFP (0 to 100)</li></ul><p>The mean and standard deviation of each variable are given below:</p><table class=\"q-table\"><thead><tr><th></th><th>Mean</th><th>Standard Deviation</th></tr></thead><tbody><tr><td>$X_1$</td><td>29.6</td><td>4.7</td></tr><tr><td>$X_2$</td><td>9.5</td><td>2.1</td></tr></tbody></table><p>A principal component analysis is performed on the data set. Both variables are centered before the analysis, so they have means of 0. The results of the principal component analysis are as follows:</p><ul><li>The first principal component loadings for both variables are positive.</li><li>The second principal component loading for the first variable is 0.65.</li></ul><p>Calculate the first principal component score for a weightlifter with a BMI of 38.0 and a BFP of 10.0.</p>",
    "options": {
      "A": "1.0",
      "B": "1.5",
      "C": "2.3",
      "D": "6.7",
      "E": "35.4"
    },
    "answer": "D",
    "explanation": "<p>The sum of squares of the second principal component loadings must be 1.</p><p>$$0.65^2 + \\phi_{22}^2 = 1$$</p><p>$$\\phi_{22}^2 = 0.5775$$</p><p>$$\\phi_{22} = \\pm 0.7599$$</p><p>To calculate the first principal component loadings for both variables, we use the following concepts:</p><ul><li>The sum of squares of the first principal component loadings must be 1, i.e. $\\phi_{11}^2 + \\phi_{21}^2 = 1$.</li><li>The cross product of the first principal components and the second principal components must equal 0 because they are orthogonal, i.e. $\\phi_{11}(0.65) + \\phi_{21}\\phi_{22} = 0$.</li></ul><p>Because $\\phi_{11}$ and $\\phi_{21}$ are positive, $\\phi_{22}$ must be negative. Then, we can solve the two equations above for $\\phi_{11} = 0.7599$ and $\\phi_{21} = 0.65$.</p><p>Therefore, the first principal component score is:</p><p>$$0.7599(38.0 - 29.6) + 0.65(10.0 - 9.5) = 6.7084$$</p><p>which is closest to <strong>6.7</strong>, so the correct choice is <strong>D</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 7,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 1.5,
    "stem": "<p>You are given the following three statistical learning tools:</p><ul><li>I. Bagging</li><li>II. Classification Tree</li><li>III. Lasso</li></ul><p>Rank these statistical learning tools based on their interpretability.</p>",
    "options": {
      "A": "I &gt; II &gt; III",
      "B": "II &gt; I &gt; III",
      "C": "II &gt; III &gt; I",
      "D": "III &gt; II &gt; I",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>Lasso is the most interpretable, followed by classification tree; and bagging is the least interpretable statistical learning tool.</p><p>Therefore III &gt; II &gt; I, so the correct choice is <strong>D</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 8,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "stem": "<p>Determine which of the following statements is true.</p>",
    "options": {
      "A": "Linear regression is a flexible approach.",
      "B": "Lasso is more flexible than a linear regression approach.",
      "C": "Bagging is a low flexibility approach.",
      "D": "There are methods that have high flexibility and are also easy to interpret.",
      "E": "None of (A), (B), (C), or (D) are true."
    },
    "answer": "E",
    "explanation": "<p>A. <strong>False.</strong> Linear regression is a relatively inflexible approach. It can only generate linear functions.</p><p>B. <strong>False.</strong> Lasso is a less flexible approach than linear regression. Lasso is more restrictive in estimating the coefficients, and sets some of the coefficients to zero.</p><p>C. <strong>False.</strong> Bagging is a relatively flexible approach.</p><p>D. <strong>False.</strong> There is a tradeoff between flexibility and interpretability of a model. A model with high flexibility is not easily interpretable, while a model with low flexibility is easily interpretable.</p><p>All four statements are false, so the correct choice is <strong>E</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 9,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 2.5,
    "stem": "<p>A Poisson regression model with log link is used to examine the number of male horseshoe crabs that are residing near a given female horseshoe crab, $N$.</p><p>Two quantitative variables and one qualitative variable are used in the model:</p><ul><li>W - The width of the shell of the female crab in centimeters (cm)</li><li>Wt - The weight of the female crab in kilograms (kg)</li><li>C - The color of the female crab (coded with 1, 2, 3, or 4)</li></ul><p>The parameter estimates for the model are:</p><table class=\"q-table\"><thead><tr><th>Parameter</th><th>df</th><th>$\\hat{\\beta}$</th><th>Standard Error</th></tr></thead><tbody><tr><td>Intercept</td><td>1</td><td>-0.6327</td><td>0.9299</td></tr><tr><td>W</td><td>1</td><td>0.0307</td><td>0.0474</td></tr><tr><td>Wt</td><td>1</td><td>0.4522</td><td>0.1603</td></tr><tr><td>C</td><td></td><td></td><td></td></tr><tr><td>1</td><td>0</td><td>0.0000</td><td>0.0000</td></tr><tr><td>2</td><td>1</td><td>-0.2045</td><td>0.1537</td></tr><tr><td>3</td><td>1</td><td>-0.4422</td><td>0.1761</td></tr><tr><td>4</td><td>1</td><td>-0.4424</td><td>0.2090</td></tr></tbody></table><p>One of the observations in the data set is given below:</p><table class=\"q-table\"><thead><tr><th>W</th><th>Wt</th><th>C</th><th>N</th></tr></thead><tbody><tr><td>28.3</td><td>3.05</td><td>2</td><td>8</td></tr></tbody></table><p>Calculate the Pearson residual for this observation.</p>",
    "options": {
      "A": "1.0",
      "B": "1.7",
      "C": "1.9",
      "D": "2.7",
      "E": "3.9"
    },
    "answer": "C",
    "explanation": "<p>The predicted value for this observation is:</p><p>$$\\ln\\hat{\\mu} = -0.6327 + 0.0307(28.3) + 0.4522(3.05) - 0.2045$$</p><p>$$\\ln\\hat{\\mu} = 1.41082$$</p><p>$$\\hat{\\mu} = 4.0993$$</p><p>The Pearson residual is:</p><p>$$r_i = \\frac{y_i - \\hat{\\mu}_i}{\\sqrt{\\hat{\\mu}_i}} = \\frac{8 - 4.0993}{\\sqrt{4.0993}} = 1.9266$$</p><p>which is closest to <strong>1.9</strong>, so the correct choice is <strong>C</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 10,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 1.5,
    "stem": "<p>Which of the following situations demonstrates the use of modeling for inference?</p>",
    "options": {
      "A": "An advertising company is interested in identifying individuals who will respond positively to a marketing campaign based on the demographics of those individuals.",
      "B": "A real estate broker is interested in finding out if a house is undervalued or overvalued based on the characteristics of the house.",
      "C": "A statistician uses a regression tree to estimate the salary of a football player based on the traits of the player.",
      "D": "Agriculture scientists use statistical models to predict the yield of corn crops based on soil and weather.",
      "E": "Researchers in a clinical trial use statistical learning to identify the largest risk factor for heart diseases."
    },
    "answer": "E",
    "explanation": "<p>All situations except E use statistical modeling for prediction. Only E uses modeling for inference.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 11,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 1.5,
    "stem": "<p>You are given the following three statistical learning tools:</p><ul><li>I. Logistic Regression</li><li>II. Regression Tree</li><li>III. <em>K</em>-Nearest Neighbors (KNN)</li></ul><p>Determine which of the above are examples of parametric statistical learning tools.</p>",
    "options": {
      "A": "I only",
      "B": "I and II only",
      "C": "II and III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "A",
    "explanation": "<p>Only logistic regression is parametric. Parametric approaches involve in two steps: first, make an assumption on the form of the function, and second, fit the model using the training data. Non-parametric approaches, on the other hand, do not make explicit assumptions on the form of the function.</p><p>Therefore only I is parametric, so the correct choice is <strong>A</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 12,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.0,
    "stem": "<p>You have fit a generalized linear model using a Poisson distribution. One observation of the response variable is 59. The corresponding GLM fitted value is 71. The corresponding leverage of this point is 22%.</p><p>Calculate the standardized deviance residual corresponding to this observation.</p>",
    "options": {
      "A": "Less than -1.8",
      "B": "At least -1.8, but less than -1.7",
      "C": "At least -1.7, but less than -1.6",
      "D": "At least -1.6, but less than -1.5",
      "E": "At least -1.5"
    },
    "answer": "C",
    "explanation": "<p>For a Poisson response, the deviance residual is calculated as such:</p><p>$$d_i = \\operatorname{sign}(y_i - \\hat{y}_i)\\sqrt{2\\left[y_i\\ln\\left(\\frac{y_i}{\\hat{y}_i}\\right) - (y_i - \\hat{y}_i)\\right]}$$</p><p>Thus, we have:</p><p>$$d_i = \\operatorname{sign}(59 - 71)\\sqrt{2\\left[59\\ln\\left(\\frac{59}{71}\\right) - (59 - 71)\\right]} = -1.4674$$</p><p>Then, the standardized deviance residual is:</p><p>$$\\frac{-1.4674}{\\sqrt{1 - 0.22}} = -1.6615$$</p><p>Since $-1.6615$ is at least $-1.7$ but less than $-1.6$, the correct choice is <strong>C</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 13,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 2.5,
    "stem": "<p>Damon considers using either a simple moving average with length $k$ or exponential smoothing with weight $w$ to smooth a time series.</p><p>You are given the following statements:</p><ol><li>The larger the value of $k$, the smoother the time series.</li><li>$w = a^2$ results in a smoother time series than $w = a$, where $a \\neq 1$ and $a \\neq 0$.</li><li>Using a simple moving average with length $k = 1$ or exponential smoothing with weight $w = 0$ will result in the same smoothed series.</li></ol><p>Determine which of the statements is/are true.</p>",
    "options": {
      "A": "I and II only",
      "B": "I and III only",
      "C": "II and III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "B",
    "explanation": "<p><strong>Statement I is true.</strong> A simple moving average of length $k$ averages $k$ consecutive observations, so a larger $k$ averages over more observations and produces a smoother series.</p><p><strong>Statement II is false.</strong> With the exponential smoothing recursion $\\hat{s}_t = (1-w)y_t + w\\hat{s}_{t-1}$, a larger weight $w$ puts more weight on the past smoothed value and therefore gives a smoother series. Replacing $w=a$ by $w=a^2$ increases the smoothing only when $a^2 > a$ (e.g., $a > 1$ or $a < 0$). For $0 < a < 1$ we get $a^2 < a$, which makes the series <em>less</em> smooth, so the statement is not true in general.</p><p><strong>Statement III is true.</strong> A simple moving average with $k = 1$ gives $\\hat{s}_t = y_t$, and exponential smoothing with $w = 0$ gives $\\hat{s}_t = (1-0)y_t + 0\\cdot\\hat{s}_{t-1} = y_t$. Both therefore produce the same smoothed series (the original series).</p><p>Thus only I and III are true, so the correct choice is <strong>B</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 14,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.5,
    "stem": "<p>Eliza has a data set with fifteen observations, which are shown below. It has one predictor variable, $X$ (integer), and one response variable, $Y$ (real).</p><table class=\"q-table\"><tbody><tr><th>$X$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>7</td><td>11</td><td>18</td><td>29</td><td>47</td><td>76</td><td>123</td><td>199</td><td>322</td><td>521</td><td>843</td></tr><tr><th>$Y$</th><td>9.5</td><td>10.0</td><td>10.5</td><td>11.0</td><td>12.5</td><td>14.5</td><td>18.0</td><td>23.5</td><td>32.5</td><td>47.0</td><td>70.5</td><td>108.5</td><td>170.0</td><td>269.5</td><td>430.5</td></tr></tbody></table><p>She fits a regression tree to the data set using recursive binary splitting. The regions $\\{X \\mid X < 99.5\\}$ and $\\{X \\mid X \\geq 99.5\\}$ are selected.</p><p>Angelica, on the other hand, applies bagging to the regression trees. She uses three bootstrapped data sets. The following table lists the $X$ values and the resulting region for each bootstrapped data set.</p><table class=\"q-table\"><thead><tr><th>$B$</th><th colspan=\"15\">$X$</th><th>Regions</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>3</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>7</td><td>7</td><td>29</td><td>47</td><td>76</td><td>123</td><td>123</td><td>322</td><td>$\\{X \\mid X < 38.0\\}$ and $\\{X \\mid X \\geq 38.0\\}$</td></tr><tr><td>2</td><td>1</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td><td>29</td><td>29</td><td>199</td><td>199</td><td>322</td><td>521</td><td>843</td><td>843</td><td>$\\{X \\mid X < 114.0\\}$ and $\\{X \\mid X \\geq 114.0\\}$</td></tr><tr><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>11</td><td>11</td><td>18</td><td>29</td><td>47</td><td>76</td><td>76</td><td>76</td><td>843</td><td>843</td><td>843</td><td>$\\{X \\mid X < 61.5\\}$ and $\\{X \\mid X \\geq 61.5\\}$</td></tr></tbody></table><p>Let $a$ be the predicted value of the observation $X = 101$ under Eliza's model.</p><p>Let $b$ be the predicted value of the observation $X = 101$ under Angelica's model.</p><p>Calculate the absolute difference between $a$ and $b$, $\\lvert a - b \\rvert$.</p>",
    "options": {
      "A": "80",
      "B": "100",
      "C": "120",
      "D": "140",
      "E": "160"
    },
    "answer": "B",
    "explanation": "<p><strong>Eliza's Model</strong></p><p>$X = 101$ belongs to $\\{X \\mid X \\geq 99.5\\}$, which has a mean of:</p><p>$$\\frac{70.5 + 108.5 + 170.0 + 269.5 + 430.5}{5} = 209.8$$</p><p>Therefore, $a = 209.8$.</p><p><strong>Angelica's Model</strong></p><p>Under the first bootstrapped data set, $X = 101$ belongs to $\\{X \\mid X \\geq 38.0\\}$, which has a mean of:</p><p>$$\\frac{32.5 + 47.0 + 2(70.5) + 170.0}{5} = 78.1$$</p><p>Under the second bootstrapped data set, $X = 101$ belongs to $\\{X \\mid X < 114.0\\}$, which has a mean of:</p><p>$$\\frac{3(9.5) + 2(10.0) + 2(10.5) + 2(23.5)}{9} = 12.94$$</p><p>Under the third bootstrapped data set, $X = 101$ belongs to $\\{X \\mid X \\geq 61.5\\}$, which has a mean of:</p><p>$$\\frac{3(47.0) + 3(430.5)}{6} = 238.75$$</p><p>Therefore, $b = \\frac{78.1 + 12.94 + 238.75}{3} = \\frac{329.7944}{3} = 109.9315$.</p><p>Thus, the absolute difference is <strong>99.8685</strong>, which is closest to 100.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 15,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.0,
    "stem": "<p>A modeler is considering revising a GLM for claim counts with <em>age</em> as an explanatory variable. It is currently being included in the model as a continuous variable with no interactions.</p><p>Determine which of the following statements is false.</p>",
    "options": {
      "A": "Including <em>age</em> as a categorical variable with more than two levels would increase the model degrees of freedom.",
      "B": "Including a polynomial term $\\text{age}^2$ may decrease model deviance.",
      "C": "A plot of <em>age</em> against the residuals may be used to assess if a transformation of <em>age</em> is necessary.",
      "D": "One way of assessing multicollinearity is by performing a regression of <em>age</em> against all other explanatory variables.",
      "E": "Including several interaction terms involving <em>age</em> may make the model more parsimonious."
    },
    "answer": "E",
    "explanation": "<p>A. <strong>TRUE.</strong> Increasing the number of parameters would increase the degrees of freedom of the model.</p><p>B. <strong>TRUE.</strong> Including another term may decrease the model deviance.</p><p>C. <strong>TRUE.</strong> By looking at the plot of <em>age</em> against residuals, we can see if a transformation is necessary.</p><p>D. <strong>TRUE.</strong> A regression of <em>age</em> against all other explanatory variables helps in identifying multicollinearity.</p><p>E. <strong>FALSE.</strong> A parsimonious model is a model that achieves an adequate level of prediction by using the <strong>least</strong> number of explanatory variables.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 16,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "stem": "<p>You are studying the salaries of people who completed a certain aptitude test prior to entering university. The test has two parts: Verbal, and Quantitative. A log-normal regression with logarithm link function is used to estimate the expected salary of a student based upon the two scores:</p><table class=\"q-table\"><thead><tr><th colspan=\"3\">Response: Salary in Thousands ($\\ln Y$)</th></tr></thead><tbody><tr><td>Intercept</td><td>$\\beta_0$</td><td>1.069</td></tr><tr><td>Verbal Score ($x_1$)</td><td>$\\beta_1$</td><td>1.806</td></tr><tr><td>Quantitative Score ($x_2$)</td><td>$\\beta_2$</td><td>5.028</td></tr></tbody></table><table class=\"q-table\"><tbody><tr><td>Sum of Squares for Residuals</td><td>538.3</td></tr><tr><td>Total Sum of Squares</td><td>891.7</td></tr><tr><td>Standard Deviation of Residuals</td><td>3.001</td></tr></tbody></table><p>Aware that the variables $x_1$ and $x_2$ could be correlated, you produce the following regression to test the significance of the correlation:</p><table class=\"q-table\"><thead><tr><th colspan=\"3\">Response: Quantitative Score ($x_2$)</th></tr></thead><tbody><tr><td>Intercept</td><td>$\\gamma_0$</td><td>0.029</td></tr><tr><td>Verbal Score ($x_1$)</td><td>$\\gamma_1$</td><td>0.959</td></tr></tbody></table><table class=\"q-table\"><tbody><tr><td>Sum of Squares for Residuals</td><td>1.840</td></tr><tr><td>Total Sum of Squares</td><td>8.267</td></tr><tr><td>Standard Deviation of Residuals</td><td>0.289</td></tr></tbody></table><p>Calculate the Variance Inflation Factor of the variable $x_2$.</p>",
    "options": {
      "A": "Less than 3.0",
      "B": "At least 3.0, but less than 4.0",
      "C": "At least 4.0, but less than 5.0",
      "D": "At least 5.0, but less than 6.0",
      "E": "At least 6.0"
    },
    "answer": "C",
    "explanation": "<p>The variance inflation factor is calculated using the following formula:</p><p>$$\\text{VIF} = \\frac{1}{1 - R^2_{(j)}}$$</p><p>where $R^2_{(j)}$ is the coefficient of determination of variable $j$ against all other explanatory variables. We can find $R^2_{(j)}$:</p><p>$$\\begin{aligned} R^2_{(j)} &= \\frac{\\text{SSR}}{\\text{SST}} \\\\ &= \\frac{8.267 - 1.840}{8.267} \\\\ &= 0.777428 \\end{aligned}$$</p><p>Thus, the VIF is:</p><p>$$\\text{VIF} = \\frac{1}{1 - 0.777428} = 4.492935$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 17,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.5,
    "stem": "<p>You are given:</p><ul><li>A data set has the following 6 observations:<table class=\"q-table\"><thead><tr><th>$Y$</th><th>$X$</th></tr></thead><tbody><tr><td>901</td><td>86</td></tr><tr><td>916</td><td>89</td></tr><tr><td>942</td><td>90</td></tr><tr><td>963</td><td>98</td></tr><tr><td>975</td><td>104</td></tr><tr><td>999</td><td>133</td></tr></tbody></table></li><li>An ordinary least squares model, $Y = \\beta_0 + \\beta_1 X + e$, is fitted to the data set.</li><li>$H_0:\\ \\beta_1 = 1$</li><li>$H_1:\\ \\beta_1 \\neq 1$</li></ul><p>Calculate the $p$-value of the hypothesis test.</p>",
    "options": {
      "A": "Less than 1.0%",
      "B": "At least 1.0%, but less than 2.5%",
      "C": "At least 2.5%, but less than 5.0%",
      "D": "At least 5.0%, but less than 10.0%",
      "E": "At least 10.0%"
    },
    "answer": "E",
    "explanation": "<p>First, we need to calculate the coefficients of the model. Calculate the coefficients either by using the stat function of TI-30XS or by evaluating the formulas below.</p><p>$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^{6}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^{6}(x_i - \\bar{x})^2} = \\frac{2{,}831}{1{,}526} = 1.8552$$</p><p>$$\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x} = 763.8156$$</p><p>Then, calculate the estimated value for each observation using the model.</p><table class=\"q-table\"><thead><tr><th>$Y$</th><th>$\\hat{Y}$</th></tr></thead><tbody><tr><td>901</td><td>923.3609</td></tr><tr><td>916</td><td>928.9264</td></tr><tr><td>942</td><td>930.7816</td></tr><tr><td>963</td><td>945.6230</td></tr><tr><td>975</td><td>956.7540</td></tr><tr><td>999</td><td>1,010.5542</td></tr></tbody></table><p>Calculate the mean square error.</p><p>$$s^2 = \\frac{\\sum_{i=1}^{6}(y_i - \\hat{y}_i)^2}{6 - 2} = \\frac{1{,}561.3274}{4} = 390.3319$$</p><p>The variance of $\\hat{\\beta}_1$ is:</p><p>$$s^2_{\\hat{\\beta}_1} = \\frac{s^2}{\\sum_{i=1}^{6}(x_i - \\bar{x})^2} = \\frac{390.3319}{1{,}526} = 0.2558$$</p><p>Therefore, the test statistic is:</p><p>$$t = \\frac{1.8552 - 1}{\\sqrt{0.2558}} = 1.6909$$</p><p>Based on the $t$-distribution table with 4 degrees of freedom, 1.6909 is between 1.5332 ($\\alpha = 0.10$) and 2.1318 ($\\alpha = 0.05$). Because this is a two-tailed test, multiply the $p$-value by 2 and we conclude that the $p$-value is <strong>at least 0.10, but less than 0.20</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 18,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.5,
    "stem": "<p>Matthew smoothes a time series using a double smoothing procedure with a moving average of length $k = 5$.</p><p>The observations for the series, smoothed series, and doubly smoothed series are given below:</p><table class=\"q-table\"><thead><tr><th>$t$</th><th>$\\cdots$</th><th>55</th><th>56</th><th>57</th><th>58</th><th>59</th><th>$\\cdots$</th></tr></thead><tbody><tr><th>$y_t$</th><td>$\\cdots$</td><td>98</td><td>98</td><td>101</td><td>99</td><td>101</td><td>$\\cdots$</td></tr><tr><th>$\\hat{s}^{(1)}_t$</th><td>$\\cdots$</td><td>96.8</td><td>97.0</td><td>97.8</td><td>98.8</td><td>99.4</td><td>$\\cdots$</td></tr><tr><th>$\\hat{s}^{(2)}_t$</th><td>$\\cdots$</td><td>95.08</td><td>95.92</td><td>96.56</td><td>97.28</td><td>97.96</td><td>$\\cdots$</td></tr></tbody></table><p>Calculate $y_{49}$.</p>",
    "options": {
      "A": "85",
      "B": "88",
      "C": "91",
      "D": "94",
      "E": "97"
    },
    "answer": "D",
    "explanation": "<p>There are multiple ways to solve this, but the fastest way is as follows:</p><p>$$\\hat{s}^{(1)}_{54} = \\hat{s}^{(1)}_{53} + \\frac{y_{54} - y_{49}}{5}$$</p><p>To calculate $y_{49}$, we need to find $\\hat{s}^{(1)}_{54}$, $\\hat{s}^{(1)}_{53}$, and $y_{54}$.</p><p>Calculate $\\hat{s}^{(1)}_{54}$.</p><p>$$\\hat{s}^{(2)}_{59} = \\hat{s}^{(2)}_{58} + \\frac{\\hat{s}^{(1)}_{59} - \\hat{s}^{(1)}_{54}}{5}$$</p><p>$$97.96 = 97.28 + \\frac{99.4 - \\hat{s}^{(1)}_{54}}{5}$$</p><p>$$\\hat{s}^{(1)}_{54} = 96.0$$</p><p>Calculate $\\hat{s}^{(1)}_{53}$.</p><p>$$\\hat{s}^{(2)}_{58} = \\hat{s}^{(2)}_{57} + \\frac{\\hat{s}^{(1)}_{58} - \\hat{s}^{(1)}_{53}}{5}$$</p><p>$$97.28 = 96.56 + \\frac{98.8 - \\hat{s}^{(1)}_{53}}{5}$$</p><p>$$\\hat{s}^{(1)}_{53} = 95.2$$</p><p>Calculate $y_{54}$.</p><p>$$\\hat{s}^{(1)}_{58} = \\frac{y_{58} + y_{57} + y_{56} + y_{55} + y_{54}}{5}$$</p><p>$$98.8 = \\frac{99 + 101 + 98 + 98 + y_{54}}{5}$$</p><p>$$y_{54} = 98$$</p><p>Thus:</p><p>$$\\hat{s}^{(1)}_{54} = \\hat{s}^{(1)}_{53} + \\frac{y_{54} - y_{49}}{5}$$</p><p>$$96.0 = 95.2 + \\frac{98 - y_{49}}{5}$$</p><p>$$y_{49} = 94$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 19,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.5,
    "stem": "<p>You are given:</p><ul><li>A linear model, $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\varepsilon$, is fitted to a set of 15 observations.</li><li>$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\begin{pmatrix} 0.83 & -0.67 & -0.41 & -0.45 \\\\ -0.67 & 0.98 & 0.11 & 0.25 \\\\ -0.41 & 0.11 & 0.96 & -0.23 \\\\ -0.45 & 0.25 & -0.23 & 0.82 \\end{pmatrix}$</li><li>$\\mathbf{X}^T\\mathbf{y} = \\begin{pmatrix} 6.90 \\\\ 3.24 \\\\ 3.20 \\\\ 3.61 \\end{pmatrix}$</li><li>The sum of squares of error is 1.28.</li></ul><p>Calculate the lower bound of the 90% confidence interval for $\\beta_2$.</p>",
    "options": {
      "A": "-4.07",
      "B": "-3.64",
      "C": "-1.70",
      "D": "-0.83",
      "E": "-0.69"
    },
    "answer": "D",
    "explanation": "<p>The mean square error is:</p><p>$$s^2 = \\frac{1.28}{15-(3+1)} = 0.1164$$</p><p>The coefficients of the model can be obtained by multiplying the matrices, $\\mathbf{b} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{y}$.</p><p>$$\\mathbf{b} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{y} = \\begin{pmatrix} 0.6197 \\\\ -0.1933 \\\\ -0.2309 \\\\ -0.0708 \\end{pmatrix}$$</p><p>At 11 degrees of freedom, the $t$-value at $\\alpha = 0.05$ is:</p><p>$$t_{15-(3+1),\\,1-0.10/2} = t_{11,\\,0.95} = 1.7959$$</p><p>The lower bound of the 90% confidence interval for $\\beta_2$ is:</p><p>$$-0.2309 - 1.7959\\sqrt{(0.1164)(0.96)} = -0.8311$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 20,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 4.5,
    "stem": "<p>The health status of an employee (1 = no disability, 2 = temporary disability, 3 = permanent disability, and 4 = death) is modeled by a proportional-odds cumulative logit model. Only one explanatory variable is used in this model: if the employee experienced a work-related accident in the last ten days.</p><p>The following information are given:</p><ul><li>The probability of no disability for an employee who experienced a work-related accident is 0.20.</li><li>The probability of temporary disability for an employee who experienced a work-related accident is 0.25.</li><li>The probability of permanent disability for an employee who experienced a work-related accident is 0.30.</li><li>The probability of no disability or temporary disability for an employee who did not experience a work-related accident is 0.60.</li></ul><p>Calculate the probability of permanent disability for an employee who did not experience a work-related accident in the last ten days.</p>",
    "options": {
      "A": "0.25",
      "B": "0.31",
      "C": "0.45",
      "D": "0.55",
      "E": "0.70"
    },
    "answer": "A",
    "explanation": "<p>With a proportional-odds cumulative logit model, we have:</p><p>$$\\ln\\left(\\frac{\\pi_1 + \\cdots + \\pi_j}{\\pi_{j+1} + \\cdots + \\pi_4}\\right) = \\alpha_j + \\beta_1 X_1$$</p><p>where $X_1$ is an indicator variable for if the employee experienced a work-related accident in the last ten days.</p><p>Given that an employee experienced a work-related accident in the last ten days, $\\pi_1 = 0.20$, $\\pi_2 = 0.25$, $\\pi_3 = 0.30$, and $\\pi_4 = 0.25$.</p><ul><li>$\\ln\\left(\\frac{0.20}{0.80}\\right) = \\alpha_1 + \\beta_1 X_1$</li><li>$\\ln\\left(\\frac{0.45}{0.55}\\right) = \\alpha_2 + \\beta_1 X_1$</li><li>$\\ln\\left(\\frac{0.75}{0.25}\\right) = \\alpha_3 + \\beta_1 X_1$</li></ul><p>Therefore, we have:</p><p>$$\\alpha_3 - \\alpha_2 = \\ln\\left(\\frac{0.75}{0.25}\\right) - \\ln\\left(\\frac{0.45}{0.55}\\right) \\sim \\text{Eq.(1)}$$</p><p>Given that an employee did not experience a work-related accident in the last ten days, $\\pi_1 + \\pi_2 = 0.60$.</p><ul><li>$\\ln\\left(\\frac{\\pi_1}{1-\\pi_1}\\right) = \\alpha_1 + \\beta_1 X_1$</li><li>$\\ln\\left(\\frac{0.60}{0.40}\\right) = \\alpha_1 + \\beta_1 X_1$</li><li>$\\ln\\left(\\frac{\\pi_1 + \\pi_2 + \\pi_3}{1-(\\pi_1 + \\pi_2 + \\pi_3)}\\right) = \\alpha_3 + \\beta_1 X_1$</li></ul><p>Therefore, we have:</p><p>$$\\alpha_3 - \\alpha_2 = \\ln\\left(\\frac{\\pi_1 + \\pi_2 + \\pi_3}{1-(\\pi_1 + \\pi_2 + \\pi_3)}\\right) - \\ln\\left(\\frac{0.60}{0.40}\\right) \\sim \\text{Eq.(2)}$$</p><p>Combining Eq.(1) and Eq.(2):</p><p>$$\\ln\\left(\\frac{0.75}{0.25}\\right) - \\ln\\left(\\frac{0.45}{0.55}\\right) = \\ln\\left(\\frac{\\pi_1 + \\pi_2 + \\pi_3}{1-(\\pi_1 + \\pi_2 + \\pi_3)}\\right) - \\ln\\left(\\frac{0.60}{0.40}\\right)$$</p><p>$$\\ln\\left(\\frac{\\pi_1 + \\pi_2 + \\pi_3}{1-(\\pi_1 + \\pi_2 + \\pi_3)}\\right) = 1.7047$$</p><p>$$\\pi_1 + \\pi_2 + \\pi_3 = 0.8462$$</p><p>Thus:</p><p>$$\\pi_3 = 0.8462 - 0.60 = 0.2462$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 21,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "stem": "<p>You are given:</p><ul><li>A linear model, $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\varepsilon$, is fitted to a set of observations.</li><li>$(\\mathbf{X}^T\\mathbf{X})^{-1} = \\begin{pmatrix} 1.05 & -0.97 & -0.80 & -0.10 \\\\ -0.97 & 1.42 & 0.79 & -0.33 \\\\ -0.80 & 0.79 & 1.13 & -0.29 \\\\ -0.10 & -0.33 & -0.29 & 0.72 \\end{pmatrix}$</li><li>$\\text{Var}(\\hat{\\beta}_2 - \\hat{\\beta}_3) = 7.8732$</li></ul><p>Calculate the residual standard error of the model.</p>",
    "options": {
      "A": "1.8",
      "B": "2.8",
      "C": "3.2",
      "D": "8.1",
      "E": "10.5"
    },
    "answer": "A",
    "explanation": "<p>Let $s$ be the residual standard error. From the third bullet point:</p><p>$$\\text{Var}(\\hat{\\beta}_2 - \\hat{\\beta}_3) = 7.8732$$</p><p>$$\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) - 2\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3) = 7.8732$$</p><p>$$1.13s^2 + 0.72s^2 - 2s^2(-0.29) = 7.8732$$</p><p>$$2.43s^2 = 7.8732$$</p><p>$$s^2 = 3.24$$</p><p>$$s = 1.8$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 22,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "stem": "<p>You are given the following three statistical learning tools:</p><ol><li>Linear Regression</li><li>Boosting</li><li>Ridge Regression</li></ol><p>Rank these statistical learning tools based on their flexibility.</p>",
    "options": {
      "A": "I &gt; II &gt; III",
      "B": "II &gt; III &gt; I",
      "C": "II &gt; I &gt; III",
      "D": "III &gt; I &gt; II",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "C",
    "explanation": "<p>Flexibility measures how much a method can adapt to the data. Boosting is the most flexible of the three tools because it fits an additive model by sequentially combining many weak learners, which allows it to capture complex, non-linear relationships. Linear regression is less flexible than boosting, but it is more flexible than ridge regression, because linear regression places no restriction on the size of the coefficients, whereas ridge regression adds a penalty term that shrinks the coefficients toward zero and therefore restricts the model.</p><p>Thus the ranking from most to least flexible is Boosting, Linear Regression, Ridge Regression, i.e., II &gt; I &gt; III.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 23,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.5,
    "stem": "<p>A seasonal autoregressive model of order 1 with a seasonal base of 3 is fitted to the following data set:</p><table class=\"q-table\"><thead><tr><th>$t$</th><th>...</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th><th>17</th><th>18</th></tr></thead><tbody><tr><td>$y_t$</td><td>...</td><td>97</td><td>101</td><td>103</td><td>100</td><td>98</td><td>99</td><td>94</td><td>90</td></tr></tbody></table><p>Based on this model, the predicted values are 100 at time $t = 21$ and 105 at time $t = 19$.</p><p>Calculate the predicted value at time $t = 26$.</p>",
    "options": {
      "A": "106",
      "B": "107",
      "C": "108",
      "D": "109",
      "E": "110"
    },
    "answer": "D",
    "explanation": "<p>We have the following model:</p><p>$$y_t = \\beta_0 + \\beta_1 y_{t-3} + \\varepsilon_t$$</p><p>Based on the given information, calculate $\\hat{\\beta}_0$ and $\\hat{\\beta}_1$.</p><p>$$\\hat{y}_{21} = 100$$</p><p>$$\\hat{\\beta}_0 + \\hat{\\beta}_1 y_{18} = 100$$</p><p>$$\\hat{\\beta}_0 = 100 - 90\\hat{\\beta}_1$$</p><p>$$\\hat{y}_{19} = 105$$</p><p>$$\\hat{\\beta}_0 + \\hat{\\beta}_1 y_{16} = 105$$</p><p>$$100 - 90\\hat{\\beta}_1 + \\hat{\\beta}_1(99) = 105$$</p><p>$$9\\hat{\\beta}_1 = 5$$</p><p>$$\\hat{\\beta}_1 = 0.5556$$</p><p>$$\\hat{\\beta}_0 = 50$$</p><p>The predicted value at $t = 26$ is:</p><p>$$\\hat{y}_{26} = \\hat{\\beta}_0 + \\hat{\\beta}_1 \\hat{y}_{23}$$</p><p>$$= \\hat{\\beta}_0 + \\hat{\\beta}_1(\\hat{\\beta}_0 + \\hat{\\beta}_1 \\hat{y}_{20})$$</p><p>$$= \\hat{\\beta}_0 + \\hat{\\beta}_1(\\hat{\\beta}_0 + \\hat{\\beta}_1(\\hat{\\beta}_0 + \\hat{\\beta}_1 y_{17}))$$</p><p>$$= 50 + 0.5556(50 + 0.5556(50 + 0.5556(94)))$$</p><p>$$= 109.3278$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 24,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 4.5,
    "stem": "<p>Aegis has a data set with the following 13 observations:</p><table class=\"q-table\"><tbody><tr><td>$x_1 = (0, -3)$</td><td>$x_6 = (-2, -5)$</td><td>$x_{11} = (3, 6)$</td></tr><tr><td>$x_2 = (-3, -5)$</td><td>$x_7 = (-4, -5)$</td><td>$x_{12} = (6, 8)$</td></tr><tr><td>$x_3 = (2, 1)$</td><td>$x_8 = (-5, 2)$</td><td>$x_{13} = (10, 10)$</td></tr><tr><td>$x_4 = (0, 7)$</td><td>$x_9 = (7, 8)$</td><td></td></tr><tr><td>$x_5 = (0, 4)$</td><td>$x_{10} = (0, 0)$</td><td></td></tr></tbody></table><p>He applies a $K$-means clustering method with $K = 3$ and Euclidean distance on the data set. The method results in the following cluster assignments:</p><p><img src=\"images/ca_p027_kmeans_before.png\" class=\"q-img\" alt=\"cluster assignments with all 13 observations\" /></p><p>Aegis realizes that one observation ($x_{13}$) is an outlier that should not be forced into a cluster to which it does not belong. He removes it from the data set and applies the same clustering method on the remaining observations. This results in the following cluster assignments:</p><p><img src=\"images/ca_p027_kmeans_after.png\" class=\"q-img\" alt=\"cluster assignments after removing the outlier\" /></p><p>Calculate the reduction in the total within-cluster variation using squared Euclidean distance.</p>",
    "options": {
      "A": "51",
      "B": "56",
      "C": "61",
      "D": "72",
      "E": "80"
    },
    "answer": "A",
    "explanation": "<p><strong>Before Outlier is Removed</strong></p><p>Determine each observation's cluster assignment from the diagram.</p><table class=\"q-table\"><thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr></thead><tbody><tr><td>$x_1 = (0, -3)$</td><td>$x_3 = (2, 1)$</td><td>$x_4 = (0, 7)$</td></tr><tr><td>$x_2 = (-3, -5)$</td><td>$x_5 = (0, 4)$</td><td>$x_9 = (7, 8)$</td></tr><tr><td>$x_6 = (-2, -5)$</td><td>$x_{10} = (0, 0)$</td><td>$x_{11} = (3, 6)$</td></tr><tr><td>$x_7 = (-4, -5)$</td><td></td><td>$x_{12} = (6, 8)$</td></tr><tr><td>$x_8 = (-5, 2)$</td><td></td><td>$x_{13} = (10, 10)$</td></tr></tbody></table><p>Calculate the squared Euclidean distances for all pairwise observations in each cluster. The table below shows all the squared Euclidean distances for observations in Cluster A.</p><table class=\"q-table\"><thead><tr><th></th><th>$x_2$</th><th>$x_6$</th><th>$x_7$</th><th>$x_8$</th></tr></thead><tbody><tr><td>$x_1$</td><td>13</td><td>8</td><td>20</td><td>50</td></tr><tr><td>$x_2$</td><td></td><td>1</td><td>1</td><td>53</td></tr><tr><td>$x_6$</td><td></td><td></td><td>4</td><td>58</td></tr><tr><td>$x_7$</td><td></td><td></td><td></td><td>50</td></tr></tbody></table><p>The table below shows all the squared Euclidean distances for observations in Cluster B.</p><table class=\"q-table\"><thead><tr><th></th><th>$x_5$</th><th>$x_{10}$</th></tr></thead><tbody><tr><td>$x_3$</td><td>13</td><td>5</td></tr><tr><td>$x_5$</td><td></td><td>16</td></tr></tbody></table><p>The table below shows all the squared Euclidean distances for observations in Cluster C.</p><table class=\"q-table\"><thead><tr><th></th><th>$x_9$</th><th>$x_{11}$</th><th>$x_{12}$</th><th>$x_{13}$</th></tr></thead><tbody><tr><td>$x_4$</td><td>50</td><td>10</td><td>37</td><td>109</td></tr><tr><td>$x_9$</td><td></td><td>20</td><td>1</td><td>13</td></tr><tr><td>$x_{11}$</td><td></td><td></td><td>13</td><td>65</td></tr><tr><td>$x_{12}$</td><td></td><td></td><td></td><td>20</td></tr></tbody></table><p>The within-cluster variation for one cluster is sum of the squared Euclidean distances divided by the number of observations in that cluster. The total within-cluster variation is the sum of the within-cluster variation for all clusters. Therefore, the total within-cluster variation is:</p><p>$$\\frac{13+8+\\cdots+58+50}{5} + \\frac{13+5+16}{3} + \\frac{50+10+\\cdots+65+20}{5} = 130.5333$$</p><p><strong>After Outlier is Removed</strong></p><p>Determine each observation's cluster assignment from the diagram.</p><table class=\"q-table\"><thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr></thead><tbody><tr><td>$x_1 = (0, -3)$</td><td>$x_3 = (2, 1)$</td><td>$x_4 = (0, 7)$</td></tr><tr><td>$x_2 = (-3, -5)$</td><td>$x_5 = (0, 4)$</td><td>$x_9 = (7, 8)$</td></tr><tr><td>$x_6 = (-2, -5)$</td><td>$x_8 = (-5, 2)$</td><td>$x_{11} = (3, 6)$</td></tr><tr><td>$x_7 = (-4, -5)$</td><td>$x_{10} = (0, 0)$</td><td>$x_{12} = (6, 8)$</td></tr></tbody></table><p>Calculate the squared Euclidean distances for all pairwise observations in each cluster. Note that there aren't many changes to the cluster assignments; so most of the squared Euclidean distances have previously been calculated.</p><p>The table below shows all the squared Euclidean distances for observations in Cluster A.</p><table class=\"q-table\"><thead><tr><th></th><th>$x_2$</th><th>$x_6$</th><th>$x_7$</th></tr></thead><tbody><tr><td>$x_1$</td><td>13</td><td>8</td><td>20</td></tr><tr><td>$x_2$</td><td></td><td>1</td><td>1</td></tr><tr><td>$x_6$</td><td></td><td></td><td>4</td></tr></tbody></table><p>The table below shows all the squared Euclidean distances for observations in Cluster B.</p><table class=\"q-table\"><thead><tr><th></th><th>$x_5$</th><th>$x_8$</th><th>$x_{10}$</th></tr></thead><tbody><tr><td>$x_3$</td><td>13</td><td>50</td><td>5</td></tr><tr><td>$x_5$</td><td></td><td>29</td><td>16</td></tr><tr><td>$x_8$</td><td></td><td></td><td>29</td></tr></tbody></table><p>The table below shows all the squared Euclidean distances for observations in Cluster C.</p><table class=\"q-table\"><thead><tr><th></th><th>$x_9$</th><th>$x_{11}$</th><th>$x_{12}$</th></tr></thead><tbody><tr><td>$x_4$</td><td>50</td><td>10</td><td>37</td></tr><tr><td>$x_9$</td><td></td><td>20</td><td>1</td></tr><tr><td>$x_{11}$</td><td></td><td></td><td>13</td></tr></tbody></table><p>The within-cluster variation for one cluster is sum of the squared Euclidean distances divided by the number of observations in that cluster. The total within-cluster variation is the sum of the within-cluster variation for all clusters. Therefore, the total within-cluster variation is:</p><p>$$\\frac{13+8+\\cdots+1+4}{4} + \\frac{13+50+\\cdots+16+29}{4} + \\frac{50+10+\\cdots+1+13}{4} = 80$$</p><p>Therefore, the difference is 50.5333.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 25,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 3.0,
    "stem": "<p>The following triples of observations are given:</p><table class=\"q-table\"><tbody><tr><td>$x_1 = (1, 0, 1)$</td></tr><tr><td>$x_2 = (3, 4, 5)$</td></tr><tr><td>$x_3 = (5, 12, 13)$</td></tr><tr><td>$x_4 = (6, 8, 10)$</td></tr><tr><td>$x_5 = (7, 24, 25)$</td></tr><tr><td>$x_6 = (10, 24, 26)$</td></tr></tbody></table><p>A hierarchical clustering method with Euclidean distance and single linkage is conducted on this data set. A dendrogram is created and cut at a height of 10.</p><p>Determine the number of clusters obtained.</p>",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4",
      "E": "5"
    },
    "answer": "B",
    "explanation": "<p>First, calculate the dissimilarity between all possible pairs of triples.</p><table class=\"q-table\"><thead><tr><th></th><th>$x_2$</th><th>$x_3$</th><th>$x_4$</th><th>$x_5$</th><th>$x_6$</th></tr></thead><tbody><tr><td>$x_1$</td><td>$\\sqrt{36}$</td><td>$\\sqrt{304}$</td><td>$\\sqrt{170}$</td><td>$\\sqrt{1{,}188}$</td><td>$\\sqrt{1{,}282}$</td></tr><tr><td>$x_2$</td><td></td><td>$\\sqrt{132}$</td><td>$\\sqrt{50}$</td><td>$\\sqrt{816}$</td><td>$\\sqrt{890}$</td></tr><tr><td>$x_3$</td><td></td><td></td><td>$\\sqrt{26}$</td><td>$\\sqrt{292}$</td><td>$\\sqrt{338}$</td></tr><tr><td>$x_4$</td><td></td><td></td><td></td><td>$\\sqrt{482}$</td><td>$\\sqrt{528}$</td></tr><tr><td>$x_5$</td><td></td><td></td><td></td><td></td><td>$\\sqrt{10}$</td></tr></tbody></table><ul><li>The dissimilarity between $x_5$ and $x_6$ is the lowest; thus, they are fused first (at a height of $\\sqrt{10} = 3.16$).</li><li>The next lowest dissimilarity is $\\sqrt{26} = 5.10$, which is the dissimilarity between $x_3$ and $x_4$; thus, they are fused next.</li><li>The next lowest dissimilarity is $\\sqrt{36} = 6$, which is the dissimilarity between $x_1$ and $x_2$; thus, they are fused next.</li></ul><p>At this point, we have the following clusters: $\\{x_1, x_2\\}$, $\\{x_3, x_4\\}$, and $\\{x_5, x_6\\}$. The next lowest dissimilarity is $\\sqrt{50} = 7.07$, which is the dissimilarity between $x_2$ and $x_4$. It is also the intercluster dissimilarity between $\\{x_1, x_2\\}$ and $\\{x_3, x_4\\}$ if single linkage is used. Therefore, $\\{x_1, x_2\\}$ and $\\{x_3, x_4\\}$ are fused next at a height of 7.07.</p><p>At this point, there are only two clusters left, $\\{x_1, x_2, x_3, x_4\\}$, and $\\{x_5, x_6\\}$. The intercluster dissimilarity between these two clusters is $\\sqrt{292} = 17.09$.</p><p>This means that cutting the dendrogram at a height of 10 will result in two (2) clusters, as shown in the diagram below.</p><p><img src=\"images/ca_p030_dendrogram.png\" class=\"q-img\" alt=\"cluster dendrogram cut at height 10\" /></p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 26,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.0,
    "stem": "<p>You are given:</p><ul><li>A classification tree is used to predict if an exam candidate passes Exam FM.</li><li>Two predictors, $X_1$ and $X_2$, are used in the analysis.</li><li>The sample contains 1,911 candidates, of which 840 failed the actuarial exam.</li><li>The classification tree results in four terminal nodes as shown in the tree below.</li></ul><p><img src=\"images/ca_p031_tree.png\" class=\"q-img\" alt=\"classification tree with three splits and four terminal nodes\" /></p><ul><li>Out of 800 candidates with $X_1 \\geq 6$ and $X_2 \\geq 200$, 538 candidates passed the exam.</li></ul><p>Calculate the classification error rate for this split.</p>",
    "options": {
      "A": "0.14",
      "B": "0.33",
      "C": "0.42",
      "D": "0.56",
      "E": "0.74"
    },
    "answer": "C",
    "explanation": "<p>Let $P_i$ be the number of passing candidates in group $i$. The four groups are:</p><table class=\"q-table\"><thead><tr><th>Group</th><th>Number of Passing Candidates</th></tr></thead><tbody><tr><td>$X_1 &lt; 3$</td><td>$P_1$</td></tr><tr><td>$X_1 \\geq 3$ and $X_2 &lt; 200$</td><td>$P_2$</td></tr><tr><td>$X_1 \\geq 3$, $X_2 \\geq 200$, and $X_1 &lt; 6$</td><td>$P_3$</td></tr><tr><td>$X_1 \\geq 3$, $X_2 \\geq 200$, and $X_1 \\geq 6$</td><td>538</td></tr></tbody></table><p>The first three groups are assigned Fail. This means that the passing candidates in these groups are assigned incorrectly. Of the 1,911 candidates, 1,071 passed. 538 of those are in the last group, which means $1{,}071 - 538 = 533$ candidates in the first three groups passed.</p><p>The fourth group is assigned Pass. This means that the failing candidates in this group are assigned incorrectly. There are 800 candidates in the fourth group. 538 passed, which means $800 - 538 = 262$ failed.</p><p>The classification error rate is:</p><p>$$\\frac{533 + 262}{1{,}911} = 0.416$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 27,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 2.5,
    "stem": "<p>The following table shows a series of observations for a time series:</p>\n<table class=\"q-table\">\n  <thead><tr><th>$t$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>\n  <tbody><tr><td>$y_t$</td><td>55</td><td>51</td><td>42</td><td>40</td><td>46</td><td>48</td></tr></tbody>\n</table>\n<p>Exponential smoothing with weight $w$ is performed on the time series. Let $\\hat{s}_t$ be the exponential smoothed estimate at time $t$.</p>\n<p>You are given:</p>\n<ul>\n  <li>$\\hat{s}_2 = 50.77$</li>\n  <li>$\\hat{s}_3 = 44.19$</li>\n</ul>\n<p>Calculate $\\hat{s}_6$.</p>",
    "options": {
      "A": "46.7",
      "B": "47.2",
      "C": "47.7",
      "D": "48.2",
      "E": "48.7"
    },
    "answer": "B",
    "explanation": "<p>From $\\hat{s}_2$ and $\\hat{s}_3$, calculate the weight, $w$.</p>\n<p>$$\\hat{s}_3 = (1-w)y_3 + w\\hat{s}_2$$</p>\n<p>$$44.19 = (1-w)(42) + 50.77w$$</p>\n<p>$$44.19 = 42 - 42w + 50.77w$$</p>\n<p>$$2.19 = 8.77w$$</p>\n<p>$$w = 0.2497$$</p>\n<p>Then, recursively calculate $\\hat{s}_6$.</p>\n<p>$$\\hat{s}_4 = (1-w)y_4 + w\\hat{s}_3 = (1-0.2497)(40) + 0.2497(44.19) = 41.0463$$</p>\n<p>$$\\hat{s}_5 = (1-w)y_5 + w\\hat{s}_4 = (1-0.2497)(46) + 0.2497(41.0463) = 44.7630$$</p>\n<p>$$\\hat{s}_6 = (1-w)y_6 + w\\hat{s}_5 = (1-0.2497)(48) + 0.2497(44.7630) = \\mathbf{47.1917}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 28,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.0,
    "stem": "<p>Given the following information:</p>\n<ul>\n  <li>$Y$ is a random variable in the exponential family\n    <ul>\n      <li>$f(y) = c(y,\\phi) * \\exp\\left[\\frac{y\\theta - a(\\theta)}{\\phi}\\right]$</li>\n    </ul>\n  </li>\n  <li>$a(\\theta) = -\\sqrt{-2\\theta}$</li>\n  <li>$\\theta = -0.3$</li>\n  <li>$\\phi = 1.6$</li>\n</ul>\n<p>Calculate $E(Y)$.</p>",
    "options": {
      "A": "Less than -1",
      "B": "At least -1, but less than 0",
      "C": "At least 0, but less than 1",
      "D": "At least 1, but less than 2",
      "E": "At least 2"
    },
    "answer": "D",
    "explanation": "<p>The notation in the question should not impact how you solve this question.</p>\n<p>Based on the notation in this question, the expected value of $Y$ is:</p>\n<p>$$E[Y] = a'(\\theta)$$</p>\n<p>$$= \\frac{d}{d\\theta}\\left(-\\sqrt{-2\\theta}\\right)$$</p>\n<p>$$= -\\left(\\frac{1}{2}\\right)(-2\\theta)^{-1/2}(-2)$$</p>\n<p>$$= (-2\\theta)^{-1/2}$$</p>\n<p>$$= (-2(-0.3))^{-1/2}$$</p>\n<p>$$= \\mathbf{1.29099}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 29,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "stem": "<p>A normal regression with identity link and four continuous variables (and an intercept) variables is performed on a set of 20 observations. You are given the following information on one of the observations:</p>\n<ul>\n  <li>The actual value and the estimated value of observation $j$ are $y = 33$ and $\\hat{y} = 39.2734$, respectively.</li>\n  <li>Cook's distance for the observation $j$ is $0.06615$.</li>\n</ul>\n<p>Calculate the DFITS for observation $j$.</p>",
    "options": {
      "A": "Less than -0.5",
      "B": "At least -0.5, but less than 0.0",
      "C": "At least 0.0, but less than 0.5",
      "D": "At least 0.5, but less than 1.0",
      "E": "At least 1.0"
    },
    "answer": "A",
    "explanation": "<p>The DFITS for observation $j$ is:</p>\n<p>$$\\text{DFITS}_j = r_j\\sqrt{\\frac{h_{jj}}{1-h_{jj}}}$$</p>\n<p>Cook's distance for observation $j$ is:</p>\n<p>$$D_j = \\frac{r_j^2 h_{jj}}{p(1-h_{jj})}$$</p>\n<p>Notice the similarities between the two formulas. We can multiply $D_j$ by $p$, square root it, and multiply by the sign of the residual to obtain DFITS.</p>\n<p>$$\\text{DFITS}_j = \\pm\\sqrt{\\frac{r_j^2 h_{jj}}{p(1-h_{jj})}\\times p}$$</p>\n<p>$$= \\pm\\sqrt{0.06615\\times 5}$$</p>\n<p>$$= -0.5751,\\; 0.5751$$</p>\n<p>Since the residual for observation $j$ is negative, the DFITS for observation $j$ is $-0.5751$.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 30,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 4.0,
    "stem": "<p>A linear regression model is fitted to a data set with five observations using three continuous predictors.</p>\n<p>The following table with partial information is given:</p>\n<table class=\"q-table\">\n  <thead><tr><th>$i$</th><th>Residual</th><th>Leverage</th><th>Cook's Distance</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>$-0.1066$</td><td>0.8848</td><td>1.9199</td></tr>\n    <tr><td>2</td><td>?</td><td>0.8742</td><td>1.7369</td></tr>\n    <tr><td>3</td><td>0.1578</td><td>?</td><td>0.7409</td></tr>\n    <tr><td>4</td><td>0.1853</td><td>0.6519</td><td>?</td></tr>\n    <tr><td>5</td><td>?</td><td>?</td><td>$x$</td></tr>\n  </tbody>\n</table>\n<p>It is known that the residual for the second observation is less than zero.</p>\n<p>Calculate $x$, the Cook's distance for the fifth observation.</p>",
    "options": {
      "A": "0.02",
      "B": "0.14",
      "C": "1.33",
      "D": "5.28",
      "E": "10.27"
    },
    "answer": "C",
    "explanation": "<p>Let $e_i$, $h_i$, and $D_i$ be the residual, leverage, and Cook's distance, respectively, for the $i$th observation.</p>\n<p>Cook's distance is defined as:</p>\n<p>$$D_i = \\frac{e_i^2 h_i}{s^2(p+1)(1-h_i)^2}$$</p>\n<p>where $s^2$ is the mean square error and $p$ is the number of predictors.</p>\n<p>First, calculate the mean square error using the first observation.</p>\n<p>$$1.9199 = \\frac{(-0.1066)^2(0.8848)}{s^2(3+1)(1-0.8848)^2}$$</p>\n<p>$$s^2 = 0.09865$$</p>\n<p>Next, calculate $e_2$, the residual for the second observation.</p>\n<p>$$1.7369 = \\frac{e_2^2(0.8742)}{0.09865(3+1)(1-0.8742)^2}$$</p>\n<p>$$e_2^2 = 0.01241$$</p>\n<p>$$e_2 = -0.1114$$</p>\n<p>Note that the sum of residuals is 0. Then $e_5 = -0.1251$.</p>\n<p>Next, calculate $h_3$, the leverage for the third observation.</p>\n<p>$$0.7409 = \\frac{(0.1578)^2(h_3)}{0.09865(3+1)(1-h_3)^2}$$</p>\n<p>$$0.2924(1-h_3)^2 = (0.1578)^2 h_3$$</p>\n<p>$$h_3^2 - 2.0852h_3 + 1 = 0$$</p>\n<p>$$h_3 = 0.7477$$</p>\n<p>Note that leverages are positive values between $\\frac{1}{n}$ and 1. Thus, $h_3 = 0.7477$.</p>\n<p>Note that the sum of leverages is $p+1$. Therefore, $h_5 = 0.8414$.</p>\n<p>Thus, the Cook's distance for the fifth observation is:</p>\n<p>$$x = \\frac{(-0.1251)^2(0.8414)}{0.09865(3+1)(1-0.8414)^2} = \\mathbf{1.32755}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 31,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "stem": "<p>The Bayes classifier is used to classify whether an observation is red, yellow, or blue based on two predictors. Integer values from 1 to 5 are the only possible values for each predictor.</p>\n<p>The grid below shows the probability that an observation is red for every possible combination of the two predictors:</p>\n<table class=\"q-table\">\n  <thead><tr><th></th><th colspan=\"5\">$X_2$</th></tr><tr><th>$X_1$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>0.58</td><td>0.07</td><td>0.28</td><td>0.52</td><td>0.24</td></tr>\n    <tr><td>2</td><td>0.21</td><td>0.07</td><td>0.33</td><td>0.89</td><td>0.28</td></tr>\n    <tr><td>3</td><td>0.70</td><td>0.71</td><td>0.13</td><td>0.81</td><td>0.70</td></tr>\n    <tr><td>4</td><td>0.67</td><td>0.95</td><td>0.18</td><td>0.87</td><td>0.89</td></tr>\n    <tr><td>5</td><td>0.98</td><td>0.11</td><td>0.84</td><td>1.00</td><td>0.08</td></tr>\n  </tbody>\n</table>\n<p>The grid below shows the probability that an observation is yellow for every possible combination of the two predictors:</p>\n<table class=\"q-table\">\n  <thead><tr><th></th><th colspan=\"5\">$X_2$</th></tr><tr><th>$X_1$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>0.13</td><td>0.37</td><td>0.38</td><td>0.45</td><td>0.65</td></tr>\n    <tr><td>2</td><td>0.74</td><td>0.09</td><td>0.36</td><td>0.08</td><td>0.20</td></tr>\n    <tr><td>3</td><td>0.17</td><td>0.13</td><td>0.30</td><td>0.00</td><td>0.25</td></tr>\n    <tr><td>4</td><td>0.15</td><td>0.03</td><td>0.04</td><td>0.04</td><td>0.02</td></tr>\n    <tr><td>5</td><td>0.02</td><td>0.84</td><td>0.03</td><td>0.00</td><td>0.07</td></tr>\n  </tbody>\n</table>\n<p>Calculate the Bayes error rate.</p>",
    "options": {
      "A": "0.09",
      "B": "0.18",
      "C": "0.27",
      "D": "0.36",
      "E": "0.48"
    },
    "answer": "C",
    "explanation": "<p>The Bayes error rate is defined as:</p>\n<p>$$1 - E\\left(\\max_j \\Pr(Y = j \\mid X)\\right)$$</p>\n<p>The grid below shows the probability that an observation is blue for every possible combination of the two predictors, which is calculated as 1 minus the corresponding probabilities that the observation is red or yellow:</p>\n<table class=\"q-table\">\n  <thead><tr><th></th><th colspan=\"5\">$X_2$</th></tr><tr><th>$X_1$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>0.29</td><td>0.56</td><td>0.34</td><td>0.03</td><td>0.11</td></tr>\n    <tr><td>2</td><td>0.05</td><td>0.84</td><td>0.31</td><td>0.03</td><td>0.52</td></tr>\n    <tr><td>3</td><td>0.13</td><td>0.16</td><td>0.57</td><td>0.19</td><td>0.05</td></tr>\n    <tr><td>4</td><td>0.18</td><td>0.02</td><td>0.78</td><td>0.09</td><td>0.09</td></tr>\n    <tr><td>5</td><td>0.00</td><td>0.05</td><td>0.13</td><td>0.00</td><td>0.85</td></tr>\n  </tbody>\n</table>\n<p>The grid below shows $\\max_j \\Pr(Y = j \\mid X)$ for every possible combination.</p>\n<table class=\"q-table\">\n  <thead><tr><th></th><th colspan=\"5\">$X_2$</th></tr><tr><th>$X_1$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>0.58</td><td>0.56</td><td>0.38</td><td>0.52</td><td>0.65</td></tr>\n    <tr><td>2</td><td>0.74</td><td>0.84</td><td>0.36</td><td>0.89</td><td>0.52</td></tr>\n    <tr><td>3</td><td>0.70</td><td>0.71</td><td>0.57</td><td>0.81</td><td>0.70</td></tr>\n    <tr><td>4</td><td>0.67</td><td>0.95</td><td>0.78</td><td>0.87</td><td>0.89</td></tr>\n    <tr><td>5</td><td>0.98</td><td>0.84</td><td>0.84</td><td>1.00</td><td>0.85</td></tr>\n  </tbody>\n</table>\n<p>Therefore, the Bayes error rate is:</p>\n<p>$$1 - \\frac{18.2}{25} = \\mathbf{0.272}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 32,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 3.5,
    "stem": "<p>The following triples of observations are given:</p>\n<p>$$x_1 = (3,5,6)$$</p>\n<p>$$x_2 = (8,1,3)$$</p>\n<p>$$x_3 = (1,7,4)$$</p>\n<p>$$x_4 = (6,2,9)$$</p>\n<p>$$x_5 = (5,9,2)$$</p>\n<p>$$x_6 = (4,4,7)$$</p>\n<p>$$x_7 = (9,3,0)$$</p>\n<p>$$x_8 = (2,6,5)$$</p>\n<p>A hierarchical clustering method with Euclidean distance and complete linkage is conducted on this data set. A dendrogram is created and cut at a height of 4.</p>\n<p>Determine the number of clusters obtained.</p>",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5",
      "E": "6"
    },
    "answer": "D",
    "explanation": "<p>First, calculate the dissimilarity between all possible pairs of triples.</p>\n<table class=\"q-table\">\n  <thead><tr><th></th><th>$x_2$</th><th>$x_3$</th><th>$x_4$</th><th>$x_5$</th><th>$x_6$</th><th>$x_7$</th><th>$x_8$</th></tr></thead>\n  <tbody>\n    <tr><td>$x_1$</td><td>$\\sqrt{50}$</td><td>$\\sqrt{12}$</td><td>$\\sqrt{27}$</td><td>$\\sqrt{36}$</td><td>$\\sqrt{3}$</td><td>$\\sqrt{76}$</td><td>$\\sqrt{3}$</td></tr>\n    <tr><td>$x_2$</td><td></td><td>$\\sqrt{86}$</td><td>$\\sqrt{41}$</td><td>$\\sqrt{74}$</td><td>$\\sqrt{41}$</td><td>$\\sqrt{14}$</td><td>$\\sqrt{65}$</td></tr>\n    <tr><td>$x_3$</td><td></td><td></td><td>$\\sqrt{75}$</td><td>$\\sqrt{24}$</td><td>$\\sqrt{27}$</td><td>$\\sqrt{96}$</td><td>$\\sqrt{3}$</td></tr>\n    <tr><td>$x_4$</td><td></td><td></td><td></td><td>$\\sqrt{99}$</td><td>$\\sqrt{12}$</td><td>$\\sqrt{91}$</td><td>$\\sqrt{48}$</td></tr>\n    <tr><td>$x_5$</td><td></td><td></td><td></td><td></td><td>$\\sqrt{51}$</td><td>$\\sqrt{56}$</td><td>$\\sqrt{27}$</td></tr>\n    <tr><td>$x_6$</td><td></td><td></td><td></td><td></td><td></td><td>$\\sqrt{75}$</td><td>$\\sqrt{12}$</td></tr>\n    <tr><td>$x_7$</td><td></td><td></td><td></td><td></td><td></td><td></td><td>$\\sqrt{83}$</td></tr>\n  </tbody>\n</table>\n<p>The lowest dissimilarity is $\\sqrt{3} = 1.73$, which is the dissimilarity between $x_1$ and $x_6$, the dissimilarity between $x_1$ and $x_8$, and the dissimilarity between $x_3$ and $x_8$. This means that $x_1$ and $x_6$, as well as $x_3$ and $x_8$, are fused first.</p>\n<p>At this point, we have the following clusters: $\\{x_1,x_6\\}$, $\\{x_3,x_8\\}$, $\\{x_2\\}$, $\\{x_4\\}$, $\\{x_5\\}$, and $\\{x_7\\}$. Determine the intercluster dissimilarity between the current clusters. Note that the complete linkage is used. This means that the maximal dissimilarity is selected as the intercluster dissimilarity.</p>\n<table class=\"q-table\">\n  <thead><tr><th>Pair</th><th>Dissimilarity</th></tr></thead>\n  <tbody>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_3,x_8\\}$</td><td>$\\sqrt{27}$</td></tr>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_2\\}$</td><td>$\\sqrt{50}$</td></tr>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_4\\}$</td><td>$\\sqrt{27}$</td></tr>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_5\\}$</td><td>$\\sqrt{51}$</td></tr>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_7\\}$</td><td>$\\sqrt{76}$</td></tr>\n    <tr><td>$\\{x_3,x_8\\}$ and $\\{x_2\\}$</td><td>$\\sqrt{86}$</td></tr>\n    <tr><td>$\\{x_3,x_8\\}$ and $\\{x_4\\}$</td><td>$\\sqrt{75}$</td></tr>\n    <tr><td>$\\{x_3,x_8\\}$ and $\\{x_5\\}$</td><td>$\\sqrt{27}$</td></tr>\n    <tr><td>$\\{x_3,x_8\\}$ and $\\{x_7\\}$</td><td>$\\sqrt{96}$</td></tr>\n    <tr><td>$\\{x_2\\}$ and $\\{x_4\\}$</td><td>$\\sqrt{41}$</td></tr>\n    <tr><td>$\\{x_2\\}$ and $\\{x_5\\}$</td><td>$\\sqrt{74}$</td></tr>\n    <tr><td>$\\{x_2\\}$ and $\\{x_7\\}$</td><td>$\\sqrt{14}$</td></tr>\n    <tr><td>$\\{x_4\\}$ and $\\{x_5\\}$</td><td>$\\sqrt{99}$</td></tr>\n    <tr><td>$\\{x_4\\}$ and $\\{x_7\\}$</td><td>$\\sqrt{91}$</td></tr>\n    <tr><td>$\\{x_5\\}$ and $\\{x_7\\}$</td><td>$\\sqrt{56}$</td></tr>\n  </tbody>\n</table>\n<p>The next lowest intercluster dissimilarity is $\\sqrt{14} = 3.74$, which is the dissimilarity between $x_2$ and $x_7$. Thus, $x_2$ and $x_7$ are fused. At this point, we have the following clusters: $\\{x_1,x_6\\}$, $\\{x_2,x_7\\}$, $\\{x_3,x_8\\}$, and $\\{x_4\\}$, $\\{x_5\\}$. Now, calculate the intercluster dissimilarity between these clusters.</p>\n<table class=\"q-table\">\n  <thead><tr><th>Pair</th><th>Dissimilarity</th></tr></thead>\n  <tbody>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_2,x_7\\}$</td><td>$\\sqrt{76}$</td></tr>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_3,x_8\\}$</td><td>$\\sqrt{27}$</td></tr>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_4\\}$</td><td>$\\sqrt{27}$</td></tr>\n    <tr><td>$\\{x_1,x_6\\}$ and $\\{x_5\\}$</td><td>$\\sqrt{51}$</td></tr>\n    <tr><td>$\\{x_2,x_7\\}$ and $\\{x_3,x_8\\}$</td><td>$\\sqrt{96}$</td></tr>\n    <tr><td>$\\{x_2,x_7\\}$ and $\\{x_4\\}$</td><td>$\\sqrt{91}$</td></tr>\n    <tr><td>$\\{x_2,x_7\\}$ and $\\{x_5\\}$</td><td>$\\sqrt{74}$</td></tr>\n    <tr><td>$\\{x_3,x_8\\}$ and $\\{x_4\\}$</td><td>$\\sqrt{75}$</td></tr>\n    <tr><td>$\\{x_3,x_8\\}$ and $\\{x_5\\}$</td><td>$\\sqrt{27}$</td></tr>\n    <tr><td>$\\{x_4\\}$ and $\\{x_5\\}$</td><td>$\\sqrt{99}$</td></tr>\n  </tbody>\n</table>\n<p>The next lowest intercluster dissimilarity is $\\sqrt{27} = 5.20$. At this point, we can stop because the dendrogram is cut at a height of 4. The cut results in five (5) clusters, as shown in the diagram below.</p>\n<p><img src=\"images/ca_p040_dendrogram.png\" class=\"q-img\" alt=\"cluster dendrogram\" /></p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 33,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.8,
    "stem": "<p>You are using ridge regression to fit the quadratic regression model</p>\n<p>$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_1^2 + e$$</p>\n<p>to the following set of 10 data points using tuning parameter $\\lambda = 20$.</p>\n<table class=\"q-table\">\n  <thead><tr><th>Obs.</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>\n  <tbody>\n    <tr><td>$y_i$</td><td>21.97</td><td>13.16</td><td>28.13</td><td>18.61</td><td>23.74</td><td>32.96</td><td>9.03</td><td>20.14</td><td>32.51</td><td>8.45</td></tr>\n    <tr><td>$x_{i1}$</td><td>13</td><td>8</td><td>17</td><td>3</td><td>7</td><td>10</td><td>3</td><td>7</td><td>19</td><td>3</td></tr>\n  </tbody>\n</table>\n<p>You have calculated the following:</p>\n<ul>\n  <li>$\\sum x_{i1} = 90$</li>\n  <li>$\\sum x_{i1}^2 = 1{,}108$</li>\n  <li>$\\sum x_{i1}^3 = 16{,}248$</li>\n  <li>$\\sum x_{i1}y_i = 2{,}231.82$</li>\n  <li>$\\sum x_{i1}^2y_i = 30{,}191.78$</li>\n</ul>\n<p>You have also calculated the estimates $\\hat{\\beta}_0 = 11.683$ and $\\hat{\\beta}_2 = 0.0107$.</p>\n<p>Calculate the estimated value of $\\hat{\\beta}_1$.</p>",
    "options": {
      "A": "Less than 0.4",
      "B": "At least 0.4, but less than 0.6",
      "C": "At least 0.6, but less than 0.8",
      "D": "At least 0.8, but less than 1.0",
      "E": "At least 1.0"
    },
    "answer": "D",
    "explanation": "<p>In ridge regression, for a given value of $\\lambda$, we find the estimates of the $\\beta$ parameters by minimizing the quantity:</p>\n<p>$$\\sum_{i=1}^{n}\\left(y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1x_{i1} - \\hat{\\beta}_2x_{i1}^2\\right)^2 + \\lambda\\sum_{j=1,2}\\left(\\hat{\\beta}_j^2\\right)$$</p>\n<p>To find the estimated value of $\\hat{\\beta}_1$, we minimize this expression by taking the derivative with respect to $\\hat{\\beta}_1$, setting it equal to 0, and solving for $\\hat{\\beta}_1$:</p>\n<p>$$\\frac{d}{d\\hat{\\beta}_1} = 2\\sum_{i=1}^{n}\\left(y_i - \\beta_0 - \\beta_1x_{i1} - \\beta_2x_{i1}^2\\right)(-x_{i1}) + 2\\lambda\\beta_1$$</p>\n<p>$$0 = 2\\sum_{i=1}^{n}\\left(y_i - \\beta_0 - \\beta_1x_{i1} - \\beta_2x_{i1}^2\\right)(-x_{i1}) + 2\\lambda\\beta_1$$</p>\n<p>$$0 = \\sum_{i=1}^{n}\\left(y_i - \\beta_0 - \\beta_1x_{i1} - \\beta_2x_{i1}^2\\right)(x_{i1}) - \\lambda\\beta_1$$</p>\n<p>$$0 = \\sum_{i=1}^{n}\\left(x_{i1}y_i - \\beta_0x_{i1} - \\beta_1(x_{i1})^2 - \\beta_2x_{i1}^3\\right) - \\lambda\\beta_1$$</p>\n<p>$$0 = 2{,}231.82 - 11.683(90) - \\hat{\\beta}_1(1{,}108) - 0.0107(16{,}248) - 20\\hat{\\beta}_1$$</p>\n<p>$$\\hat{\\beta}_1 = \\frac{1{,}006.4964}{1{,}128}$$</p>\n<p>$$= \\mathbf{0.8923}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 34,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 2.8,
    "stem": "<p>You are given:</p>\n<ul>\n  <li>A principal component analysis is performed on a data set with only three observations and two variables.\n    <ul>\n      <li>$X_1$ : Body mass index, BMI</li>\n      <li>$X_2$ : Body fat percentage, BFP (0 to 100)</li>\n    </ul>\n  </li>\n  <li>The observations are given below:\n    <table class=\"q-table\">\n      <thead><tr><th>$i$</th><th>$x_{1i}$</th><th>$x_{2i}$</th></tr></thead>\n      <tbody>\n        <tr><td>1</td><td>26</td><td>25</td></tr>\n        <tr><td>2</td><td>39</td><td>52</td></tr>\n        <tr><td>3</td><td>20</td><td>30</td></tr>\n      </tbody>\n    </table>\n  </li>\n  <li>Both variables are standardized before the analysis, so they have means of 0 and standard deviations of 1.</li>\n  <li>The first principal component loading for the first variable is 0.7071.</li>\n  <li>The first principal component loading for the second variable is negative.</li>\n</ul>\n<p>Calculate the first principal component score for the first observation.</p>",
    "options": {
      "A": "-0.9",
      "B": "0.4",
      "C": "0.7",
      "D": "1.1",
      "E": "5.9"
    },
    "answer": "B",
    "explanation": "<p>The sum of squares of the first principal component loadings must be 1.</p>\n<p>$$0.7071^2 + \\phi_{21}^2 = 1$$</p>\n<p>$$\\phi_{21}^2 = 0.5$$</p>\n<p>$$\\phi_{21} = -0.7071$$</p>\n<p>Note that $\\phi_{21} = -0.7071$ because the question states that it is negative.</p>\n<p>Calculate the mean and standard deviation for each variable.</p>\n<p>$$\\bar{x}_1 = \\frac{26+39+20}{3} = 28.3333$$</p>\n<p>$$\\sigma_1 = \\sqrt{\\frac{26^2+39^2+20^2}{3} - 28.3333^2} = 7.9303$$</p>\n<p>$$\\bar{x}_2 = \\frac{25+52+30}{3} = 35.6667$$</p>\n<p>$$\\sigma_2 = \\sqrt{\\frac{25^2+52^2+30^2}{3} - 35.6667^2} = 11.7284$$</p>\n<p>The first principal component score for the first observation is:</p>\n<p>$$0.7071\\left(\\frac{26-28.3333}{7.9303}\\right) - 0.7071\\left(\\frac{25-35.6667}{11.7284}\\right) = \\mathbf{0.4350}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 35,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.0,
    "stem": "<p>Consider the following statements concerning boosting in the context of decision trees:</p>\n<ol type=\"I\">\n<li>Unlike bagging, boosting does not involve bootstrap sampling.</li>\n<li>Boosting has three tuning parameters: the number of trees, the shrinkage parameter, and the number of splits in each tree.</li>\n<li>The shrinkage parameter is also known as the interaction depth.</li>\n</ol>\n<p>Determine which of the statements is/are true.</p>",
    "options": {
      "A": "I and II only",
      "B": "I and III only",
      "C": "II and III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "A",
    "explanation": "<ol type=\"I\">\n<li><strong>True.</strong> Boosting does not involve bootstrap sampling. In boosting, trees are grown sequentially, i.e. each tree is grown using information from previously grown trees.</li>\n<li><strong>True.</strong> All these parameters affect the performance and fit of the boosting procedure.</li>\n<li><strong>False.</strong> The number of splits in each tree is known as the interaction depth.</li>\n</ol>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 36,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 4.0,
    "stem": "<p>A set of 200 observations is given to two analysts: A and B. The data set contains three continuous predictor variables and one continuous response variable.</p>\n<p>Analyst A standardized the predictors (scaling them to a standard deviation of 1) and performed three separate ordinary least squares regressions on $y$ using each of the following predictors: $x_1, x_2, x_3$. His results are as follows:</p>\n<table class=\"q-table\">\n<thead><tr><th>Model</th><th>$\\hat{\\beta}_0$</th><th>$\\hat{\\beta}_1$</th></tr></thead>\n<tbody>\n<tr><td>$y \\sim x_1$</td><td>7.0326</td><td>4.0710</td></tr>\n<tr><td>$y \\sim x_2$</td><td>9.3116</td><td>2.9989</td></tr>\n<tr><td>$y \\sim x_3$</td><td>12.3514</td><td>1.1882</td></tr>\n</tbody>\n</table>\n<p>Analyst B performed a partial least squares regression using two components.</p>\n<p>You are given the following information:</p>\n<ul>\n<li>The first observation's standardized predictors are $x_{11} = 2.6868$, $x_{12} = 2.5524$, $x_{13} = 3.1854$.</li>\n<li>$\\bar{y} = 14.0225$</li>\n</ul>\n<p>Calculate the first partial least squares score for the first observation.</p>",
    "options": {
      "A": "Less than 8.8",
      "B": "At least 8.8, but less than 8.9",
      "C": "At least 8.9, but less than 9.0",
      "D": "At least 9.0, but less than 9.1",
      "E": "At least 9.1"
    },
    "answer": "D",
    "explanation": "<p>The first partial least squares score for the first observation is given by:</p>\n$$z_{11} = \\phi_{11}(x_{11} - \\bar{x}_1) + \\phi_{21}(x_{12} - \\bar{x}_2) + \\phi_{31}(x_{13} - \\bar{x}_3)$$\n<p>Note that in partial least squares, the $\\phi_{j1}$ values are set to equal to the coefficient from regressing $Y$ onto $X_j$. Thus, we have the following:</p>\n$$z_{11} = 4.0710(2.6868 - \\bar{x}_1) + 2.9989(2.5524 - \\bar{x}_2) + 1.1882(3.1854 - \\bar{x}_3)$$\n<p>We need to calculate the means of the predictors. Recall that in a simple linear regression:</p>\n$$\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$$\n$$\\bar{x} = \\frac{\\bar{y} - \\hat{\\beta}_0}{\\hat{\\beta}_1}$$\n<p>Thus:</p>\n<table class=\"q-table\">\n<thead><tr><th>Model</th><th>$\\hat{\\beta}_0$</th><th>$\\hat{\\beta}_1$</th><th>$\\bar{x}$</th></tr></thead>\n<tbody>\n<tr><td>$y \\sim x_1$</td><td>7.0326</td><td>4.0710</td><td>1.7170</td></tr>\n<tr><td>$y \\sim x_2$</td><td>9.3116</td><td>2.9989</td><td>1.5709</td></tr>\n<tr><td>$y \\sim x_3$</td><td>12.3514</td><td>1.1882</td><td>1.4064</td></tr>\n</tbody>\n</table>\n<p>Therefore:</p>\n$$z_{11} = \\mathbf{9.0053}$$",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 37,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 1.5,
    "stem": "<p>Stanley owns a department store that offers a wide selection of products. He plans to boost sales using a marketing campaign. He contracts the tasks of conducting the campaign to Angela, a local marketing analyst.</p>\n<p>Angela uses a clustering method to group shoppers based on their shopping habits. She does this so that similar advertisements can be targeted to shoppers with similar shopping patterns.</p>\n<p>Which of the following best describes the type of problem Angela is solving?</p>",
    "options": {
      "A": "Regression",
      "B": "Classification",
      "C": "Supervised",
      "D": "Unsupervised",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>Regression problems are problems with a quantitative response, while classification problems are problems with a qualitative response.</p>\n<p>Supervised problems are problems with a response, while unsupervised problems are problems without a clear response.</p>\n<p>Clustering analysis is an example of an unsupervised learning tool.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 38,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "stem": "<p>Three models, linear regression, ridge regression, and regression tree, are fitted to the same data set.</p>\n<p>The graph below plots the training MSE and test MSE for each model:</p>\n<p><img src=\"images/ca_p046_mse_flexibility.png\" class=\"q-img\" alt=\"Training MSE (Y) and test MSE (X) plotted against flexibility for ridge regression, linear regression, and regression tree\" /></p>\n<p>You are given the following statements:</p>\n<ol type=\"I\">\n<li>$X$ refers to the test MSE while $Y$ refers to the training MSE.</li>\n<li>The leftmost points in $X$ and $Y$ are the MSEs for the linear regression model.</li>\n<li>The rightmost points in $X$ and $Y$ indicate overfitting.</li>\n</ol>\n<p>Determine which of the statements is/are true.</p>",
    "options": {
      "A": "I and II only",
      "B": "I and III only",
      "C": "II and III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "B",
    "explanation": "<ol type=\"I\">\n<li><strong>True.</strong> As model flexibility increases, the training MSE monotonically decreases. The test MSE, on the other hand, forms a U-shape as flexibility increases; it decreases and then increases depending on the bias-variance trade-off.</li>\n<li><strong>False.</strong> Ridge regression is the least flexible model among the three models, followed by linear regression, and lastly, regression tree. The leftmost points in $X$ and $Y$ refer to the MSEs for the ridge regression model.</li>\n<li><strong>True.</strong> Based on the graph, the regression tree model results in a small training MSE, but a large test MSE. Besides, the linear regression model is a less flexible model with a lower test MSE. Therefore, the regression tree model overfits the data.</li>\n</ol>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 39,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.5,
    "stem": "<p>You are given the following information for a fitted GLM used to model policy renewals:</p>\n<table class=\"q-table\">\n<thead><tr><th>Response variable</th><th>Renewal outcome (1 or 0)</th></tr></thead>\n<tbody>\n<tr><td>Response distribution</td><td>Bernoulli</td></tr>\n<tr><td>Link</td><td>Logit</td></tr>\n</tbody>\n</table>\n<table class=\"q-table\">\n<thead><tr><th>Observation $i$</th><th>Leverage, $h_{ii}$</th><th>Deviance residual, $d_i$</th></tr></thead>\n<tbody>\n<tr><td>1</td><td>0.034</td><td>0.428</td></tr>\n<tr><td>2</td><td>0.041</td><td>0.492</td></tr>\n<tr><td>3</td><td>0.038</td><td>0.553</td></tr>\n<tr><td>$\\vdots$</td><td>$\\vdots$</td><td>$\\vdots$</td></tr>\n</tbody>\n</table>\n<p>Consider the following statements:</p>\n<ol>\n<li>The standardized deviance residual for observation 1 is greater than the standardized deviance residual for observation 2.</li>\n<li>The standardized deviance residuals should have an approximately standard normal distribution, provided the numbers of observations for each covariate pattern are not too small.</li>\n<li>Deviance residuals can be plotted in observation order to assess serial correlation.</li>\n</ol>\n<p>Determine which of the above statements are true.</p>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The answer is not given by (A), (B), (C) or (D)."
    },
    "answer": "E",
    "explanation": "<p><strong>I.</strong></p>\n<p>The standardized deviance residual for observation 1 is</p>\n$$r_{D1} = \\frac{d_1}{\\sqrt{1-h_{11}}} = \\frac{0.428}{\\sqrt{1-0.034}} = 0.4355$$\n<p>whereas the standardized deviance residual for observation 2 is</p>\n$$r_{D2} = \\frac{d_2}{\\sqrt{1-h_{22}}} = \\frac{0.492}{\\sqrt{1-0.041}} = 0.5024$$\n<p>so that this statement is <strong>FALSE</strong>.</p>\n<p><strong>II.</strong></p>\n<p>This statement is <strong>TRUE</strong>; however, it should be noted that only the standardized deviance residuals have an approximately standard normal distribution, whereas the raw residuals in general do not.</p>\n<p><strong>III.</strong></p>\n<p>This statement is also <strong>TRUE</strong>.</p>\n<p>Statements II and III are true while statement I is false. The combination &ldquo;II and III only&rdquo; is not among options (A) to (D), so the correct answer is (E).</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 40,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.5,
    "stem": "<p>You are given the following residual Q-Q plot for a fitted GLM:</p>\n<p><img src=\"images/ca_p048_qq_residuals.png\" class=\"q-img\" alt=\"Normal Q-Q plot of standardized residuals versus theoretical quantiles\" /></p>\n<ol type=\"I\">\n<li>The distribution of residuals is skewed to the left.</li>\n<li>The residuals are serially correlated.</li>\n<li>Observations 33 and 101 are influential points.</li>\n</ol>\n<p>Determine which of the above statements can be concluded to be true from the above chart.</p>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The answer is not given by (A), (B), (C), or (D)"
    },
    "answer": "A",
    "explanation": "<ol type=\"I\">\n<li><strong>True.</strong> The distribution of residuals is skewed to the left. The residuals on the left side and on the right side are below the line. This means that the residuals have negative skewness, thus, are skewed to the left.</li>\n<li><strong>False.</strong> We cannot tell if the residuals are serially correlated from this plot.</li>\n<li><strong>False.</strong> They are outliers, but we cannot conclude if they are influential points unless we examine their leverages as well.</li>\n</ol>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 41,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "stem": "<p>Box plots are created for a data set, categorized by A, B, and C.</p>\n<p><img src=\"images/ca_p049_boxplots.png\" class=\"q-img\" alt=\"Box plots of a data set grouped into categories A, B, and C\" /></p>\n<p>Determine which of the following statements is/are true about the data set.</p>\n<ol type=\"I\">\n<li>The interquartile range for observations in category A is less than that for observations in category C.</li>\n<li>For observations in category B, the data is skewed right.</li>\n<li>For observations in category C, the data is skewed left.</li>\n</ol>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<ol type=\"I\">\n<li><strong>True.</strong> The size of the box indicate the interquartile range. The box for category A observations is smaller than the box for category C observations.</li>\n<li><strong>True.</strong> For category B observations, the part of the box above the median is bigger than the part of the box below the median. This means that the data is skewed right.</li>\n<li><strong>True.</strong> For category C observations, the part of the box below the median is bigger than the part of the box above the median. This means that the data is skewed left.</li>\n</ol>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 42,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.0,
    "stem": "<p>You are given the following statements concerning bagging in the context of decision trees:</p>\n<ol type=\"I\">\n<li>Bagging is a procedure used to reduce bias of a statistical learning method.</li>\n<li>With bagging, a large number of trees, $B$, leads to overfitting.</li>\n<li>Out-of-bag observations are observations not used to fit a given bagged tree.</li>\n</ol>\n<p>Determine which of the statements is/are true.</p>",
    "options": {
      "A": "I only",
      "B": "I and II only",
      "C": "II and III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "E",
    "explanation": "<ol type=\"I\">\n<li><strong>False.</strong> Bagging is a procedure used to reduce the <strong>variance</strong> of a statistical learning method.</li>\n<li><strong>False.</strong> A large number of trees, $B$, does not lead to overfitting. The number of trees is not a critical parameter with bagging.</li>\n<li><strong>True.</strong></li>\n</ol>\n<p>Only statement III is true, which is not one of options (A) to (D), so the correct answer is (E).</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 43,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.5,
    "stem": "<p>For a strictly stationary time series with 100 time points, you are testing the hypothesis:</p>\n$$H_0: \\rho_3 = 0 \\text{ vs. } H_1: \\rho_3 \\neq 0$$\n<p>You calculate $r_3 = -0.131$.</p>\n<p>Calculate the $p$-value for this hypothesis test.</p>",
    "options": {
      "A": "Less than 0.05",
      "B": "At least 0.05, but less than 0.10",
      "C": "At least 0.10, but less than 0.15",
      "D": "At least 0.15, but less than 0.20",
      "E": "At least 0.20"
    },
    "answer": "E",
    "explanation": "<p>If $\\rho_3 = 0$, the sampling distribution of $r_3$ is approximately normal with mean $-\\frac{1}{100} = -0.01$ and variance $\\frac{1}{100} = 0.01$.</p>\n<p>The test statistic for this hypothesis test is:</p>\n$$Z = \\frac{-0.131 - (-0.01)}{\\sqrt{0.01}} = -1.21,$$\n<p>which corresponds to a $p$-value of $0.1131 \\times 2 = \\mathbf{0.2262}$.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 44,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.0,
    "stem": "<p>You are given the following equations on a stationary time series $\\{y_t\\}$ for any positive integers $t$ and $s$ where $t \\neq s$:</p>\n<ol type=\"I\">\n<li>$\\mathrm{E}(y_{t+4}) = \\mathrm{E}(y_{s+5})$</li>\n<li>$\\mathrm{Cov}(y_t, y_{t+3}) = \\mathrm{Cov}(y_{s+3}, y_s)$</li>\n<li>$\\mathrm{Var}(y_t) = \\mathrm{Var}(y_{s+2})$</li>\n</ol>\n<p>Determine which equations are true.</p>",
    "options": {
      "A": "I and II only",
      "B": "I and III only",
      "C": "II and III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>A time series is said to be (weakly) stationary if:</p>\n<ul>\n<li>The mean does not depend on $t$.</li>\n<li>The covariance between $y_t$ and $y_s$ depends only on the difference between time units, $|t - s|$.</li>\n</ul>\n<p>As a consequence of the second condition, a stationary time series has a constant variance.</p>\n<ol type=\"I\">\n<li><strong>True.</strong> For any values of $t$ and $s$, this statement is true because the expected values are equal.</li>\n<li><strong>True.</strong> This statement is true because the difference between $y$ and $y + 3$ is the same as the difference between $s + 3$ and $s$.</li>\n<li><strong>True.</strong> For any values of $t$ and $s$, this statement is true because the variances are equal.</li>\n</ol>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 45,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "stem": "<p>You are considering using least squares or ridge regression to fit a linear model</p>\n$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3,$$\n<p>where $X_1, X_2$, and $X_3$ are continuous predictors.</p>\n<p>Consider the following statements regarding the least squares and ridge regression procedures:</p>\n<ol type=\"I\">\n<li>Unlike least squares estimation, the estimates of the $\\beta$ parameters produced by ridge regression will not in general be unbiased.</li>\n<li>Ridge regression applies a shrinkage penalty to all of the $\\beta$ parameters when producing their estimates.</li>\n<li>Unlike least squares estimation, the estimates of the $\\beta$ parameters produced by ridge regression will not in general be scale equivariant.</li>\n</ol>\n<p>Determine which of the above statements are true.</p>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The answer is not given by (A), (B), (C) or (D)."
    },
    "answer": "E",
    "explanation": "<ol type=\"I\">\n<li><strong>TRUE.</strong> Ridge regression seeks to trade off some amount of bias, while reducing the variance by shrinking the values of the parameter estimates.</li>\n<li><strong>FALSE.</strong> There is no shrinkage penalty applied to the intercept parameter $\\beta_0$; whereas a shrinkage penalty is applied to the other $\\beta$ parameters.</li>\n<li><strong>TRUE.</strong> Because ridge regression is not scale equivariant, it is recommended that the predictors are standardized before applying the estimating procedure.</li>\n</ol>\n<p>Statements I and III are true while statement II is false. The combination &ldquo;I and III only&rdquo; is not among options (A) to (D), so the correct answer is (E).</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 46,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.0,
    "stem": "<p>You are given two random walk models. These models are identical in every respect, except that one includes a known positive drift parameter and the other does not include a drift parameter.</p>\n<p>Which of the following statements about these random walk models is incorrect?</p>",
    "options": {
      "A": "For the random walk without drift, all forecasted values from time $T$ are equal.",
      "B": "For the random walk without drift, the standard error of the forecast from time $T$ increases as the forecast horizon increases.",
      "C": "For the random walk with drift, the forecasted values from time $T$ will increase linearly as the forecast horizon increases.",
      "D": "For the random walk with drift, the standard error of a forecasted value from time $T$ is equal to the standard error of the corresponding forecasted value for the random walk without drift.",
      "E": "For the random walk with drift, the standard error of the forecast from time $T$ increases or decreases, depending on the drift parameter, as the forecast horizon increases."
    },
    "answer": "E",
    "explanation": "<p>The forecast error always increases with the forecast horizon, so E is false.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 47,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.5,
    "stem": "<p>You are fitting a linear model</p>\n<p>$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\epsilon,$$</p>\n<p>where $X_1$ and $X_2$ are continuous predictors. Three potential models and their sets of coefficients are:</p>\n<table class=\"q-table\">\n  <thead><tr><th>Model</th><th>$\\hat{\\beta}_0$</th><th>$\\hat{\\beta}_1$</th><th>$\\hat{\\beta}_2$</th></tr></thead>\n  <tbody>\n    <tr><td>I</td><td>3.1</td><td>4.06</td><td>1.73</td></tr>\n    <tr><td>II</td><td>3.6</td><td>3.44</td><td>1.38</td></tr>\n    <tr><td>III</td><td>3.3</td><td>4.43</td><td>1.14</td></tr>\n  </tbody>\n</table>\n<p>Model I is the result of ridge regression with tuning parameter $\\lambda$.</p>\n<p>Consider the following statements regarding these models:</p>\n<ol type=\"I\">\n  <li>We can conclude that the RSS for Model I is lower than that for Model II.</li>\n  <li>We can conclude that the RSS for Model I is lower than that for Model III.</li>\n  <li>The $\\hat{\\beta}$ values in Model I are unbiased estimators of the corresponding $\\beta$ model parameters.</li>\n</ol>\n<p>Determine which of the above statements are true.</p>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "A",
    "explanation": "<p><strong>I. TRUE.</strong> Because Model I was selected by the ridge regression procedure, we know that this model will have a lower RSS than any other model whose parameters lie within the circle $\\hat{\\beta}_1^2 + \\hat{\\beta}_2^2 \\le s$, where $s = (4.06)^2 + (1.73)^2 = 19.4765$. Because Model II falls into this category (note that $(3.44)^2 + (1.38)^2 = 13.738 < 19.4765$), we can conclude the Model I has a lower RSS than Model II.</p>\n<p><strong>II. FALSE.</strong> Because Model I was selected by the ridge regression procedure, we know that this model will have a lower RSS than any other model whose parameters lie within the circle $\\hat{\\beta}_1^2 + \\hat{\\beta}_2^2 \\le s$, where $s = (4.06)^2 + (1.73)^2 = 19.4765$. However, since Model III does not fall into this category (note that $(4.43)^2 + (1.14)^2 = 20.9245 > 19.4765$), we can NOT conclude the Model I has a lower RSS than Model III; the RSS may or may not be lower.</p>\n<p><strong>III. FALSE.</strong> In general, ridge regression will produce biased estimators. This is a tradeoff made in ridge regression in order to reduce the variance of the predictions.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 48,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.5,
    "stem": "<p>You have fit a regression model with two continuous predictors to a data set using ridge regression. With a tuning parameter of $\\lambda = 5$, the resulting coefficient estimates are:</p>\n<p>$$\\hat{\\beta}_0^R = 6.2 \\qquad \\hat{\\beta}_1^R = 8.5 \\qquad \\hat{\\beta}_2^R = 6.1$$</p>\n<p>You then fit the same ridge regression model using different values of the tuning parameter.</p>\n<p>Consider the following sets of $\\lambda$ and $\\hat{\\beta}^R$ values:</p>\n<ol type=\"I\">\n  <li>$\\lambda = 10, \\quad \\hat{\\beta}_0^R = 7.1, \\quad \\hat{\\beta}_1^R = 6.8, \\quad \\hat{\\beta}_2^R = 5.5$</li>\n  <li>$\\lambda = 7, \\quad \\hat{\\beta}_0^R = 6.9, \\quad \\hat{\\beta}_1^R = 6.6, \\quad \\hat{\\beta}_2^R = 6.5$</li>\n  <li>$\\lambda = 3, \\quad \\hat{\\beta}_0^R = 5.9, \\quad \\hat{\\beta}_1^R = 8.8, \\quad \\hat{\\beta}_2^R = 6.3$</li>\n</ol>\n<p>Determine which of the above sets of parameter values could possibly result from this procedure.</p>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>In general, as the value of the tuning parameter increases, the parameters will shrink more. In particular, larger values of $\\lambda$ result in smaller values of $\\left\\| \\hat{\\beta}^R \\right\\|_2$, as the parameters (excluding the intercept) are shrunk to a larger extent. For $\\lambda = 5$, we have</p>\n<p>$$\\left\\| \\hat{\\beta}^R \\right\\|_2 = \\sqrt{\\left(\\hat{\\beta}_1^R\\right)^2 + \\left(\\hat{\\beta}_2^R\\right)^2} = 10.46$$</p>\n<p>Thus, we need</p>\n<p>$$\\sqrt{\\left(\\hat{\\beta}_1^R\\right)^2 + \\left(\\hat{\\beta}_2^R\\right)^2} \\le 10.46 \\text{ for } \\lambda > 5$$</p>\n<p>and</p>\n<p>$$\\sqrt{\\left(\\hat{\\beta}_1^R\\right)^2 + \\left(\\hat{\\beta}_2^R\\right)^2} \\ge 10.46 \\text{ for } \\lambda < 5$$</p>\n<p>For Model I, we have $\\left\\| \\hat{\\beta}^R \\right\\|_2 = 8.745$, which is OK since $\\lambda = 10 > 5$.</p>\n<p>For Model II, we have $\\left\\| \\hat{\\beta}^R \\right\\|_2 = 9.26$, which is OK since $\\lambda = 7 > 5$.</p>\n<p>For Model III, we have $\\left\\| \\hat{\\beta}^R \\right\\|_2 = 10.82$, which is OK since $\\lambda = 3 < 5$.</p>\n<p>Therefore, all three sets of parameter values could possibly result from this procedure.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 49,
    "topic": "1.1",
    "modelCategory": "linear_model",
    "difficulty": 2.0,
    "stem": "<p>Simon uses a statistical learning method to estimate the number of ears of corn produced per acre of land.</p>\n<p>He has multiple training data sets and applies the same statistical method to all of them. The results are not identical, but very similar, between the training data sets.</p>\n<p>Which of the following best describes the statistical learning method?</p>",
    "options": {
      "A": "The method has low variance.",
      "B": "The method has high variance.",
      "C": "The method has high training error.",
      "D": "The method has low training error.",
      "E": "The method has low bias."
    },
    "answer": "A",
    "explanation": "<p>If the results of a statistical learning method do not vary much between training data sets, it means that the method has <strong>low variance</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 50,
    "topic": "5.1",
    "modelCategory": "decision_tree",
    "difficulty": 3.0,
    "stem": "<p>You are given the following statements concerning decision trees:</p>\n<ol type=\"I\">\n  <li>A decision tree with $n$ leaves has $n$ branches.</li>\n  <li>For any decision tree, the number of branches is always greater than the number of internal nodes.</li>\n  <li>A stump is a decision tree with no leaves.</li>\n</ol>\n<p>Determine which of the statements is/are true.</p>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "B",
    "explanation": "<p><strong>I. False.</strong> For any decision tree, the number of leaves does not necessarily equal the number of branches.</p>\n<p><strong>II. True.</strong> In the simplest case of a tree with one internal node (one split), the number of branches is greater than one.</p>\n<p><strong>III. False.</strong> A stump is a decision tree with only one internal node, i.e. with a single split.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 51,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 4.0,
    "stem": "<p>The health status of an employee (1 = no disability, 2 = temporary disability, 3 = permanent disability, and 4 = death) is modeled by the following proportional-odds cumulative logit model:</p>\n<p>$$\\ln\\left(\\frac{\\pi_1 + \\ldots + \\pi_j}{\\pi_{j+1} + \\ldots + \\pi_4}\\right) = \\alpha_j + \\beta_1 X_1 + \\beta_2 X_2$$</p>\n<p>where $X_1$ and $X_2$ are continuous explanatory variables, and $j = 1, 2$, or $3$.</p>\n<p>The following information is given on two employees, A and B:</p>\n<ul>\n  <li>For Employee A, the probability of no disability is 0.2.</li>\n  <li>For Employee B, the probability of no disability is half the probability of temporary disability.</li>\n  <li>For Employee B, the probability of permanent disability or death is 0.7.</li>\n</ul>\n<p>Calculate the probability of temporary disability for Employee A.</p>",
    "options": {
      "A": "0.15",
      "B": "0.20",
      "C": "0.29",
      "D": "0.58",
      "E": "0.80"
    },
    "answer": "C",
    "explanation": "<p>For Employee B, we have $\\pi_1 = \\frac{1}{2}\\pi_2$ and $\\pi_3 + \\pi_4 = 0.7$. Therefore, the probability of no disability, $\\pi_1$, is:</p>\n<p>$$\\begin{aligned} \\pi_1 + \\pi_2 &= 0.3 \\\\ \\pi_1 + 2\\pi_1 &= 0.3 \\\\ \\pi_1 &= 0.1 \\end{aligned}$$</p>\n<p>$$\\ln\\left(\\frac{\\pi_1}{1 - \\pi_1}\\right) = \\ln\\left(\\frac{0.1}{0.9}\\right) = \\alpha_1 + \\beta_1 X_1 + \\beta_2 X_2$$</p>\n<p>$$\\ln\\left(\\frac{\\pi_1 + \\pi_2}{1 - \\pi_1 - \\pi_2}\\right) = \\ln\\left(\\frac{0.3}{0.7}\\right) = \\alpha_2 + \\beta_1 X_1 + \\beta_2 X_2$$</p>\n<p>Thus:</p>\n<p>$$\\alpha_2 - \\alpha_1 = \\ln\\left(\\frac{0.3}{0.7}\\right) - \\ln\\left(\\frac{0.1}{0.9}\\right) \\sim \\text{Eq.(1)}$$</p>\n<p>For Employee A, we have $\\pi_1 = 0.2$.</p>\n<p>$$\\ln\\left(\\frac{0.2}{0.8}\\right) = \\alpha_1 + \\beta_1 X_1 + \\beta_2 X_2$$</p>\n<p>$$\\ln\\left(\\frac{0.2 + \\pi_2}{0.8 - \\pi_2}\\right) = \\alpha_2 + \\beta_1 X_1 + \\beta_2 X_2$$</p>\n<p>Thus:</p>\n<p>$$\\alpha_2 - \\alpha_1 = \\ln\\left(\\frac{0.2 + \\pi_2}{0.8 - \\pi_2}\\right) - \\ln\\left(\\frac{0.2}{0.8}\\right) \\sim \\text{Eq.(2)}$$</p>\n<p>Combining Eq.(1) and Eq.(2):</p>\n<p>$$\\ln\\left(\\frac{0.3}{0.7}\\right) - \\ln\\left(\\frac{0.1}{0.9}\\right) = \\ln\\left(\\frac{0.2 + \\pi_2}{0.8 - \\pi_2}\\right) - \\ln\\left(\\frac{0.2}{0.8}\\right)$$</p>\n<p>$$-0.03637 = \\ln\\left(\\frac{0.2 + \\pi_2}{0.8 - \\pi_2}\\right)$$</p>\n<p>$$\\pi_2 = \\frac{0.8 e^{-0.03637} - 0.2}{1 + e^{-0.03637}}$$</p>\n<p>$$\\pi_2 = 0.2909$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 52,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "stem": "<p>The following information is known about average claim sizes:</p>\n<table class=\"q-table\">\n  <thead><tr><th>Year</th><th>Average Claim Size (USD)</th></tr></thead>\n  <tbody>\n    <tr><td>1</td><td>1,020</td></tr>\n    <tr><td>2</td><td>1,120</td></tr>\n    <tr><td>3</td><td>1,130</td></tr>\n    <tr><td>4</td><td>1,210</td></tr>\n    <tr><td>5</td><td>1,280</td></tr>\n  </tbody>\n</table>\n<p>Average claim sizes, $Y$, in year $X$ are modeled by:</p>\n<p>$$Y = \\beta_0 e^{\\beta_1 X}$$</p>\n<p>Using linear regression to estimate $\\beta_0$ and $\\beta_1$, calculate the predicted average claim size in year 6.</p>",
    "options": {
      "A": "Less than 1,335",
      "B": "At least 1,335, but less than 1,340",
      "C": "At least 1,340, but less than 1,345",
      "D": "At least 1,345, but less than 1,350",
      "E": "At least 1,350"
    },
    "answer": "D",
    "explanation": "<p>Let's express the given equation in linear form.</p>\n<p>$$Y = \\beta_0 e^{\\beta_1 X}$$</p>\n<p>$$\\ln Y = \\ln \\beta_0 + \\beta_1 X$$</p>\n<p>Since we want to use linear regression, we need to log all values of the average claim sizes.</p>\n<p>We can use our calculator to compute the estimates of a linear regression. Let's use TI-30XS Multiview.</p>\n<ul>\n  <li>Press DATA.</li>\n  <li>Enter all the $x$ values in L1 and all the $y$ values in L2. Make sure all the $y$ values are logged. E.g. the first value is $\\ln 1{,}020$.</li>\n  <li>Press 2ND STAT.</li>\n  <li>Choose 2-Var Stats.</li>\n  <li>Set L1 as xDATA and L2 as yDATA.</li>\n  <li>Enter CALC.</li>\n</ul>\n<p>Navigate down to $a$ and $b$. $a$ is the estimate for $\\beta_1$ and $b$ is the estimate for $\\ln \\beta_0$. Thus, we have:</p>\n<p>$$\\ln Y = 6.8869 + 0.05314X$$</p>\n<p>The predicted average claim size in year 6 is:</p>\n<p>$$\\ln Y = 6.8869 + 0.05314 (6)$$</p>\n<p>$$\\ln Y = 7.2057$$</p>\n<p>$$Y = \\mathbf{1{,}347.1454}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 53,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.5,
    "stem": "<p>You are given:</p>\n<ul>\n  <li>A data set is fitted to the following model using ordinary least squares:\n    <p>$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\epsilon$$</p>\n  </li>\n  <li>The estimated coefficients are:\n    <table class=\"q-table\">\n      <thead><tr><th>$i$</th><th>$\\hat{\\beta}_i$</th></tr></thead>\n      <tbody>\n        <tr><td>0</td><td>2.9389</td></tr>\n        <tr><td>1</td><td>3.9193</td></tr>\n        <tr><td>2</td><td>2.7921</td></tr>\n        <tr><td>3</td><td>$-0.0225$</td></tr>\n      </tbody>\n    </table>\n  </li>\n  <li>The same data set is fitted using three partial least squares (PLS) components after the predictor variables are standardized. The estimated coefficients are:\n    <table class=\"q-table\">\n      <thead><tr><th>$i$</th><th>$\\hat{\\theta}_i$</th></tr></thead>\n      <tbody>\n        <tr><td>0</td><td>14.0225</td></tr>\n        <tr><td>1</td><td>$-2.0041$</td></tr>\n        <tr><td>2</td><td>3.4190</td></tr>\n        <tr><td>3</td><td>$-2.7295$</td></tr>\n      </tbody>\n    </table>\n  </li>\n</ul>\n<p>Calculate the forecasted value when $x_1 = 10$, $x_2 = 15$, $x_3 = 1$ under the PLS approach.</p>",
    "options": {
      "A": "Less than 40",
      "B": "At least 40, but less than 50",
      "C": "At least 50, but less than 60",
      "D": "At least 60, but less than 70",
      "E": "At least 70"
    },
    "answer": "E",
    "explanation": "<p>Note that the number of partial least squares components is the same as the number of predictors used under OLS. This means that the forecasted result under both models will be the same.</p>\n<p>$$y = 2.9389 + 3.9193(10) + 2.7921(15) - 0.0225(1) = \\mathbf{83.9909}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 54,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.5,
    "stem": "<p>You are given the following information on a stationary AR(1) process:</p>\n<ul>\n  <li>$y_t = \\beta_0 + \\beta_1 y_{t-1} + \\epsilon_t$</li>\n  <li>\n    <table class=\"q-table\">\n      <thead><tr><th>$t$</th><th>$y_t$</th></tr></thead>\n      <tbody>\n        <tr><td>$\\vdots$</td><td>$\\vdots$</td></tr>\n        <tr><td>49</td><td>135</td></tr>\n        <tr><td>50</td><td>132</td></tr>\n      </tbody>\n    </table>\n  </li>\n  <li>The lag 4 autocorrelation statistic is 0.4096.</li>\n  <li>The predicted value of $y_{51}$ is $\\hat{y}_{51} = 174.80$.</li>\n  <li>The predicted value of $y_{55}$ is $\\hat{y}_{55} = 163.57$.</li>\n</ul>\n<p>Calculate $\\hat{y}_{53}$, the predicted value of $y_{53}$.</p>",
    "options": {
      "A": "123",
      "B": "141",
      "C": "168",
      "D": "209",
      "E": "236"
    },
    "answer": "C",
    "explanation": "<p>Solve for $b_0$ and $b_1$.</p>\n<p>Based on the third bullet point, we know that:</p>\n<p>$$b_1^4 = 0.4096$$</p>\n<p>$$b_1 = 0.8, -0.8$$</p>\n<p>Based on the predicted value of $y_{51}$:</p>\n<p>$$\\hat{y}_{51} = b_0 + b_1 y_{50}$$</p>\n<p>$$174.80 = b_0 + b_1 (132)$$</p>\n<p>$$b_0 = 69.2, 280.4$$</p>\n<p>To determine between the two possible pairs of solutions, use the predicted value of $y_{55}$. We can recursively express $\\hat{y}_{55}$ in terms of $\\hat{y}_{51}$:</p>\n<p>$$\\begin{aligned} \\hat{y}_{55} &= b_0 + b_1 \\hat{y}_{54} \\\\ &= b_0 + b_1 (b_0 + b_1 \\hat{y}_{53}) \\\\ &= b_0 + b_0 b_1 + b_1^2 \\hat{y}_{53} \\\\ &= b_0 + b_0 b_1 + b_1^2 (b_0 + b_1 \\hat{y}_{52}) \\\\ &= b_0 + b_0 b_1 + b_0 b_1^2 + b_1^3 \\hat{y}_{52} \\\\ &= b_0 + b_0 b_1 + b_0 b_1^2 + b_1^3 (b_0 + b_1 \\hat{y}_{51}) \\\\ &= b_0 + b_0 b_1 + b_0 b_1^2 + b_0 b_1^3 + b_1^4 \\hat{y}_{51} \\end{aligned}$$</p>\n<ul>\n  <li>If $b_0 = 69.2$ and $b_1 = 0.8$, $\\hat{y}_{55}$ would be 275.8765 &#10007;</li>\n  <li>If $b_0 = 280.4$ and $b_1 = -0.8$, $\\hat{y}_{55}$ would be 163.5693 &#10003;</li>\n</ul>\n<p>Therefore, recursively calculate the predicted value of $y_{53}$ as:</p>\n<p>$$\\begin{aligned} \\hat{y}_{52} &= b_0 + b_1 \\hat{y}_{51} \\\\ &= 280.4 - 0.8\\,(174.8) \\\\ &= 140.56 \\end{aligned}$$</p>\n<p>$$\\begin{aligned} \\hat{y}_{53} &= b_0 + b_1 \\hat{y}_{52} \\\\ &= 280.4 - 0.8\\,(140.56) \\\\ &= \\mathbf{167.952} \\end{aligned}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 55,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 4.5,
    "stem": "<p>You are given the following information about a <strong>complete</strong> set of four data points:</p><table class=\"q-table\"><thead><tr><th>$i$</th><th>$y_i$</th><th>$x_{i,1}$</th><th>$x_{i,2}$</th><th>$\\hat{\\epsilon}_i$</th></tr></thead><tbody><tr><td>1</td><td>$y_1$</td><td>$1$</td><td>$-14$</td><td>$\\hat{\\epsilon}_1$</td></tr><tr><td>2</td><td>$y_2$</td><td>$0$</td><td>$-4$</td><td>$\\hat{\\epsilon}_2$</td></tr><tr><td>3</td><td>$y_3$</td><td>$0$</td><td>$1$</td><td>$\\hat{\\epsilon}_3$</td></tr><tr><td>4</td><td>$y_4$</td><td>$-1$</td><td>$10$</td><td>$\\hat{\\epsilon}_4$</td></tr></tbody></table><p>You are also given:</p><ul><li>The data are fitted to the linear model $Y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\epsilon$, where the error is normally distributed with mean 0 and variance $\\sigma^2$.</li><li>The hat matrix, $\\mathbf{H}$, for this data set, indexed by $i$, is as follows: $$\\mathbf{H} = \\begin{pmatrix} 0.755 & 0.294 & 0.196 & -0.245 \\\\ 0.294 & 0.647 & -0.235 & 0.294 \\\\ 0.196 & -0.235 & 0.843 & 0.196 \\\\ -0.245 & 0.294 & 0.196 & 0.755 \\end{pmatrix}$$</li><li>The sum of squared residuals, $\\sum \\hat{\\epsilon}_i^2$, is 1.412.</li><li>The Cook's distance for the data point $y_4$, $D_4$, is 0.466.</li><li>$\\hat{\\epsilon}_1 = \\hat{\\epsilon}_4 > 0$</li><li>$\\hat{\\epsilon}_3 > \\hat{\\epsilon}_2$</li></ul><p>Determine $\\hat{\\epsilon}_2$.</p>",
    "options": {
      "A": "Less than -2.0",
      "B": "At least -2.0, but less than -1.0",
      "C": "At least -1.0, but less than 0.0",
      "D": "At least 0.0, but less than 1.0",
      "E": "At least 1.0"
    },
    "answer": "B",
    "explanation": "<p>Let's start with the Cook's distance. The formula for Cook's distance is:</p><p>$$D_i = \\frac{\\hat{\\epsilon}_i^2 h_{ii}}{s^2 p (1 - h_{ii})^2}$$</p><p>We have the following information:</p><ul><li>$D_4 = 0.466$,</li><li>$h_{44} = 0.755$,</li><li>$p = 3$ because there are three parameters (including intercept),</li><li>$s^2$ is an estimated of the variance which is the sum of squared residuals over $n - p$.</li><li>$s^2 = \\dfrac{1.412}{4 - 3} = 1.412$</li></ul><p>Therefore, we have:</p><p>$$0.466 = \\frac{\\hat{\\epsilon}_4^2 (0.755)}{1.412(3)(1 - 0.755)^2}$$</p><p>$$\\hat{\\epsilon}_4 = 0.39615 \\text{ since } \\hat{\\epsilon}_4 > 0$$</p><p>Now, we have the following two equations.</p><ul><li>$\\hat{\\epsilon}_1 + \\hat{\\epsilon}_2 + \\hat{\\epsilon}_3 + \\hat{\\epsilon}_4 = 0$</li><li>$\\hat{\\epsilon}_1^2 + \\hat{\\epsilon}_2^2 + \\hat{\\epsilon}_3^2 + \\hat{\\epsilon}_4^2 = 1.412$</li></ul><p>The sum of residuals is always zero in a complete data for a linear model.</p><p>Solve the simultaneous equations.</p><p>$$\\begin{aligned}2(0.39615) + \\hat{\\epsilon}_2 + \\hat{\\epsilon}_3 &= 0\\\\ \\hat{\\epsilon}_2 + \\hat{\\epsilon}_3 &= -0.79231 \\qquad (1)\\\\ 2(0.39615^2) + \\hat{\\epsilon}_2^2 + \\hat{\\epsilon}_3^2 &= 1.412\\\\ \\hat{\\epsilon}_2^2 + \\hat{\\epsilon}_3^2 &= 1.09812 \\qquad (2)\\end{aligned}$$</p><p>You will arrive at two solutions: 0.23005 and $-1.02235$. These two solutions are the residual values for $\\hat{\\epsilon}_2$ and $\\hat{\\epsilon}_3$. Since $\\hat{\\epsilon}_3 > \\hat{\\epsilon}_2$, then:</p><p>$$\\hat{\\epsilon}_3 = 0.23005$$</p><p>$$\\hat{\\epsilon}_2 = -1.02235$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 56,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 4.0,
    "stem": "<p>You are given the following density function:</p><p>$$f(y;\\beta) = \\exp\\left[-\\frac{y}{\\beta} - 3\\ln \\beta + 2\\ln y - \\ln 2\\right], \\text{ where } y > 0$$</p><p>Determine the variance of $y$ in terms of $\\beta$.</p>",
    "options": {
      "A": "$\\beta^2$",
      "B": "$2\\beta^2$",
      "C": "$-3\\beta^2$",
      "D": "$3\\beta^2$",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "D",
    "explanation": "<p>Notice that the given density function resembles a distribution from the exponential family.</p><p>$$f(y;\\theta,\\phi) = \\exp\\left[\\frac{y\\theta - b(\\theta)}{\\phi} + S(y,\\phi)\\right]$$</p><p>Express the density function as:</p><p>$$\\begin{aligned}f(y;\\beta) &= \\exp\\left[-\\frac{y}{\\beta} - 3\\ln \\beta + 2\\ln y - \\ln 2\\right]\\\\ &= \\exp\\left[y\\left(-\\frac{1}{\\beta}\\right) - 3\\ln \\beta + 2\\ln y - \\ln 2\\right]\\end{aligned}$$</p><p>From the density function:</p><ul><li>$\\theta = -\\dfrac{1}{\\beta} \\Rightarrow \\beta = -\\dfrac{1}{\\theta}$</li><li>$b(\\theta) = 3\\ln\\beta$</li><li>$\\phi = 1$</li><li>$S(y,\\phi) = 2\\ln y - \\ln 2$</li></ul><p>The variance of a distribution from the exponential family is:</p><p>$$\\operatorname{Var}[Y] = \\phi \\cdot b''(\\theta)$$</p><p>We need to express $b(\\theta)$ in terms $\\theta$ to differentiate with respect to $\\theta$.</p><p>$$\\begin{aligned}b(\\theta) &= 3\\ln\\left(-\\frac{1}{\\theta}\\right)\\\\ &= -3\\ln\\theta\\end{aligned}$$</p><p>The derivatives are:</p><p>$$\\begin{aligned}b'(\\theta) &= -\\frac{3}{\\theta}\\\\ b''(\\theta) &= \\frac{3}{\\theta^2}\\end{aligned}$$</p><p>Thus, the variance is:</p><p>$$\\begin{aligned}\\operatorname{Var}[Y] &= \\frac{3}{\\theta^2}\\\\ &= 3(-\\beta)^2\\\\ &= 3\\beta^2\\end{aligned}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 57,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 4.5,
    "stem": "<p>Wallace is given a data set with 25 observations from his manager, Steven.</p><p>Wallace applies a $K$-means clustering method with Euclidean distance on the data set. Each observation is randomly assigned a cluster before the algorithm is performed. He runs this clustering method on the same data set $m$ times. For each of the $m$ runs, he computes the total within-cluster variation using squared Euclidean distance. After examining all $m$ cluster assignments, he picks the model with the best cluster assignments, creates a diagram of the final cluster assignments, and hands it to Steven.</p><p>The final cluster assignments for that model are shown in the diagram below.</p><p><img src=\"images/ca_p067_kmeans_clusters.png\" class=\"q-img\" alt=\"scatter plot of the 24 plotted observations, grouped into clusters A, B, C and D\" /></p><p>Steven notices that one of the observations, (0, 0), is not plotted in the diagram. He calculates the within-cluster variations for each cluster using the diagram:</p><table class=\"q-table\"><thead><tr><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody><tr><td>$57\\frac{5}{7}$</td><td>$56\\frac{1}{3}$</td><td>$78$</td><td>$71\\frac{2}{3}$</td></tr></tbody></table><p>Determine the cluster to which observation (0, 0) belongs.</p>",
    "options": {
      "A": "Cluster A",
      "B": "Cluster B",
      "C": "Cluster C",
      "D": "Cluster D",
      "E": "There is insufficient information to determine that unless the total within-cluster variation is given."
    },
    "answer": "C",
    "explanation": "<p>Based on the diagram, determine the final cluster assignments for all observations except (0, 0).</p><table class=\"q-table\"><thead><tr><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody><tr><td>(-1, -1)</td><td>(-4, 5)</td><td>(4, -4)</td><td>(1, 2)</td></tr><tr><td>(-3, -5)</td><td>(-2, 7)</td><td>(3, -1)</td><td>(3, 3)</td></tr><tr><td>(-5, -5)</td><td>(-8, 7)</td><td>(1, 0)</td><td>(7, 1)</td></tr><tr><td>(-8, -6)</td><td>(-2, 4)</td><td>(7, -7)</td><td>(5, 1)</td></tr><tr><td>(-4, -4)</td><td>(-7, 5)</td><td>(3, -9)</td><td>(7, 4)</td></tr><tr><td>(-6, -6)</td><td>(-4, 1)</td><td></td><td>(8, 8)</td></tr><tr><td>(-4, -1)</td><td></td><td></td><td></td></tr></tbody></table><p>The squared Euclidean distances between (0, 0) and all other observations, organized by cluster, are:</p><table class=\"q-table\"><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody><tr><td></td><td>2</td><td>41</td><td>32</td><td>5</td></tr><tr><td></td><td>34</td><td>53</td><td>10</td><td>18</td></tr><tr><td></td><td>50</td><td>113</td><td>1</td><td>50</td></tr><tr><td></td><td>100</td><td>20</td><td>98</td><td>26</td></tr><tr><td></td><td>32</td><td>74</td><td>90</td><td>65</td></tr><tr><td></td><td>72</td><td>17</td><td></td><td>128</td></tr><tr><td></td><td>17</td><td></td><td></td><td></td></tr><tr><td><strong>Total</strong></td><td>307</td><td>318</td><td>231</td><td>292</td></tr></tbody></table><ul><li><p>If (0, 0) is in Cluster A, the total within-cluster variation will be:</p><p>$$\\frac{7\\left(57 + \\frac{5}{7}\\right) + 307}{7 + 1} + 56\\frac{1}{3} + 78 + 71\\frac{2}{3} = 294.8750$$</p></li><li><p>If (0, 0) is in Cluster B, the total within-cluster variation will be:</p><p>$$57\\frac{5}{7} + \\frac{6\\left(56 + \\frac{1}{3}\\right) + 318}{6 + 1} + 78 + 71\\frac{2}{3} = 301.0952$$</p></li><li><p>If (0, 0) is in Cluster C, the total within-cluster variation will be:</p><p>$$57\\frac{5}{7} + 56\\frac{1}{3} + \\frac{5(78) + 231}{5 + 1} + 71\\frac{2}{3} = 289.2143$$</p></li><li><p>If (0, 0) is in Cluster D, the total within-cluster variation will be:</p><p>$$57\\frac{5}{7} + 56\\frac{1}{3} + 78 + \\frac{6\\left(71 + \\frac{2}{3}\\right) + 292}{6 + 1} = 295.1905$$</p></li></ul><p>The best final cluster assignments will have the lowest total within-cluster variation. This means that (0, 0) is in <strong>Cluster C</strong>.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 58,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 2.5,
    "stem": "<p>You are given the following information about an AR(1) time-series model:</p><p>$$\\rho_2 = 0.8$$</p><p>Determine $|\\beta_1|$.</p>",
    "options": {
      "A": "Less than 0.5",
      "B": "At least 0.5, but less than 0.6",
      "C": "At least 0.6, but less than 0.7",
      "D": "At least 0.7, but less than 0.8",
      "E": "At least 0.8"
    },
    "answer": "E",
    "explanation": "<p>$$\\rho_2 = \\beta_1^2$$</p><p>$$|\\beta_1| = \\sqrt{0.8} = 0.8944$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 59,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 4.0,
    "stem": "<p>You have used least squares to fit a regression model with two continuous predictors. The resulting coefficient estimates are:</p><p>$$\\hat{\\beta}_0 = 3.4,\\quad \\hat{\\beta}_1 = 2.8,\\quad \\hat{\\beta}_2 = 6.5$$</p><p>When you fit a ridge regression model to the same data, the resulting coefficient estimates are:</p><p>$$\\hat{\\beta}_0^R = 4.1,\\quad \\hat{\\beta}_1^R = 2.1,\\quad \\hat{\\beta}_2^R = x$$</p><p>What is the maximum possible value for $\\hat{\\beta}_2^R$?</p>",
    "options": {
      "A": "Less than 6.4",
      "B": "At least 6.4, but less than 6.5",
      "C": "At least 6.5, but less than 6.6",
      "D": "At least 6.6, but less than 6.7",
      "E": "At least 6.7"
    },
    "answer": "E",
    "explanation": "<p>We know that ridge regression shrinks the overall size of the $\\beta$ parameters, as measured by the $\\ell_2$ norm. (Note that the shrinkage is not applied to the intercept, however.) Thus, we know that:</p><p>$$\\|\\hat{\\beta}^R\\|_2 \\le \\|\\hat{\\beta}\\|_2$$</p><p>$$\\begin{aligned}\\sqrt{\\left(\\hat{\\beta}_1^R\\right)^2 + \\left(\\hat{\\beta}_2^R\\right)^2} &\\le \\sqrt{\\left(\\hat{\\beta}_1\\right)^2 + \\left(\\hat{\\beta}_2\\right)^2}\\\\ \\sqrt{(2.1)^2 + \\left(\\hat{\\beta}_2^R\\right)^2} &\\le \\sqrt{(2.8)^2 + (6.5)^2}\\\\ \\left(\\hat{\\beta}_2^R\\right)^2 &\\le (2.8)^2 + (6.5)^2 - (2.1)^2\\\\ \\hat{\\beta}_2^R &\\le \\sqrt{(2.8)^2 + (6.5)^2 - (2.1)^2}\\\\ \\hat{\\beta}_2^R &\\le 6.76\\end{aligned}$$</p><p>Note that it is possible for an individual parameter to have a larger value under ridge regression than under least squares, even if the parameters in general will shrink in magnitude.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 60,
    "topic": "6.2",
    "modelCategory": "clustering",
    "difficulty": 3.0,
    "stem": "<p>Wulfric has a data set with 100 observations. He applies a $K$-means clustering method with Euclidean distance on the data set. He assigns each observation a cluster before the algorithm begins.</p><p>Candice uses a hierarchical clustering method with Euclidean distance and centroid linkage on the same data set. She cuts the dendrogram at a height of $h$, which results in $m$ clusters.</p><p>Determine which of the following statements is/are true.</p><ul><li>I. Candice's approach can result in unwanted inversions.</li><li>II. If $K = m$, both approaches result in the same cluster assignments.</li><li>III. The resulting cluster assignments for Wulfric's method will be the same regardless of the initial cluster assignment.</li></ul>",
    "options": {
      "A": "I only",
      "B": "II only",
      "C": "III only",
      "D": "I, II, and III",
      "E": "The correct answer is not given by (A), (B), (C), or (D)."
    },
    "answer": "A",
    "explanation": "<ul><li>I. <strong>True.</strong> Inversions can happen when centroid linkage is used.</li><li>II. <strong>False.</strong> Even if these two methods result in the same number of clusters, it is highly unlikely that they produce the same cluster assignments.</li><li>III. <strong>False.</strong> In $K$-means clustering, the results depend on the initial cluster assignment.</li></ul>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 61,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.0,
    "stem": "<p>You fit a regression model, $y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$, to 12 observations.</p><p>You determine that the symmetric 95% confidence interval for $\\beta_1$ is $(1.2, 3.8)$ and that $\\sum (x_i - \\bar{x})^2 = 0.826$.</p><p>Determine the estimated variance of the regression, $s^2$.</p>",
    "options": {
      "A": "0.1",
      "B": "0.2",
      "C": "0.3",
      "D": "0.4",
      "E": "0.5"
    },
    "answer": "C",
    "explanation": "<p>The 95th percentile (two-sided) of the $t$ distribution with 10 degrees of freedom is 2.228.</p><p>Using the given confidence interval, we can find the estimated variance of $\\beta_1$. The difference between the bounds is:</p><p>$$\\begin{aligned}2(2.228)\\,s_{\\hat{\\beta}_1} &= 2.6\\\\ s_{\\hat{\\beta}_1} &= 0.58348\\\\ s^2_{\\hat{\\beta}_1} &= 0.34045\\end{aligned}$$</p><p>The estimated variance of the regression, $s^2$, is:</p><p>$$\\begin{aligned}s^2_{\\hat{\\beta}_1} &= \\frac{s^2}{\\sum (x_i - \\bar{x})^2}\\\\ 0.34045 &= \\frac{s^2}{0.826}\\\\ s^2 &= 0.2812\\end{aligned}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 62,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.2,
    "stem": "<p>You are given the following information for a model fitted using ordinary least squares (OLS):</p>\n<table class=\"q-table\">\n  <tbody>\n    <tr><td>Response Variable</td><td>Rating</td></tr>\n    <tr><td>Response Distribution</td><td>Normal</td></tr>\n    <tr><td>Link</td><td>Identity</td></tr>\n    <tr><td>MSE</td><td>6.993</td></tr>\n  </tbody>\n</table>\n<table class=\"q-table\">\n  <thead><tr><th>Parameter</th><th>df</th><th>$\\hat{\\beta}$</th><th>s.e. $(\\hat{\\beta})$</th></tr></thead>\n  <tbody>\n    <tr><td>Intercept</td><td>1</td><td>14.37632</td><td>6.61999</td></tr>\n    <tr><td>Complaints</td><td>1</td><td>0.75461</td><td>0.09753</td></tr>\n  </tbody>\n</table>\n<table class=\"q-table\">\n  <thead><tr><th>Summary Statistic</th><th>Rating</th><th>Complaints</th></tr></thead>\n  <tbody>\n    <tr><td>N</td><td>30</td><td>30</td></tr>\n    <tr><td>Min</td><td>40</td><td>37</td></tr>\n    <tr><td>Max</td><td>85</td><td>90</td></tr>\n    <tr><td>Sum</td><td>1,939</td><td>1,998</td></tr>\n    <tr><td>Median</td><td>65.5</td><td>65.0</td></tr>\n    <tr><td>Sample Std. Dev.</td><td>12.1725619</td><td>13.3147572</td></tr>\n  </tbody>\n</table>\n<p>Calculate the upper bound of the 95% prediction interval for Rating, for an observation with a Complaints value of 50.</p>",
    "options": {
      "A": "Less than 50",
      "B": "At least 50, but less than 60",
      "C": "At least 60, but less than 70",
      "D": "At least 70, but less than 80",
      "E": "At least 80"
    },
    "answer": "B",
    "explanation": "<p>To find the upper bound of the prediction interval of the response variable, we need to find the expected value and variance of the response.</p>\n<p>The expected value of Rating with a Complaints value of 50 is $14.37632 + 0.75461(50) = 52.10682$.</p>\n<p>The variance of the response variable for a simple linear regression is:</p>\n<p>$$\\text{Var}(Y^*) = s^2\\left(1 + \\frac{1}{n} + \\frac{(x^* - \\bar{x})^2}{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}\\right)$$</p>\n<p>From the information given, $\\sqrt{\\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}{n-1}} = 13.3147572$ and $\\bar{x} = \\frac{1,998}{30} = 66.6$.</p>\n<p>Therefore, the variance is:</p>\n<p>$$\\text{Var}(Y^*) = 6.993\\left(1 + \\frac{1}{30} + \\frac{(50 - 66.6)^2}{13.3147572^2(29)}\\right) = 7.6009$$</p>\n<p>Therefore, the upper bound of the 95% prediction interval is:</p>\n<p>$$52.10682 + 2.048\\sqrt{7.6009} = \\mathbf{57.7531}$$</p>\n<p>Note that 2.048 is obtained from the $t$-distribution table with 28 degrees of freedom.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 63,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.0,
    "stem": "<p>You are given a time series with 10 observations:</p>\n<table class=\"q-table\">\n  <thead><tr><th>$t$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>\n  <tbody>\n    <tr><td>$y_t$</td><td>96</td><td>104</td><td>103</td><td>103</td><td>99</td><td>98</td><td>103</td><td>100</td><td>100</td><td>102</td></tr>\n  </tbody>\n</table>\n<p>An autoregressive model of order 1 is fitted to the time series.</p>\n<p>$$y_t = \\beta_0 + \\beta_1 y_{t-1} + \\epsilon_t, \\qquad t = 2, 3, \\ldots$$</p>\n<p>The estimates of $\\beta_0$ and $\\beta_1$ are 83.39 and 0.17, respectively.</p>\n<p>Calculate the mean square error.</p>",
    "options": {
      "A": "2.1",
      "B": "2.4",
      "C": "4.6",
      "D": "5.1",
      "E": "5.9"
    },
    "answer": "E",
    "explanation": "<p>Calculate the forecasted values and residuals for the model. Note that $\\hat{y}_t = b_0 + b_1 y_{t-1}$ and $e_t = y_t - \\hat{y}_t$ where $b_0 = 83.39$ and $b_1 = 0.17$.</p>\n<table class=\"q-table\">\n  <thead><tr><th>$t$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>\n  <tbody>\n    <tr><td>$y_t$</td><td>96</td><td>104</td><td>103</td><td>103</td><td>99</td><td>98</td><td>103</td><td>100</td><td>100</td><td>102</td></tr>\n    <tr><td>$\\hat{y}_t$</td><td>–</td><td>99.71</td><td>101.07</td><td>100.90</td><td>100.90</td><td>100.22</td><td>100.05</td><td>100.90</td><td>100.39</td><td>100.39</td></tr>\n    <tr><td>$e_t$</td><td>–</td><td>4.29</td><td>1.93</td><td>2.10</td><td>−1.90</td><td>−2.22</td><td>2.95</td><td>−0.90</td><td>−0.39</td><td>1.61</td></tr>\n  </tbody>\n</table>\n<p>The mean square error is:</p>\n<p>$$s^2 = \\frac{1}{10-3}\\sum_{t=2}^{10}(e_t - \\bar{e})^2 = \\frac{1}{10-3}(41.134) = 5.8763$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 64,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 3.4,
    "stem": "<p>You are fitting the linear regression model</p>\n<p>$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + e$$</p>\n<p>to a set of 10 data points. Three potential sets of coefficients and their corresponding residual sum of squares (RSS) are:</p>\n<ul>\n  <li>Model I: $\\hat{\\beta}_0 = 8.33$, $\\hat{\\beta}_1 = 1.80$, $\\hat{\\beta}_2 = 2.63$, $\\hat{\\beta}_3 = 3.15$, RSS = 82.10</li>\n  <li>Model II: $\\hat{\\beta}_0 = 10.03$, $\\hat{\\beta}_1 = 1.73$, $\\hat{\\beta}_2 = 2.51$, $\\hat{\\beta}_3 = 3.03$, RSS = 85.03</li>\n  <li>Model III: $\\hat{\\beta}_0 = 14.39$, $\\hat{\\beta}_1 = 1.55$, $\\hat{\\beta}_2 = 2.21$, $\\hat{\\beta}_3 = 2.71$, RSS = 100.91</li>\n</ul>\n<p>where:</p>\n<p>$$\\text{RSS} = \\sum_{i=1}^{10}\\left(y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_{1i} - \\hat{\\beta}_2 x_{2i} - \\hat{\\beta}_3 x_{3i}\\right)^2$$</p>\n<p>One of the potential models is the result of ridge regression with tuning parameter $\\lambda = 2$.</p>\n<p>Calculate the predicted value of $Y$ under that model when $X_1 = 9$, $X_2 = 8$, and $X_3 = 6$.</p>",
    "options": {
      "A": "Less than 62",
      "B": "At least 62, but less than 63",
      "C": "At least 63, but less than 64",
      "D": "At least 64, but less than 65",
      "E": "At least 65"
    },
    "answer": "C",
    "explanation": "<p>In ridge regression, we aim to minimize the quantity:</p>\n<p>$$\\text{RSS} + \\lambda\\left[\\hat{\\beta}_1^2 + \\hat{\\beta}_2^2 + \\hat{\\beta}_3^2\\right]$$</p>\n<p>For Model I, this quantity is:</p>\n<p>$$\\text{RSS} + \\lambda\\left[\\hat{\\beta}_1^2 + \\hat{\\beta}_2^2 + \\hat{\\beta}_3^2\\right] = 82.10 + 2\\left[1.80^2 + 2.63^2 + 3.15^2\\right] = 122.2588$$</p>\n<p>For Model II, this quantity is:</p>\n<p>$$\\text{RSS} + \\lambda\\left[\\hat{\\beta}_1^2 + \\hat{\\beta}_2^2 + \\hat{\\beta}_3^2\\right] = 85.03 + 2\\left[1.73^2 + 2.51^2 + 3.03^2\\right] = 121.9778$$</p>\n<p>For Model III, this quantity is:</p>\n<p>$$\\text{RSS} + \\lambda\\left[\\hat{\\beta}_1^2 + \\hat{\\beta}_2^2 + \\hat{\\beta}_3^2\\right] = 100.91 + 2\\left[1.55^2 + 2.21^2 + 2.71^2\\right] = 130.1714$$</p>\n<p>Thus, Model II is the result of ridge regression with $\\lambda = 2$. Then, the predicted value with this model is:</p>\n<p>$$10.03 + 1.73(9) + 2.51(8) + 3.03(6) = \\mathbf{63.86}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 65,
    "topic": "6.1",
    "modelCategory": "pca",
    "difficulty": 2.4,
    "stem": "<p>Consider the following statements:</p>\n<ol type=\"I\">\n  <li>Principal Component Analysis (PCA) provides low-dimensional linear surfaces that are closest to the observations.</li>\n  <li>The first principal component is the line in $p$-dimensional space that is closest to the observations.</li>\n  <li>PCA finds a low dimension representation of a dataset that contains as much variation as possible.</li>\n  <li>PCA serves as a tool for data visualization.</li>\n</ol>\n<p>Determine which of the statements are correct.</p>",
    "options": {
      "A": "Statements I, II, and III only",
      "B": "Statements I, II, and IV only",
      "C": "Statements I, III, and IV only",
      "D": "Statements II, III, and IV only",
      "E": "Statements I, II, III, and IV are all correct"
    },
    "answer": "E",
    "explanation": "<p>All four statements are correct. The first principal component is the line in $p$-dimensional space that is closest to the observations (it also maximizes the variance of the projected observations); more generally, PCA provides low-dimensional linear surfaces that are closest to the observations, it finds a low-dimensional representation of the data that contains as much variation as possible, and it is widely used as a tool for data visualization. Therefore, the answer is (E).</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 66,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 4.2,
    "stem": "<p>For a set of data with 40 observations, 2 predictors ($X_1$ and $X_2$), and one response ($Y$), the residual sum of squares has been calculated for several different estimates of a linear model with no intercept. Only integer values from 1 to 5 were considered for estimates of $\\beta_1$ and $\\beta_2$.</p>\n<p>The grid below shows the residual sum of squares for every combination of the parameter estimates, after standardization:</p>\n<table class=\"q-table\">\n  <thead>\n    <tr><th></th><th></th><th colspan=\"5\">$\\hat{\\beta}_2$</th></tr>\n    <tr><th></th><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>\n  </thead>\n  <tbody>\n    <tr><td rowspan=\"5\">$\\hat{\\beta}_1$</td><td>1</td><td>2,855.0</td><td>870.3</td><td>464.4</td><td>357.2</td><td>548.6</td></tr>\n    <tr><td>2</td><td>1,059.1</td><td>488.4</td><td>216.3</td><td>242.8</td><td>567.9</td></tr>\n    <tr><td>3</td><td>657.0</td><td>220.0</td><td>81.6</td><td>241.9</td><td>700.8</td></tr>\n    <tr><td>4</td><td>368.4</td><td>65.1</td><td>60.5</td><td>354.5</td><td>947.1</td></tr>\n    <tr><td>5</td><td>193.2</td><td>23.7</td><td>152.8</td><td>580.6</td><td>1,307.0</td></tr>\n  </tbody>\n</table>\n<p>Let:</p>\n<ul>\n  <li>$\\hat{\\beta}_1^L$ = Estimate of $\\beta_1$ using a lasso with budget parameter $s = 5$</li>\n  <li>$\\hat{\\beta}_2^L$ = Estimate of $\\beta_2$ using a lasso with budget parameter $s = 5$</li>\n</ul>\n<p>Calculate the ratio $\\hat{\\beta}_1^L / \\hat{\\beta}_2^L$.</p>",
    "options": {
      "A": "Less than 0.5",
      "B": "At least 0.5, but less than 1.0",
      "C": "At least 1.0, but less than 1.5",
      "D": "At least 1.5, but less than 2.0",
      "E": "At least 2.0"
    },
    "answer": "B",
    "explanation": "<p>We want to minimize the residual sum of squares with the constraint $\\hat{\\beta}_1 + \\hat{\\beta}_2 \\le 5$. Therefore, we can ignore the combination of $\\hat{\\beta}_1$ and $\\hat{\\beta}_2$ where the sum is more than 5.</p>\n<p>$\\hat{\\beta}_1 = 2$ and $\\hat{\\beta}_2 = 3$ is the combination with the lowest residual sum of squares where $\\hat{\\beta}_1 + \\hat{\\beta}_2 \\le 5$. Thus:</p>\n<p>$$\\frac{\\hat{\\beta}_1^L}{\\hat{\\beta}_2^L} = \\frac{2}{3} = \\mathbf{0.6667}$$</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 67,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 4.3,
    "stem": "<p>You are using ridge regression to fit the linear regression model</p>\n<p>$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\epsilon$$</p>\n<p>to the following set of 4 data points using tuning parameter $\\lambda$.</p>\n<table class=\"q-table\">\n  <thead><tr><th>Obs.</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>\n  <tbody>\n    <tr><td>$y_i$</td><td>18.2</td><td>26.7</td><td>8.6</td><td>9.8</td></tr>\n    <tr><td>$x_{1i}$</td><td>3</td><td>9</td><td>5</td><td>5</td></tr>\n    <tr><td>$x_{2i}$</td><td>9</td><td>6</td><td>2</td><td>3</td></tr>\n  </tbody>\n</table>\n<p>You have also calculated the estimated values $\\hat{\\beta}_0 = -3.11$, $\\hat{\\beta}_1 = 1.86$ and $\\hat{\\beta}_2 = 1.73$.</p>\n<p>Calculate the value of $\\lambda$ used in the ridge regression procedure.</p>",
    "options": {
      "A": "Less than 3",
      "B": "At least 3, but less than 5",
      "C": "At least 5, but less than 7",
      "D": "At least 7, but less than 9",
      "E": "At least 9"
    },
    "answer": "C",
    "explanation": "<p>In ridge regression, we aim to minimize the quantity:</p>\n<p>$$\\sum_{i=1}^{n}\\left(y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_{1i} - \\hat{\\beta}_2 x_{2i}\\right)^2 + \\lambda\\sum_{j=1,2}\\left(\\hat{\\beta}_j^2\\right)$$</p>\n<p>To find the estimated value of $\\hat{\\beta}_1$, we would minimize this expression by taking the derivative with respect to $\\hat{\\beta}_1$, setting it equal to 0, and solving for $\\hat{\\beta}_1$. Since we know the estimated value of $\\hat{\\beta}_1$, we can substitute this value and solve for the unknown value of $\\lambda$.</p>\n<p>$$\\frac{d}{d\\hat{\\beta}_1} = 2\\sum_{i=1}^{n}\\left(y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_{1i} - \\hat{\\beta}_2 x_{2i}\\right)(-x_{1i}) + 2\\lambda\\hat{\\beta}_1$$</p>\n<p>$$0 = 2\\sum_{i=1}^{n}\\left(y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_{1i} - \\hat{\\beta}_2 x_{2i}\\right)(-x_{1i}) + 2\\lambda\\hat{\\beta}_1$$</p>\n<p>$$0 = \\sum_{i=1}^{n}\\left(y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_{1i} - \\hat{\\beta}_2 x_{2i}\\right)(x_{1i}) - \\lambda\\hat{\\beta}_1$$</p>\n<p>$$0 = \\sum_{i=1}^{n}\\left(x_{1i}y_i - \\hat{\\beta}_0 x_{1i} - \\hat{\\beta}_1(x_{1i})^2 - \\hat{\\beta}_2 x_{1i}x_{2i}\\right) - \\lambda\\hat{\\beta}_1$$</p>\n<p>$$0 = \\sum_{i=1}^{n}x_{1i}y_i - \\hat{\\beta}_0\\sum_{i=1}^{n}x_{1i} - \\hat{\\beta}_1\\sum_{i=1}^{n}(x_{1i})^2 - \\hat{\\beta}_2\\sum_{i=1}^{n}x_{1i}x_{2i} - \\lambda\\hat{\\beta}_1$$</p>\n<p>We can then calculate the quantities:</p>\n<ul>\n  <li>$\\sum_{i=1}^{n}x_{1i}y_i = 386.9$</li>\n  <li>$\\sum_{i=1}^{n}x_{1i} = 22$</li>\n  <li>$\\sum_{i=1}^{n}x_{1i}^2 = 140$</li>\n  <li>$\\sum_{i=1}^{n}x_{1i}x_{2i} = 106$</li>\n</ul>\n<p>We can substitute these to obtain:</p>\n<p>$$0 = 386.9 + 3.11(22) - 1.86(140) - 1.73(106) - \\lambda(1.86)$$</p>\n<p>$$\\lambda = \\frac{11.54}{1.86} = \\mathbf{6.2043}$$</p>\n<p>We could have instead taken the derivative with respect to $\\hat{\\beta}_2$ and done analogous steps to yield the same resulting value of $\\lambda$.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 68,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 3.5,
    "stem": "<p>A study was commissioned on the effect of type of fertilizer and type of seed on crop yield. There are four types of fertilizers, and five types of seed included in the study.</p><p>Two separate Poisson GLMs with log link functions were fit to the dataset.</p><ol><li>Using type of fertilizer and type of seed without an interaction term, the log-likelihood of this GLM is $-283$.</li><li>Using type of fertilizer and type of seed, and all interaction terms between those two main effect variables, the log-likelihood of this GLM is $-272$.</li></ol><p>Let:</p><ul><li>$H_0$: The effect of type of fertilizer is independent of type of seed on crop yield.</li><li>$H_1$: The effect of type of fertilizer is not independent of type of seed on crop yield.</li></ul><p>Calculate the smallest significance level at which you reject $H_0$.</p>",
    "options": {
      "A": "Less than 0.5%",
      "B": "At least 0.5%, but less than 1.0%",
      "C": "At least 1.0%, but less than 2.5%",
      "D": "At least 2.5%, but less than 5.0%",
      "E": "At least 5.0%"
    },
    "answer": "D",
    "explanation": "<p>Given the information, we are testing the hypothesis using the log-likelihood ratio test.</p><p>The test statistic is $2(-272 - (-283)) = 22$. This statistic follows the chi-square distribution with $(5-1)(4-1) = 12$ degrees of freedom.</p><p>Looking at the chi-square table, 22 is between 21.03 (5.0%) and 23.34 (2.5%). Therefore, D is the correct answer.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 69,
    "topic": "2.1",
    "modelCategory": "linear_model",
    "difficulty": 2.5,
    "stem": "<p>You are fitting the linear regression model $Y_i = \\beta_0 + \\beta_1 X_i + \\varepsilon_i$.</p><p>You have determined:</p><ul><li>$\\sum_{i=1}^{10}(x_i - \\bar{x})^2 = 400$</li><li>$\\sum_{i=1}^{10}(y_i - \\bar{y})^2 = 425$</li><li>$\\sum_{i=1}^{10}(\\hat{y}_i - \\bar{y})^2 = 225$</li></ul><p>Calculate the $t$ statistic used for testing the hypothesis $H_0:\\ \\beta_1 = 0$.</p>",
    "options": {
      "A": "1.5",
      "B": "2.0",
      "C": "2.5",
      "D": "3.0",
      "E": "3.5"
    },
    "answer": "D",
    "explanation": "<p>The second bullet point is the total sum of squares. The third bullet point is the regression sum of squares.</p><p>Therefore, the $F$ statistic is:</p><p>$$F_{1,8} = \\frac{225/1}{(425-225)/8} = 9$$</p><p>Thus, the $t$ statistic is $\\sqrt{9} = 3$.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 70,
    "topic": "4.1",
    "modelCategory": "time_series",
    "difficulty": 3.0,
    "stem": "<p>Brett is given a series of observations from a longitudinal data set. He is interested in knowing whether the observations are realizations of a stationary model or a non-stationary model. If it turns out to be a non-stationary model, then he is interested in whether it is a random walk model.</p><p>Which of the following observations and corresponding conclusions is inaccurate?</p>",
    "options": {
      "A": "If the series is a white noise process, then the series is stationary.",
      "B": "If the series is a random walk model, then the differenced series is stationary.",
      "C": "If the series has a linear trend in time, then the series is likely non-stationary.",
      "D": "If the sample mean and sample variance of successive samples are relatively stable, then the series is likely stationary.",
      "E": "If the sample variance of the series is less than the sample variance of the differenced series, then the series is likely a random walk model."
    },
    "answer": "E",
    "explanation": "<p>A. <strong>True.</strong> A white noise process is stationary.</p><p>B. <strong>True.</strong> Differencing a random walk model results in a white noise process, which is stationary.</p><p>C. <strong>True.</strong> If the series has a linear trend in time, the sample mean of successive samples is not relatively stable; thus, the series is non-stationary.</p><p>D. <strong>True.</strong> A stationary time series has constant mean as well as constant variance.</p><p>E. <strong>False.</strong> If the series is a random walk, the sample variance of the series is greater than the sample variance of the differenced series.</p>",
    "sourceLabel": "CA SRM"
  },
  {
    "id": 71,
    "topic": "3.1",
    "modelCategory": "glm",
    "difficulty": 4.0,
    "stem": "<p>A set of $n$ observations, $y_1, y_2, \\dots, y_n$, are assumed to be exponentially distributed,</p><p>$$f(y_i) = \\frac{e^{-y_i/\\theta_i}}{\\theta_i}, \\quad i = 1, 2, \\dots, n$$</p><p>A GLM is fit to the data with the following model specification:</p><p>$$\\ln(\\theta_i) = \\beta_0 + \\beta_1 x_{1i} + \\beta_2 x_{2i} + \\beta_3 x_{2i}^2 + \\beta_4 x_{3i}$$</p><p>The vector of observed responses, $Y$, and the design matrix, $X$, are given for the first four observations as well as the vector of all estimated parameters, $\\hat{\\beta}$:</p><p>$$Y = \\begin{pmatrix} 14.8 \\\\ 137.6 \\\\ 0.4 \\\\ 38.3 \\end{pmatrix}, \\quad X = \\begin{pmatrix} 1 & 1 & 2.7 & 7.29 & 1 \\\\ 1 & 0 & 0.6 & 0.36 & 1 \\\\ 1 & 1 & 2.9 & 8.41 & 1 \\\\ 1 & 1 & 3.0 & 9.00 & 0 \\end{pmatrix}, \\quad \\hat{\\beta} = \\begin{pmatrix} 2.99 \\\\ -0.27 \\\\ -0.67 \\\\ 0.16 \\\\ 0.91 \\end{pmatrix}$$</p><p>The first four rows and columns of the hat matrix, $H$, are:</p><p>$$H = \\begin{pmatrix} 0.039 & -0.008 & 0.038 & 0.014 \\\\ -0.008 & 0.091 & -0.008 & -0.023 \\\\ 0.038 & -0.008 & 0.039 & 0.017 \\\\ 0.014 & -0.023 & 0.017 & 0.039 \\end{pmatrix}$$</p><p>Calculate the standardized residual for the second observation, $r_2$.</p>",
    "options": {
      "A": "Less than 1",
      "B": "At least 1, but less than 2",
      "C": "At least 2, but less than 3",
      "D": "At least 3, but less than 4",
      "E": "At least 4"
    },
    "answer": "D",
    "explanation": "<p>The standardized residual for the second observation, $r_2$, is the residual divided by $s\\sqrt{1 - h_{22}}$.</p><p>We know that $y_2 = 137.6$ and $h_{22} = 0.091$. The predicted value of the second observation is:</p><p>$$\\ln \\theta_2 = 2.99 - 0.27(0) - 0.67(0.6) + 0.16(0.36) + 0.91(1)$$</p><p>$$\\ln \\theta_2 = 3.5556$$</p><p>$$\\hat{y}_2 = e^{3.5556}$$</p><p>$$\\hat{y}_2 = 35.0088$$</p><p>Since $y_2$ is exponentially distributed, the standard deviation of $y_2$ is $\\hat{y}_2$.</p><p>$$E(y_i) = \\hat{y}_i \\Rightarrow \\operatorname{Var}(y_i) = \\hat{y}_i^2 \\Rightarrow \\sqrt{\\operatorname{Var}(y_i)} = \\hat{y}_i$$</p><p>Therefore, the standardized residual is:</p><p>$$r_2 = \\frac{137.6 - 35.0088}{35.0088\\sqrt{1 - 0.091}} = 3.0736$$</p>",
    "sourceLabel": "CA SRM"
  }
];
