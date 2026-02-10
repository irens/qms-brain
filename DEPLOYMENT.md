
# QMS-Brain 部署指南 (V2.0)

本手册针对 **Python 3.10** 环境优化，提供 Conda 本地运行与 Docker 容器化部署两种方案。

## ⚠️ Python 版本要求
**必须使用 Python 3.10.x**。
- 低于 3.10：缺少某些异步特性支持。
- 高于 3.11：部分 RAG 相关底层依赖库（如早期版本的 ChromaDB 编译组件）可能存在不兼容。

## 方案一：Conda 环境部署 (推荐本地开发使用)

如果您有多版本 Python 冲突，请使用 Conda 隔离环境：

1. **安装环境**:
   ```bash
   conda env create -f environment.yml
   ```
2. **激活环境**:
   ```bash
   conda activate qms_brain
   ```
3. **验证版本**:
   ```bash
   python --version  # 应显示 Python 3.10.12 或更高
   ```

## 方案二：Docker 容器化部署 (生产/演示推荐)

Docker 方案已预装所有系统级 PDF 解析依赖，是解决“环境污染”的最佳选择。

1. **构建并启动**:
   ```bash
   docker-compose up -d --build
   ```
2. **链接本地 Ollama**:
   - 确保宿主机 Ollama 已启动并配置了环境变量 `OLLAMA_HOST=0.0.0.0`。
   - Docker 容器内将通过 `host.docker.internal` 访问宿主机的 11434 端口。
3. **检查状态**:
   ```bash
   docker ps  # 确认 qms_brain_app 正在运行
   ```

## 📂 数据持久化说明

- **/data**: 存放上传的原始 PDF/Excel 受控文件。
- **/vector_db**: 存放 ChromaDB 向量索引。
- 请务必定期备份这两个目录。

## 🛠️ 常见环境报错排查
- **SQLite 版本过低**: 系统会自动检测。若报错，Docker 方案可自动解决。
- **编码 (Windows)**: 若非 Docker 部署，请确保控制台执行 `chcp 65001`。
