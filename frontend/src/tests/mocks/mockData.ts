import type { GraphNode } from '@/types/graph';

export const mockGraphNodes: GraphNode[] = [
  { name: 'A', description: 'Root Node A', parent: '' },
  { name: 'B', description: 'Child Node B', parent: 'A' },
  { name: 'B-1', description: 'Sub-child Node B-1', parent: 'B' }
];

export const mockApiResponse = {
  data: mockGraphNodes
};