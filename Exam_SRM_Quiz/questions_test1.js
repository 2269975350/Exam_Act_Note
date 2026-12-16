// Exam SRM - Practice Exam 1 (测试1.pdf)
// 35 Multiple-Choice Questions with Difficulty, Topic, Verified Answers & Explanations

window.PRACTICE_EXAM_1 = [
  {
    id: 1,
    topic: "2.1",
    difficulty: 3.1,
    stem: `
      <p>You are given:</p>
      <table class="q-table">
        <thead><tr><th>$x$</th><th>$y$</th></tr></thead>
        <tbody>
          <tr><td>6.8</td><td>0.8</td></tr>
          <tr><td>7.0</td><td>1.2</td></tr>
          <tr><td>7.1</td><td>0.9</td></tr>
          <tr><td>7.2</td><td>0.9</td></tr>
          <tr><td>7.4</td><td>1.5</td></tr>
        </tbody>
      </table>
      <p>Calculate $R^2$ for the regression of $y$ on $x$.</p>
    `,
    options: { A: "0.3", B: "0.4", C: "0.5", D: "0.6", E: "0.7" },
    answer: "C",
    explanation: "$\\bar{x}=7.1,\\;\\bar{y}=1.06$. $\\sum(x_i-\\bar{x})^2=0.20,\\;\\sum(y_i-\\bar{y})^2=0.332,\\;\\sum(x_i-\\bar{x})(y_i-\\bar{y})=0.18$. Therefore $R^2 = \\frac{0.18^2}{0.20 \\times 0.332} = 0.4880 \\approx 0.5$."
  },
  {
    id: 2,
    topic: "2.7",
    difficulty: 4.9,
    stem: `
      <p>A linear regression model is fitted to a dataset. The coefficients are estimated by minimizing</p>
      <p>$$\\sum_{i=1}^{n}\\left(y_i - \\beta_0 - \\sum_{j=1}^{p} \\beta_j x_{i,j}\\right)^2 + \\lambda \\sum_{j=1}^{p} |\\beta_j|$$</p>
      <p>Determine which of the following scenarios will likely occur as $\\lambda$ increases from $0$.</p>
    `,
    options: {
      A: "The training residual sum of squares will steadily decrease.",
      B: "The test residual sum of squares will remain constant.",
      C: "The variance will increase initially, and then finally decrease, following an inverted U shape.",
      D: "The squared bias will steadily increase.",
      E: "The irreducible error will decrease initially, and then finally increase, following a U shape."
    },
    answer: "D",
    explanation: "This is Lasso regression. As $\\lambda$ increases from 0, model flexibility decreases: training RSS increases, variance decreases, and squared bias steadily increases."
  },
  {
    id: 3,
    topic: "1.1",
    difficulty: 0.0,
    stem: `
      <p>You are given the following three statistical learning tools:</p>
      <ol type="I">
        <li>Cluster Analysis</li>
        <li>Logistic Regression</li>
        <li>Ridge Regression</li>
      </ol>
      <p>Determine which of the above are examples of supervised learning.</p>
    `,
    options: {
      A: "None are examples of supervised learning",
      B: "I and II only",
      C: "I and III only",
      D: "II and III only",
      E: "The answer is not given by (A), (B), (C), or (D)"
    },
    answer: "D",
    explanation: "Logistic Regression and Ridge Regression both use a response variable $Y$ (supervised learning). Cluster Analysis has no response variable (unsupervised learning)."
  },
  {
    id: 4,
    topic: "4.1",
    difficulty: 2.9,
    stem: `
      <p>Brett is given a series of observations from a longitudinal data set. He is interested in knowing whether the observations are realizations of a stationary model or a non-stationary model. If it turns out to be a non-stationary model, then he is interested in whether it is a random walk model.</p>
      <p>Which of the following observations and corresponding conclusions is inaccurate?</p>
    `,
    options: {
      A: "If the series is a white noise process, then the series is stationary.",
      B: "If the series is a random walk model, then the differenced series is stationary.",
      C: "If the series has a linear trend in time, then the series is likely non-stationary.",
      D: "If the sample mean and sample variance of successive samples are relatively stable, then the series is likely stationary.",
      E: "If the sample variance of the series is less than the sample variance of the differenced series, then the series is likely a random walk model."
    },
    answer: "E",
    explanation: "For a random walk, the variance grows with time ($\\text{Var}(y_t) = t\\sigma^2$), so the sample variance of the original series is typically much larger—not less—than the variance of the differenced series."
  },
  {
    id: 5,
    topic: "4.2",
    difficulty: 2.5,
    stem: `
      <p>You are given the following information on a time series, $x_t$, that is stationary in the mean and the variance:</p>
      <table class="q-table">
        <thead><tr><th>$t$</th><th>$x_t$</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>39</td></tr>
          <tr><td>2</td><td>35</td></tr>
          <tr><td>3</td><td>16</td></tr>
          <tr><td>4</td><td>18</td></tr>
          <tr><td>5</td><td>7</td></tr>
          <tr><td>6</td><td>22</td></tr>
        </tbody>
      </table>
      <p>Calculate the lag 3 sample autocorrelation function.</p>
    `,
    options: {
      A: "Less than -0.4",
      B: "At least -0.4, but less than -0.3",
      C: "At least -0.3, but less than -0.2",
      D: "At least -0.2, but less than -0.1",
      E: "At least -0.1"
    },
    answer: "B",
    explanation: "$\\bar{x} = 22.8333$. $\\sum_{t=1}^{6}(x_t-\\bar{x})^2 = 758.8333$. $\\sum_{t=1}^{3}(x_t-\\bar{x})(x_{t+3}-\\bar{x}) = -275.25$. Thus $r_3 = -275.25 / 758.8333 = -0.3627$."
  },
  {
    id: 6,
    topic: "3.3",
    difficulty: 2.5,
    stem: `
      <p>A Poisson regression model with log link is used to examine the number of male horseshoe crabs that are residing near a given female horseshoe crab.</p>
      <p>Two quantitative variables and one qualitative variable are used in the model:</p>
      <ul>
        <li>W - The width of the shell of the female crab in centimeters (cm)</li>
        <li>Wt - The weight of the female crab in kilograms (kg)</li>
        <li>C - The color of the female crab (coded with 1, 2, 3, or 4)</li>
      </ul>
      <p>The parameter estimates for the model are:</p>
      <table class="q-table">
        <thead><tr><th></th><th>$\\hat{\\beta}$</th><th>Standard Error</th></tr></thead>
        <tbody>
          <tr><td>Intercept</td><td>-0.6327</td><td>0.9299</td></tr>
          <tr><td>W</td><td>0.0307</td><td>0.0474</td></tr>
          <tr><td>Wt</td><td>0.4522</td><td>0.1603</td></tr>
          <tr><td>C2</td><td>-0.2045</td><td>0.1537</td></tr>
          <tr><td>C3</td><td>-0.4422</td><td>0.1761</td></tr>
          <tr><td>C4</td><td>-0.4424</td><td>0.2090</td></tr>
        </tbody>
      </table>
      <p>Predict the number of male horseshoe crabs residing near a female crab with a weight of 3 kg, a shell width of 25 cm, and color 3.</p>
    `,
    options: { A: "1", B: "2", C: "3", D: "5", E: "7" },
    answer: "C",
    explanation: "$\\eta = -0.6327 + 0.0307(25) + 0.4522(3) - 0.4422 = 1.0492$. $\\hat{\\mu} = e^{1.0492} = 2.855 \\approx 3$."
  },
  {
    id: 7,
    topic: "6.2",
    difficulty: 1.8,
    stem: `
      <p>You are given:</p>
      <ul>
        <li>Sally has a data set with the following five distinct pairs of observations:
          $$x_1 = (2, 5),\\quad x_2 = (8, 6),\\quad x_3 = (1, 0),\\quad x_4 = (7, 3),\\quad x_5 = (9, 4)$$
        </li>
        <li>A hierarchical clustering algorithm with Euclidean distance is used.</li>
        <li>The intercluster dissimilarity between $\\{x_1, x_2\\}$ and $\\{x_5\\}$ is 4.65.</li>
      </ul>
      <p>Calculate the intercluster dissimilarity between $\\{x_1, x_4\\}$ and $\\{x_3\\}$ using the same linkage.</p>
    `,
    options: { A: "4.0", B: "5.1", C: "5.4", D: "5.9", E: "6.7" },
    answer: "D",
    explanation: "$d(x_1,x_5)=\\sqrt{50}=7.071$, $d(x_2,x_5)=\\sqrt{5}=2.236$; average $= 4.654$, so average linkage is used. For $\\{x_1,x_4\\}$ and $\\{x_3\\}$: $d(x_1,x_3)=\\sqrt{26}=5.099$, $d(x_4,x_3)=\\sqrt{45}=6.708$, average $= 5.904 \\approx 5.9$."
  },
  {
    id: 8,
    topic: "5.1",
    difficulty: 4.8,
    stem: `
      <p>Robinson is given a data set with 100 observations, one predictor, $X$, and one response, $Y$.</p>
      <p>He constructs the following five regression trees to predict $Y$ using $X$. Each regression tree has either two or three resulting regions. The sum of squares, sum, and number of observations for each region are tabulated below.</p>
      <table class="q-table">
        <thead>
          <tr><th rowspan="2">Model</th><th colspan="3">$R_1$</th><th colspan="3">$R_2$</th><th colspan="3">$R_3$</th></tr>
          <tr><th>$\\sum y_i^2$</th><th>$\\sum y_i$</th><th>$n$</th><th>$\\sum y_i^2$</th><th>$\\sum y_i$</th><th>$n$</th><th>$\\sum y_i^2$</th><th>$\\sum y_i$</th><th>$n$</th></tr>
        </thead>
        <tbody>
          <tr><td>I</td><td>24,327</td><td>881</td><td>54</td><td>90,848</td><td>1,766</td><td>46</td><td></td><td></td><td></td></tr>
          <tr><td>II</td><td>4,026</td><td>256</td><td>27</td><td>95,337</td><td>2,093</td><td>65</td><td>15,812</td><td>298</td><td>8</td></tr>
          <tr><td>III</td><td>745</td><td>75</td><td>14</td><td>58,952</td><td>1,628</td><td>65</td><td>55,478</td><td>944</td><td>21</td></tr>
          <tr><td>IV</td><td>9,227</td><td>495</td><td>43</td><td>105,948</td><td>2,152</td><td>57</td><td></td><td></td><td></td></tr>
          <tr><td>V</td><td>8,912</td><td>462</td><td>39</td><td>31,799</td><td>861</td><td>30</td><td>74,464</td><td>1,324</td><td>31</td></tr>
        </tbody>
      </table>
      <p>Determine the model with the best split.</p>
    `,
    options: { A: "Model I", B: "Model II", C: "Model III", D: "Model IV", E: "Model V" },
    answer: "D",
    explanation: "Using $\\text{RSS} = \\sum_k \\left(\\sum y_i^2 - \\frac{(\\sum y_i)^2}{n_k}\\right)$: Model I = 33,002.6, II = 34,252.6, III = 31,563.0, IV = 28,229.3, V = 28,443.8. Model IV has the smallest RSS."
  },
  {
    id: 9,
    topic: "5.3",
    difficulty: 2.4,
    stem: `
      <p>Determine which of the following statements about random forests is/are true?</p>
      <ol type="I">
        <li>If the number of predictors used at each split is equal to the total number of available predictors, the result is the same as using bagging.</li>
        <li>When building a specific tree, the same subset of predictor variables is used at each split.</li>
        <li>Random forests are an improvement over bagging because the trees are decorrelated.</li>
      </ol>
    `,
    options: {
      A: "None",
      B: "I and II only",
      C: "I and III only",
      D: "II and III only",
      E: "The correct answer is not given by (A), (B), (C), or (D)."
    },
    answer: "C",
    explanation: "I is true ($m = p$ is bagging). II is false because a fresh random sample of $m$ predictors is drawn at every split. III is true (decorrelating trees reduces variance)."
  },
  {
    id: 10,
    topic: "6.1",
    difficulty: 1.4,
    stem: `
      <p>Consider the following statements:</p>
      <ol type="I">
        <li>The proportion of variance explained by an additional principal component never decreases as more principal components are added.</li>
        <li>The cumulative proportion of variance explained never decreases as more principal components are added.</li>
        <li>Using all possible principal components provides the best understanding of the data.</li>
        <li>A scree plot provides a method for determining the number of principal components to use.</li>
      </ol>
      <p>Determine which of the statements are correct.</p>
    `,
    options: {
      A: "Statements I and II only",
      B: "Statements I and III only",
      C: "Statements I and IV only",
      D: "Statements II and III only",
      E: "Statements II and IV only"
    },
    answer: "E",
    explanation: "Each subsequent PC explains less (or equal) variance, so I is false. Cumulative PVE never decreases (II is true). Using all PCs defeats dimension reduction (III is false). Scree plots help choose the number of PCs (IV is true)."
  },
  {
    id: 11,
    topic: "5.3",
    difficulty: 3.2,
    stem: `
      <p>Eliza has a data set with fifteen observations, which are shown below. It has one predictor variable, $X$ (integer), and one response variable, $Y$ (real).</p>
      <table class="q-table">
        <tbody>
          <tr><th>$X$</th><td>1</td><td>2</td><td>3</td><td>4</td><td>7</td><td>11</td><td>18</td><td>29</td><td>47</td><td>76</td><td>123</td><td>199</td><td>322</td><td>521</td><td>843</td></tr>
          <tr><th>$Y$</th><td>9.5</td><td>10.0</td><td>10.5</td><td>11.0</td><td>12.5</td><td>14.5</td><td>18.0</td><td>23.5</td><td>32.5</td><td>47.0</td><td>70.5</td><td>108.5</td><td>170.0</td><td>269.5</td><td>430.5</td></tr>
        </tbody>
      </table>
      <p>She fits a regression tree to the data set using recursive binary splitting. The regions $\\{X \\mid X < 99.5\\}$ and $\\{X \\mid X \\ge 99.5\\}$ are selected.</p>
      <p>Angelica, on the other hand, applies bagging to the regression trees. She uses three bootstrapped data sets. The following table lists the $X$ values and the resulting region for each bootstrapped data set.</p>
      <table class="q-table">
        <thead><tr><th>$X$</th><th>Regions</th></tr></thead>
        <tbody>
          <tr><td>1, 3, 4, 4, 4, 4, 4, 7, 7, 29, 47, 76, 123, 123, 322</td><td>$\\{X \\mid X < 38.0\\}$ and $\\{X \\mid X \\ge 38.0\\}$</td></tr>
          <tr><td>1, 1, 1, 2, 2, 3, 3, 29, 29, 199, 199, 322, 521, 843, 843</td><td>$\\{X \\mid X < 114.0\\}$ and $\\{X \\mid X \\ge 114.0\\}$</td></tr>
          <tr><td>3, 3, 3, 3, 11, 11, 18, 29, 47, 76, 76, 76, 843, 843, 843</td><td>$\\{X \\mid X < 61.5\\}$ and $\\{X \\mid X \\ge 61.5\\}$</td></tr>
        </tbody>
      </table>
      <p>Let $a$ be the predicted value of the observation $X = 101$ under Eliza's model.<br/>
      Let $b$ be the predicted value of the observation $X = 101$ under Angelica's model.</p>
      <p>Calculate the absolute difference between $a$ and $b$, $|a - b|$.</p>
    `,
    options: { A: "80", B: "100", C: "120", D: "140", E: "160" },
    answer: "B",
    explanation: "Under Eliza's tree, $X=101 \\ge 99.5$, so $a = \\text{mean}(70.5, 108.5, 170, 269.5, 430.5) = 209.8$. Under Angelica's 3 bootstrap trees, predictions for $X=101$ are $72.1$, $13.39$, and $244.33$, giving $b = 109.94$. $|a - b| = 99.86 \\approx 100$."
  },
  {
    id: 12,
    topic: "2.5",
    difficulty: 5.0,
    stem: `
      <p>You are given:</p>
      <ul>
        <li>A linear model, $Y = \\beta_0 + \\beta_1 X + \\epsilon$, is fitted to a data set.</li>
        <li>The data set has 250 observations.</li>
        <li>$\\sum_{i=1}^{250} x_i = 87,391$</li>
        <li>$\\sum_{i=1}^{250} x_i^2 = 36,268,085$</li>
      </ul>
      <p>Calculate the leverage statistic for an observation with $X = 1,500$.</p>
    `,
    options: { A: "0.004", B: "0.055", C: "0.167", D: "0.235", E: "0.485" },
    answer: "D",
    explanation: "$\\bar{x} = 87391/250 = 349.564$, $S_{xx} = 36268085 - 87391^2/250 = 5,719,338.1$. $h = \\frac{1}{250} + \\frac{(1500 - 349.564)^2}{5,719,338.1} = 0.2354 \\approx 0.235$."
  },
  {
    id: 13,
    topic: "2.7",
    difficulty: 2.0,
    stem: `
      <p>You are using ridge regression to fit the linear regression model</p>
      <p>$$Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3 + \\varepsilon$$</p>
      <p>to a set of 10 data points, using several values of the tuning parameter $\\lambda$. Results from this procedure are given in the table below:</p>
      <table class="q-table">
        <thead><tr><th>$\\hat{\\beta}_0$</th><th>$\\hat{\\beta}_1$</th><th>$\\hat{\\beta}_2$</th><th>$\\hat{\\beta}_3$</th><th>$\\lambda$</th><th>Cross-Validation Error</th></tr></thead>
        <tbody>
          <tr><td>23.86</td><td>0.16</td><td>0.47</td><td>0.09</td><td>8</td><td>21.28</td></tr>
          <tr><td>23.39</td><td>0.42</td><td>1.09</td><td>0.22</td><td>6</td><td>21.15</td></tr>
          <tr><td>22.26</td><td>0.62</td><td>2.34</td><td>0.51</td><td>4</td><td>21.60</td></tr>
          <tr><td>20.43</td><td>0.75</td><td>4.30</td><td>1.14</td><td>3</td><td>22.37</td></tr>
          <tr><td>18.34</td><td>1.16</td><td>6.41</td><td>2.43</td><td>1</td><td>23.71</td></tr>
        </tbody>
      </table>
      <p>Calculate the predicted value of $Y$ for an observation with $X_1 = 8,\\; X_2 = 4,$ and $X_3 = 10$ using the model chosen by the procedure.</p>
    `,
    options: {
      A: "Less than 30",
      B: "At least 30, but less than 40",
      C: "At least 40, but less than 50",
      D: "At least 50, but less than 60",
      E: "At least 60"
    },
    answer: "B",
    explanation: "Lowest CV error is $21.15$ at $\\lambda = 6$. $\\hat{Y} = 23.39 + 0.42(8) + 1.09(4) + 0.22(10) = 33.31$."
  },
  {
    id: 14,
    topic: "2.1",
    difficulty: 1.6,
    stem: `
      <p>The following table shows an independent variable, $x$, a dependent variable, $y$, and a least squares linear regression estimate fit to the data, $\\hat{y}$:</p>
      <p>$$Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$$</p>
      <table class="q-table">
        <thead><tr><th>$x$</th><th>$y$</th><th>$\\hat{y}$</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>10</td><td>9.6</td></tr>
          <tr><td>2</td><td>12</td><td>11.3</td></tr>
          <tr><td>3</td><td>11</td><td>13.0</td></tr>
          <tr><td>4</td><td>15</td><td>14.7</td></tr>
          <tr><td>5</td><td>17</td><td>16.4</td></tr>
        </tbody>
      </table>
      <p>Using the information from the table, calculate the coefficient of determination, $R^2$, of the regression line.</p>
    `,
    options: {
      A: "Less than 0.75",
      B: "At least 0.75, but less than 0.80",
      C: "At least 0.80, but less than 0.85",
      D: "At least 0.85, but less than 0.90",
      E: "At least 0.90"
    },
    answer: "D",
    explanation: "$\\bar{y}=13$, $\\text{SST} = \\sum(y_i-13)^2 = 34$, $\\text{SSE} = \\sum(y_i-\\hat{y}_i)^2 = 5.10$. $R^2 = 1 - 5.10/34 = 0.85$."
  },
  {
    id: 15,
    topic: "4.3",
    difficulty: 1.2,
    stem: `
      <p>You are given the following monthly milk production for two years:</p>
      <table class="q-table">
        <thead><tr><th>Month</th><th>2017</th><th>2018</th></tr></thead>
        <tbody>
          <tr><td>Jan</td><td>713</td><td>734</td></tr>
          <tr><td>Feb</td><td>667</td><td>690</td></tr>
          <tr><td>Mar</td><td>762</td><td>785</td></tr>
          <tr><td>Apr</td><td>784</td><td>805</td></tr>
          <tr><td>May</td><td>837</td><td>871</td></tr>
          <tr><td>Jun</td><td>817</td><td>845</td></tr>
          <tr><td>Jul</td><td>767</td><td>801</td></tr>
          <tr><td>Aug</td><td>722</td><td>764</td></tr>
          <tr><td>Sep</td><td>681</td><td>725</td></tr>
          <tr><td>Oct</td><td>687</td><td>723</td></tr>
          <tr><td>Nov</td><td>660</td><td>690</td></tr>
          <tr><td>Dec</td><td>698</td><td>734</td></tr>
        </tbody>
      </table>
      <p>A simple moving average with length $k = 12$ is used to smooth the data.<br/>
      Let $\\hat{s}_t$ be the moving average estimate at time $t$.</p>
      <p>Calculate the average of $\\hat{s}_{\\text{April 2018}}$ and $\\hat{s}_{\\text{May 2018}}$.</p>
    `,
    options: { A: "739", B: "742", C: "744", D: "746", E: "749" },
    answer: "B",
    explanation: "$\\hat{s}_{\\text{Apr 2018}} = \\frac{1}{12}\\sum_{\\text{May 17}}^{\\text{Apr 18}} y_t = 740.25$. $\\hat{s}_{\\text{May 2018}} = \\frac{1}{12}\\sum_{\\text{Jun 17}}^{\\text{May 18}} y_t = 743.083$. Average $= 741.67 \\approx 742$."
  },
  {
    id: 16,
    topic: "2.6",
    difficulty: 4.5,
    stem: `
      <p>You are given the following statements about different resampling methods:</p>
      <ol type="I">
        <li>Leave-one-out cross-validation (LOOCV) is a special case of $k$-fold cross-validation.</li>
        <li>$k$-fold cross-validation has higher variance than LOOCV when $k < n$.</li>
        <li>LOOCV tends to overestimate the test error rate in comparison to the validation set approach.</li>
      </ol>
      <p>Determine which of the above statements are correct.</p>
    `,
    options: {
      A: "I only",
      B: "II only",
      C: "III only",
      D: "I, II and III",
      E: "The correct answer isn't given by (A), (B), (C), or (D)."
    },
    answer: "A",
    explanation: "I is true ($k=n$). II is false (LOOCV has higher variance because the $n$ training sets are highly correlated). III is false (the validation set approach tends to overestimate test error since it trains on only half the data)."
  },
  {
    id: 17,
    topic: "1.1",
    difficulty: 3.7,
    stem: `
      <p>You are given the following statements on the bias-variance tradeoff:</p>
      <ol type="I">
        <li>Bias refers to the error arising from the method's sensitivity towards the training data set.</li>
        <li>Variance refers to the error arising from the assumptions made in the statistical learning tool.</li>
        <li>The variance of a statistical learning method increases as the method's flexibility increases.</li>
      </ol>
      <p>Determine which of the statements is/are true.</p>
    `,
    options: {
      A: "I only",
      B: "II only",
      C: "III only",
      D: "I, II, and III",
      E: "The answer is not given by (A), (B), (C), or (D)."
    },
    answer: "C",
    explanation: "I and II swap the definitions of bias and variance. III is true: more flexible models have higher variance."
  },
  {
    id: 18,
    topic: "1.1",
    difficulty: 0.9,
    stem: `
      <p>Which of the following is an unsupervised learning technique?</p>
      <ol type="I">
        <li>$K$-means clustering</li>
        <li>$K$-nearest neighbors</li>
        <li>$k$-fold cross-validation</li>
      </ol>
    `,
    options: {
      A: "I only",
      B: "II only",
      C: "III only",
      D: "I, II, and III",
      E: "The correct answer is not given by (A), (B), (C), or (D)."
    },
    answer: "A",
    explanation: "$K$-means clustering is unsupervised. KNN is supervised, and $k$-fold CV is a resampling/model-assessment method."
  },
  {
    id: 19,
    topic: "1.1",
    difficulty: 2.2,
    stem: `
      <p>You are given the following statements:</p>
      <ol type="I">
        <li>Unsupervised learning is used to draw inferences from datasets without a specified response variable.</li>
        <li>The interpretability and flexibility of a statistical learning model are typically inversely related.</li>
        <li>Logistic regression is an example of a parametric method, while classification tree is an example of a non-parametric method.</li>
      </ol>
      <p>Determine which of the statements is/are true.</p>
    `,
    options: {
      A: "I and II only",
      B: "I and III only",
      C: "II and III only",
      D: "I, II, and III",
      E: "The answer is not given by (A), (B), (C), or (D)."
    },
    answer: "D",
    explanation: "All three statements are standard ISLR principles and are true."
  },
  {
    id: 20,
    topic: "3.2",
    difficulty: 3.7,
    stem: `
      <p>Determine which of the following statements is NOT true about the linear probability, logistic, and probit regression models for binary dependent variables.</p>
    `,
    options: {
      A: "The three major drawbacks of the linear probability model are poor fitted values, heteroscedasticity, and meaningless residual analysis.",
      B: "The logistic and probit regression models aim to circumvent the drawbacks of linear probability models.",
      C: "The logit function is given by $\\pi(z) = \\dfrac{e^z}{1+e^z}$.",
      D: "The probit function is given by $\\pi(z) = \\Phi(z)$ where $\\Phi$ is the standard normal distribution function.",
      E: "The logit and probit functions are substantially different."
    },
    answer: "E",
    explanation: "The logit and probit link functions produce very similar S-shaped curves (not substantially different), so E is false."
  },
  {
    id: 21,
    topic: "2.4",
    difficulty: 3.5,
    stem: `
      <p>Trish runs a regression on a data set of $n$ observations. She then calculates a 95% confidence interval $(t, u)$ on $y$ for a given set of predictors. She also calculates a 95% prediction interval $(v, w)$ on $y$ for the same set of predictors.</p>
      <p>Determine which of the following must be true.</p>
      <ol type="I">
        <li>$\\lim_{n\\to\\infty}(u - t) = 0$</li>
        <li>$\\lim_{n\\to\\infty}(w - v) = 0$</li>
        <li>$w - v > u - t$</li>
      </ol>
    `,
    options: {
      A: "None",
      B: "I and II only",
      C: "I and III only",
      D: "II and III only",
      E: "The correct answer is not given by (A), (B), (C), or (D)."
    },
    answer: "C",
    explanation: "The CI width shrinks to 0 as $n\\to\\infty$ (I is true), while the PI retains irreducible error $\\sigma$ (II is false). A prediction interval is always wider than the corresponding confidence interval (III is true)."
  },
  {
    id: 22,
    topic: "6.1",
    difficulty: 1.8,
    stem: `
      <p>Sally is a pricing actuary in Auto City Insurance Company. She performs a principal component analysis on a data set of potential policyholders with the following variables:</p>
      <ul>
        <li>$X_1$: Number of major and minor violations in the last year</li>
        <li>$X_2$: Credit score</li>
        <li>$X_3$: Number of years with previous insurance company</li>
      </ul>
      <p>All these variables are centered, so they have means of 0.</p>
      <p>You are given the results of the principal component analysis:</p>
      <ul>
        <li>The first principal component loading for $X_1$ is -0.250.</li>
        <li>The first principal component loading for $X_2$ is 0.600.</li>
        <li>The first principal component loading for $X_3$ is negative.</li>
      </ul>
      <p>Calculate the first principal component score for an observation with $X_1 = -0.03,\\; X_2 = 0.38,$ and $X_3 = 1.92$.</p>
    `,
    options: { A: "-1.22", B: "-0.76", C: "0.58", D: "1.24", E: "1.69" },
    answer: "A",
    explanation: "Unit vector condition: $(-0.25)^2 + 0.6^2 + \\phi_3^2 = 1 \\implies \\phi_3 = -\\sqrt{0.5775} = -0.7599$. Score $= -0.25(-0.03) + 0.6(0.38) - 0.7599(1.92) = -1.2236 \\approx -1.22$."
  },
  {
    id: 23,
    topic: "3.1",
    difficulty: 4.0,
    stem: `
      <p>Three generalized linear models were built to predict expected sepal length of irises. Information for the three models is provided below:</p>
      <div style="display:flex; gap:14px; flex-wrap:wrap;">
        <table class="q-table">
          <thead><tr><th colspan="3">Model I (Normal / Identity)</th></tr><tr><th>Parameter</th><th>Estimate</th><th>p-value</th></tr></thead>
          <tbody>
            <tr><td>(Intercept)</td><td>1.856</td><td>9.85E-12</td></tr>
            <tr><td>Sepal.Width</td><td>0.6508</td><td>&lt; 2e-16</td></tr>
            <tr><td>Petal.Length</td><td>0.7091</td><td>&lt; 2e-16</td></tr>
            <tr><td>Petal.Width</td><td>-0.5565</td><td>2.41E-05</td></tr>
            <tr><td>Deviance / AIC</td><td>14.445</td><td><strong>84.643</strong></td></tr>
          </tbody>
        </table>
        <table class="q-table">
          <thead><tr><th colspan="3">Model II (Inv. Gaussian / Inv-sq)</th></tr><tr><th>Parameter</th><th>Estimate</th><th>p-value</th></tr></thead>
          <tbody>
            <tr><td>(Intercept)</td><td>0.0639</td><td>&lt; 2e-16</td></tr>
            <tr><td>Sepal.Width</td><td>-0.0047</td><td>6.80E-11</td></tr>
            <tr><td>Petal.Length</td><td>-0.006</td><td>&lt; 2e-16</td></tr>
            <tr><td>Petal.Width</td><td>0.0033</td><td>4.33E-03</td></tr>
            <tr><td>Deviance / AIC</td><td>0.080</td><td><strong>95.898</strong></td></tr>
          </tbody>
        </table>
        <table class="q-table">
          <thead><tr><th colspan="3">Model III (Gamma / Inverse)</th></tr><tr><th>Parameter</th><th>Estimate</th><th>p-value</th></tr></thead>
          <tbody>
            <tr><td>(Intercept)</td><td>0.2795</td><td>&lt; 2e-16</td></tr>
            <tr><td>Sepal.Width</td><td>-0.0161</td><td>5.96E-14</td></tr>
            <tr><td>Petal.Length</td><td>-0.0189</td><td>&lt; 2e-16</td></tr>
            <tr><td>Petal.Width</td><td>0.0123</td><td>4.01E-04</td></tr>
            <tr><td>Deviance / AIC</td><td>0.426</td><td><strong>82.629</strong></td></tr>
          </tbody>
        </table>
      </div>
      <p>You use AIC to select the best of the three models.<br/>
      Calculate the predicted expected sepal length for a petal width of 2.5, a petal length of 6.9, and a sepal width of 4.4.</p>
    `,
    options: {
      A: "Less than 6.5",
      B: "At least 6.5, but less than 7.5",
      C: "At least 7.5, but less than 8.5",
      D: "At least 8.5, but less than 9.5",
      E: "At least 9.5"
    },
    answer: "D",
    explanation: "Model III has the lowest AIC (82.629). $\\eta = 0.2795 - 0.0161(4.4) - 0.0189(6.9) + 0.0123(2.5) = 0.109$. With inverse link, $\\hat{\\mu} = 1/0.109 = 9.174$."
  },
  {
    id: 24,
    topic: "3.1",
    difficulty: 4.2,
    stem: `
      <p>The probability function of a distribution that belongs to the linear exponential family is given as</p>
      <p>$$f(y) = \\frac{\\Gamma(y+r)}{y!\\Gamma(r)} p^r (1-p)^y, \\qquad y \\ge 0$$</p>
      <p>where $r$ is fixed and $p$ is a parameter. Determine the $S(y, \\phi)$ component of the distribution.</p>
    `,
    options: {
      A: "$\\dfrac{\\Gamma(y+r)}{y!\\Gamma(r)}$",
      B: "$\\dfrac{\\ln \\Gamma(y+r)}{\\ln y!\\, \\ln \\Gamma(r)}$",
      C: "$\\ln \\Gamma(y+r) + \\ln y! + \\ln \\Gamma(r)$",
      D: "$\\ln \\Gamma(y+r) - \\ln y! - \\ln \\Gamma(r)$",
      E: "The correct answer is not given by (A), (B), (C), or (D)."
    },
    answer: "D",
    explanation: "Taking the log: $\\ln f(y) = [y\\ln(1-p) + r\\ln p] + [\\ln\\Gamma(y+r) - \\ln y! - \\ln\\Gamma(r)]$. The term not involving $p$ is $S(y, \\phi)$."
  },
  {
    id: 25,
    topic: "4.2",
    difficulty: 0.7,
    stem: `
      <p>A stationary autoregressive model of order one can be written as</p>
      <p>$$y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t, \\qquad t = 1, 2, \\dots$$</p>
      <p>Determine which of the following statements about this model is false.</p>
    `,
    options: {
      A: "The parameter $\\beta_0$ must not equal 1.",
      B: "The absolute value of the parameter $\\beta_1$ must be less than 1.",
      C: "If the parameter $\\beta_1 = 0$, then the model reduces to a white noise process.",
      D: "If the parameter $\\beta_1 = 1$, then the model is a random walk.",
      E: "Only the immediate past value, $y_{t-1}$, is used as a predictor for $y_t$."
    },
    answer: "A",
    explanation: "Stationarity of an AR(1) process requires $|\\beta_1| < 1$; there is no restriction on $\\beta_0$ (it can equal 1)."
  },
  {
    id: 26,
    topic: "6.1",
    difficulty: 4.1,
    stem: `
      <p>You are performing a principal component analysis on a data set with two continuous variables, $X_1$ and $X_2$. A scatter plot of the two variables is shown below:</p>
      <div class="q-diagram">
        <svg width="280" height="200" viewBox="0 0 280 200">
          <rect x="40" y="10" width="220" height="155" fill="none" stroke="#334155" stroke-width="1.2"/>
          <text x="150" y="192" text-anchor="middle" font-size="11" fill="#334155">X₁ (0 to 25)</text>
          <text x="14" y="90" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 14 90)">X₂ (0 to 40)</text>
          <!-- Sample cloud positively correlated -->
          <g fill="none" stroke="#334155" stroke-width="1.1">
            <circle cx="88" cy="118" r="2.2"/><circle cx="95" cy="110" r="2.2"/><circle cx="102" cy="122" r="2.2"/>
            <circle cx="110" cy="128" r="2.2"/><circle cx="118" cy="95" r="2.2"/><circle cx="122" cy="108" r="2.2"/>
            <circle cx="128" cy="114" r="2.2"/><circle cx="135" cy="84" r="2.2"/><circle cx="140" cy="102" r="2.2"/>
            <circle cx="145" cy="109" r="2.2"/><circle cx="152" cy="88" r="2.2"/><circle cx="160" cy="70" r="2.2"/>
            <circle cx="164" cy="96" r="2.2"/><circle cx="172" cy="78" r="2.2"/><circle cx="178" cy="92" r="2.2"/>
            <circle cx="185" cy="82" r="2.2"/><circle cx="195" cy="74" r="2.2"/><circle cx="204" cy="94" r="2.2"/>
            <circle cx="212" cy="68" r="2.2"/><circle cx="218" cy="75" r="2.2"/>
          </g>
        </svg>
      </div>
      <p>Which graph best represents the first principal component line?</p>
    `,
    options: {
      A: "Line with positive slope passing directly through the center of the data cloud",
      B: "Vertical line at $X_1 \\approx 12.5$",
      C: "Horizontal line at $X_2 \\approx 18$",
      D: "Steep line from $(0,0)$ to $(25,40)$ passing above/below most points",
      E: "Line with negative slope running perpendicular to the data cloud"
    },
    answer: "A",
    explanation: "The first principal component maximizes variance along the main axis of the positively correlated cloud, passing through the sample mean $(\\bar{X}_1, \\bar{X}_2)$ with positive slope."
  },
  {
    id: 27,
    topic: "5.2",
    difficulty: 2.7,
    stem: `
      <p>You are given the following classification decision tree and data set:</p>
      <div style="display:flex; gap:24px; flex-wrap:wrap; align-items:center;">
        <div class="q-diagram">
          <svg width="210" height="125" viewBox="0 0 210 125">
            <text x="58" y="18" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">X₁ &lt; 21</text>
            <line x1="25" y1="26" x2="105" y2="26" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="25" y1="26" x2="25" y2="95" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="105" y1="26" x2="105" y2="52" stroke="#0f172a" stroke-width="1.5"/>
            <text x="25" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">T</text>
            <text x="105" y="66" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">X₂ = Y</text>
            <line x1="72" y1="74" x2="145" y2="74" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="72" y1="74" x2="72" y2="95" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="145" y1="74" x2="145" y2="95" stroke="#0f172a" stroke-width="1.5"/>
            <text x="72" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">T</text>
            <text x="145" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">F</text>
          </svg>
        </div>
        <table class="q-table">
          <thead><tr><th>$i$</th><th>$X_1$</th><th>$X_2$</th><th>$Y$</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>12</td><td>Y</td><td>T</td></tr>
            <tr><td>2</td><td>23</td><td>N</td><td>F</td></tr>
            <tr><td>3</td><td>4</td><td>Y</td><td>F</td></tr>
            <tr><td>4</td><td>32</td><td>Y</td><td>F</td></tr>
            <tr><td>5</td><td>22</td><td>N</td><td>T</td></tr>
            <tr><td>6</td><td>30</td><td>Y</td><td>T</td></tr>
            <tr><td>7</td><td>18</td><td>N</td><td>T</td></tr>
          </tbody>
        </table>
      </div>
      <p>Determine the relationship between the classification error rate, the total Gini index, and the total cross-entropy.</p>
    `,
    options: {
      A: "cross-entropy > Gini index > classification error rate",
      B: "cross-entropy > Gini index = classification error rate",
      C: "classification error rate > Gini index > cross-entropy",
      D: "Gini index > cross-entropy > classification error rate"
    },
    answer: "A",
    explanation: "In Leaf 1 ($p = 2/3, 1/3$), cross-entropy $= 0.637 >$ Gini $= 0.444 >$ error $= 0.333$. In Leaves 2 & 3 ($p = 0.5, 0.5$), cross-entropy $= 0.693 >$ Gini $= 0.5 =$ error $= 0.5$. Thus overall: cross-entropy > Gini index > classification error rate."
  },
  {
    id: 28,
    topic: "2.5",
    difficulty: 3.0,
    stem: `
      <p>You are given the following information related to the following linear model: $y \\sim x_1 + x_2 + x_3$</p>
      <ul>
        <li>$x_1 \\sim x_2 + x_3$: Regression SS = 3.73 (df=2), Error SS = 3.04 (df=503)</li>
        <li>$x_2 \\sim x_1 + x_3$: Regression SS = 24.74 (df=2), Error SS = 226.34 (df=503)</li>
        <li>$x_3 \\sim x_1 + x_2$: Regression SS = 214,258 (df=2), Error SS = 85,883 (df=503)</li>
      </ul>
      <p>Calculate the variance inflation factor (VIF) for the variable which exhibits the greatest collinearity in the original model.</p>
    `,
    options: {
      A: "Less than 1.0",
      B: "At least 1.0, but less than 2.0",
      C: "At least 2.0, but less than 3.0",
      D: "At least 3.0, but less than 4.0",
      E: "At least 4.0"
    },
    answer: "D",
    explanation: "$\\text{VIF}_j = \\frac{\\text{TSS}_j}{\\text{SSE}_j}$. $\\text{VIF}_1 = 6.77/3.04 = 2.23$, $\\text{VIF}_2 = 251.08/226.34 = 1.11$, $\\text{VIF}_3 = (214258+85883)/85883 = 3.495$."
  },
  {
    id: 29,
    topic: "4.1",
    difficulty: 3.8,
    stem: `
      <p>Determine which of the following indicates that a nonstationary time series can be represented as a random walk.</p>
      <ol type="I">
        <li>A control chart of the series detects a linear trend in time and increasing variability.</li>
        <li>The differenced series follows a white noise model.</li>
        <li>The standard deviation of the original series is greater than the standard deviation of the differenced series.</li>
      </ol>
    `,
    options: {
      A: "I only",
      B: "II only",
      C: "III only",
      D: "I, II, and III",
      E: "The correct answer is not given by (A), (B), (C), or (D)."
    },
    answer: "B",
    explanation: "By definition, a random walk $y_t = y_{t-1} + \\varepsilon_t$ has a white-noise first difference $y_t - y_{t-1} = \\varepsilon_t$ (II is true). A random walk does not necessarily exhibit a deterministic linear trend (I is false), and III alone does not characterize a random walk."
  },
  {
    id: 30,
    topic: "5.3",
    difficulty: 1.3,
    stem: `
      <p>Determine which statement regarding using a generalized linear model (GLM) or a random forest is true.</p>
      <div class="q-diagram">
        <svg width="280" height="175" viewBox="0 0 280 175">
          <rect x="40" y="12" width="220" height="130" fill="none" stroke="#334155" stroke-width="1.2"/>
          <text x="150" y="164" text-anchor="middle" font-size="11" fill="#334155">x (-4 to 4)</text>
          <text x="16" y="78" text-anchor="middle" font-size="11" fill="#334155" transform="rotate(-90 16 78)">y (0 to 30)</text>
          <!-- Inverted parabola points -->
          <g fill="none" stroke="#334155" stroke-width="1.1">
            <circle cx="52" cy="128" r="2"/><circle cx="62" cy="112" r="2"/><circle cx="72" cy="96" r="2"/>
            <circle cx="84" cy="82" r="2"/><circle cx="96" cy="64" r="2"/><circle cx="108" cy="52" r="2"/>
            <circle cx="122" cy="40" r="2"/><circle cx="136" cy="34" r="2"/><circle cx="150" cy="30" r="2"/>
            <circle cx="164" cy="34" r="2"/><circle cx="178" cy="40" r="2"/><circle cx="192" cy="52" r="2"/>
            <circle cx="204" cy="64" r="2"/><circle cx="216" cy="82" r="2"/><circle cx="228" cy="96" r="2"/>
            <circle cx="238" cy="112" r="2"/><circle cx="248" cy="128" r="2"/>
            <circle cx="68" cy="105" r="2"/><circle cx="115" cy="46" r="2"/><circle cx="156" cy="38" r="2"/><circle cx="185" cy="48" r="2"/>
          </g>
        </svg>
      </div>
    `,
    options: {
      A: "A random forest is appropriate because the dataset contains only quantitative variables.",
      B: "A random forest is appropriate because the data does not follow a straight line.",
      C: "A GLM is not appropriate because the variance of $y$ given $x$ is not constant.",
      D: "A random forest is appropriate because there is a clear relationship between $y$ and $x$.",
      E: "A GLM is appropriate because it can accommodate polynomial relationships."
    },
    answer: "E",
    explanation: "The scatter plot shows a clear quadratic (polynomial) relationship $y \\approx c - x^2$ with roughly constant variance, which a GLM can easily model by including $x^2$."
  },
  {
    id: 31,
    topic: "5.2",
    difficulty: 5.3,
    stem: `
      <p>Naomi is given a data set with $n$ observations. The data set has two classes where the first class has $n_1$ observations and the second class has $n_2$ observations.</p>
      <p>Let $p_i = \\dfrac{n_i}{n}$ be the proportion of observations in the $i^{\\text{th}}$ class.</p>
      <p>Determine which of the following statements is/are true.</p>
      <ol type="I">
        <li>If $p_1 = p_2$, the Gini index is equal to the classification error rate.</li>
        <li>The cross-entropy is always greater than or equal to the Gini index regardless of the value of $p_1$.</li>
        <li>The cross-entropy is always greater than or equal to the classification error rate regardless of the value of $p_2$.</li>
      </ol>
    `,
    options: {
      A: "I and II only",
      B: "I and III only",
      C: "II and III only",
      D: "I, II, and III",
      E: "The correct answer is not given by (A), (B), (C), or (D)."
    },
    answer: "D",
    explanation: "For $p_1=p_2=0.5$, Gini $= 2(0.5)(0.5) = 0.5$ and error $= 1 - 0.5 = 0.5$. Moreover, $-p\\ln p - (1-p)\\ln(1-p) \\ge 2p(1-p) \\ge \\min(p,1-p)$ for all $p \\in [0,1]$."
  },
  {
    id: 32,
    topic: "3.3",
    difficulty: 4.2,
    stem: `
      <p>Which of the following is/are true for a Poisson regression?</p>
      <ol type="I">
        <li>A square root link is as appropriate as a log link.</li>
        <li>If the model is adequate, the deviance is a realization from a chi-square distribution.</li>
        <li>A large Pearson chi-square statistic indicates that overdispersion is likely more severe.</li>
      </ol>
    `,
    options: {
      A: "None",
      B: "I and II only",
      C: "I and III only",
      D: "II and III only",
      E: "The correct answer is not given by (A), (B), (C), or (D)."
    },
    answer: "D",
    explanation: "The log link is canonical and guarantees $\\mu > 0$ (unlike square root), so I is false. II and III are standard properties of Poisson GLMs."
  },
  {
    id: 33,
    topic: "5.1",
    difficulty: 4.3,
    stem: `
      <p>You are given the following unpruned decision tree:</p>
      <div style="display:flex; gap:24px; flex-wrap:wrap; align-items:center;">
        <div class="q-diagram">
          <svg width="250" height="145" viewBox="0 0 250 145">
            <!-- Root split -->
            <line x1="65" y1="22" x2="170" y2="22" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="65" y1="22" x2="65" y2="48" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="170" y1="22" x2="170" y2="48" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Node S -->
            <text x="53" y="45" font-size="11" font-weight="700">S</text>
            <line x1="35" y1="48" x2="95" y2="48" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="35" y1="48" x2="35" y2="75" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="95" y1="48" x2="95" y2="75" stroke="#0f172a" stroke-width="1.5"/>
            <text x="35" y="90" text-anchor="middle" font-size="11">U</text>
            <text x="35" y="106" text-anchor="middle" font-size="11" font-weight="700">82</text>
            <text x="95" y="90" text-anchor="middle" font-size="11">V</text>
            <text x="95" y="106" text-anchor="middle" font-size="11" font-weight="700">81</text>
            <!-- Node T -->
            <text x="178" y="45" font-size="11" font-weight="700">T</text>
            <line x1="138" y1="48" x2="205" y2="48" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="138" y1="48" x2="138" y2="75" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="205" y1="48" x2="205" y2="78" stroke="#0f172a" stroke-width="1.5"/>
            <text x="138" y="90" text-anchor="middle" font-size="11">W</text>
            <text x="138" y="106" text-anchor="middle" font-size="11" font-weight="700">11</text>
            <!-- Node X -->
            <text x="213" y="75" font-size="11" font-weight="700">X</text>
            <line x1="180" y1="78" x2="230" y2="78" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="180" y1="78" x2="180" y2="108" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="230" y1="78" x2="230" y2="108" stroke="#0f172a" stroke-width="1.5"/>
            <text x="180" y="122" text-anchor="middle" font-size="11">Y</text>
            <text x="180" y="138" text-anchor="middle" font-size="11" font-weight="700">20</text>
            <text x="230" y="122" text-anchor="middle" font-size="11">Z</text>
            <text x="230" y="138" text-anchor="middle" font-size="11" font-weight="700">58</text>
          </svg>
        </div>
        <table class="q-table">
          <thead><tr><th>Node</th><th>RSS</th></tr></thead>
          <tbody>
            <tr><td>S</td><td>251</td></tr>
            <tr><td>T</td><td>209</td></tr>
            <tr><td>X</td><td>86</td></tr>
          </tbody>
        </table>
      </div>
      <p>The RSS for the null model is 486. You use the cost complexity pruning algorithm with $\\alpha = 9$ to evaluate:</p>
      <ol type="I">
        <li>No nodes pruned</li>
        <li>Prune node S only</li>
        <li>Prune node T only</li>
        <li>Prune node X only</li>
        <li>Prune both nodes S and X</li>
      </ol>
      <p>Determine which pruning strategy is selected.</p>
    `,
    options: { A: "I", B: "II", C: "III", D: "IV", E: "V" },
    answer: "D",
    explanation: "Minimize $\\text{RSS} + \\alpha|T|$ with $\\alpha=9$: I: $252+45=297$; II: $340+36=376$; III: $372+27=399$; IV: $260+36=296$; V: $348+27=375$. Strategy IV has the lowest cost (296)."
  },
  {
    id: 34,
    topic: "2.2",
    difficulty: 1.1,
    stem: `
      <p>An ordinary least squares regression model is fit with the following model form: $E[Y_i] = \\beta_0 + \\beta_1 X_i$.</p>
      <p>After fitting the model, the following plot with the original data (points) and three sets of 95% intervals are provided:</p>
      <div class="q-diagram">
        <svg width="310" height="190" viewBox="0 0 310 190">
          <rect x="35" y="12" width="260" height="150" fill="none" stroke="#0f172a" stroke-width="1.3"/>
          <text x="165" y="180" text-anchor="middle" font-size="11">X</text>
          <text x="16" y="88" text-anchor="middle" font-size="11" transform="rotate(-90 16 88)">Y</text>
          <!-- Interval 1 (dashed, widest = PI) -->
          <line x1="35" y1="108" x2="295" y2="18" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="6,4"/>
          <line x1="35" y1="148" x2="295" y2="58" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="6,4"/>
          <!-- Interval 2 (dotted, narrowest = CI) -->
          <path d="M 35 120 Q 165 85 295 30" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="2,3"/>
          <path d="M 35 138 Q 165 95 295 48" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="2,3"/>
          <!-- Interval 3 (solid, parallel) -->
          <line x1="35" y1="102" x2="295" y2="16" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="35" y1="154" x2="295" y2="68" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Legend -->
          <rect x="205" y="114" width="84" height="42" fill="#fff" stroke="#334155" stroke-width="0.9"/>
          <line x1="212" y1="125" x2="232" y2="125" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="5,3"/>
          <text x="237" y="128" font-size="9">Interval 1</text>
          <line x1="212" y1="136" x2="232" y2="136" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="2,2"/>
          <text x="237" y="139" font-size="9">Interval 2</text>
          <line x1="212" y1="147" x2="232" y2="147" stroke="#0f172a" stroke-width="1.4"/>
          <text x="237" y="150" font-size="9">Interval 3</text>
        </svg>
      </div>
      <p>Let 'CI' be the 95% confidence interval for $E[Y_i]$, and let 'PI' be the 95% prediction interval for $Y_i$.<br/>
      Determine which one of the following best describes the intervals shown above.</p>
    `,
    options: {
      A: "Interval 1 = CI, Interval 2 = PI",
      B: "Interval 1 = PI, Interval 2 = CI",
      C: "Interval 1 = CI, Interval 3 = PI",
      D: "Interval 2 = PI, Interval 3 = CI",
      E: "Interval 1 = PI, Interval 3 = CI"
    },
    answer: "B",
    explanation: "The 95% prediction interval (PI) is wider and captures ~95% of data points (Interval 1), whereas the 95% confidence interval (CI) for $E[Y_i]$ is narrowest near $\\bar{X}$ (Interval 2)."
  },
  {
    id: 35,
    topic: "5.1",
    difficulty: 3.6,
    stem: `
      <p>Jameson is given a data set with 100 observations, one predictor, $X$, and one response, $Y$.</p>
      <p>He constructs the following five regression trees to predict $Y$ using $X$. Each regression tree has two resulting regions. The sum of squares, sum, and number of observations for each region are tabulated below.</p>
      <table class="q-table">
        <thead>
          <tr><th rowspan="2">Model</th><th colspan="3">$R_1$</th><th colspan="3">$R_2$</th></tr>
          <tr><th>$\\sum y_i^2$</th><th>$\\sum y_i$</th><th>$n$</th><th>$\\sum y_i^2$</th><th>$\\sum y_i$</th><th>$n$</th></tr>
        </thead>
        <tbody>
          <tr><td>I</td><td>324</td><td>46</td><td>12</td><td>114,851</td><td>2,601</td><td>88</td></tr>
          <tr><td>II</td><td>4,026</td><td>256</td><td>27</td><td>111,149</td><td>2,391</td><td>73</td></tr>
          <tr><td>III</td><td>22,118</td><td>834</td><td>53</td><td>93,057</td><td>1,813</td><td>47</td></tr>
          <tr><td>IV</td><td>38,186</td><td>1,230</td><td>65</td><td>76,989</td><td>1,417</td><td>35</td></tr>
          <tr><td>V</td><td>44,097</td><td>1,397</td><td>71</td><td>71,078</td><td>1,250</td><td>29</td></tr>
        </tbody>
      </table>
      <p>Determine the model with the best split.</p>
    `,
    options: { A: "Model I", B: "Model II", C: "Model III", D: "Model IV", E: "Model V" },
    answer: "C",
    explanation: "Computing $\\text{RSS} = \\sum y_i^2 - \\frac{(\\sum y_i)^2}{n}$ across both regions: Model I = 38,121.4, II = 34,434.3, III = 32,115.8, IV = 34,531.4, V = 33,808.2. Model III has the smallest RSS."
  }
];
