# 第三方许可声明

本项目以 [AGPL-3.0](LICENSE) 发布。以下第三方代码与数据按各自许可证分发，其条款优先于本项目许可证适用于对应部分。

## 1. GaokaoPoetryPlugin（实现逻辑与数据文件）

- 来源：<https://github.com/xiaoxinxin-Zn/GaokaoPoetryPlugin>
- 许可证：MIT License，Copyright (c) 2026 Xin_Zn
- 使用范围：
  - `apps/web/src/utils/gaokaoPoetry.js`：取句、教材册别映射（`RecitationCatalog`）、篇名归一化与副标题拼装逻辑，由该项目的 C# 实现移植改写为 JavaScript。
  - `apps/web/src/data/gaokao-poetry/divided.json`、`mustResite.json`：取自该项目的 `Assets/` 目录。
- 修改说明：逻辑以 JavaScript 重写；数据文件仅经 Prettier 重新格式化（缩进与数组换行），诗文文字未作改动；背诵篇目的册别字段在运行时映射推导，未写入数据文件。

```text
MIT License

Copyright (c) 2026 Xin_Zn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 2. gaokao-poetry（古诗文数据）

- 作品：gaokao-poetry，作者 Clover Yan（<https://www.khyan.top>）
- 来源：<https://github.com/clover-tree/gaokao-poetry>
- 许可证：[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- 使用范围：`apps/web/src/data/gaokao-poetry/divided.json` 经上述插件整理自该项目的诗句数据集，并补充了册别字段。
- 修改说明：仅格式化为 Prettier 风格，诗文文字未作改动。
- 许可说明：该数据（含上述整理与格式化后的版本）继续以 CC BY-SA 4.0 分发，不受本项目 AGPL-3.0 影响；再分发或修改后需保留署名，并以相同许可证共享。
