<template>
  <div class="settings-view">
    <el-card header="个人设置">
      <el-form :model="form" label-width="120px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" disabled />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item label="新密码">
          <el-input v-model="form.newPassword" type="password" placeholder="不修改请留空" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveSettings">保存修改</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card header="平台配置" style="margin-top: 20px;">
      <el-form :model="platformConfig" label-width="150px">
        <el-form-item label="微信公众号 AppID">
          <el-input v-model="platformConfig.wechatAppId" placeholder="可选，用于直接发布" />
        </el-form-item>
        <el-form-item label="微信公众号 AppSecret">
          <el-input v-model="platformConfig.wechatAppSecret" type="password" placeholder="可选" />
        </el-form-item>
        <el-form-item label="图床配置（七牛云）">
          <el-input v-model="platformConfig.qiniuAccessKey" placeholder="AccessKey" />
          <el-input v-model="platformConfig.qiniuSecretKey" type="password" placeholder="SecretKey" />
          <el-input v-model="platformConfig.qiniuBucket" placeholder="存储空间名称" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="savePlatformConfig">保存配置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()

const form = ref({
  username: userStore.userInfo?.username || '',
  email: userStore.userInfo?.email || '',
  newPassword: '',
})

const platformConfig = ref({
  wechatAppId: '',
  wechatAppSecret: '',
  qiniuAccessKey: '',
  qiniuSecretKey: '',
  qiniuBucket: '',
})

const saveSettings = () => {
  ElMessage.success('设置已保存（模拟）')
}

const savePlatformConfig = () => {
  ElMessage.success('平台配置已保存（模拟）')
}
</script>