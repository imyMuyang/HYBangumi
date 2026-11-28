<script setup>
import { ref, onMounted, nextTick } from 'vue'
import axios from 'axios'
import * as echarts from 'echarts'
import 'element-plus/theme-chalk/display.css'
const props = defineProps({ id: Number })
const data = ref(null)
const chart = ref(null)

onMounted(async () => {
  try {
    const res = await axios.get('https://api.bgm.tv/v0/subjects/' + props.id)
    data.value = res.data
    await nextTick()
    const myChart = echarts.init(chart.value)
    const count = data.value.rating?.count
    const chartData = Array.isArray(count)
      ? count
      : Array.from({ length: 10 }, (_, i) => count?.[i + 1] || 0)

    const option = {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', data: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] },
      yAxis: { type: 'value' },
      series: [{ name: '评分人数', type: 'bar', data: chartData }]
    }

    document.title = `${data.value.name_cn ? data.value.name_cn : data.value.name} - HYBangumi`
    myChart.setOption(option)
  } catch (err) {
    console.error('获取条目信息失败：', err)
  }
})

function parseKv(info) {
  if (!info || info.value == null) return ''
  const value = info.value
  if (typeof value === 'string') return value
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (item == null) return ''
        if (typeof item === 'string') return item
        if (item.k) return `${item.k}: ${item.v}`
        return item.v != null ? item.v : ''
      })
      .join(' / ')
  }
  return String(value)
}

</script>

<template>
  <div v-if="data">
    <div v-if="data" class="hidden-xs-only">
      <h3>{{ data.name_cn ? data.name_cn : data.name }} <el-text>{{ data.name || '' }}</el-text></h3>
      <el-row :gutter="20">
        <el-col :span="6">
          <el-image :src="data.images.common" />
          <el-divider></el-divider>
          <el-collapse>
            <el-collapse-item title="更多信息" name="1">
              <div v-for="info in data.infobox" :key="info.key"> <el-text> {{ info.key }}: {{ parseKv(info) }}</el-text>
              </div>
            </el-collapse-item>
          </el-collapse>
        </el-col>
        <el-col :span="18">
          <el-tag type="primary" v-if="data.platform">{{ data.platform }}</el-tag>
          <el-tag type="primary" v-if="data.type == 3">音乐</el-tag>
          <el-tag type="success" v-if="data.total_episodes != 0">共 {{ data.total_episodes }}
            {{ data.type === 1 ? '话' : data.type === 2 ? '集' : data.type === 3 ? '首' : '单位' }}</el-tag>
          <el-tag type="info">{{ data.collection.doing + data.collection.wish + data.collection.collect }} 人在关注</el-tag>
          <el-tag type="warning">{{ data.rating.score > 0 ? data.rating?.score + ' 分' : '暂无分数' }} /
            {{ data.rating?.rank ? data.rating.rank + ' 名' : '暂无排名' }}</el-tag>
          <el-divider></el-divider>
          <p>首发于 {{ data.date }}</p>
          <p>
            {{ data.summary || '暂无简介……' }}
          </p>
          <el-divider></el-divider>
          <div>
            <el-text>大家把 {{ data.name_cn ? data.name_cn : data.name }} 标注为：</el-text>
            <el-tag v-for="tag in data.tags" :key="tag.count">{{ tag.name }}</el-tag>
          </div>
        </el-col>
      </el-row>
    </div>
    <div v-if="data" class="hidden-sm-and-up">
      <el-image :src="data.images.large" style="justify-content: center; display: flex;"/>
      <h3>{{ data.name_cn ? data.name_cn : data.name }} <el-text>{{ data.name || '' }}</el-text></h3>
      <el-tag type="primary" v-if="data.platform">{{ data.platform }}</el-tag>
      <el-tag type="primary" v-if="data.type == 3">音乐</el-tag>
      <el-tag type="success" v-if="data.total_episodes != 0">共 {{ data.total_episodes }}
        {{ data.type === 1 ? '话' : data.type === 2 ? '集' : data.type === 3 ? '首' : '单位' }}</el-tag>
      <el-tag type="info">{{ data.collection.doing + data.collection.wish + data.collection.collect }} 人在关注</el-tag>
      <el-tag type="warning">{{ data.rating.score > 0 ? data.rating?.score + ' 分' : '暂无分数' }} /
        {{ data.rating?.rank ? data.rating.rank + ' 名' : '暂无排名' }}</el-tag>
      <el-divider></el-divider>
      <p>首发于 {{ data.date }}</p>
      <p>
        {{ data.summary || '暂无简介……' }}
      </p>
      <el-divider></el-divider>
      <div>
        <el-text>大家把 {{ data.name_cn ? data.name_cn : data.name }} 标注为：</el-text>
        <el-tag v-for="tag in data.tags" :key="tag.count">{{ tag.name }}</el-tag>
      </div>
      <el-divider></el-divider>
      <el-collapse>
        <el-collapse-item title="更多信息" name="1">
          <div v-for="info in data.infobox" :key="info.key"> <el-text> {{ info.key }}: {{ parseKv(info) }}</el-text>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
    <el-divider></el-divider>
    <el-card>
      <h3>评分明细</h3>
      <div v-if="Object.values(data.rating.count).reduce((sum, val) => sum + val, 0) > 0">
        <el-text>共有 {{Object.values(data.rating.count).reduce((sum, val) => sum + val, 0)}} 人评分。</el-text>
        <el-text v-if="Object.values(data.rating.count).reduce((sum, val) => sum + val, 0) <= 50">评分人数较少，仅供参考。</el-text>
        <div style="width: 100%; height: 400px;" ref="chart"
          v-if="Object.values(data.rating.count).reduce((sum, val) => sum + val, 0) > 0"></div>
      </div>
      <el-empty v-else description="无人评分，暂无数据"></el-empty>
    </el-card>
  </div>
  <el-empty v-else description="正在加载条目信息..." />
</template>

<style scoped>
.el-tag {
  margin-right: 5px;
}
</style>