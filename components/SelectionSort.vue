<template>
  <div class="flex flex-col items-center justify-center h-full">
    <div class="flex items-center justify-center mb-8">
      <div
        v-for="(item, index) in items"
        :key="item.id"
        class="w-16 h-16 rounded-lg flex items-center justify-center text-xl font-bold text-black transition-all duration-500"
        :class="[item.color, { 'border-4 border-red-500': item.isComparing, 'bg-green-500 text-white': item.isSorted, 'bg-blue-500 text-white': item.isSwapped && !item.isSorted }]"
      >
        {{ item.value }}
      </div>
    </div>
    <div class="flex space-x-4">
      <button @click="toggleAnimation" ref="playButton" class="px-4 py-2 bg-gray-800 text-white rounded-lg">{{ animationPaused ? 'Resume' : 'Pause' }}</button>
      <button @click="resetAnimation" class="px-4 py-2 bg-gray-800 text-white rounded-lg">Reset</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { store } from '../store.js';

const initialItems = [
  { id: 1, value: 64, position: 0, color: 'bg-white', isComparing: false, isSwapping: false, isSorted: false },
  { id: 2, value: 25, position: 1, color: 'bg-white', isComparing: false, isSwapping: false, isSorted: false },
  { id: 3, value: 12, position: 2, color: 'bg-white', isComparing: false, isSwapping: false, isSorted: false },
  { id: 4, value: 22, position: 3, color: 'bg-white', isComparing: false, isSwapping: false, isSorted: false },
  { id: 5, value: 11, position: 4, color: 'bg-white', isComparing: false, isSwapping: false, isSorted: false },
];

const items = ref(JSON.parse(JSON.stringify(initialItems)));
let animationPaused = false;
let animationFrameId = null;
const playButton = ref(null);

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const selectionSort = async () => {
  const arr = items.value;
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    arr[i].isComparing = true;
    await sleep(500);

    for (let j = i + 1; j < n; j++) {
      if (animationPaused) return;
      arr[j].isComparing = true;
      await sleep(500);

      if (arr[j].value < arr[minIdx].value) {
        arr[minIdx].isComparing = false;
        minIdx = j;
      }
      arr[j].isComparing = false;
    }

    if (minIdx !== i) {
      arr[i].isSwapping = true;
      arr[minIdx].isSwapping = true;
      await sleep(500);

      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      [arr[i].position, arr[minIdx].position] = [arr[minIdx].position, arr[i].position];

      await sleep(500);
      arr[i].isSwapping = false;
      arr[minIdx].isSwapping = false;
    }
    arr[i].isComparing = false;
    arr[i].isSorted = true;
  }
  arr[n - 1].isSorted = true;
  
  items.value.forEach(item => item.isSorted = true);

  await sleep(2000);
  if (!animationPaused) {
    resetAnimation();
    startAnimation();
  }
};

const startAnimation = () => {
  if (store.activeAnimation && store.activeAnimation !== selectionSort) {
    store.activeAnimation.pauseAnimation();
  }
  store.activeAnimation = {
    pauseAnimation,
    startAnimation,
  };
  if (animationFrameId) return;
  animationPaused = false;
  animationFrameId = requestAnimationFrame(selectionSort);
  playButton.value.blur();
};

const pauseAnimation = () => {
  if (store.activeAnimation === selectionSort) {
    store.activeAnimation = null;
  }
  animationPaused = true;
  cancelAnimationFrame(animationFrameId);
  animationFrameId = null;
};

const toggleAnimation = () => {
  if (animationPaused) {
    startAnimation();
  } else {
    pauseAnimation();
  }
};

const resetAnimation = () => {
  pauseAnimation();
  items.value = JSON.parse(JSON.stringify(initialItems));
};

let observer;
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      resetAnimation();
      startAnimation();
    } else {
      pauseAnimation();
    }
  });
  observer.observe(playButton.value);
});

onUnmounted(() => {
  observer.disconnect();
});
</script>
