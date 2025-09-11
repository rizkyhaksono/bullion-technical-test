<script setup lang="ts">
import { UserOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.user-card {
  width: 100%;
  max-width: 500px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  animation: fadeInUp 0.8s ease-out;
}

.card-header {
  background: linear-gradient(45deg, #1890ff, #722ed1);
  padding: 40px 20px 30px;
  position: relative;
}

.user-avatar {
  border: 4px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.card-content {
  padding: 30px 20px;
}

.user-title {
  font-size: 2.5rem;
  font-weight: 300;
  color: #1f1f1f;
  margin-bottom: 20px;
  letter-spacing: 1px;
}

.status-tag {
  font-size: 16px;
  padding: 8px 16px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.user-card:hover {
  transform: translateY(-5px);
  transition: transform 0.3s ease;
}

/* Responsive design */
@media (max-width: 768px) {
  .user-title {
    font-size: 2rem;
  }

  .card-header {
    padding: 30px 20px 20px;
  }

  .user-avatar {
    width: 60px !important;
    height: 60px !important;
  }
}
</style>

<template>
  <div class="dashboard-container">
    <a-card class="user-card" :bordered="false" :hoverable="true">
      <template #cover>
        <div class="card-header">
          <a-avatar :size="80" class="user-avatar" :style="{ backgroundColor: '#1890ff' }">
            <template #icon>
              <UserOutlined />
            </template>
          </a-avatar>
        </div>
      </template>

      <a-card-meta class="card-content">
        <template #title>
          <h1 class="user-title">You are user</h1>
        </template>
        <template #description>
          <a-tag color="success" class="status-tag">
            <CheckCircleOutlined />
            User Status Confirmed
          </a-tag>
        </template>
      </a-card-meta>
    </a-card>
  </div>
</template>