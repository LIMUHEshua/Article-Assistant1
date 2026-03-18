<template>
  <div class="templates-view">
    <el-button type="primary" @click="handleAdd">新建模板</el-button>
    <el-table :data="templateStore.templates" style="width: 100%; margin-top: 20px;">
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="description" label="描述" />
      <el-table-column prop="variables" label="变量">
        <template #default="{ row }">
          {{ row.variables.join(', ') }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="{ row }">
          <el-button size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑模板' : '新建模板'">
      <el-form :model="form" label-width="80px">
        <el-form-item label="名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" />
        </el-form-item>
        <el-form-item label="模板内容">
          <el-input v-model="form.content" type="textarea" :rows="6" />
        </el-form-item>
        <el-form-item label="变量">
          <el-select v-model="form.variables" multiple filterable allow-create default-first-option>
            <el-option label="content" value="content" />
            <el-option label="title" value="title" />
            <el-option label="keywords" value="keywords" />
          </el-select>
          <div class="tip">使用 <code v-pre>{{变量名}}</code> 在模板中引用变量</div>
        </el-form-item>
        <el-form-item label="公开">
          <el-switch v-model="form.isPublic" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveTemplate">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useTemplateStore } from '@/stores/template'

const templateStore = useTemplateStore()
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({
  id: '',
  name: '',
  description: '',
  content: '',
  variables: [] as string[],
  isPublic: false,
})

onMounted(() => {
  templateStore.fetchTemplates()
})

const handleAdd = () => {
  isEdit.value = false
  form.value = { id: '', name: '', description: '', content: '', variables: [], isPublic: false }
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  isEdit.value = true
  form.value = { ...row }
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm('确定删除该模板吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await templateStore.removeTemplate(row.id)
    ElMessage.success('删除成功')
  })
}

const saveTemplate = async () => {
  if (isEdit.value) {
    await templateStore.updateTemplateById(form.value.id, form.value)
    ElMessage.success('更新成功')
  } else {
    await templateStore.addTemplate(form.value)
    ElMessage.success('创建成功')
  }
  dialogVisible.value = false
}
</script>

<style scoped>
.tip {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
}
</style>