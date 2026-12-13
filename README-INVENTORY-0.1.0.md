# 库存管理前端 0.1.0

## 新增页面
- 手机端 `/m/inventory`：复用 `MobileBarcodeScanner.vue` 拍照识别条码，支持手动输入和相册选择，识别后查询库存。
- PC `/inventory`：库存列表，支持 Barcode 模糊查询和分页。
- PC `/inventory/import`：Excel 全量覆盖导入，导入前二次确认。

## API
- `GET /api/inventory?barcode=&page=0&size=20`
- `POST /api/inventory/import`，multipart/form-data，字段 `file`
- `GET /api/inventory/barcode/{barcode}`

沿用项目现有 `src/api/http.ts`、登录 token 和路由 Layout。
