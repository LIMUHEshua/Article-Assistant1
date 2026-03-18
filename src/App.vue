<template>
  <el-config-provider :locale="zhCn">
    <el-container class="app-container" style="height: 100vh;">
      <app-sidebar v-if="!isLoginPage" />
      <el-container direction="vertical">
        <app-header v-if="!isLoginPage" />
        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </el-config-provider>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import AppHeader from '@/components/Layout/AppHeader.vue'
import AppSidebar from '@/components/Layout/AppSidebar.vue'

const route = useRoute()
const isLoginPage = computed(() => route.path === '/login')
</script>

<style>
.app-container {
  height: 100vh;
}
</style>