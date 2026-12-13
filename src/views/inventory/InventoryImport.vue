<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import { importInventory } from '../../api/inventory'

const file = ref<File>()
const uploadRef = ref<any>()
const loading = ref(false)
function onFileChange(uploadFile: any) { file.value = uploadFile.raw as File }
function onRemove() { file.value = undefined }
async function submit() {
  if (!file.value) return ElMessage.warning('请先选择 Excel 文件')
  try {
    await ElMessageBox.confirm('导入会全量覆盖当前库存数据，原库存将被替换。确定继续吗？', '全量覆盖确认', { type: 'warning', confirmButtonText: '确认导入', cancelButtonText: '取消' })
  } catch { return }
  loading.value = true
  try {
    await importInventory(file.value)
    ElMessage.success('库存导入成功，已完成全量覆盖')
    file.value = undefined
    uploadRef.value?.clearFiles()
  } catch (e: any) {
    ElMessage.error(e.message || '库存导入失败')
  } finally { loading.value = false }
}
</script>

<template>
  <div class="inventory-import-page">
    <div class="page-heading"><div><h2>库存导入</h2><p>通过 Excel 全量更新库存数据</p></div></div>
    <el-card shadow="never">
      <el-alert title="注意：本操作为全量覆盖" description="导入成功后，系统现有库存将全部替换为 Excel 中的数据。请确认文件内容完整、准确。" type="warning" :closable="false" show-icon />
      <div class="template-info">
        <h3>Excel 文件格式</h3>
        <p>文件必须包含以下两列，表头名称必须完全一致：</p>
        <el-table :data="[{ barcode: '6', stock: 9 }, { barcode: '011152081397', stock: 0 }]" border size="small" style="max-width:520px">
          <el-table-column prop="barcode" label="barcode" />
          <el-table-column prop="stock" label="stock" />
        </el-table>
        <ul><li>barcode 按文本处理，保留前导零。</li><li>stock 最多支持两位小数，0 也是有效库存。</li><li>条码重复、条码或数量缺失、数量格式错误等情况会导致整批导入失败。</li></ul>
      </div>
      <el-upload ref="uploadRef" drag :auto-upload="false" :limit="1" accept=".xlsx,.xls" :on-change="onFileChange" :on-remove="onRemove" :on-exceed="() => ElMessage.warning('请先移除当前文件')">
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">将 Excel 文件拖到此处，或 <em>点击选择文件</em></div>
        <template #tip><div class="el-upload__tip">支持 .xlsx / .xls 格式</div></template>
      </el-upload>
      <div class="submit-row"><el-button type="primary" :loading="loading" :disabled="!file" @click="submit">确认全量导入</el-button></div>
    </el-card>
  </div>
</template>

<style scoped>
.inventory-import-page{max-width:900px;margin:0 auto}.page-heading{margin-bottom:18px}.page-heading h2{margin:0 0 6px;font-size:22px}.page-heading p{margin:0;color:#909399;font-size:13px}.template-info{margin:24px 0}.template-info h3{margin:0 0 10px}.template-info p,.template-info li{font-size:13px;color:#606266;line-height:1.9}.template-info ul{padding-left:20px}.submit-row{display:flex;justify-content:flex-end;margin-top:22px}
</style>
