import { ref } from 'vue';
import type { GraphNode } from '@/types/graph';
import api from '@/services/api';

export function useTreeData(){
    const treeData = ref<GraphNode[]>([])
    const selectedNode = ref<GraphNode | null>(null)

    const fetchTreeData = async ():Promise<void> => {
        try{
            const data = await api.getGraphData();
            treeData.value = data;
            console.log("Fetched tree data:", treeData.value);
        } catch (error) {
            console.error("Error fetching tree data:", error);
        }
    }

    const openModel = (nodeData: GraphNode):void => {
        selectedNode.value = nodeData;
    }

    const closeModel = ():void => {
        selectedNode.value = null;
    }
    
    return{
        openModel,
        closeModel,
        treeData,
        fetchTreeData,
        selectedNode
    };
}