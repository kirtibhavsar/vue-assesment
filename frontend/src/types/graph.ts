export interface GraphNode {
    name: string;
    description: string;
    parent: string | null;
}

export interface ApiResponse {
    data: GraphNode[];
}