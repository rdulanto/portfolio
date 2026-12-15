---
title: Optimal assignment of small business loan applications
question: Which loan officer should review each loan application so the batch costs the least?
summary: A constraint optimization model assigns 12 small business loan applications to 5 loan officers while respecting deadlines, specialization, conflicts of interest and risk controls. It costs 8.8% less than manual assignment, with no overtime and no postponements.
tags: [Optimization, Microfinance, Constraint programming]
date: 2026-12-15
kpi: "−8.8%"
kpiText: "cost versus manual assignment: PEN 984 per batch"
lang: en
slug: sme-loan-assignment
ref: asignacion-creditos
image: /img/mype/mype-12.jpg
thumb: /img/mype/thumb.webp
repo: https://github.com/rdulanto/asignacion-creditos-mype
pipeline:
  - { k: Model, t: 12 applications, 5 officers, 2 days, d: "Unary, binary and global rules; cost in soles with expected loss" }
  - { k: Propagation, t: Node consistency and AC-3, d: "From 244 M to 2.56 M combinations (−98.95%)" }
  - { k: Search, t: Custom Branch & Bound and CP-SAT, d: "FC, MRV and LCV: 78.7% fewer nodes; same optimum" }
  - { k: Decision, t: Scenarios and robust plan, d: "Sick officer, surge, manager, El Niño; 0% SLA misses" }
stack: [Python, OR-Tools CP-SAT, pandas, matplotlib]
---

## The business question

At a microfinance branch, every loan application from a micro or small business is reviewed by a loan officer. Who reviews what matters: senior officers are faster and have lower default rates, but cost more; each product has a service deadline (SLA); some cases can only go to a senior; there are conflicts of interest and a cap on hours. Today the branch manager assigns them by hand and, if an officer is out, has minutes to redo everything.

**Short answer:** the best possible assignment costs PEN 10,173 per batch, 8.8% less than the manual one (PEN 11,157), with no overtime and no postponements. For PEN 27 more, there is a plan that keeps every SLA even when real times vary.

> Final project for the *Constraint Solving and Optimization* course of the MSc in Artificial Intelligence at UPC (Lima), done as a team with César Carrasco Hermoza and Marco Jurado Breña. My part was propagation, search, the solution, the cost analysis and the code. The data is simulated, with the orders of magnitude of a Peruvian microfinance lender.

## Step by step

*The slides are in Spanish; the text explains each one.*

### 1. The business rules

![Business rules: unary, binary and global](/img/mype/mype-04.webp)

- **Decision variable:** which officer (A1 to A5) reviews each application (S1 to S12) over a 2-day horizon.
- **Unary:** each product's SLA; agricultural and fixed-asset loans only with seniors; conflict of interest (S12 cannot go to A2).
- **Binary:** S9 extends S4's loan, so both go to the same officer; the two largest cases do not go together, to avoid concentrating risk.
- **Global:** S2, S7 and S11 belong to the same economic group and go to different officers (AllDifferent); a cap on cases per officer and nobody left idle; 16 hours per officer plus at most 4 of overtime.

### 2. What is minimized

![Objective function: operating cost, waiting, expected loss, overtime and postponement](/img/mype/mype-05.webp)

Z = operating cost + client waiting + expected credit loss + overtime + postponement.

Expected loss is amount × probability of default × loss given default (45%) × an officer factor (0.80 for a senior, 1.25 for the junior). The terms pull against each other: credit loss pushes cases toward seniors; cost and overtime push them toward juniors. The probability of default is an input; in real life it would come from a Machine Learning risk model. **ML predicts; optimization decides.**

### 3. Propagation before searching

![Propagation: from 244 million to 2.56 million combinations](/img/mype/mype-08.webp)

Before trying assignments, impossible officers are crossed out. Node consistency applies the single-application rules (244 M → 6.4 M). AC-3 checks the pairwise ones: since S9 must go with S4's officer, it loses three values (6.4 M → 2.56 M). The search starts with 1% of the problem.

### 4. Search

![Search: same optimum with fewer nodes](/img/mype/mype-09.webp)

- **Custom Branch & Bound:** it walks the options and cuts every branch that can no longer improve the cost. With forward checking (FC), starting with the application that has the fewest options (MRV) and trying the cheapest officer first (LCV), it goes from 61,772 to 13,145 nodes (−78.7%).
- **CP-SAT** (Google OR-Tools) solves the same model and confirms the optimum in 308 branches and about 6 ms. The difference between both methods is PEN 0.00.

## Results

| Question | Answer |
| --- | --- |
| What does the optimal plan cost? | PEN 10,173.08 per batch: 23% operating, 6% waiting and 71% expected credit loss. No overtime and no postponements. |
| How much does it save versus manual assignment? | PEN 984 per batch (−8.8%). If the batch repeats about 120 times a year, that is about PEN 118 thousand per branch. |
| How does it assign? | Large, risky loans go to seniors, where the most credit loss is saved. Express loans go to semi-seniors. |
| What do the risk controls cost? | Almost nothing: keeping the economic group and concentration rules costs PEN 34 per batch. |
| Is overtime worth paying? | Only if an overtime hour cost less than PEN 11. It costs about PEN 60, so it is better kept for emergencies. |

### What I did not expect

![Challenging the solution: robust plan](/img/mype/mype-17.webp)

The optimum on paper hid a risk. Simulating 5,000 batches with real times between −20% and +30% of the standard, it misses the Express SLA in 32.6% of cases: one officer takes 7 hours on an 8-hour product. By moving two cases, the robust plan costs PEN 27 more and never misses in the simulation. That is why we recommend the robust plan, not the optimal one.

## Scenarios

![Unexpected event: an officer falls ill mid-morning](/img/mype/mype-14.webp)

| Scenario | What the model does | Cost |
| --- | --- | --- |
| A2 falls ill mid-morning | With today's rules there is no solution. Postponing the PEN 80 thousand fixed-asset loan costs PEN 12,008; letting a supervised semi-senior handle fixed assets and postponing a PEN 5 thousand Express loan, PEN 11,139. | Relaxing that rule is worth PEN 868.50 |
| 3 more Express applications arrive | It absorbs them by moving a single case. | ≈ PEN 630 per new case |
| The manager assigns a case to the junior | 4 assignments change. | +PEN 286 per batch |
| El Niño: agricultural default ×2 and a new farm loan | Absorbed without postponing. | +PEN 4,120, almost all credit loss |

Each scenario is solved in under a second: it works for day-to-day operations, not only for planning.

## Limits

- The data is simulated: costs, default and times have real orders of magnitude, but do not come from a real branch.
- Each officer has one average time, the same for an Express loan as for a farm loan. The next step is to estimate it by product and officer with ML.
- It does not sequence the day's visits or travel between businesses.
- The robust plan was tested by simulation, not inside the model; the next step is robust or stochastic optimization.
- The yearly saving assumes 120 similar batches a year.

[See the full presentation (PDF, in Spanish)](/docs/asignacion-creditos-mype-presentacion.pdf)

## How to reproduce it

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
jupyter nbconvert --to notebook --execute asignacion_creditos_mype.ipynb
```

The last cell re-checks everything (11 checks) and stops if anything fails.
