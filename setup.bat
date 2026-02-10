
@echo off
echo ==========================================
echo    QMS-Brain 环境初始化工具 (Windows)
echo ==========================================

where conda >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [1/3] 检测到 Conda，正在创建隔离环境...
    call conda env create -f environment.yml
    echo [2/3] 激活环境...
    call conda activate qms_brain
) else (
    echo [1/3] 未检测到 Conda，尝试使用 venv...
    python -m venv venv
    call .\venv\Scripts\activate
    echo [2/3] 安装依赖包 (可能需要较长时间)...
    pip install -r requirements.txt
)

echo [3/3] 准备就绪！
echo 请运行 'python run.py' 启动系统。
pause
