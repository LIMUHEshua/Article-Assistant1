<template>
  <el-aside width="200px" class="app-sidebar">
    <div class="logo">Markdown Publisher</div>
    <el-menu :router="true" :default-active="route.path">
      <el-menu-item index="/">
        <el-icon><edit /></el-icon>
        <span>编辑器</span>
      </el-menu-item>
      <el-menu-item index="/templates">
        <el-icon><collection /></el-icon>
        <span>模板管理</span>
      </el-menu-item>
      <el-menu-item index="/dashboard">
        <el-icon><data-analysis /></el-icon>
        <span>数据看板</span>
      </el-menu-item>
      <el-menu-item index="/settings">
        <el-icon><setting /></el-icon>
        <span>设置</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Edit, Collection, DataAnalysis, Setting } from '@element-plus/icons-vue'

const route = useRoute()
</script>

<style scoped>
.app-sidebar {
  background-color: #304156;
  color: #fff;
}
.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  border-bottom: 1px solid #1f2d3a;
}
.el-menu {
  border-right: none;
  background-color: #304156;
}
.el-menu-item {
  color: #bfcbd9;
}
.el-menu-item.is-active {
  color: #409eff;
  background-color: #263445;
}
.el-menu-item:hover {
  background-color: #263445;
}
</style>