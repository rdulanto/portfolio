---
title: Credit risk and collections priority
question: With the same collections team, who should we call first?
summary: Whoever carries the highest expected loss, not whoever is most overdue. Calling 10% of the portfolio, ranking by default probability times debt covers 61% of the money at risk, versus 45% with the usual rule.
tags: [Credit risk, Collections, Machine Learning]
date: 2026-12-12
kpi: "61% vs. 45%"
kpiText: "of money at risk covered by calling 10% of clients"
lang: en
slug: credit-risk-collections
ref: riesgo-credito
image: /img/riesgo-credito-dashboard-en.png
thumb: /img/riesgo-credito-thumb.webp
repo: https://github.com/rdulanto/riesgo-credito-cobranza
pipeline:
  - { k: Data, t: UCI (CC BY 4.0), d: "30,000 credit card clients, 6 months of payment history" }
  - { k: Quality, t: Documented cleaning, d: "Out-of-dictionary codes and past-only features" }
  - { k: Model, t: Rule vs. logistic vs. LightGBM, d: "No sex, age or marital status; calibration and bias" }
  - { k: Decision, t: Cost-based cutoff and call queue, d: "Expected loss at 5%, 10% and 20% capacity" }
stack: [Python, pandas, scikit-learn, LightGBM, matplotlib]
---

## The business question

A collections team cannot call everyone. Every morning it decides who to contact with the people it has, and the usual practice is to start with the most overdue. The question is whether a risk model changes that decision and how much the change is worth. **Short answer:** yes. With the same capacity, ranking by expected loss (default probability times debt) covers 61% of the money at risk, versus 45% when calling the most overdue first.

## Step by step

### 1. Data and source

*Default of Credit Card Clients* from the UCI repository (CC BY 4.0 license): 30,000 credit card clients in Taiwan in 2005, with their credit line, six months of payment status, bills and payments, and whether they defaulted the following month. The default rate is 22.1%. It is public and old data: it shows the method, not the calibration of a current portfolio.

### 2. Cleaning and quality

- No duplicate IDs.
- 345 education records and 54 marital status records carry codes that are not in the data dictionary. They are grouped as "other", and this is documented.
- Every derived feature uses only months before the one being predicted: months overdue, maximum delay, credit line usage and payment over debt.

### 3. Method

- **Split:** 60% training, 20% validation and 20% test, stratified. The test set (6,000 clients) is not touched until the end.
- **Three alternatives:** the business rule "late this month", a logistic regression and LightGBM with simple tuning on validation.
- **Protected attributes left out:** the model does not use sex, age or marital status. Adding them raises AUC by only 0.0008, so there is no reason to use them.
- **Cost-based cutoff:** the threshold that minimizes cost on validation, assuming that missing a default costs 3, 5 or 10 times more than an unnecessary preventive action.
- **Call queue:** with capacity to call 5%, 10% or 20% of clients, four orders are compared: most overdue, largest debt, highest probability and highest expected loss.

### 4. Validation

- **Discrimination** on test: AUC and KS.
- **Calibration:** average probability versus actual default by decile.
- **Bias:** with the cost-5 cutoff, flagged clients, captured defaults and false alarms are compared by sex and by age.

## Results

| Question | Answer |
| --- | --- |
| Does the model rank better than the rule? | Yes. AUC of 0.78 with LightGBM, 0.74 with logistic regression and 0.68 with the "late this month" rule. |
| How much does it save versus the rule? | If a missed default costs 5 times more, the cost of errors falls 14%. If it costs 10 times more, it falls 42%. |
| Who should be called first? | At 10% capacity, expected loss covers 61% of the money at risk, versus 48% by largest debt, 45% by most overdue and 43% by highest probability. |
| Are the probabilities believable? | Yes. In the riskiest decile the model says 71% and actual default is 70%. In the safest, 3.6% and 3.7%. |
| Does it treat men and women differently? | Barely. It captures 75% of defaults in both groups; false alarms are 39% and 37%. |
| And by age? | It captures between 73% and 78% of defaults in every age band. The 50-plus group has somewhat more false alarms (42%). |

A finding I did not expect: ranking by default probability alone covers **less** money than the usual rule (43% versus 45%). The model is right about who will not pay, but many of those clients owe little. What changes the decision is combining probability with debt.

## Model card

| Field | Detail |
| --- | --- |
| Intended use | Rank the daily preventive collections queue and choose who to contact with limited capacity. |
| Out of scope | Approving or rejecting credit, setting rates or limits, or any individual decision without human review. |
| Data | UCI Default of Credit Card Clients, 30,000 clients, Taiwan, 2005. |
| Features | Credit line, education, 6 months of payment status, bills and payments, plus 4 derived. No sex, age or marital status. |
| Test metrics | AUC 0.78, KS 0.42, Brier 0.135. |
| Bias review | By sex and by age: similar capture and false alarms. Watch the 50-plus group. |
| Suggested monitoring | Monthly AUC and calibration by decile, stability of delay features and effective contact rate. |

## Limits

- The data is from 2005 and another country: the method transfers, the numbers do not.
- "Money at risk" uses the last bill as a proxy for debt; there is no real balance or observed recovery.
- Whether a call changes the outcome is unknown. Measuring the real effect of collections needs an experiment with a control group.
- The cost of errors (3, 5 or 10 times) is an assumption; in a real portfolio it is estimated from recovery data.

## How to reproduce it

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python src/descargar.py     # downloads the UCI data
python src/analisis.py      # metrics, cost cutoff, bias and collections
python src/figuras.py en    # summary image
```
