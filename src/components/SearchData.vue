<script setup>
import { computed } from 'vue';
const prop = defineProps({
  data: Array
})
const dataArr = computed(() => {
  return prop.data
})
import { useRouter } from 'vue-router'
const router = useRouter()
function showDesc(item) {
  console.log(item)
  router.push(`/subject/${item}`)
}
</script>

<template>
  <div class="SearchData">
    <el-col v-for="item in dataArr" :key="item.id" @click="showDesc(item.id)">
      <!-- {{ item.id }} -->
      <el-row :gutter="20">
        <el-col :span="6">
          <el-image :src="item.images.small" />
        </el-col>
        <el-col :span="18">
          <h3>{{ item.name_cn ? item.name_cn : item.name }} <el-text>{{ item.name || '' }}</el-text></h3>
          <el-tag v-if="item.platform && item.platform.length != 0" type="primary">{{ item.platform }}</el-tag>
          <el-tag type="primary" v-if="item.type == 3">音乐</el-tag>
          <span v-if="item.total_episodes != 0"><el-tag type="success">共 {{ item.total_episodes }}
              话</el-tag></span>
          <el-tag type="info">{{ item.collection.doing + item.collection.wish + item.collection.collect }} 人在关注</el-tag>
          <el-tag type="warning">{{ item.rating.score }} 分 / {{ item.rating.rank != 0 ? item.rating.rank + ' 名' : '暂无排名'
            }}
          </el-tag>
        </el-col>
      </el-row>
    </el-col>
  </div>

</template>

<style>
.el-tag {
  margin-right: 5px;
}
</style>