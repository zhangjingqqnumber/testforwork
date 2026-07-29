/**
 * 学生类 - 表示一个学生实体
 * 遵循封装原则，提供 getter/setter 方法
 */
class Student {
    private final String name;
    private final int height; // 身高（厘米）
    private int seatNumber; // 座位号
    
    /**
     * 构造函数
     * @param name 学生姓名
     * @param height 学生身高（单位：厘米）
     * @throws IllegalArgumentException 当身高不在合理范围内时抛出
     */
    public Student(String name, int height) {
        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("学生姓名不能为空");
        }
        if (height <= 0 || height > 250) {
            throw new IllegalArgumentException("身高必须在 0-250 厘米之间");
        }
        this.name = name.trim();
        this.height = height;
        this.seatNumber = -1; // 初始化为 -1 表示未分配座位
    }
    
    // Getter 方法
    public String getName() {
        return name;
    }
    
    public int getHeight() {
        return height;
    }
    
    public int getSeatNumber() {
        return seatNumber;
    }
    
    // Setter 方法
    public void setSeatNumber(int seatNumber) {
        if (seatNumber < 1) {
            throw new IllegalArgumentException("座位号必须大于 0");
        }
        this.seatNumber = seatNumber;
    }
    
    @Override
    public String toString() {
        return String.format("%s(身高:%dcm, 座位:%d)", 
                           name, height, 
                           seatNumber == -1 ? 0 : seatNumber);
    }
}

/**
 * 座位分配系统 - 使用冒泡排序模拟学生按身高分配座位的场景
 * 
 * 重构改进点：
 * 1. 使用泛型支持多种排序策略
 * 2. 增加输入验证和错误处理
 * 3. 改进代码结构和可读性
 * 4. 遵循单一职责原则
 */
public class SeatAllocationBubbleSort {
    
    /**
     * 比较器接口 - 用于定义排序规则
     */
    @FunctionalInterface
    interface Comparator<T> {
        int compare(T a, T b);
    }
    
    /**
     * 冒泡排序 - 通用版本，支持自定义比较器
     * @param array 待排序数组
     * @param comparator 比较器，定义排序规则
     * @param <T> 数组元素类型
     * @throws IllegalArgumentException 当数组为 null 时抛出
     */
    public static <T> void bubbleSort(T[] array, Comparator<T> comparator) {
        if (array == null) {
            throw new IllegalArgumentException("数组不能为 null");
        }
        
        if (array.length <= 1) {
            return; // 空数组或单元素数组已经有序
        }
        
        int n = array.length;
        boolean swapped;
        
        for (int i = 0; i < n - 1; i++) {
            swapped = false;
            
            // 最后 i 个元素已经有序，不需要比较
            for (int j = 0; j < n - 1 - i; j++) {
                // 如果前一个元素大于后一个元素，则交换
                if (comparator.compare(array[j], array[j + 1]) > 0) {
                    // 交换元素位置
                    swap(array, j, j + 1);
                    swapped = true;
                    
                    System.out.println(String.format("  交换：%s ↔ %s", 
                                   array[j + 1], array[j]));
                }
            }
            
            // 如果没有发生交换，说明已经有序
            if (!swapped) {
                System.out.println("  → 已经有序，提前结束排序");
                break;
            }
            
            System.out.println("第 " + (i + 1) + " 轮排序完成");
        }
    }
    
    /**
     * 交换数组中两个元素的位置
     * @param array 数组
     * @param i 第一个元素索引
     * @param j 第二个元素索引
     * @param <T> 数组元素类型
     */
    private static <T> void swap(T[] array, int i, int j) {
        T temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    
    /**
     * 按身高排序的专用方法
     * @param students 学生数组
     */
    public static void bubbleSortByHeight(Student[] students) {
        bubbleSort(students, (s1, s2) -> Integer.compare(s1.getHeight(), s2.getHeight()));
    }
    
    /**
     * 分配座位 - 为已排序的学生数组分配座位号
     * @param students 已排序的学生数组
     * @throws IllegalArgumentException 当学生数组为 null 时抛出
     */
    public static void allocateSeats(Student[] students) {
        if (students == null) {
            throw new IllegalArgumentException("学生数组不能为 null");
        }
        
        System.out.println("\n=== 开始分配座位 ===");
        for (int i = 0; i < students.length; i++) {
            students[i].setSeatNumber(i + 1);
            System.out.println("座位 " + (i + 1) + ": " + students[i]);
        }
    }
    
    /**
     * 打印学生列表
     * @param students 学生数组
     * @param title 标题
     */
    public static void printStudents(Student[] students, String title) {
        if (students == null || title == null) {
            return;
        }
        
        System.out.println("\n" + title);
        System.out.println("=".repeat(50));
        for (Student student : students) {
            System.out.println(student);
        }
        System.out.println("=".repeat(50));
    }
    
    public static void main(String[] args) {
        System.out.println("╔════════════════════════════════════════╗");
        System.out.println("║      分座位系统 - 冒泡排序演示         ║");
        System.out.println("╚════════════════════════════════════════╝");
        
        try {
            // 创建学生数组（未排序）
            Student[] students = {
                new Student("张三", 175),
                new Student("李四", 160),
                new Student("王五", 180),
                new Student("赵六", 165),
                new Student("孙七", 170),
                new Student("周八", 155),
                new Student("吴九", 185)
            };
            
            // 打印初始状态
            printStudents(students, "【初始学生列表】");
            
            // 执行冒泡排序
            System.out.println("\n=== 开始冒泡排序（按身高从矮到高）===");
            bubbleSortByHeight(students);
            
            // 打印排序结果
            printStudents(students, "【排序后的学生列表】");
            
            // 分配座位
            allocateSeats(students);
            
            // 最终结果
            System.out.println("\n╔════════════════════════════════════════╗");
            System.out.println("║           座位分配完成！               ║");
            System.out.println("║  原则：矮个子坐前面，高个子坐后面      ║");
            System.out.println("╚════════════════════════════════════════╝");
            
        } catch (IllegalArgumentException e) {
            System.err.println("错误：" + e.getMessage());
        }
    }
}
