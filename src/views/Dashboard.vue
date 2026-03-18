<template>
  <div class="dashboard-view">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card>
          <template #header>文章总数</template>
          <div class="stat-number">128</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <template #header>本月发布</template>
          <div class="stat-number">32</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <template #header>粉丝增长</template>
          <div class="stat-number">+520</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <template #header>阅读量</template>
          <div class="stat-number">12.3k</div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <template #header>近期发布趋势</template>
          <div ref="trendChart" style="height: 300px;"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>平台阅读占比</template>
          <div ref="pieChart" style="height: 300px;"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const trendChart = ref<HTMLElement>()
const pieChart = ref<HTMLElement>()

onMounted(() => {
  // 趋势图
  const trend = echarts.init(trendChart.value!)
  trend.setOption({
    xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
    yAxis: { type: 'value' },
    series: [{ data: [5, 8, 6, 10, 9, 12, 15], type: 'line', smooth: true }],
  })

  // 饼图
  const pie = echarts.init(pieChart.value!)
  pie.setOption({
    tooltip: { trigger: 'item' },
    series: [
      {
        name: '阅读来源',
        type: 'pie',
        radius: '50%',
        data: [
          { value: 1048, name: '微信公众号' },
          { value: 735, name: '小红书' },
          { value: 580, name: '知乎' },
        ],
      },
    ],
  })
})
</script>

<style scoped>
.stat-number {
  font-size: 28px;
  font-weight: bold;
  text-align: center;
  line-height: 60px;
}
</style>