---
title: Recommender system for an online store
question: Which new product should I offer each customer so they buy again?
summary: I tested three ways to recommend on two years of real sales. Matrix factorization got 45 out of 100 customers to buy at least one product they had never bought. Recommending best sellers reached 30.
tags: [Recommender systems, Machine learning, Statistics]
date: 2026-12-07
kpi: "30% → 45%"
kpiText: "of customers who bought a recommended product: best sellers vs. the model"
lang: en
slug: retail-recommender
ref: recomendador
repo: https://github.com/rdulanto/recomendador-retail
dashboard: recomendador
thumb: /img/recomendador-thumb.webp
pipeline:
  - { k: Data, t: Online Retail II (UCI), d: "1.07 million invoice lines, 2009-2011" }
  - { k: Quality, t: Cleaning and statistics, d: "Documented rules, IQR and ANOVA" }
  - { k: Model, t: Popularity, item-item and ALS, d: "78 hyperparameter combinations" }
  - { k: Product, t: Static dashboard, d: "Per-customer recommendations on this page" }
stack: [Python, pandas, SciPy, statsmodels, implicit, NumPy, pytest, Astro]
---

## The business question

A store with existing customers earns more by selling them one more product than by finding new customers. The hard part is choosing what to offer: if you recommend what everyone buys, the customer already knows it. I wanted to see how much a model that learns from each customer's purchases beats that simple rule.

## Step by step

### 1. Ingestion

I used Online Retail II, from the University of California, Irvine repository (CC BY 4.0). It holds the real invoices of a UK online store that sells gifts, often to wholesalers, from December 2009 to December 2011. `src/ingest.py` downloads it from the official source and checks that all 1,067,371 rows arrive.

### 2. Cleaning

Every rule is logged with how many rows it removes, so it can be defended:

- 243,007 lines have no customer ID. With no customer there is no one to recommend to, so they go.
- 18,744 are cancelled invoices (they start with C).
- 2,917 are not products: postage, bank fees and accounting adjustments.
- 26,055 are exact duplicates.

That leaves 776,577 lines, 5,852 customers and 4,619 products.

### 3. Exploratory analysis

November is the sales peak in both years, as expected for a gift store. 84% of sales come from the UK.

### 4. Statistics: outliers and ANOVA

With the 1.5 × IQR rule, any order above £947 is an outlier. They are 7.8% of orders but 39.5% of sales. I kept them: they are real wholesale purchases, and dropping them would have hidden the best customers.

Then I wanted to know whether order value changes by country. ANOVA on log order value gives p < 0.001, but country explains only 2% of the variation. With 36 thousand orders, any small difference comes out significant. The useful question is how much the difference matters, and here it matters little.

### 5. Models

- **Recent popularity:** what most customers bought in the last 90 days. The baseline to beat.
- **Item-item collaborative filtering:** "people who bought this also bought that".
- **Matrix factorization (ALS):** learns each customer's hidden preferences from the whole history.

### 6. Validation and hyperparameter tuning

I trained only on purchases up to August 2011 and evaluated on September to December, which no model saw. I only counted hits on products the customer bought for the first time, because recommending what they already buy adds nothing.

I picked hyperparameters on a different window, June to August, so as not to tune on the test: 6 neighbor values for item-item and 72 combinations of factors, regularization, alpha and iterations for ALS.

## Results

| Model | Hit@10 | NDCG@10 |
| --- | --- | --- |
| Recent popularity | 30.5% | 0.053 |
| Item-item collaborative filtering | 41.0% | 0.084 |
| Matrix factorization (ALS) | 44.7% | 0.089 |

ALS got 45 out of 100 customers to buy at least one new product from the top 10. Recommending best sellers reached 30. Item-item came very close and even won on validation. So I would not drop it: it is simpler to explain and recommends a larger share of the catalog (36% vs. 20%).

## What I would do differently with company data

- Measure impact with a real A/B test, not only historical data.
- Drop out-of-stock products and add margin, to recommend what is worth selling and not only what is likely.
- Handle new customers separately, since they have no history. For them, popularity is still the best option.
