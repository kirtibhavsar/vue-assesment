import * as d3 from 'd3';
import type { GraphNode } from '../types/graph';

export function renderD3Tree(
  container: HTMLElement,
  data: GraphNode[],
  node: GraphNode | null,
  onNodeClick: (node: GraphNode) => void
): void {
  if (!data.length || !container) return;

  // Clear any existing SVG
  d3.select(container).select('svg').remove();

  const width = 1000;
  const height = 600;

  const svg = d3.select(container)
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .append('g')
    .attr('transform', 'translate(80, 60)');

  const stratify = d3.stratify<GraphNode>()
    .id(d => d.name)
    .parentId(d => d.parent);

  const root = stratify(data);

  const treeLayout = d3.tree<GraphNode>().size([height - 120, width - 300]);
  treeLayout(root);

  // Draw links
  svg.selectAll('.link')
    .data(root.links())
    .enter()
    .append('path')
    .attr('class', 'link')
    .attr('d', d3.linkHorizontal<d3.HierarchyLink<GraphNode>, d3.HierarchyPointNode<GraphNode>>()
      .x(d => d.y)
      .y(d => d.x)
    )
    .attr('fill', 'none')
    .attr('stroke', '#ccc')
    .attr('stroke-width', 2);

  // Draw nodes
  const nodes = svg.selectAll<SVGGElement, d3.HierarchyPointNode<GraphNode>>('.node')
    .data(root.descendants() as d3.HierarchyPointNode<GraphNode>[])
    .enter()
    .append('g')
    .attr('class', 'node')
    .attr('transform', d => `translate(${d.y},${d.x})`)
    .style('cursor', 'pointer')
    .on('click', (_, d) => {
      onNodeClick(d.data);
    });

  // Dynamic box width calculation
  const getBoxWidth = (d: d3.HierarchyPointNode<GraphNode>) => {
    const textLength = d.data.name.length;
    return Math.max(100, textLength * 8 + 30);
  };

  nodes.append('rect')
    .attr('width', d => getBoxWidth(d as d3.HierarchyPointNode<GraphNode>))
    .attr('height', 40)
    .attr('x', d => -getBoxWidth(d as d3.HierarchyPointNode<GraphNode>) / 2)
    .attr('y', -20)
    .attr('rx', 4)
    .attr('fill', d => (node && node.name === d.data.name ? '#ff4757' : '#57c2d4'))
    .attr('stroke', d => (node && node.name === d.data.name ? '#c0392b' : '#358599'))
    .attr('stroke-width', d => (node && node.name === d.data.name ? 3 : 2));

  nodes.append('text')
    .attr('dy', '0.32em')
    .attr('text-anchor', 'middle')
    .text(d => (d as d3.HierarchyPointNode<GraphNode>).data.name)
    .attr('fill', '#ffffff')
    .style('font', '13px "Avenir", Helvetica, Arial, sans-serif')
    .style('font-weight', '500');
}