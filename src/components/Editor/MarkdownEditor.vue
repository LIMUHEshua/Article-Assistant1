<template>
  <div ref="editorRef" class="vditor-container"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import Vditor from 'vditor'

const props = defineProps<{
  modelValue: string
  placeholder?: string
  height?: number
}>()

const emit = defineEmits(['update:modelValue', 'change'])

const editorRef = ref<HTMLElement>()
let vditor: Vditor | null = null

onMounted(() => {
  vditor = new Vditor(editorRef.value!, {
    height: props.height || 600,
    placeholder: props.placeholder || '开始写作...',
    mode: 'ir',
    toolbar: [
      'emoji', 'headings', 'bold', 'italic', 'strike', 'link', '|',
      'list', 'ordered-list', 'check', 'outdent', 'indent', '|',
      'quote', 'line', 'code', 'inline-code', 'insert-before', 'insert-after', '|',
      'upload', 'table', 'undo', 'redo', '|',
      'edit-mode', 'content-theme', 'code-theme', 'export'
    ],
    cache: { enable: false },
    after: () => {
      if (vditor) {
        vditor.setValue(props.modelValue)
      }
    },
    input: (value: string) => {
      emit('update:modelValue', value)
      emit('change', value)
    }
  })
})

onBeforeUnmount(() => {
  vditor?.destroy()
})

watch(() => props.modelValue, (newVal) => {
  if (vditor && newVal !== vditor.getValue()) {
    vditor.setValue(newVal)
  }
})
</script>

<style scoped>
.vditor-container {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
}
</style>