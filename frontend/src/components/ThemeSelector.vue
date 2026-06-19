<template>
  <div class="bg-gray-900 rounded-xl p-4 border border-gray-700">
    <h3 class="text-lg font-bold text-green-400 mb-3">外观设置</h3>

    <div class="space-y-4">
      <div>
        <label class="block text-sm text-gray-400 mb-2">棋盘主题</label>
        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="theme in BOARD_THEMES"
            :key="theme.id"
            @click="store.setTheme(theme.id)"
            class="p-2 rounded-lg border-2 transition-all hover:scale-105"
            :class="store.currentThemeId === theme.id ? 'border-green-500 ring-2 ring-green-500/30' : 'border-gray-700 hover:border-gray-600'"
            :title="theme.name"
          >
            <div
              class="w-full aspect-square rounded-md mb-1"
              :style="{ backgroundColor: theme.background, border: `1px solid ${theme.gridLine}` }"
            >
              <div
                class="w-full h-full flex items-center justify-center"
              >
                <div
                  class="w-2 h-2 rounded-full"
                  :style="{ backgroundColor: theme.starPoint }"
                />
              </div>
            </div>
            <span class="text-xs text-gray-300 block truncate">{{ theme.name }}</span>
          </button>
        </div>
      </div>

      <div>
        <label class="block text-sm text-gray-400 mb-2">棋子样式</label>
        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="style in STONE_STYLES"
            :key="style.id"
            @click="store.setStoneStyle(style.id)"
            class="p-2 rounded-lg border-2 transition-all hover:scale-105"
            :class="store.currentStoneStyleId === style.id ? 'border-green-500 ring-2 ring-green-500/30' : 'border-gray-700 hover:border-gray-600'"
            :title="style.name"
          >
            <div class="flex gap-0.5 mb-1 justify-center">
              <div
                class="w-3 h-3 rounded-full"
                :style="{
                  background: `radial-gradient(circle at 30% 30%, ${style.black.inner}, ${style.black.outer})`,
                  border: `1px solid ${style.black.border}`
                }"
              />
              <div
                class="w-3 h-3 rounded-full"
                :style="{
                  background: `radial-gradient(circle at 30% 30%, ${style.white.inner}, ${style.white.outer})`,
                  border: `1px solid ${style.white.border}`
                }"
              />
            </div>
            <span class="text-xs text-gray-300 block text-center truncate">{{ style.name }}</span>
          </button>
        </div>
      </div>

      <div class="pt-2 border-t border-gray-800">
        <div class="flex items-center justify-between text-sm">
          <span class="text-gray-500">当前主题</span>
          <span class="text-gray-300">{{ store.currentTheme.name }}</span>
        </div>
        <div class="flex items-center justify-between text-sm mt-1">
          <span class="text-gray-500">棋子样式</span>
          <span class="text-gray-300">{{ store.currentStoneStyle.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useGameStore } from '../store/game';
import { BOARD_THEMES, STONE_STYLES } from '../types';

const store = useGameStore();
</script>
