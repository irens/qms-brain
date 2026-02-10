
import os
import sys
import subprocess

def check_env():
    print("🔍 正在检查 QMS-Brain 运行环境...")
    
    # 检查 Python 版本
    version = sys.version_info
    if version.major != 3 or version.minor != 10:
        print(f"❌ 错误: 项目要求 Python 3.10，当前版本为 {version.major}.{version.minor}")
        return False
    
    print(f"✅ Python {version.major}.{version.minor} 环境验证通过")
    return True

def start_backend():
    print("🚀 正在启动 QMS-Brain 后端服务 (FastAPI)...")
    try:
        # 启动后端进程
        subprocess.run([sys.executable, "backend/main.py"])
    except KeyboardInterrupt:
        print("\n👋 系统已安全关闭")

if __name__ == "__main__":
    if check_env():
        start_backend()
