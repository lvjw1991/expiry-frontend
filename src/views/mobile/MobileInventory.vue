<script setup lang="ts">
import { ref } from 'vue'
import MobileBarcodeScanner from './MobileBarcodeScanner.vue'
import MobileNav from './MobileNav.vue'
import { getInventoryByBarcode, type InventoryStock } from '../../api/inventory'

const scannerRef = ref<InstanceType<typeof MobileBarcodeScanner>>()
const barcode = ref('')
const stock = ref<InventoryStock>()
const loading = ref(false)
const errorMessage = ref('')

// 复用项目现有拍照识别组件；相机只能由用户点击触发，以兼容 iOS Safari。
function startScan() { scannerRef.value?.open() }
async function lookup(value: string) {
  const code = value.trim()
  if (!code) return
  barcode.value = code
  stock.value = undefined
  errorMessage.value = ''
  loading.value = true
  try {
    stock.value = await getInventoryByBarcode(code)
  } catch (e: any) {
    errorMessage.value = e.message || '未查询到该商品库存'
  } finally { loading.value = false }
}
</script>

<template>
  <div class="mobile-page inventory-mobile-page">
    <div class="mobile-topbar"><span></span><b>📦 库存查询</b><span></span></div>
    <main class="mobile-content inventory-mobile-content">
      <section class="inventory-scan-panel">
        <div class="inventory-scan-icon">▥</div>
        <h2>库存扫码查询</h2>
        <p>拍摄商品条码，快速查询当前库存数量</p>
        <button class="inventory-scan-button" :disabled="loading" @click="startScan">📷 开始扫码</button>
        <div class="inventory-secondary-actions"><button @click="scannerRef?.openManual()">手动输入条码</button><button @click="scannerRef?.openGallery()">从相册选择照片</button></div>
      </section>

      <section v-if="loading" class="inventory-result-card inventory-result-muted">正在查询库存…</section>
      <section v-else-if="stock" class="inventory-result-card">
        <div class="inventory-result-title"><span>查询结果</span><span class="inventory-stock-label">库存</span></div>
        <div class="inventory-result-barcode">{{ stock.barcode }}</div>
        <div class="inventory-stock-value">{{ Number(stock.stock).toFixed(2) }} <small>件</small></div>
        <button class="inventory-again-button" @click="startScan">继续扫码</button>
      </section>
      <section v-else-if="errorMessage" class="inventory-result-card inventory-result-error">
        <strong>查询失败</strong><p>{{ errorMessage }}</p><div class="inventory-result-barcode">{{ barcode }}</div>
        <button class="inventory-again-button" @click="startScan">重新扫码</button>
      </section>
      <div v-else class="inventory-empty-tip">扫码后将在这里显示商品条码和库存数量</div>
    </main>
    <MobileBarcodeScanner ref="scannerRef" @scanned="lookup" />
    <MobileNav />
  </div>
</template>

<style scoped>
.inventory-mobile-content{padding:18px 16px 90px}.inventory-scan-panel{background:#fff;border-radius:16px;padding:28px 20px;text-align:center;box-shadow:0 2px 12px rgba(0,0,0,.05)}.inventory-scan-icon{font-size:48px;color:#409eff}.inventory-scan-panel h2{margin:10px 0 8px;font-size:20px}.inventory-scan-panel p{margin:0;color:#909399;font-size:13px}.inventory-scan-button{width:100%;height:48px;margin-top:24px;border:0;border-radius:9px;background:#409eff;color:#fff;font-size:16px;font-weight:600}.inventory-scan-button:disabled{opacity:.6}.inventory-secondary-actions{display:flex;justify-content:center;gap:20px;margin-top:16px}.inventory-secondary-actions button{border:0;background:transparent;color:#409eff;font-size:13px;padding:4px}.inventory-result-card{margin-top:18px;padding:20px;background:#fff;border-radius:14px;box-shadow:0 2px 12px rgba(0,0,0,.05)}.inventory-result-title{display:flex;justify-content:space-between;color:#606266;font-size:14px}.inventory-stock-label{color:#67c23a}.inventory-result-barcode{margin-top:16px;color:#606266;font-size:14px;word-break:break-all}.inventory-stock-value{margin-top:8px;font-size:40px;font-weight:700;color:#303133}.inventory-stock-value small{font-size:14px;font-weight:400;color:#909399}.inventory-again-button{width:100%;height:42px;margin-top:18px;border:1px solid #409eff;border-radius:8px;background:#fff;color:#409eff;font-size:15px}.inventory-result-error{border:1px solid #fde2e2}.inventory-result-error strong{color:#f56c6c}.inventory-result-error p{color:#f56c6c;font-size:13px;line-height:1.6}.inventory-result-muted,.inventory-empty-tip{text-align:center;color:#909399;font-size:13px}.inventory-result-muted{margin-top:18px;padding:22px;background:#fff;border-radius:12px}.inventory-empty-tip{padding:24px 12px}
</style>
