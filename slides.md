---
theme: default
background: https://images.pexels.com/photos/5473960/pexels-photo-5473960.jpeg
class: text-center
highlighter: shiki
lineNumbers: false
info: |
  ## Algorithm Fundamentals
  Selection Sort, Bubble Sort &amp; Sequential Search
drawings:
  persist: false
transition: slide-left
title: Algorithm Fundamentals
addons:
  - slidev-addon-cpp-runner
---

# Algorithm Fundamentals 🚀

## Selection Sort • Bubble Sort • Sequential Search
### Presentation by Souhrud Reddy<!-- • John Doe  • More People-->

<div class="pt-12">
  <span @click="$slidev.nav.next" class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    Press Space for next page <carbon:arrow-right class="inline"/>
  </span>
</div>
<div class="absolute bottom-4 left-4 text-xs opacity-50">
  Photo by cottonbro studio 
  https://www.pexels.com/photo/portrait-shot-of-a-woman-5473960/
</div>

<div class="abs-br m-6 flex gap-2">
  <a href="https://github.com/sounddrill31/algorithms-presentation" target="_blank" alt="GitHub"
    class="text-xl slidev-icon-btn opacity-50 !border-none !hover:text-white">
    <carbon-logo-github />
  </a>
</div>

---
layout: center
class: text-center
transition: slide-up
---

# Table of Contents 📚

<div class="grid grid-cols-1 gap-8 pt-8">

<v-click>

## 🔍 Sequential Search
<div class="text-sm opacity-75">Linear search through data</div>
<!-- Tidbit: Reveals sequential search section -->
</v-click>

<v-click>

## 🔄 Selection Sort  
<div class="text-sm opacity-75">Finding minimum elements</div>
<!-- Tidbit: Reveals selection sort section -->
</v-click>

<v-click>

## 🫧 Bubble Sort
<div class="text-sm opacity-75">Swapping adjacent elements</div>
<!-- Tidbit: Reveals bubble sort section -->
</v-click>

</div>

---
layout: section
---

# 🔍 Sequential Search
## Linear Search Algorithm
<!-- Tidbit: Introduces the sequential search topic -->

---
transition: slide-up
---

# Sequential Search - Overview

<div class="grid grid-cols-2 gap-8">
<div>

<v-click>

## What is Sequential Search? 🤔

- **Linear search** through data elements
- Checks **each element** one by one
- Stops when **target found** or **end reached**
- Most **basic** searching algorithm
<!-- Tidbit: Explains the definition and process -->
</v-click>

<v-click>

## Key Features ✨
- Simple to implement
- Works on **unsorted** data
- **O(n)** time complexity
- **O(1)** space complexity
<!-- Tidbit: Lists key characteristics -->
</v-click>

</div>

<div class="pt-4">

```mermaid
graph TD
    B{Compare} --> C{Found?}
    C -- Yes --> D[End]
    C -- No --> B
```

</div>
</div>

---
transition: slide-up
---

# Sequential Search - Visualization
 (Find `25`)
<SequentialSearch />
<!-- Tidbit: Displays visual animation of search -->

---
transition: slide-up
class: text-center
---

# Sequential Search - C Implementation


## C Code

<div style="max-height: 70vh; overflow-y: auto;">

```c {monaco-run}
#include <stdio.h> 

int sequentialSearch(int arr[], int n, int key) {
    printf("🔍 Searching for %d in array:\n", key);

    for (int i = 0; i < n; i++) {
        printf("Step %d: Checking arr[%d] = %d\n", i+1, i, arr[i]);

        if (arr[i] == key) {
            printf("✅ Found %d at index %d!\n", key, i);
            return i;  // Element found
        }
    }

    printf("❌ Element %d not found in array\n", key);
    return -1;  // Element not found
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);
    int key = 25;

    printf("Array: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n\n");

    int result = sequentialSearch(arr, n, key);

    if (result != -1)
        printf("\n🎉 Search successful! Element found at position %d\n", result);
    else
        printf("\n💔 Search failed! Element not found.\n");

    return 0;
}

```

<!-- The code editor may break or act up. You may need to scroll down with a mouse drag! Click away when done -->

</div>
<!-- Tidbit: Shows C code example with runnable editor -->

---
transition: slide-up
---

# Sequential Search - Time Complexity

<div class="grid grid-cols-2 gap-8">

<div>

## Time Complexity Analysis ⏰

### **Best Case: O(1)**
- Element found at **first position**
- Only **1 comparison** needed
- **Constant time** complexity

### **Average Case: O(n/2)**
- Element found at **middle position**
- **n/2 comparisons** on average
- **Linear time** complexity

### **Worst Case: O(n)**
- Element at **last position** or **not found**
- **n comparisons** needed
- **Linear time** complexity

</div>

<div>

## Space Complexity 💾
- **O(1)** - Constant space
- No extra space needed
- Only uses few variables

<v-click>

## When to Use? 🤔
- **Small datasets**
- **Unsorted data**
- **Simple implementation** needed
- **Memory constraints**
<!-- Tidbit: Suggests practical applications -->
</v-click>

<v-click>
<div class="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-lg mt-4">
<div class="text-sm font-semibold">💡 Pro Tip</div>
<div class="text-sm">Use binary search for sorted arrays - O(log n) complexity!</div>
</div>
<!-- Tidbit: Provides alternative algorithm tip -->
</v-click>

</div>
</div>

---
layout: section
---

# 🔄 Selection Sort
## Finding the Minimum Element
<!-- Tidbit: Introduces selection sort topic -->

---
transition: slide-up
---

# Selection Sort - Overview

<div class="grid grid-cols-2 gap-8">
<div>

<v-click>

## What is Selection Sort? 🤔

- **Divide** array into sorted and unsorted parts
- **Find minimum** element from unsorted part
- **Swap** it with first unsorted element
- **Repeat** until entire array is sorted
<!-- Tidbit: Describes the sorting mechanism -->
</v-click>

<v-click>

## Key Features ✨
- **In-place** sorting algorithm
- **Not stable** (changes relative order)
- **O(n²)** time complexity
- **O(1)** space complexity
<!-- Tidbit: Highlights main features -->
</v-click>

</div>

<div class="pt-4">

```mermaid
graph TD
    B[Find min] --> C[Swap]
    C --> D{Sorted?}
    D -- No --> B
```

</div>
</div>

---
transition: slide-up
---

# Selection Sort - Visualization

<SelectionSort />
<!-- Tidbit: Shows visual sorting animation -->

---
transition: slide-up
class: text-center
---

# Selection Sort - C Implementation

<div style="max-height: 70vh; overflow-y: auto;">

```c {monaco-run}
#include <stdio.h> 

void swap(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

void selectionSort(int arr[], int n) {
    printf("🔄 Starting Selection Sort:\n");

    for (int i = 0; i < n-1; i++) {

        int min_idx = i;

        // Find the minimum element in remaining unsorted array
        for (int j = i+1; j < n; j++) {
            if (arr[j] < arr[min_idx])
                min_idx = j;
        }

        // Swap the found minimum element with the first element
        if (min_idx != i) {
            printf("Pass %d: Swapping %d with %d\n", i+1, arr[i], arr[min_idx]);
            swap(&arr[min_idx], &arr[i]);
        }

        // Print current state
        printf("After pass %d: ", i+1);
        for (int k = 0; k < n; k++) {
            printf("%d ", arr[k]);
        }
        printf("\n");
    }
}

int main() {
    int arr[] = {64, 25, 12, 22, 11};
    int n = sizeof(arr)/sizeof(arr[0]);

    printf("Original array: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n\n");

    selectionSort(arr, n);

    printf("\n✅ Sorted array: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");

    return 0;
}

```

</div>
<!-- Tidbit: Presents C code with interactive editor -->

---
transition: slide-up
---

# Selection Sort - Time Complexity

<div class="grid grid-cols-2 gap-8">

<div>

## Time Complexity Analysis ⏰

### **All Cases: O(n²)**
- **Best Case: O(n²)** - Even if sorted
- **Average Case: O(n²)** - Random order
- **Worst Case: O(n²)** - Reverse sorted

### Why O(n²)? 🤔
- **Outer loop:** runs n-1 times
- **Inner loop:** runs n-i-1 times
- **Total comparisons:** n(n-1)/2

### Space Complexity 💾
- **O(1)** - Constant space
- **In-place** sorting algorithm
- Only uses temporary variables

</div>

<div>

<v-click>

## Advantages ✅
- **Simple** implementation
- **In-place** sorting
- **Minimum swaps** - O(n) swaps
- **Works** with any data type
<!-- Tidbit: Lists advantages -->
</v-click>

<v-click>

## Disadvantages ❌
- **Slow** for large datasets
- **Not stable** sorting
- **Always O(n²)** - no best case optimization
<!-- Tidbit: Lists disadvantages -->
</v-click>

</div>
</div>

---
layout: section
---

# 🫧 Bubble Sort
## Swapping Adjacent Elements
<!-- Tidbit: Introduces bubble sort topic -->

---
transition: slide-up
---

# Bubble Sort - Overview

<div class="grid grid-cols-2 gap-8">
<div>

<v-click>

## What is Bubble Sort? 🤔

- **Compare** adjacent elements
- **Swap** if they are in wrong order
- **Largest element** bubbles to the end
- **Repeat** until no swaps needed
<!-- Tidbit: Explains the bubbling process -->
</v-click>

<v-click>

## Key Features ✨
- **Simple** to understand
- **Stable** sorting algorithm
- **In-place** sorting
- **Adaptive** - O(n) best case
<!-- Tidbit: Outlines key attributes -->
</v-click>

</div>

<div class="pt-4">

```mermaid
graph TD
    B{a > b?} -- Yes --> C[Swap]
    B -- No --> B
    C --> B
```

</div>
</div>

---
transition: slide-up
---

# Bubble Sort - Visualization

<BubbleSort />
<!-- Tidbit: Displays visual bubbling animation -->

---
transition: slide-up
class: text-center
---

# Bubble Sort - C Implementation

<div style="max-height: 60vh; overflow-y: auto;">

```c {monaco-run}
#include <stdio.h> 

void bubbleSort(int arr[], int n) {
    printf("🫧 Starting Bubble Sort:\n");

    for (int i = 0; i < n-1; i++) {
        int swapped = 0;  // Flag to check if any swap occurred

        printf("\nPass %d:\n", i+1);

        for (int j = 0; j < n-i-1; j++) {
            printf("  Comparing %d and %d: ", arr[j], arr[j+1]);

            if (arr[j] > arr[j+1]) {
                // Swap arr[j] and arr[j+1]
                int temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
                swapped = 1;
                printf("Swapped! ↔️\n");
            } else {
                printf("No swap needed ✓\n");
            }
        }

        // Print array after each pass
        printf("  After pass %d: ", i+1);
        for (int k = 0; k < n; k++) {
            printf("%d ", arr[k]);
        }
        printf("\n");

        // If no swapping occurred, array is sorted
        if (swapped == 0) {
            printf("🎉 No swaps needed - Array is sorted!\n");
            break;
        }
    }
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr)/sizeof(arr[0]);

    printf("Original array: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");

    bubbleSort(arr, n);

    printf("\n✅ Final sorted array: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");

    return 0;
}

```

</div>
<!-- Tidbit: Shows C code with step-by-step output -->

---
transition: slide-up
layout: two-cols-header
---

# Bubble Sort - Time Complexity

::left::

## Time Complexity Analysis ⏰

### **Best Case: O(n)**
- Array **already sorted**
- Only **one pass** needed
- **Linear time** with optimization

### **Average Case: O(n²)**
- **Random order** elements
- **n(n-1)/2** comparisons
- **Quadratic time** complexity

### **Worst Case: O(n²)**
- Array **reverse sorted**
- **Maximum swaps** needed
- **n(n-1)/2** comparisons and swaps

::right:: 

## Space Complexity 💾
- **O(1)** - Constant space
- **In-place** sorting algorithm
- Only uses temporary variables

<v-click>

### Advantages ✅
- **Simple** to understand and implement
- **Stable** sorting algorithm
- **Adaptive** - optimized for sorted data
- **In-place** sorting
<!-- Tidbit: Details advantages -->
</v-click>

<v-click>

### Disadvantages ❌
- **Inefficient** for large datasets
- **O(n²)** average and worst case
- **Too many** comparisons and swaps
<!-- Tidbit: Details disadvantages -->
</v-click>

---
layout: center
transition: slide-up
---

# Algorithm Comparison Table

<div class="overflow-x-auto">

| Algorithm | Best Case | Average Case | Worst Case | Space | Stable | In-Place |
|-----------|-----------|--------------|------------|-------|--------|----------|
| **Sequential Search** | O(1) | O(n/2) | O(n) | O(1) | N/A | ✅ |
| **Selection Sort** | O(n²) | O(n²) | O(n²) | O(1) | ❌ | ✅ |
| **Bubble Sort** | O(n) | O(n²) | O(n²) | O(1) | ✅ | ✅ |

</div>

<div class="mt-8 grid grid-cols-3 gap-4 text-sm">

<v-click>
<div class="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg">
<div class="font-semibold text-blue-800 dark:text-blue-200">Sequential Search</div>
<div>Best for unsorted data and small datasets</div>
</div>
<!-- Tidbit: Summarizes sequential search -->
</v-click>

<v-click>
<div class="bg-green-100 dark:bg-green-900 p-4 rounded-lg">
<div class="font-semibold text-green-800 dark:text-green-200">Selection Sort</div>
<div>Minimizes swaps, good for memory-constrained systems</div>
</div>
<!-- Tidbit: Summarizes selection sort -->
</v-click>

<v-click>
<div class="bg-purple-100 dark:bg-purple-900 p-4 rounded-lg">
<div class="font-semibold text-purple-800 dark:text-purple-200">Bubble Sort</div>
<div>Educational purposes, stable and adaptive</div>
</div>
<!-- Tidbit: Summarizes bubble sort -->
</v-click>

</div>

---
layout: center
class: text-center
transition: slide-up
---

# 🎉 Conclusion

<div class="text-6xl animate-bounce">
  🚀
</div>

<div class="mt-8 text-2xl font-bold">
  Algorithm Mastery Achieved!
</div>

<div class="mt-4 text-lg opacity-75">
  Sequential Search • Selection Sort • Bubble Sort
</div>

<div class="mt-8 grid grid-cols-3 gap-8">
  <div class="animate-pulse">
    <div class="text-4xl">🔍</div>
    <div class="text-sm mt-2">O(n) Search</div>
  </div>
  <div class="animate-pulse" style="animation-delay: 0.5s">
    <div class="text-4xl">🔄</div>
    <div class="text-sm mt-2">O(n²) Selection</div>
  </div>
  <div class="animate-pulse" style="animation-delay: 1s">
    <div class="text-4xl">🫧</div>
    <div class="text-sm mt-2">O(n²) Bubble</div>
  </div>
</div>
<!-- Tidbit: Wraps up with animated summary -->

---
layout: center
transition: slide-up
---

# Thank You! 🙏
<div class="text-center">
  <div class="text-xl mb-4">Questions? 🤔</div>

  <div class="grid grid-cols-2 gap-8 mt-8">
    <div>
      <h3 class="text-lg font-semibold mb-2">Key Takeaways</h3>
      <ul class="text-sm text-left space-y-1">
        <li>✅ Sequential search is simple but O(n)</li>
        <li>✅ Selection sort minimizes swaps</li>
        <li>✅ Bubble sort is stable and educational</li>
        <li>✅ Choose algorithm based on requirements</li>
      </ul>
    </div>
    <div>
      <h3 class="text-lg font-semibold mb-2">Next Steps</h3>
      <ul class="text-sm text-left space-y-1">
        <li>🚀 Learn Binary Search O(log n)</li>
        <li>🚀 Explore Quick Sort O(n log n)</li>
        <li>🚀 Study Merge Sort O(n log n)</li>
        <li>🚀 Understand Hash Tables O(1)</li>
      </ul>
    </div>
  </div>
</div>

<div class="absolute bottom-4 left-4 text-xs opacity-50">
  Created with Slidev + Monaco Editor
</div>
<!-- Tidbit: Ends with Q&A and future topics -->

<style>
/* custom.css */
.monaco-wrap, .monaco-wrap > div {
  margin: 0 !important;
  padding: 0 !important;
}
</style>
