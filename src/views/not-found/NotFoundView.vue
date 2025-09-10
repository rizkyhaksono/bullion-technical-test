<script setup lang="ts">
import { Result, Button } from 'ant-design-vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const goHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-50">
    <Result status="404" title="404" sub-title="Halaman yang Anda cari tidak ditemukan.">
      <template #extra>
        <Button type="primary" @click="goHome">
          Kembali ke Beranda
        </Button>
      </template>
    </Result>
  </div>
</template>
