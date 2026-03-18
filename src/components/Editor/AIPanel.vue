<template>
  <el-drawer v-model="visible" title="AI 助手" size="30%">
    <el-form label-position="top">
      <el-form-item label="选择模板">
        <el-select v-model="selectedTemplate" placeholder="请选择" filterable>
          <el-option-group label="官方推荐">
            <el-option
              v-for="item in officialTemplates"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-option-group>
          <el-option-group label="我的模板">
            <el-option
              v-for="item in userTemplates"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-option-group>
        </el-select>
      </el-form-item>

      <el-form-item label="变量填写" v-if="variables.length">
        <el-form
          v-for="(value, key) in variableValues"
          :key="key"
          :label="key"
        >
          <el-input v-model="variableValues[key]" :placeholder="`请输入${key}`" />
        </el-form>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleGenerate" :loading="generating">
          生成
        </el-button>
      </el-form-item>
    </el-form>

    <el-divider />

    <div v-if="result" class="result-box">
      <h4>生成结果：</h4>
      <el-input
        type="textarea"
        :rows="8"
        v-model="result"
        readonly
      />
      <el-button class="mt-2" type="success" @click="applyResult">
        应用到文章
      </el-button>
    </div>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { generateAI } from '@/api/ai'

const props = defineProps<{
  visible: boolean
  articleContent: string
}>()

const emit = defineEmits(['update:visible', 'apply'])

// 模拟模板数据
const officialTemplates = ref([
  { id: 'title-gen', name: '标题生成', variables: ['content'] },
  { id: 'polish', name: '内容润色', variables: ['content'] },
  { id: 'expand', name: '内容扩写', variables: ['content'] },
])

const userTemplates = ref([
  { id: 'my-template-1', name: '我的爆款模板', variables: ['content', 'keywords'] },
])

const selectedTemplate = ref('')
const variables = ref<string[]>([])
const variableValues = ref<Record<string, string>>({})
const generating = ref(false)
const result = ref('')

watch(selectedTemplate, (newId) => {
  if (!newId) return
  const template = [...officialTemplates.value, ...userTemplates.value].find(t => t.id === newId)
  if (template) {
    variables.value = template.variables || []
    variableValues.value = {}
    if (variables.value.includes('content')) {
      variableValues.value.content = props.articleContent
    }
  }
})

const handleGenerate = async () => {
  generating.value = true
  try {
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    result.value = `这是根据模板 "${selectedTemplate.value}" 生成的结果。\n变量值：${JSON.stringify(variableValues.value, null, 2)}`
  } catch (error) {
    ElMessage.error('生成失败')
  } finally {
    generating.value = false
  }
}

const applyResult = () => {
  emit('apply', result.value)
  emit('update:visible', false)
}
</script>

<style scoped>
.result-box {
  margin-top: 20px;
}
.mt-2 {
  margin-top: 10px;
}
</style>