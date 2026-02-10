@echo off
chcp 65001 > nul
echo ===============================
echo QMS-Brain 质量体系大脑启动脚本
echo ===============================
echo.

:: 检查Python环境
echo [1/4] 检查Python环境...
python --version > nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未找到Python环境，请先安装Python 3.10或更高版本
    pause
    exit /b 1
)

:: 检查依赖
echo [2/4] 检查项目依赖...
if not exist "requirements.txt" (
    echo 错误: 未找到requirements.txt文件
    pause
    exit /b 1
)

:: 安装依赖
echo [3/4] 安装/更新依赖...
pip install -r requirements.txt --quiet
if %errorlevel% neq 0 (
    echo 警告: 依赖安装失败，尝试使用已有的依赖继续...
)

:: 创建必要的目录
echo [4/4] 准备运行环境...
mkdir data 2> nul
mkdir data\uploads 2> nul
mkdir data\vector_db 2> nul

:: 启动服务器
echo.
echo 🚀 启动 QMS-Brain 服务器...
echo 访问地址: http://localhost:8000
echo 按 Ctrl+C 停止服务
echo.
python run.py
