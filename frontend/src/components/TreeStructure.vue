<template>
  <div ref="chartContainer" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import * as d3 from 'd3';
import type { GraphNode } from '../types/graph';

const props = defineProps<{
  data: GraphNode[];
}>();

const emit = defineEmits<{
  (e: 'node-click', node: GraphNode): void;
}>();

const chartContainer = ref<HTMLElement | null>(null);

const renderChart = (): void => {
  if (!props.data.length || !chartContainer.value) return;

  d3.select(chartContainer.value).select('svg').remove();

  const width = 800;
  const height = 500;

  const svg = d3.select(chartContainer.value)
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .append('g')
    .attr('transform', 'translate(50, 50)');

  const stratify = d3.stratify<GraphNode>()
    .id(d => d.name)
    .parentId(d => d.parent);

  const root = stratify(props.data);

  const treeLayout = d3.tree<GraphNode>().size([height - 100, width - 200]);
  treeLayout(root);

  // Draw links
  svg.selectAll('.link')
    .data(root.links())
    .enter()
    .append('path')
    .attr('class', 'link')
    .attr('d', d3.linkHorizontal<d3.HierarchyLink<GraphNode, GraphNode>, d3.HierarchyPointNode<GraphNode>>()
      .x(d => d.y)
      .y(d => d.x)
    )
    .attr('fill', 'none')
    .attr('stroke', '#ccc')
    .attr('stroke-width', 2);

  // Draw nodes
  const nodes = svg.selectAll('.node')
    .data(root.descendants())
    .enter()
    .append('g')
    .attr('class', 'node')
    .attr('transform', d => `translate(${d.y},${d.x})`)
    .style('cursor', 'pointer')
    .on('click', (event: MouseEvent, d: d3.HierarchyPointNode<GraphNode>) => {
      emit('node-click', d.data);
    });

    const getBoxWidth = (d: d3.HierarchyPointNode<GraphNode>) => {
    const textLength = d.data.name.length;
    return Math.max(100, textLength * 8 + 30);
  };

  nodes.append('rect')
    .attr('width', 150)
    .attr('height', 40)
    .attr('x', d => -getBoxWidth(d) / 2)
    .attr('y', -20)
    .attr('rx', 4)
    .attr('fill', '#57c2d4')
    .attr('stroke', '#358599')
    .attr('stroke-width', 2);

  nodes.append('text')
    .attr('dy', '0.32em')
    .attr('text-anchor', 'middle')
    .text(d => d.data.name)
    .attr('fill', '#2c3e50')
    .style('font-size', '13px')
    .style('max-width', '200px')
    .style('word-wrap', 'break-word')
};

onMounted(() => {
  renderChart();
});

watch(() => props.data, () => {
  renderChart();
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