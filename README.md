# 冒泡排序算法示例项目

本项目包含两个 Java 程序，用于演示冒泡排序算法及其在实际场景中的应用。

## 项目文件

### 1. BubbleSortExample.java
基础冒泡排序算法示例，包含：
- **基础版冒泡排序** (`bubbleSort`) - 标准实现
- **优化版冒泡排序** (`bubbleSortOptimized`) - 添加提前终止机制
- **教学演示版** (`bubbleSortWithOutput`) - 带详细输出的版本

#### 编译和运行
```bash
javac BubbleSortExample.java
java BubbleSortExample
```

### 2. SeatAllocationBubbleSort.java
实际应用场景：使用冒泡排序模拟学生按身高分配座位
- 使用泛型和函数式接口支持自定义排序策略
- 包含输入验证和错误处理
- 遵循面向对象设计原则

#### 编译和运行
```bash
javac SeatAllocationBubbleSort.java
java SeatAllocationBubbleSort
```

## 算法特性

| 特性 | 描述 |
|------|------|
| 时间复杂度（最好） | O(n) - 已经有序 |
| 时间复杂度（平均） | O(n²) |
| 时间复杂度（最坏） | O(n²) - 完全逆序 |
| 空间复杂度 | O(1) - 原地排序 |
| 稳定性 | 稳定排序 |

## 算法原理

冒泡排序通过重复地遍历待排序序列，比较相邻元素并在顺序错误时交换它们，使较大的元素逐渐"冒泡"到序列末尾。

## 环境要求

- Java Development Kit (JDK) 8 或更高版本

## 使用方法

1. 确保已安装 JDK
2. 选择要运行的 Java 文件
3. 使用上述命令编译并运行

## 许可证

MIT License