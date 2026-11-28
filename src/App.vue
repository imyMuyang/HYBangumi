<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref } from 'vue'
import 'element-plus/theme-chalk/display.css'
const route = useRoute()
const router = useRouter()
const drawerVisible = ref(false)
</script>

<template>
  <el-container class="app-layout">
    <el-header class="app-header">
      <div class="header-content">
        <div class="logo" @click="router.push('/')">HYBangumi</div>
        <el-menu :default-active="route.path" mode="horizontal" router :ellipsis="false" class="nav-menu">
          <el-menu-item index="/" class="hidden-xs-only">
            <el-icon>
              <Calendar />
            </el-icon>
            <span>每日放送</span>
          </el-menu-item>
          <el-menu-item index="/search" class="hidden-xs-only">
            <el-icon>
              <Search />
            </el-icon>
            <span>条目搜索</span>
          </el-menu-item>
          <el-menu-item class="hidden-sm-and-up" @click="drawerVisible = true">
            <el-icon>
              <Menu />
            </el-icon>
          </el-menu-item>
        </el-menu>
        <el-drawer v-model="drawerVisible" direction="ltr" size="200px" :with-header="false" class="hidden-sm-and-up">
          <el-menu :default-active="route.path" router @select="drawerVisible = false">
            <el-menu-item index="/">每日放送</el-menu-item>
            <el-menu-item index="/search">条目搜索</el-menu-item>
          </el-menu>
        </el-drawer>
      </div>
    </el-header>
    <el-main class="app-main">
      <div class="main-container">
        <router-view />
      </div>
    </el-main>
  </el-container>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
}

.app-header {
  background-color: #ffffff;
  border-bottom: 1px solid #e4e7ed;
  padding: 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: #f09199;
}

.nav-menu {
  border-bottom: none;
}

.app-main {
  padding: 20px;
}

.main-container {
  max-width: 1200px;
  margin: 0 auto;
  background-color: #ffffff;
  padding: 24px;
  border-radius: 8px;
  min-height: calc(100vh - 100px);
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.04);
}
</style>
