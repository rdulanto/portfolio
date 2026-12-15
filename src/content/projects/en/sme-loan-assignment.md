---
title: Optimal assignment of small business loan applications
question: What if a model decided which loan officer reviews each loan?
summary: I tested it with 12 loan applications from small businesses and 5 loan officers. The model builds the assignment in seconds, follows every branch rule and costs 8.8% less than doing it by hand.
tags: [Optimization, Microfinance]
date: 2026-12-15
kpi: "−8.8%"
kpiText: "cost versus assigning by hand: PEN 984 less per batch"
lang: en
slug: sme-loan-assignment
ref: asignacion-creditos
image: /img/mype/mype-12.jpg
thumb: /img/mype/thumb.webp
repo: https://github.com/rdulanto/asignacion-creditos-mype
pipeline:
  - { k: Rules, t: What cannot be broken, d: "Deadlines, senior-only cases, conflicts of interest and hours" }
  - { k: Cost, t: What we want to lower, d: "Paid hours, client waiting time and default risk" }
  - { k: Search, t: The best assignment, d: "Rules out 99% of options before searching" }
  - { k: Decision, t: What if something changes, d: "An officer is out, more cases arrive or risk goes up" }
stack: [Python, OR-Tools, pandas]
---

## The problem

At a microfinance branch, every loan application is reviewed by a loan officer. Who does it matters: experienced officers cost more, but their clients default less. Each product also has a response deadline, some loans can only go to a senior officer, and nobody can review a client they have a conflict of interest with.

Today the branch manager makes that assignment by hand. If an officer is out, they have minutes to redo it.

![The branch rules the model must follow (slide in Spanish)](/img/mype/mype-04.webp)

## How I solved it

I gave the model the rules and a single bill in soles: what the officer is paid, how long the client waits and the expected loss from default depending on who reviews the loan. The model looks for the assignment that follows every rule and keeps that bill as low as possible.

With 12 applications and 5 officers there are 244 million possible assignments. Before searching, the model rules out the ones that break a rule and keeps 1%. Then I wrote my own search and compared it with OR-Tools, Google's optimization library: both reach the same answer.

## What I found

| Question | Answer |
| --- | --- |
| How much does it save? | PEN 984 per batch, 8.8% less than assigning by hand. If the batch repeats 120 times a year, that is about PEN 118 thousand per branch. |
| What drives the cost? | Default risk: 71% of it. That is why the model sends large, risky loans to senior officers. |
| Does it need overtime? | No. It does not push any application to the next day either. |
| What do the risk controls cost? | Almost nothing: PEN 34 per batch. |

## What I did not expect

The cheapest assignment hid a risk. When I simulated real-world times, which are never exact, it missed the Express loan deadline in one of every three cases: one officer took 7 hours on a product that had to be answered within 8.

By moving just two applications, for PEN 27 more, the plan never failed. That is the one I would take to operations.

![Challenging the solution: the plan with slack costs PEN 27 more and never fails (slide in Spanish)](/img/mype/mype-17.webp)

## If something changes

- **An officer falls ill:** with today's rules there are not enough people. Postponing the PEN 80 thousand fixed-asset loan costs PEN 868 more than letting a supervised semi-senior review it and postponing only a PEN 5 thousand Express loan.
- **The manager wants to assign a case personally:** that works, and the model tells them the price: PEN 286 more.
- **El Niño raises farm loan risk:** the model rearranges without postponing anyone.

Each change is solved in under a second.

## Limits

- The data is simulated, with figures similar to those of a Peruvian microfinance lender.
- The default risk of each application is an input. At a real lender it would come from a risk model.
- It does not plan the day's visits or travel.

This was the final project for the *Constraint Solving and Optimization* course in UPC's MSc in AI, done with César Carrasco Hermoza and Marco Jurado Breña. I handled the search, the solution, the costs and the code. [See the full presentation (PDF, in Spanish)](/docs/asignacion-creditos-mype-presentacion.pdf).
