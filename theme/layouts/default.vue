<!-- theme/layouts/default.vue -->
<template>
  <div class="slidev-layout default">
    <div class="flex flex-col h-full">
      <header class="mb-4">
        <h1 class="text-2xl">{{ $slidev.frontmatter.title }}</h1>
      </header>
      <main class="flex-grow">
        <slot />
      </main>
      <footer class="mt-4 text-right text-xs">
        <span>{{ $slidev.nav.currentPage }} / {{ $slidev.nav.total }}</span>
      </footer>
    </div>
  </div>
</template>
