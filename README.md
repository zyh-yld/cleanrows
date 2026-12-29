# CleanRows · CSV 去重与冲突检查

[Download CleanRows.html](https://raw.githubusercontent.com/zyh-yld/cleanrows/main/CleanRows.html) · [Request a custom version / 定制询价](https://github.com/zyh-yld/cleanrows/issues/new?template=custom.md)

Keep one row per customer, product or ticket ID. CleanRows fills empty cells from matching rows and flags conflicting values for you to review. Open the HTML file locally in a browser and select **Try sample**. There is no installation, account or upload.

| ID | Customer | City | Plan |
|---|---|---|---|
| 001 | Li | | Basic |
| 001 | Li | Shanghai | Pro |

The merged row keeps **Basic** and fills in **Shanghai**. The separate conflict CSV records **Pro** as the alternative. Rows with blank IDs stay separate.

## Custom CSV workflows

| Indicative price | Scope | Deliverable |
|---|---|---|
| US$39 | One CSV layout, one matching key and up to three field rules | Custom offline HTML tool and a synthetic test case |
| US$79 | Two input CSV layouts, a composite key and an exceptions report | Local Python script, sample files and run instructions |

[Describe your workflow](https://github.com/zyh-yld/cleanrows/issues/new?template=custom.md) using fake examples only. Issues are public. Keep customer data, contact details, credentials and payment information out of them. An inquiry does not place an order. Scope, price and availability require confirmation. Development uses AI assistance.

## 中文使用与定制

下载 HTML 文件后在浏览器打开，点击 **Try sample** 试用。将 Excel 表格另存为 UTF-8 CSV，点击 **Choose CSV**，选择订单号或客户编号等匹配列。分别下载合并结果与冲突清单。所有处理都在本机完成。

基础版可直接使用。单表自定义去重和补全规则参考价 39 美元，双表核对、组合键和异常清单参考价 79 美元。[点击这里用中文询价](https://github.com/zyh-yld/cleanrows/issues/new?template=custom.md)。仅填写虚构示例，切勿上传真实表格。询价不产生订单，具体范围、价格和交期另行确认。开发使用 AI 辅助。

## File format

Use comma-separated UTF-8 text with unique column names, up to 5 MB. Matching trims whitespace and respects case. The first nonempty value wins. Formula-like values may receive a leading apostrophe on export. Import identifiers as text in spreadsheets to retain leading zeros. Keep your original file and check the results before replacing any records.
