<script lang="ts" setup>
import type { GraphNode } from './types/graph'
defineProps<{
    node: GraphNode | null
}>();

defineEmits<{
  (e: 'close'): void;
}>();

</script>
<template>
    <div class=modal-overlay>
        <div class="modal-content" v-if="node">
            <div class="header">
                <p><strong>{{ node?.name }} </strong></p>
                <button @click="$emit('close')" class="close-btn">&times;</button>   
            </div>
            <p>{{ node?.description }} </p>
        </div>
    </div>

</template>
<style scoped>
.modal-overlay {
    position: relative;
    width: max-content; 
    height: max-content;
    justify-content: center;
    align-items: center;
    border: 1px solid black;
    margin: 0;
}

.modal-content {
  background: white; 
  padding: 20px; 
  height: auto;
  width: max-content;
  position: fixed;
  left: 25px;
  bottom:20px;
  border-radius: 12px;
  border: 1px solid var(--accent-color);
  box-shadow: 0 10px 30px rgba(0,0,0,0.5), 0 0 15px rgba(0, 230, 118, 0.3); /* Subtle glow */
  animation: slideInLeft 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.header {
    border-bottom: 1px solid #5f53532f;
    display:flex;
    justify-content: space-between;
}

.close-btn{
    background: none;
    border: none;
    font-size: 1.8rem;
    line-height: 1;
    font-weight: 300;
    color: var(--text-secondary);
    cursor: pointer;
    padding: 0;
    margin-left: 20px;
    transition: all 0.3s ease;
}
</style>