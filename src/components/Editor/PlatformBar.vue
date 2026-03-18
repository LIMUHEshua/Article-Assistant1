<template>
  <div class="platform-bar">
    <el-select v-model="currentPlatform" placeholder="选择发布平台" @change="handlePlatformChange">
      <el-option label="微信公众号" value="wechat" />
      <el-option label="小红书" value="xiaohongshu" />
      <el-option label="知乎" value="zhihu" />
    </el-select>
    <el-button type="primary" @click="handleCopy">复制内容</el-button>
    <el-button type="success" @click="handlePublish" v-if="canDirectPublish">直接发布</el-button>
    <el-button type="info" @click="openAIPanel">AI 助手</el-button>
  </div>
  <div class="preview" v-html="previewHtml"></div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { convertMarkdownToPlatform } from '@/utils/platform'
import { copyRichText } from '@/utils/clipboard'
import { ElMessage } from 'element-plus'

const props = defineProps<{ content: string }>()
const emit = defineEmits(['publish', 'openAI'])

const currentPlatform = ref('wechat')
const previewHtml = ref('')

watch(
  () => props.content,
  () => {
    previewHtml.value = convertMarkdownToPlatform(props.content, currentPlatform.value)
  },
  { immediate: true }
)

const handlePlatformChange = (platform: string) => {
  previewHtml.value = convertMarkdownToPlatform(props.content, platform)
}

const handleCopy = async () => {
  await copyRichText(previewHtml.value)
  ElMessage.success('已复制到剪贴板')
}

const canDirectPublish = computed(() => currentPlatform.value === 'wechat')
const handlePublish = () => {
  emit('publish', { platform: currentPlatform.value, content: previewHtml.value })
}

const openAIPanel = () => {
  emit('openAI')
}
</script>

<style scoped>
.platform-bar {
  margin-bottom: 16px;
  display: flex;
  gap: 12px;
  align-items: center;
}
.preview {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 16px;
  min-height: 300px;
}
</style>