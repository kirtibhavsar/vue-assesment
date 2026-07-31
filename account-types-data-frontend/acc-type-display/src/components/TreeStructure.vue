<script setup lang="ts">
interface Props {
    type: string
    selected: string | null
}

const props = defineProps<Props>();

defineEmits<{
    (e: 'select',type: string): void
}>()
</script>

<template>
    <div class="account-type-details">

        <div class="type-box"
        :class="{ active: selected?.name === type.name}"
        @click="$emit('select', type)"
        >
            {{ type.name }}
        </div>
        <div v-if="type.children && type.children.length > 0" >
            <ul>
                <li v-for="child in type.children" :key="child.name">
                    <TreeStructure :type="child" :selected="selected" @select="$emit('select', $event)"/>
                </li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
.type-box {
    border:1px solid #777;
    padding: 8px 16px;
    cursor: pointer;
}
ul{
    list-style-type:none;
    padding-left: 20px;
}

.type-box.active{
    background-color: #75c6cc;
}
</style>