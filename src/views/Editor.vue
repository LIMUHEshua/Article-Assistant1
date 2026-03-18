<template>
  <div class="editor-view">
    <platform-bar :content="content" @publish="handlePublish" @openAI="aiPanelVisible = true" />
    <markdown-editor v-model="content" />
    <ai-panel
      v-model:visible="aiPanelVisible"
      :article-content="content"
      @apply="applyAIResult"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import MarkdownEditor from '@/components/Editor/MarkdownEditor.vue'
import PlatformBar from '@/components/Editor/PlatformBar.vue'
import AIPanel from '@/components/Editor/AIPanel.vue'

const content = ref('# 你好，世界！\n\n这是一个 **Markdown** 编辑器。')
const aiPanelVisible = ref(false)

const handlePublish = (data: { platform: string; content: string }) => {
  ElMessage.success(`已发布到 ${data.platform}`)
}

const applyAIResult = (result: string) => {
  // 将 AI 生成结果插入到编辑器光标位置（简化处理，直接追加）
  content.value += '\n\n' + result
  ElMessage.success('已应用到文章')
}
</script>

<style scoped>
.editor-view {
  height: 100%;
}
</style>