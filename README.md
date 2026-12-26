# 东理筑境 · EIT Campus

[进入三维校园](https://acse-ym722.github.io/EIT-Campus/) · [作者主页](https://acse-ym722.github.io/)

宁波东方理工大学非官方三维校园演示。用 Three.js 在浏览器里生成建筑、水系和绿化，点击 27 个地图点位，或跟随自动导览游览校园。无需登录和下载。

[![三维校园全景](docs/overview.png)](https://acse-ym722.github.io/EIT-Campus/)

| 图书馆 | 求真塔 |
| --- | --- |
| ![图书馆](docs/1.png) | ![求真塔](docs/8.png) |

## 漫游

左键旋转，右键平移，滚轮缩放。WASD 移动，Q / E 降低或升高，Esc 返回全景。可以导出 GLB，在 Blender 中打开。

## 本地运行

安装 Node.js 22 或更新版本，运行 `npm ci` 和 `npm run build`，打开 index.html。安装 Chrome 后可用 `npm test` 生成预览和 GLB。

- sites.js 保存楼名、位置和估算体量，main.js 生成几何体与交互。
- main 保存公开演示源代码。GitHub Pages 只托管 gh-pages 分支上的静态文件。发布时只复制构建生成的 dist 内容。
- 当前为 v0.1.0 示意版。建筑轮廓、立面、高度及道路均为近似值，图上单位不代表米，不能用于测量、工程或实际导航。没有接入校内实时数据。

## 参考与许可

布局参考[工学部双语导览图](https://engineering.eitech.edu.cn/downloads/campus-map.htm)，地标外观参考[校方年度回顾](https://www.eitech.edu.cn/2026/0128/c70a4304/page.htm)和[求真塔照片](https://www.eitech.edu.cn/2026/0901/c70a9466/page.htm)。程序化建模与漫游设计受 [Yuanmingyuan](https://github.com/YunyueLi/Yuanmingyuan) 启发。

本项目原创代码使用 [MIT 许可证](LICENSE)。[Three.js](THREE-LICENSE.txt) 保留原许可。外部参考资料及学校标识不在授权范围内。
