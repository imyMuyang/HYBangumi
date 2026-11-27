<script setup>
import ItemData from '../components/ItemData.vue'
import {useRoute} from 'vue-router'
const route = useRoute()

</script>

<template>
  <ItemData :id="route.params.id"></ItemData>
</template>