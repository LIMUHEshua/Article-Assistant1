import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getTemplates, createTemplate, updateTemplate, deleteTemplate } from '@/api/template'

export interface PromptTemplate {
  id: string
  name: string
  description: string
  content: string
  variables: string[]
  isPublic: boolean
  userId: string
  createdAt: string
}

export const useTemplateStore = defineStore('template', () => {
  const templates = ref<PromptTemplate[]>([])
  const loading = ref(false)

  async function fetchTemplates() {
    loading.value = true
    try {
      const res = await getTemplates()
      templates.value = res.data
    } finally {
      loading.value = false
    }
  }

  async function addTemplate(template: Partial<PromptTemplate>) {
    const res = await createTemplate(template)
    templates.value.push(res.data)
  }

  async function updateTemplateById(id: string, data: Partial<PromptTemplate>) {
    const res = await updateTemplate(id, data)
    const index = templates.value.findIndex(t => t.id === id)
    if (index !== -1) templates.value[index] = res.data
  }

  async function removeTemplate(id: string) {
    await deleteTemplate(id)
    templates.value = templates.value.filter(t => t.id !== id)
  }

  return { templates, loading, fetchTemplates, addTemplate, updateTemplateById, removeTemplate }
})