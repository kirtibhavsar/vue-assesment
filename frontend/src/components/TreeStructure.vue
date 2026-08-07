<template>
  <div ref="chartContainer" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import * as d3 from 'd3';
import { renderD3Tree } from '../utils/d3TreeRendere'
import type { GraphNode } from '../types/graph';

const props = defineProps<{
  data: GraphNode[];
  node: GraphNode | null
}>();

const emit = defineEmits<{
  (e: 'node-click', node: GraphNode): void;
}>();

const chartContainer = ref<HTMLElement | null>(null);
const updateChart = () => {
  if (chartContainer.value) {
    renderD3Tree(chartContainer.value, props.data, props.node, (node) => {
      emit('node-click', node);
    });
  }
};

onMounted(() => {
  updateChart();
});

watch([() => props.data, () => props.node], () => {
  updateChart();
}, { deep: true });

</script>

<style scoped>
.chart-container {
  display: flex;
  justify-content: center;
  background: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
}
</style>