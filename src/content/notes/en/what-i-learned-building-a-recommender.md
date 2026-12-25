---
title: "What I learned building a recommender system"
summary: "I built a recommender with two years of sales from an online store. The model worked better than recommending best sellers. But I learned more from cleaning the data and deciding how to measure a hit, and that is what I share here."
date: 2026-12-07
lang: en
slug: what-i-learned-building-a-recommender
ref: recomendador-aprendizajes
tags: [Recommender systems, Machine learning, Statistics]
category: investigacion
---

I recently finished a [recommender system](/en/projects/retail-recommender/) on public data: two years of invoices from a UK online store that sells gifts. The question was simple. Which new product should I offer each customer so they buy again?

The headline result is quick to tell. A matrix factorization model correctly picked at least one product that was new to the customer for 45 out of 100 customers. Recommending the best sellers of the last three months reached 30. But what taught me the most happened before and after the model.

## Almost a quarter of the data was unusable

The file has 1.07 million invoice lines. 243 thousand have no customer ID. For a recommender those rows are useless, because there is no one to recommend to. Add cancelled invoices, postage charges, bank fees and 26 thousand exact duplicates.

In the ML projects I took to production, cleaning was always the longest and least visible part. Here I logged every rule with how many rows it removes. I did it because someone will ask why the model leaves those sales out, and I want to have the answer.

## An outlier is not an error

With the classic 1.5 times interquartile range rule, any order above £947 is flagged as an outlier. They are 7.8% of orders. The easy move was to drop them and move on.

Before doing that, I checked how much they sell: 39.5% of the total. They are wholesalers buying hundreds of units per order. Dropping them would have cleaned up the chart and also removed the best customers from the analysis. IQR helps you find what is unusual. What to do with it is a business decision, not a statistical one.

## A tiny p-value, for almost nothing

I wanted to know whether order value changes by country. I ran an ANOVA on log order value and got a p-value of 10⁻¹⁶⁰. I checked with Welch and Kruskal-Wallis in case the assumptions failed, and they agreed.

But country explains only 2% of the variation in order value. With 36 thousand orders, any tiny difference comes out significant. It is a classic lesson and here I saw it in numbers: the p-value tells you whether there is a difference, not whether it matters. That is what effect size is for.

## How you measure changes which model wins

I tested three approaches: popularity, item-item collaborative filtering ("people who bought this also bought that") and matrix factorization with ALS. Two evaluation choices mattered more than the algorithm:

- **A time split.** I trained on purchases up to August 2011 and evaluated on September to December. Shuffling dates at random would have handed the model information from the future.
- **New products only.** If recommending what a customer always buys counts as a hit, any model looks brilliant. But it does not create an extra sale.

I tuned hyperparameters on a different window, June to August. Item-item won on that validation, and ALS won the final test by a small margin. I keep both: ALS hits a little more, while item-item can be explained in one sentence and recommends a larger share of the catalog.

## What I would do in a company

This result comes from historical data and still has to be tested with real customers. The next step would be an A/B test, removing out-of-stock products and weighting by margin, to recommend what is worth selling and not only what is likely. New customers with no history are a separate case: for them, popularity is still the best option.

The code is in the [repository](https://github.com/rdulanto/recomendador-retail), and the dashboard with per-customer recommendations is on the [project page](/en/projects/retail-recommender/). If you are considering something similar for your business, [let's talk for 20 minutes](https://calendar.app.google/LpuvurdHaRBMeS2X9).
