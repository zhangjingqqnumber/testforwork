import numpy as np
import matplotlib.pyplot as plt

# 生成正弦波数据
def generate_sine_wave(frequency=1, amplitude=1, duration=2*np.pi, num_points=1000):
    """
    生成正弦波数据
    
    参数:
        frequency: 频率 (Hz)
        amplitude: 振幅
        duration: 持续时间 (弧度)
        num_points: 采样点数
    
    返回:
        x: 时间/角度数组
        y: 正弦波值数组
    """
    x = np.linspace(0, duration, num_points)
    y = amplitude * np.sin(2 * np.pi * frequency * x / (2 * np.pi))
    return x, y

# 绘制正弦波
def plot_sine_wave():
    # 生成数据
    x, y = generate_sine_wave(frequency=1, amplitude=1, duration=4*np.pi, num_points=1000)
    
    # 创建图形
    plt.figure(figsize=(10, 6))
    plt.plot(x, y, 'b-', linewidth=2, label='sin(x)')
    
    # 添加标题和标签
    plt.title('Sine Wave (正弦波)', fontsize=16, fontweight='bold')
    plt.xlabel('x (radians)', fontsize=12)
    plt.ylabel('Amplitude', fontsize=12)
    
    # 添加网格
    plt.grid(True, alpha=0.3)
    
    # 添加图例
    plt.legend()
    
    # 显示图形
    plt.tight_layout()
    plt.savefig('/workspace/sine_wave.png', dpi=150)
    plt.show()
    
    print("正弦波图像已保存为 sine_wave.png")

if __name__ == "__main__":
    plot_sine_wave()
    
    # 打印部分数据点
    x, y = generate_sine_wave(num_points=10)
    print("\n部分正弦波数据点:")
    print(f"{'x':<15} {'sin(x)':<15}")
    print("-" * 30)
    for i in range(len(x)):
        print(f"{x[i]:<15.4f} {y[i]:<15.4f}")
