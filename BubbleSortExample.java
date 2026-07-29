/**
 * 冒泡排序算法示例
 * 
 * 冒泡排序（Bubble Sort）是一种简单的排序算法，通过重复地遍历待排序序列，
 * 比较相邻元素并在顺序错误时交换它们，使较大的元素逐渐"冒泡"到序列末尾。
 * 
 * 时间复杂度：
 * - 最好情况：O(n) - 已经有序
 * - 平均情况：O(n²)
 * - 最坏情况：O(n²) - 完全逆序
 * 
 * 空间复杂度：O(1) - 原地排序
 * 稳定性：稳定排序
 */
public class BubbleSortExample {
    
    /**
     * 基础版冒泡排序
     * @param arr 待排序的整数数组
     */
    public static void bubbleSort(int[] arr) {
        if (arr == null || arr.length <= 1) {
            return;
        }
        
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            // 每轮将最大的元素移到末尾
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    // 交换相邻元素
                    swap(arr, j, j + 1);
                }
            }
        }
    }
    
    /**
     * 优化版冒泡排序 - 添加提前终止机制
     * 如果某一轮没有发生交换，说明已经有序，可以提前结束
     * @param arr 待排序的整数数组
     */
    public static void bubbleSortOptimized(int[] arr) {
        if (arr == null || arr.length <= 1) {
            return;
        }
        
        int n = arr.length;
        boolean swapped;
        
        for (int i = 0; i < n - 1; i++) {
            swapped = false;
            
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    swap(arr, j, j + 1);
                    swapped = true;
                }
            }
            
            // 如果没有发生交换，说明已经有序
            if (!swapped) {
                break;
            }
        }
    }
    
    /**
     * 带详细输出的冒泡排序（用于教学演示）
     * @param arr 待排序的整数数组
     */
    public static void bubbleSortWithOutput(int[] arr) {
        if (arr == null || arr.length <= 1) {
            System.out.println("数组为空或只有一个元素，无需排序");
            return;
        }
        
        System.out.println("初始数组: " + arrayToString(arr));
        System.out.println("=".repeat(50));
        
        int n = arr.length;
        int round = 0;
        int compareCount = 0;
        int swapCount = 0;
        boolean swapped;
        
        for (int i = 0; i < n - 1; i++) {
            round++;
            swapped = false;
            System.out.println("\n【第 " + round + " 轮排序】");
            
            for (int j = 0; j < n - 1 - i; j++) {
                compareCount++;
                System.out.print("  比较 [" + j + "]和[" + (j+1) + "]: " 
                               + arr[j] + " vs " + arr[j+1]);
                
                if (arr[j] > arr[j + 1]) {
                    swap(arr, j, j + 1);
                    swapped = true;
                    swapCount++;
                    System.out.println(" → 交换！当前数组：" + arrayToString(arr));
                } else {
                    System.out.println(" → 不交换");
                }
            }
            
            System.out.println("第 " + round + " 轮完成：" + arrayToString(arr));
            
            if (!swapped) {
                System.out.println("→ 本轮无交换，已有序，提前结束！");
                break;
            }
        }
        
        System.out.println("=".repeat(50));
        System.out.println("排序完成！");
        System.out.println("总轮数：" + round);
        System.out.println("总比较次数：" + compareCount);
        System.out.println("总交换次数：" + swapCount);
        System.out.println("最终结果：" + arrayToString(arr));
    }
    
    /**
     * 交换数组中两个元素的位置
     */
    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    
    /**
     * 将数组转换为字符串
     */
    private static String arrayToString(int[] arr) {
        if (arr == null || arr.length == 0) {
            return "[]";
        }
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < arr.length; i++) {
            sb.append(arr[i]);
            if (i < arr.length - 1) {
                sb.append(", ");
            }
        }
        sb.append("]");
        return sb.toString();
    }
    
    /**
     * 测试方法
     */
    public static void main(String[] args) {
        System.out.println("╔════════════════════════════════════════╗");
        System.out.println("║         冒泡排序算法演示               ║");
        System.out.println("╚════════════════════════════════════════╝\n");
        
        // 测试用例 1：普通乱序数组
        System.out.println("【测试 1】普通乱序数组");
        int[] arr1 = {64, 34, 25, 12, 22, 11, 90};
        bubbleSortWithOutput(arr1.clone());
        
        // 测试用例 2：已经有序的数组（测试优化效果）
        System.out.println("\n\n【测试 2】已经有序的数组（测试优化版）");
        int[] arr2 = {11, 22, 25, 34, 64, 90};
        bubbleSortWithOutput(arr2.clone());
        
        // 测试用例 3：完全逆序的数组
        System.out.println("\n\n【测试 3】完全逆序的数组");
        int[] arr3 = {90, 64, 34, 25, 22, 11};
        bubbleSortWithOutput(arr3.clone());
        
        // 测试用例 4：使用基础版排序
        System.out.println("\n\n【测试 4】使用基础版排序");
        int[] arr4 = {5, 2, 8, 1, 9};
        System.out.println("排序前：" + arrayToString(arr4));
        bubbleSort(arr4);
        System.out.println("排序后：" + arrayToString(arr4));
        
        // 测试用例 5：使用优化版排序
        System.out.println("\n\n【测试 5】使用优化版排序");
        int[] arr5 = {5, 2, 8, 1, 9};
        System.out.println("排序前：" + arrayToString(arr5));
        bubbleSortOptimized(arr5);
        System.out.println("排序后：" + arrayToString(arr5));
    }
}
