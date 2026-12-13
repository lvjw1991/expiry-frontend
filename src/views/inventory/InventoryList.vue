<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getInventory, type InventoryItem } from '../../api/inventory'

const barcode = ref('')
const loading = ref(false)
const rows = ref<InventoryItem[]>([])
const total = ref(0)
const page = ref(1)
const size = ref(20)

async function load() {
  loading.value = true
  try {
    const data = await getInventory({ barcode: barcode.value.trim() || undefined, page: page.value - 1, size: size.value })
    rows.value = data?.list || []
    total.value = data?.total || 0
  } catch (e: any) {
    ElMessage.error(e.message || '加载库存失败')
  } finally { loading.value = false }
}
function search() { page.value = 1; load() }
onMounted(load)
</script>

<template>
  <div class="inventory-page">
    <div class="page-heading"><div><h2>库存列表</h2><p>查询当前商品库存数量</p></div></div>
    <el-card shadow="never">
      <el-form inline @submit.prevent="search">
        <el-form-item label="Barcode"><el-input v-model="barcode" clearable placeholder="输入条码模糊查询" @keyup.enter="search" /></el-form-item>
        <el-form-item><el-button type="primary" @click="search">查询</el-button><el-button @click="barcode='';search()">重置</el-button></el-form-item>
      </el-form>
      <el-table v-loading="loading" :data="rows" stripe>
        <el-table-column prop="barcode" label="Barcode" min-width="220" />
        <el-table-column prop="stock" label="库存数量" width="180" align="right">
          <template #default="scope">{{ Number(scope.row.stock).toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="updatedAt" label="更新时间" min-width="200">
          <template #default="scope">{{ scope.row.updatedAt ? new Date(scope.row.updatedAt).toLocaleString() : '-' }}</template>
        </el-table-column>
      </el-table>
      <div class="inventory-pagination">
        <span>共 {{ total }} 条</span>
        <el-pagination v-model:current-page="page" v-model:page-size="size" :total="total" :page-sizes="[20,50,100]" layout="sizes, prev, pager, next" @current-change="load" @size-change="page=1;load()" />
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.inventory-page{max-width:1200px;margin:0 auto}.page-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.page-heading h2{margin:0 0 6px;font-size:22px}.page-heading p{margin:0;color:#909399;font-size:13px}.inventory-pagination{display:flex;justify-content:space-between;align-items:center;margin-top:18px;color:#606266;font-size:13px}
</style>
