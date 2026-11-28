<script setup>
import { ref, onMounted, watch } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router'
import axios from 'axios'
import SearchData from '../components/SearchData.vue'
import 'element-plus/theme-chalk/display.css'
const router = useRouter()
const route = useRoute()
const searchText = ref(route.query.keyword || null)
const type = ref(route.query.type != null ? Number(route.query.type) : 0)
const page = ref(route.query.page || 1)
const lastSearchText = ref(route.query.keyword || null)


const searchOptions = [
  {
    value: 0,
    label: '全部',
  },
  {
    value: 2,
    label: '动画',
  },
  {
    value: 1,
    label: '书籍',
  },
  {
    value: 3,
    label: '音乐',
  },
  {
    value: 4,
    label: '游戏',
  },
  {
    value: 6,
    label: '三次元',
  },
]

const search = () => {
  // console.log(searchText.value, type.value, pg, page.value)
  if (searchText.value != lastSearchText.value && lastSearchText.value != null) {
    lastSearchText.value = searchText.value
    console.log("搜索内容切换，从 offset 0 开始")
    page.value = 1
  }

  axios.post(`https://api.bgm.tv/v0/search/subjects?offset=${((page.value) - 1) * 10}`, {
    "keyword": searchText.value,
    "filter": {
      "type": type.value != 0 ? [Number(type.value)] : [1, 2, 3, 4, 6]
    },
  }
  ).then(function (response) {
    router.push({
      name: 'search',
      query: {
        keyword: searchText.value,
        type: type.value,
        page: page.value
      }
    })
    if (response.data.data.length === 0 && page.value != 1) {
      console.log("越界")
      page.value = 1
    }
    searchResult.value = response.data
  })
    .catch(function (error) {
      console.log(error);
    })
}

const searchResult = ref(null)

onMounted(() => {
  if (route.query.keyword) {
    search(route.query.page || 1)
  }

  watch(page, () => {
    search()
  })
})


</script>

<template>
  <div>
    <h2>条目搜索</h2>
    <el-row :gutter="20" class="hidden-xs-only">
      <el-col :span="12"><el-input v-model="searchText" size="large" placeholder="请输入条目名称" @keydown.enter="search(page)"
          :prefix-icon="Search"></el-input></el-col>
      <el-col :span="6"> <el-select v-model="type" placeholder="类型" size="large">
          <el-option v-for="item in searchOptions" :key="item.value" :label="item.label" :value="item.value" />
        </el-select></el-col>
      <el-col :span="6"> <el-button type="primary" size="large" @click="search(page)">搜索</el-button></el-col>
    </el-row>
    <el-row :gutter="20" class="hidden-sm-and-up">
      <el-col :span="24"><el-input v-model="searchText" size="large" placeholder="请输入条目名称" @keydown.enter="search(page)"
          :prefix-icon="Search"></el-input></el-col>
    </el-row>
    <el-divider class="hidden-sm-and-up"></el-divider>
    <el-row :gutter="20" class="hidden-sm-and-up">
      <el-col :span="12"> <el-select v-model="type" placeholder="类型" size="large">
          <el-option v-for="item in searchOptions" :key="item.value" :label="item.label" :value="item.value" />
        </el-select></el-col>
      <el-col :span="12"> <el-button type="primary" size="large" @click="search(page)">搜索</el-button></el-col>
    </el-row>
  </div>
  <div>
    <div v-if="searchResult">
      <div v-if="searchResult.data.length > 0">
        <SearchData :data="searchResult.data"></SearchData>
        <el-divider></el-divider>
        <div>
          <el-text>共搜到 {{ Math.min(searchResult.total, 1000) }} 条结果，当前展示第 {{ searchResult.offset + 1 }} - {{
            searchResult.offset +
            searchResult.data.length }} 条。</el-text>
          <el-button :disabled="page <= 1" @click="page--">上一页</el-button>
          <el-button :disabled="page * 10 >= searchResult.total || page >= 100" @click="page++">下一页</el-button>
        </div>
      </div>
      <div v-else>
        <el-empty description="没有找到相关条目" />
      </div>
    </div>
    <div v-else>
      <el-empty description="请先进行搜索" />
    </div>
  </div>
</template>

<style>
  .SearchData{
    margin-top: 20px;
  }
</style>