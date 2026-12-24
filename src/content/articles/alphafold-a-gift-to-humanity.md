---
title: AlphaFold: A Gift to Humanity
date: 2022-11-06
tags: [Science]
summary: How AlphaFold predicts the shape of proteins and what I learnt from trying it myself.
original: https://medium.com/@koza.kurumlu/alphafold-a-gift-to-humanity-3634b4d9d3d6
notify: false
---

Science is changing. Previously, scientific discoveries were made through the laborious hard work of researchers. However, as humanity steps into a technologically abundant era, computers, more specifically AI, are aiding us in an unimaginable fashion. Although currently, the direct impact of AI in science is not creating a noticeable difference, in the next decade we will see exponential growth in our scientific exploration. One of the many projects which have been extremely successful using AI is AlphaFold, a project poised to revolutionize the world of DNA.

AlphaFold is an AI model released by DeepMind in 2020 that can predict the structure of a protein given the protein sequence; but what exactly does this mean? Proteins are responsible for nearly every task of in the cellular life, including cell shape and inner organization, product manufacture and waste cleanup, and routine maintenance. And on a bigger scale proteins help repair and build body tissues, allow metabolic reactions to take place and coordinate bodily functions. It’s safe to say without proteins our bodies would not function.

Each protein has a unique structure, also known as the way it folds, in fact, the most important part of understanding proteins is the way it folds. This is because the structure influences how a protein interacts in its environment, therefore defining the protein’s function.

Now that we know why proteins and more specifically their structure is important, let’s understand what impacts the way protein folds? A protein is actually a chain of amino acids. These amino acids interact with each other in many ways, including hydrogen bonds, hydrophobic interactions, electrostatic interactions and Van der Waals interactions. All these interactions affect the manner in which the protein is structured. Therefore, if we can model these interactions between the amino acids surely we can predict the structure of a protein. This is what AlphaFold has achieved.

The ability to accurately predict protein structures from their amino-acid sequence, which AlphaFold has provided, is a huge boon to life sciences and medicine. If we know the shape of a protein, we can tell whether it will cause a disease, or cure a disease. We can tell if it is the protein of a virus, fungi, or harmful bacteria, and we can also find a way to destroy it. For example, the coronavirus vaccine attacks the 3D protein structure on the virus’ spikes. If we know a protein structure, we can even test how the viruses interact with a particular medicine in a computer simulation, without ever having to experiment with a human or an animal. This will drastically improve drug discovery, and also our understanding of many diseases.

Before AlphaFold, we knew the 3-D structures of [only about 17%](https://www.nature.com/articles/s41586-021-03828-1) of the roughly 20,000 proteins in the human body. Those protein structures that we did know had been painstakingly worked out in the laboratory environment over decades through tedious experimental methods like X-ray crystallography and nuclear magnetic resonance, which require multi-million-dollar equipment and months or even years of [trial and error](https://www.youtube.com/watch?v=gLsC4wlrR2A), costing $120,000 to discover the structure of a single protein.

And below figure shows how AlphaFold’s result does not differ much from the experimental results, even though it costs nothing.

![An AlphaFold prediction overlaid on the experimentally determined protein structure](/blog-images/alphafold-a-gift-to-humanity/comparison.webp)
**Figure 1** **Source:** <https://www.deepmind.com/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology>

In Figure 1 we see AlpaFold prediction laid onto the experimental result.

AlphaFold’s results also crush its competitors by a big margin. AlphaFold’s use of deep neural networks means they don’t actually model each interaction but find a general non-linear mathematical relationship between the chain of amino acids and the way it folds. Since this relationship is trained on thousands of data points, the need to model the interactions (with reinforcement learning) isn’t needed because they are all represented in this ‘general’ formula. Below in Figure 2, we see AlphaFold 2 achieves a median score of 87.0% accuracy.

![Comparison of protein structure prediction accuracy across CASP competitions](/blog-images/alphafold-a-gift-to-humanity/accuracy.webp)
**Figure 2** **Source:** <https://www.deepmind.com/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology>

Not only did AlphaFold engineer this model but they predicted the 3-D structures for virtually all (98.5%) of the human proteome. Of these, 36% are predicted with very high accuracy and another 22% are predicted with high accuracy. And all of this was released for public use. With the traditional method this would have cost $43b and who knows how many years. The best feature of AlphaFold is that it is open-source. Anyone can use AlphaFold’s model, enabling everyone working in medicine or DNA to advance evenly, even beginner researchers. As well as this, it doesn’t need some sort of high-powered expensive computer to run on either, in fact, I even tried out the AlphaFold system.

**Input amino acid sequence:**

MAAHKGAEHHHKAAEHHEQAAKHHHAAAEHHEKGEHEQAAHHADTAYAHHKHAEEHAAQAAKHDAEHHAPKPH

**Output protein structure by AlphaFold:**

![The predicted protein structure coloured by model confidence](/blog-images/alphafold-a-gift-to-humanity/prediction.webp)

![Model confidence key, from very low in orange to very high in dark blue](/blog-images/alphafold-a-gift-to-humanity/confidence.webp)

I also would like to touch on the AI model itself. The figure below illustrates the AI model, which essentially is a mathematical relationship with a bunch of twists and knobs that can be slightly changed to affect the results, these are called parameters. To train the system an amino acid sequence is passed in, and the system returns a result. Then the accuracy of the result is calculated by comparing to the real result. Next, the parameters are very slightly tweaked to change the accuracy. This is called gradient descent and is done via partial derivatives of the loss function, not by randomly tweaking the parameters.

Now let’s delve into the layers of the model. The first layer is a convolutional neural network that takes in the amino acid residue sequences and many features, including the multiple sequence alignment of evolutionarily related sequences. Then this outputs a distance matrix with the rows and columns being the positions of the amino acid residues. This is then run through gradient descent, which we mentioned earlier. The AlphaFold 2 system actually replaces the convolutional neural network with attention mechanism transformers.

![Diagram of the AlphaFold model for predicting protein structure](/blog-images/alphafold-a-gift-to-humanity/model.webp)
**Figure 3**

There are some limitations of this model as one might expect. The same protein can sometimes have different forms. AlphaFold currently is not equipped to predict different conformations of the same protein or the outcome of new mutations in a protein’s natural structure due to viruses. I even had the pleasure to ask Pushmeet Kohli (Head of AI Research at DeepMind and on the AlphaFold project) if DeepMind had any plans to develop AlphaFold in such a way; sadly, they do not.

In conclusion, besides AlphaFold’s tremendous capabilities and added value to biology, it also marks an important benchmark in which AI is beginning to take over scientific research. Science is changing. Previously, scientific discoveries were made through the laborious hard work of researchers. However, as humanity steps into a technologically abundant era, computers, more specifically AI, are aiding us in an unimaginable fashion. Although currently, the direct impact of AI in science is not creating a noticeable difference, in the next decade we will see exponential growth in our scientific exploration. One of the many projects which have been extremely successful using AI is AlphaFold, a project poised to revolutionize the world of DNA.
