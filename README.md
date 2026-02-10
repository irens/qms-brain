# QMS-Brain (质量体系大脑) 🧠

[![Version](https://img.shields.io/badge/version-2.0.0--alpha-blue.svg)](https://github.com/your-repo/qms-brain)
[![Python](https://img.shields.io/badge/python-3.10-blue.svg)](https://www.python.org/downloads/release/python-3100/)
[![Docker](https://img.shields.io/badge/docker-supported-blue.svg)](https://www.docker.com/)

QMS-Brain 是一款专为医疗器械行业设计的轻量化智能质量知识库。

## 📅 项目进度
详细的开发清单请参考：[TODO.md](./TODO.md)

## 🚀 快速启动

### 方式 A: Docker (一键部署)
```bash
docker-compose up -d
```

### 方式 B: Conda (本地开发)
```bash
conda env create -f environment.yml
conda activate qms_brain
python run.py
```

## 🌟 核心特性
- **🔒 私有化部署**：支持 Ollama 本地推理，数据不出内网。
- **👥 用户管理**：支持管理员通过姓名/手机号创建合规用户，权限精细控制。
- **⚡ 高性能响应**：优化多用户并发链路，响应稳定 < 10s。
- **📋 医疗合规**：深度优化 ISO 13485 表格解析与溯源，内置拒答机制。

## 🛠️ 环境要求
- **Python**: 强制要求 3.10
- **本地模型**: 推荐 DeepSeek-R1-7B (Ollama)
- **操作系统**: Windows 10/11 (WSL2), Ubuntu 20.04+
