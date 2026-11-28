# Lean 4: a curiosity-led learning path

The goal is to experience how programs, proofs, and familiar mathematics fit together, then discover what you want to explore further. See [MISSION.md](MISSION.md).

## Starting point

- **Available now:** function composition; mathematical vocabulary; an example distinguishing quantifier orders.
- **Refresh through practice:** explicit proof construction, basic functional programming, reading nested logical statements.
- **Teach carefully:** the proof/type connection, using an editor's proof state, and structural induction.
- **Check later:** current linear algebra and analysis fluency through small proofs, rather than assuming remembered coursework equals current fluency.

## Route: roughly 12 weekly blocks, about 48 hours

These are planning estimates, not deadlines. Each block contains several short lessons; only the first is authored now so later lessons can respond to your work. A mastery check is a fresh problem attempted without copying the worked example, with an explanation of why the proof works. Recheck an earlier skill at the next block before treating it as durable.

| Block | Question to explore / skills                                                                                                                             | Tangible result and mastery check                                                                                                                                                            | Main source                                             |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 1     | How can a function be a proof? Read types, apply functions, introduce assumptions; meet `fun`, then `by`, `intro`, `exact`, and the goal display.        | Write a composed implication proof, change the hypothesis order, and explain an intentional type error. Get a first proof checked in the playground; set up a local project if time permits. | TPIL §§3.1–3.2, chapter 5; official setup               |
| 2     | How do proof shapes guide the next step? Conjunction, disjunction, negation; construct results and use hypotheses; meet `constructor`, `cases`, `apply`. | Prove a new small logical statement and explain why a superficially similar false statement fails. Predict the goal after a step.                                                            | TPIL §§3.3–3.5, chapter 5                               |
| 3     | What may a witness depend on? Quantifiers, predicates, explicit/implicit arguments; refresh injectivity and surjectivity.                                | Prove that composing injective functions preserves injectivity; explain the valid quantifier implication and your integer counterexample with explicit witnesses.                            | TPIL chapter 4; MIL chapters 3–4                        |
| 4     | When is equality computation, and when does it need a theorem? Definitions, `rfl`, `rw`, `calc`, targeted `simp`.                                        | Prove a short identity in two styles and identify the step that requires a lemma rather than unfolding.                                                                                      | TPIL §§4.2–4.3, chapter 5; MIL chapter 2                |
| 5     | Why do recursive definitions suggest proofs? Refresh pattern matching, `Nat`, `List`, base cases, and induction hypotheses on paper first.               | Define a small recursive function and choose the correct induction variable and hypothesis for a property of it.                                                                             | TPIL chapters 7–8; selected FPIL basics                 |
| 6     | How does the smaller case solve the larger case? Structural induction in Lean; targeted rewriting; generalizing a hypothesis when needed.                | Return to `length (xs ++ ys) = length xs + length ys`, derive the step explicitly, then transfer to a fresh recursive property.                                                              | TPIL §8.3; MIL §5.2                                     |
| 7     | How do you work inside a mathematical library? mathlib setup, namespaces, `#check`, theorem search, type classes, coercions, and library automation.     | Find and apply a library lemma; explain its assumptions and resolve one deliberate type mismatch. Distinguish proving a result from importing a result already proved.                       | MIL chapters 2, 7–8; official setup                     |
| 8     | What does familiar linear algebra look like formally? Linear maps, subspaces, assumptions carried by structures, extensionality as needed.               | Prove that the kernel of a linear map is closed under addition, using library facts; compare the Lean proof to a paper proof.                                                                | MIL chapter 10                                          |
| 9     | Where does analysis become precise? Refresh an elementary epsilon proof, then compare a direct statement with library abstractions.                      | Formalize a small limit or continuity example, initially a constant function/sequence; explain the order of quantifiers. Introduce filters only as needed.                                   | MIL §§3.6, 11.2 and selected later sections             |
| 10    | What can a type say about a value? Dependent function types, subtypes, indexed data, proof-carrying inputs, termination, and `Prop` versus data.         | Build a small function whose input includes a needed bound or property; explain what the caller must supply and what Lean checks.                                                            | FPIL dependent-types material; TPIL chapters 2, 7–8, 12 |
| 11–12 | What would you like to investigate yourself? Choose, scope, implement, explain, and revise a small project.                                              | Produce a checked, commented Lean file and explain its definitions, assumptions, proof strategy, and one difficulty you resolved. Reconstruct a key proof after a delay.                     | Selected primary sources for your project               |

**TPIL:** [Theorem Proving in Lean 4](https://lean-lang.org/theorem_proving_in_lean4/). **FPIL:** [Functional Programming in Lean](https://lean-lang.org/functional_programming_in_lean/). **MIL:** [Mathematics in Lean](https://leanprover-community.github.io/mathematics_in_lean/). These are targeted readings, not three books to finish cover to cover.

## A four-hour block

| Minutes | Activity                                                                             |
| ------- | ------------------------------------------------------------------------------------ |
| 0–15    | Recall two earlier ideas without notes; use a diagnostic in the first block.         |
| 15–55   | A short lesson, followed by guided experiments and immediate feedback.               |
| 55–65   | Break.                                                                               |
| 65–110  | A second short lesson and independent practice.                                      |
| 110–125 | Break.                                                                               |
| 125–170 | A small exploration using the block's ideas.                                         |
| 170–180 | Break.                                                                               |
| 180–220 | Mix already-learned proof skills; debug one failed attempt; ask follow-up questions. |
| 220–240 | Explain a result without notes, record sticking points, choose the next question.    |

No additional weekday study is required. Retrieval at the next weekly block supplies delayed practice; difficulty remembering is information for planning.

## How the route adapts

- If code syntax is the obstacle, add a focused functions/pattern-matching refresher and keep the mathematical task simple.
- If a paper proof is hard to construct, work it out before introducing more Lean tactics.
- If two fresh exercises are comfortable, reduce repetition and try a transfer problem.
- If a skill fails at the next week's recall, revisit it before adding dependencies.
- If one exploration is especially interesting, discuss changing the route. Confirm before changing the mission.
- Progress records distinguish reported background, successful work with help, independent performance, and delayed recall. Opening a lesson or reading an answer is not evidence of mastery.

## Possible final explorations

- **Linear algebra:** a few kernel/image facts for linear maps, with explicit assumptions.
- **Analysis:** a small collection of limit or continuity proofs, comparing paper reasoning and library abstractions.
- **Programming:** define a list transformation and prove two of its properties.
- **Foundations:** explain a collection of small proofs in both term and tactic form, and investigate which use classical reasoning.

Choose after sampling, not now. Later directions could include topology, finite combinatorics, more dependent programming, or metaprogramming.

## Start here

1. Open [Lesson 0001: A proof you can apply](lessons/0001-a-proof-you-can-apply.html), about 15–20 minutes.
2. Try its changed-order exit problem and send your answer plus anything confusing to the agent. The lesson does not submit responses automatically.
3. Next micro-lesson, after feedback: express the same idea with a goal display and `intro` / `exact`.
4. During block 1, follow the [official setup guide](https://lean-lang.org/install/) for VS Code and its Lean extension. Once installed, create a workspace exercise project, record its toolchain, and check the same proof locally. The browser playground is enough for the first lesson.
