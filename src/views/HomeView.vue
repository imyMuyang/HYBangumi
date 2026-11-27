<!-- src/views/Home.vue -->
<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import DailyData from '../components/TodayData.vue'

const date = ref(new Date())
const weeks = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']

// 1. 初始化时先读取本地缓存，刷新页面瞬间就有数据，不会白等
const CACHE_KEY = 'bgm_calendar_cache'
const cached = localStorage.getItem(CACHE_KEY)
const calendarData = ref(cached ? JSON.parse(cached) : [])

// 2. 请求最新数据并更新缓存
const fetchCalendar = async () => {
  try {
    const res = await axios.get('https://api.bgm.tv/calendar', {
      timeout: 8000 // 设置 8 秒超时，防止请求无限期挂起
    })
    if (Array.isArray(res.data) && res.data.length > 0) {
      calendarData.value = res.data
      // 存入本地缓存
      localStorage.setItem(CACHE_KEY, JSON.stringify(res.data))
    }
  } catch (err) {
    console.error('刷新获取每日放送失败：', err)
  }
}

onMounted(() => {
  fetchCalendar()
})
</script>

<template>
  <div style="padding: 20px;">
    <h2>
      每日放送
      <el-text type="info">
        {{ date.getFullYear() }} 年 {{ date.getMonth() + 1 }} 月
        {{ date.getDate() }} 日 {{ weeks[date.getDay()] }}
      </el-text>
    </h2>
    <el-divider />

    <!-- 传入数据 -->
    <DailyData :data="calendarData" />
  </div>
</template>
