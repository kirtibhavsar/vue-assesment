<script setup lang="ts">
import TreeStructure from './components/TreeStructure.vue'
import axios from 'axios'
import {ref , onMounted} from 'vue'


interface accountTypes {
  name: string
  decription: string
  parent:string
}

interface AccHierarchy extends accountTypes {
  children: AccHierarchy[]
}

const accTypeData = ref<TreeNodeModal[]>([])
const selectedAccountType = ref<AccHierarchy | null>(null)

onMounted(async ()=> {
  try{
    const response = await axios.get<accountTypes[]>('http://localhost:3000/api/graph')

    console.log(response);
    console.log(response.data);

    accTypeData.value= response.data;
    if(accTypeData.value.length > 0) {
      selectedAccountType.value = accTypeData.value[0];
    }
  } catch{}
})

const selectType = (node: AccHierarchy) => {
  selectedAccountType.value = node;
}

</script>

<template>
  <div>
    <div class="account-type-description" v-if="selectedAccountType">
      <label><h4>{{ selectedAccountType.name }}</h4></label><br>
      <label><h5>{{ selectedAccountType.description }}</h5></label>
    </div>
  <div class="tree-structure">
    <ul>
      <li v-for="type in accTypeData" :key="type.name">
       <TreeStructure :type="type" :selected="selectedAccountType" @select="selectType"/>
      </li>
    </ul>
  </div>
  </div>
 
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
