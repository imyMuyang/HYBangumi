<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const props = defineProps({
  data: {
    type: [Array, Object],
    default: () => []
  }
})
const list = computed(() => {
  return props.data
})
const todayData = computed(() => {
  if (list.value.length === 0) return null
  const jsDay = new Date().getDay()
  const bgmWeekdayId = jsDay === 0 ? 7 : jsDay
  return (
    list.value.find(item => item.weekday.id === bgmWeekdayId) || list.value[0]
  )
})
const todayItems = computed(() => todayData.value?.items || [])
const totalCount = computed(() => {
  return list.value.reduce(
    (acc, dayItem) => acc + (dayItem?.items?.length ?? 0),
    0
  )
})

function showDesc(item) {
  console.log(item)
  router.push(`/subject/${item}`)
}

</script>

<template>
  <div v-if="todayData">
    <h3 style="margin-bottom: 16px">
      ON AIR
      <el-text>本季度共 {{ totalCount }} 部番组，今日上映
        {{ todayItems.length }} 部。</el-text>
    </h3>

    <el-row :gutter="16">
      <el-col v-for="anime in todayItems" :key="anime.id" :xs="24" :sm="12" :md="8" style="margin-bottom: 16px">
        <el-card shadow="hover" style="white-space: nowrap" @click="showDesc(anime.id)">
          <div style="font-weight: bold; overflow: hidden; text-overflow: ellipsis">
            {{ anime.name }}
          </div>
          <el-text size="small">{{ anime.name_cn || anime.name }}</el-text>
          <div>
            <el-text size="small">
              评分 {{ anime.rating?.score || '暂无' }}
            </el-text>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>

  <el-empty v-else description="正在加载今日放送..." />
</template>
