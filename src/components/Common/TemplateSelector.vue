<template>
  <el-select v-model="selectedId" placeholder="选择模板" @change="handleChange">
    <el-option
      v-for="item in templates"
      :key="item.id"
      :label="item.name"
      :value="item.id"
    />
  </el-select>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  templates: Array<{ id: string; name: string }>
  modelValue: string
}>()

const emit = defineEmits(['update:modelValue'])

const selectedId = ref(props.modelValue)

const handleChange = (val: string) => {
  emit('update:modelValue', val)
}
</script>