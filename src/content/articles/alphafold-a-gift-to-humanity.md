---
title: AlphaFold: A Gift to Humanity
date: 2022-11-06
tags: [Science]
summary: How AlphaFold predicts the shape of proteins and what I learnt from trying it myself.
original: https://medium.com/@koza.kurumlu/alphafold-a-gift-to-humanity-3634b4d9d3d6
notify: false
---

I gave AlphaFold a string of 73 letters. It returned a three-dimensional model of a protein, coloured in shades of blue, yellow and orange. The shape was the answer to the question I’d asked. What did the colours mean?

Each letter stands for an amino acid. Read the sequence from left to right and you know which amino acids sit next to each other along the chain. What you can’t easily tell is which ones end up next to each other when the chain folds. Two letters at opposite ends of the sequence might represent neighbours in the finished protein.

That distinction matters. An enzyme, for instance, can bring several distant parts of its chain together to form a pocket where a chemical reaction takes place. Knowing which amino acids make up that pocket helps explain what the enzyme can do.

## From a sequence to a structure

Hydrogen bonds, electrical attractions and repulsions, interactions with water and the close packing of atoms all influence the shape a protein adopts. Working out how they add up across an entire chain is difficult. Some proteins can adopt several shapes, and some regions remain flexible.

For decades, researchers have used methods such as X-ray crystallography and nuclear magnetic resonance to determine protein structures. Getting a sample suitable for measurement can involve months of [trial and error](https://www.youtube.com/watch?v=gLsC4wlrR2A).

DeepMind’s AlphaFold takes a different approach. It learns from known structures and from patterns in related protein sequences. The goal is to predict where the atoms are likely to sit. The path the chain takes to get there is a separate question.

![An AlphaFold prediction overlaid on the experimentally determined protein structure](/blog-images/alphafold-a-gift-to-humanity/comparison.webp)
**Figure 1** Experimental structures in green, with AlphaFold’s predictions in blue. [DeepMind](https://deepmind.google/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/)

It’s easy to pick two impressive examples. How well does the model do on proteins it hasn’t seen before? That’s the appeal of CASP, a blind assessment in which researchers submit predictions before the experimental structures are made public.

In 2020, DeepMind reported that AlphaFold 2 achieved a median score of 92.4 across the CASP14 targets and 87.0 on the more difficult free-modelling targets. The Global Distance Test scores how closely a prediction aligns with an experimental structure on a scale of 0 to 100. A score of 87 doesn’t mean that 87% of the proteins were predicted correctly.

![Comparison of protein structure prediction accuracy across CASP competitions](/blog-images/alphafold-a-gift-to-humanity/accuracy.webp)
**Figure 2** Median Global Distance Test scores in the free-modelling category across successive CASP assessments. [DeepMind](https://deepmind.google/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/)

## How much of the prediction can we trust?

In their [2021 study of human proteins](https://www.nature.com/articles/s41586-021-03828-1), the researchers reported that experimental structures covered about 17% of the amino acid positions in human protein sequences. They produced models for 98.5% of human proteins.

It’s tempting to read that as a jump from 17% to 98.5%. The two numbers count different things. A protein can have a model even if much of that model is uncertain. Across all the amino acid positions in the study, AlphaFold made confident predictions for 58%, including 36% for which its confidence was very high.

DeepMind and EMBL-EBI made the predictions freely available through the [AlphaFold Protein Structure Database](https://alphafold.ebi.ac.uk/). That meant I could look up a model without access to a structural biology lab. I also tried running AlphaFold myself.

**The sequence I used**

MAAHKGAEHHHKAAEHHEQAAKHHHAAAEHHEKGEHEQAAHHADTAYAHHKHAEEHAAQAAKHDAEHHAPKPH

**The structure AlphaFold predicted**

![The predicted protein structure coloured by model confidence](/blog-images/alphafold-a-gift-to-humanity/prediction.webp)

![Model confidence key, from very low in orange to very high in dark blue](/blog-images/alphafold-a-gift-to-humanity/confidence.webp)

The colours show how confident the model is about the local structure around each amino acid. In my example, most of the long helix is dark blue. Some stretches near the ends are yellow, indicating lower confidence. A continuous ribbon makes it easy to forget that some parts of the picture deserve more trust than others.

## How the model works

One clue comes from evolution. Imagine two amino acids that sit close together in a folded protein. A change in one might leave less room for the other. Across related proteins, changes at those two positions might then occur together. A network can learn to recognise patterns like this by comparing many related sequences in a multiple sequence alignment.

The [first version of AlphaFold](https://www.nature.com/articles/s41586-019-1923-7) used a neural network to predict, among other things, a distribution of possible distances between pairs of amino acids. A separate optimisation step adjusted a candidate structure to fit those predictions.

![Diagram of the AlphaFold model for predicting protein structure](/blog-images/alphafold-a-gift-to-humanity/model.webp)
**Figure 3** The original AlphaFold approach. The final step uses gradient descent to refine a candidate structure. [Senior and colleagues, Nature](https://www.nature.com/articles/s41586-019-1923-7)

There are two kinds of adjustment here that are easy to confuse. During training, the network’s parameters change as it learns from its errors. In the final step of Figure 3, the network has already made its predictions. What changes is the proposed shape of one protein.

[AlphaFold 2](https://www.nature.com/articles/s41586-021-03819-2) redesigned that process. An attention-based network called the Evoformer passes information between the sequence alignment and a representation of pairs of amino acids. A structure module turns that information into three-dimensional coordinates. The model can then feed its prediction back through the network to refine it.

## What a prediction leaves out

A protein may change shape when it binds another molecule. A single predicted structure can miss that change, even if it captures one of the shapes very well. I asked Pushmeet Kohli at DeepMind whether the team planned to tackle the problem of predicting different conformations. My understanding from that conversation was that it wasn’t in their immediate plans.

A predicted pocket might help a researcher decide which interaction to investigate. The structure alone can’t tell us whether a drug will work, or whether it will be safe. Those questions still need experimental evidence.

That’s why I keep coming back to the colours. A structure gives you a starting point. A map of its uncertainty gives you a reason to look more closely at one part of it.
