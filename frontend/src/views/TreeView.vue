<script lang="ts" setup>
import { useTreeData } from '../composables/useTreeData'
import {ref , onMounted} from 'vue'
import TreeStructure from '../components/TreeStructure.vue'
import  DescriptionBlock from '../components/DescriptionBlock.vue'


const {
    treeData,
    fetchTreeData,
    openModel,
    selectedNode,
    closeModel
} = useTreeData();

onMounted(async () => {
 fetchTreeData();
})

const selectType = (node: AccHierarchy) => {
  selectedAccountType.value = node;
}
</script>
<template>
    <main class="dashboard-main">
      <h2>Tree Graph Visualizer Dashboard</h2>
      <p class="dashboard-subtitle">Click on any node in the chart below to view its details</p>
        <TreeStructure 
        :data="treeData"
        :node="selectedNode"
        @node-click="openModel"
        />

        <DescriptionBlock
        :node="selectedNode"
        @close="closeModel"
        />
    </main>
</template>
<style>
.account-type-description {
  display: flex;
  gap: 20px;
}
.tree-structure {
  flex: 2;
  border: 1px solid #ddd;
  padding: 20px;
}
</style>