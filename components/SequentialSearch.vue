<template>
  <div class="flex flex-col items-center justify-center h-full">
    <div class="flex items-center justify-center mb-8">
      <div
        v-for="(item, index) in items"
        :key="item.id"
        class="w-16 h-16 rounded-lg flex items-center justify-center text-xl font-bold text-black transition-all duration-500"
        :class="[item.color, { 'border-4 border-red-500': item.isComparing, 'bg-green-500 text-white': item.isFound }]"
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
  { id: 1, value: 64, color: 'bg-white', isComparing: false, isFound: false },
  { id: 2, value: 34, color: 'bg-white', isComparing: false, isFound: false },
  { id: 3, value: 25, color: 'bg-white', isComparing: false, isFound: false },
  { id: 4, value: 12, color: 'bg-white', isComparing: false, isFound: false },
  { id: 5, value: 22, color: 'bg-white', isComparing: false, isFound: false },
  { id: 6, value: 11, color: 'bg-white', isComparing: false, isFound: false },
  { id: 7, value: 90, color: 'bg-white', isComparing: false, isFound: false },
];

const items = ref(JSON.parse(JSON.stringify(initialItems)));
let animationPaused = false;
let animationFrameId = null;
const key = 25;
const playButton = ref(null);

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const sequentialSearch = async () => {
  const arr = items.value;
  const n = arr.length;

  for (let i = 0; i < n; i++) {
    if (animationPaused) return;
    arr[i].isComparing = true;
    await sleep(500);

    if (arr[i].value === key) {
      arr[i].isFound = true;
      await sleep(2000);
      if (!animationPaused) {
        resetAnimation();
        startAnimation();
      }
      return;
    }

    arr[i].isComparing = false;
  }
  await sleep(2000);
  if (!animationPaused) {
    resetAnimation();
    startAnimation();
  }
};

const startAnimation = () => {
  if (store.activeAnimation && store.activeAnimation !== sequentialSearch) {
    store.activeAnimation.pauseAnimation();
  }
  store.activeAnimation = {
    pauseAnimation,
    startAnimation,
  };
  if (animationFrameId) return;
  animationPaused = false;
  animationFrameId = requestAnimationFrame(sequentialSearch);
  playButton.value.blur();
};

const pauseAnimation = () => {
  if (store.activeAnimation === sequentialSearch) {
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
