---
theme: default
class: 'text-center'
highlighter: shiki
colorSchema: light
lineNumbers: false
info: |
  ## A Whirlwind Tour of Computational Theory
  Decision Trees, P vs NP, and other fun things.
drawings:
  persist: false
transition: slide-left
title: Computational Theory Tour
fonts:
  sans: 'Press Start 2P'
  mono: 'Fira Code'
---

<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
<link href="https://unpkg.com/nes.css@latest/css/nes.min.css" rel="stylesheet" />



# A Whirlwind Tour of Computational Theory

<p class="text-sm opacity-75">By Souhrud Reddy</p>
<div class="pt-1">
  <p class="nes-text is-primary">Decision Trees, P vs NP, and other fun things</p>
</div>

<div class="absolute bottom-8 left-1/2 -translate-x-1/2">
  <span @click="$slidev.nav.next" class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    <!-- Press Space for next page --><carbon:arrow-right class="inline"/>
  </span>
</div>

<!--
Presenter Notes:
- Welcome everyone to this whirlwind tour of computational theory!
- Today we're going on a quick journey through some fascinating concepts in computer science. We'll touch on decision trees, the P vs NP problem, and some of the challenges we face with numerical algorithms.
- No need to be a genius, we'll keep it simple and fun. My goal is to give you a taste of these topics and hopefully spark your curiosity.
-->

---
layout: 'center'
class: 'text-center'
---

# What's a Decision Tree?

```mermaid
graph LR
    A[Is it raining?] -->|Yes| B(Take an umbrella)
    A -->|No| C{Is it sunny?}
    C -->|Yes| D[Wear sunglasses]
    C -->|No| E[Have a great day!]
```

<div class="nes-container with-title mt-16">
  <p class="title">It's like a flowchart for making decisions!</p>
  <p>You start at the top and answer questions to go down a path to a final choice.</p>
</div>

<!--
Presenter Notes:
- Let's start with something practical: decision trees.
- Think of it as a game of 20 questions. You have a starting point, and each question you answer leads you down a different path.
- Each node in the tree represents a question, and each branch represents an answer. The leaves of the tree are the final decisions or outcomes.
- This simple structure is incredibly powerful and is used extensively in machine learning for classification tasks. For example, a decision tree could be used to classify emails as spam or not spam.
-->

---
layout: 'two-cols-header'
---

# Decision Tree in C (a simple one!)

Here's a basic idea of how a decision tree might look in code. No pointers, as promised :D

::left::

<div class="nes-container is-dark" style="max-height: 50vh; overflow-y: auto; text-align: left; max-width:40vw;">

```c
#include <stdio.h>

// This function simulates a simple decision tree
void should_i_go_to_the_beach(int temperature, int is_sunny) {
    printf("Temperature is %d°F and is_sunny is %d\n\n", temperature, is_sunny);

    if (temperature > 70) {
        if (is_sunny == 1) {
            printf("✅ Heck yeah! Go to the beach!\n");
        } else {
            printf("🤔 It's warm, but not sunny. Maybe a walk instead?\n");
        }
    } else {
        printf("❌ Nah, it's too cold for the beach.\n");
    }
}

int main() {
    // What if it's 80°F and sunny?
    should_i_go_to_the_beach(80, 1);

    // What if it's 60°F and sunny?
    should_i_go_to_the_beach(60, 1);

    return 0;
}
```

</div>

::right::
<img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://www.jdoodle.com/ia/1MOi" alt="QR Code to Jdoodle" class="w-full h-auto" style="image-rendering: pixelated;"> 


<!--
Presenter Notes:
- Now, let's see how this looks in code. This is a very simple example in C.
- We have a function that decides whether to go to the beach based on temperature and whether it's sunny.
- The nested if-else statements form the branches of our decision tree.
- Real-world decision trees can have many more branches and be much more complex, often generated automatically from data. But the core logic is the same.
-->

---
class: 'text-center'
---

### Decision Tree in C (JDoodle)

<div class="nes-container is-dark" style="max-height: 70vh; overflow-y: auto; text-align: left;">

<iframe src="https://www.jdoodle.com/ia/1MOi" width="100%" height="400px" frameborder="0" allowfullscreen></iframe> 


</div>
<!-- 
Presenter Notes:
- We will use a website called Jdoodle to run the code
-->

---
layout: 'center'
class: 'text-center'
---

# P vs NP: The Million Dollar Question

<i class="nes-icon question is-large"></i>

<v-clicks>

<div class="nes-container is-dark with-title mt-4">
  <p class="title">P Problems</p>
  <p>Problems that are <span class="nes-text is-success">easy to solve</span>. A computer can find a solution quickly.</p>
</div>

<div class="nes-container is-dark with-title mt-4">
  <p class="title">NP Problems</p>
  <p>Problems where a given solution is <span class="nes-text is-warning">easy to check</span>, but finding a solution might be very hard.</p>
</div>

</v-clicks>

<p class="mt-4">The big question is: If a solution is easy to check, is it also easy to find? (P == NP?)</p>

<!--
Presenter Notes:
- Now for a big one: P vs NP. This is one of the most famous unsolved problems in all of computer science and mathematics.
- The Clay Mathematics Institute has offered a $1,000,000 prize for a correct proof.
- 'P' stands for polynomial time. These are problems that are "easy" for a computer to solve. The time it takes to solve the problem doesn't grow too quickly as the input size increases.
- 'NP' stands for nondeterministic polynomial time. These are problems where it's "easy" to check if a given solution is correct.
- The question is whether these two classes of problems are the same. Most experts believe that P does not equal NP, but no one has been able to prove it.
-->

---
layout: 'center'
class: 'text-center'
---

# P, NP, and NP-Complete

This is how computer scientists *think* these problem classes are related.

```mermaid
graph LR
    subgraph NP
        P
    end
    subgraph NP-Complete
    end
    NP-Complete -- "The hardest problems in NP" --> NP
```

<div class="grid grid-cols-3 gap-4 mt-4">
  <div class="nes-container is-dark">
    <p><span class="nes-text is-success">P</span>: Solvable quickly.</p>
  </div>
  <div class="nes-container is-dark">
    <p><span class="nes-text is-warning">NP</span>: Verifiable quickly.</p>
  </div>
  <div class="nes-container is-dark">
    <p><span class="nes-text is-error">NP-Complete</span>: If you solve one, you can solve them all.</p>
  </div>
</div>

<!--
Presenter Notes:
- This diagram shows the presumed relationship between these complexity classes.
- P is a subset of NP. If a problem is easy to solve, it's also easy to check a solution. You can just solve it and see if you get the same answer.
- NP-Complete problems are the "hardest" problems in NP. They have a special property: if you could find a fast algorithm for any single NP-Complete problem, you could use it to solve all problems in NP quickly.
- This would mean that P = NP, which would have massive implications for cryptography, logistics, and many other fields.
-->

---
layout: 'two-cols-header'
---

#### Examples of P, NP, NP-Complete

### <span class="nes-text is-error">NP-Complete<i class="nes-icon star is-small"></i></span>
<div class="nes-container is-dark with-title">
<p class="title">The Hardest</p>
<ul class="nes-list is-disc">
  <li>Traveling Salesperson</li>
  <li>Knapsack Problem</li>
</ul>
</div>


::left::

### <span class="nes-text is-success">P <i class="nes-icon trophy is-small"></i></span>
<div class="nes-container is-dark with-title">
<p class="title">Easy</p>
<ul class="nes-list is-disc">
  <li>Sorting a list</li>
  <li>Searching a list</li>
  <li>Shortest path in a city</li>
</ul>
</div>

::right::

### <span class="nes-text is-warning">NP <i class="nes-icon like is-small"></i></span>
<div class="nes-container is-dark with-title">
<p class="title">Hard to solve, easy to check</p>
<ul class="nes-list is-disc">
  <li>Sudoku</li>
  <li>Factoring large numbers</li>
</ul>
</div>


<!--
Presenter Notes:
- Let's look at some concrete examples.
- In P, we have problems like sorting a list or finding the shortest path between two points on a map. These are things computers are very good at.
- In NP, we have problems like Sudoku. It can be very hard to find the solution, but if someone gives you a completed grid, it's easy to check if it's correct. Factoring large numbers is another example, and the difficulty of this problem is the basis of modern cryptography.
- In NP-Complete, we have the real monsters. The Traveling Salesperson Problem asks for the shortest possible route that visits a set of cities and returns to the origin. The Knapsack Problem involves filling a knapsack with the most valuable items without exceeding a weight limit.
-->

---
layout: 'center'
---

# Challenges of Numerical Algorithms

<div class="nes-container is-dark with-title">
  <p class="title">Why math on computers can be tricky...</p>
  <ul class="nes-list is-disc">
    <v-clicks>
    <li><span class="nes-text is-primary">Precision & Round-off Errors:</span> Computers can't store all numbers perfectly. Tiny errors can add up!</li>
    <li><span class="nes-text is-warning">Stability:</span> Some algorithms are very sensitive to small changes in the input. A tiny change can lead to a huge, wrong answer.</li>
    <li><span class="nes-text is-error">Garbage In, Garbage Out:</span> The algorithm is only as good as the data you give it.</li>
    </v-clicks>
  </ul>
</div>

<!--
Presenter Notes:
- Finally, let's touch on some of the challenges of numerical algorithms.
- Computers use a finite number of bits to represent numbers, which means they can't store most numbers with perfect precision. This leads to small round-off errors. In a long calculation, these tiny errors can accumulate and lead to a significantly wrong answer.
- Some algorithms are "unstable," meaning that small changes in the input can cause massive changes in the output. This is a huge problem in scientific computing and engineering.
- And, of course, the classic principle of "Garbage In, Garbage Out." An algorithm can be perfectly designed, but if you feed it bad data, you'll get a bad result.
-->

---
layout: 'center'
---

# Key Takeaways

<div class="nes-container is-dark">
  <ul class="nes-list is-star">
    <li>Decision Trees are simple but powerful tools for classification.</li>
    <li>P vs NP is a fundamental question about the nature of computation.</li>
    <li>Numerical algorithms require careful handling of errors and stability.</li>
  </ul>
</div>

<div class="flex justify-center mt-8">
  <i class="nes-kirby"></i>
  <i class="nes-kirby"></i>
  <i class="nes-kirby"></i>
</div>

<!--
Presenter Notes:
- So, to recap our whirlwind tour:
- We saw that decision trees are a simple and intuitive way to model decisions, with broad applications in machine learning.
- We touched on the P vs NP problem, a deep and fundamental question about the limits of computation.
- And we briefly looked at some of the practical challenges of doing math on computers.
- These are just the tips of some very big icebergs. I hope this has sparked your curiosity to learn more!
-->

---
layout: 'center'
class: 'text-center'
---

# Thank You!

<p class="nes-text is-primary">Any Questions?</p>

<div class="mt-8">
  <i class="nes-octocat animate"></i>
</div>

<div class="absolute bottom-4 right-4 text-xs opacity-50">
  Made with Slidev, NES.CSS & <i class="nes-icon heart is-small"></i>
</div>

<!--
Presenter Notes:
- That's all I have for you today. Thanks for your attention!
- I'm happy to answer any questions you might have.
- Don't be shy! There are no stupid questions.
-->
