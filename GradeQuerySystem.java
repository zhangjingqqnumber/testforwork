import java.util.*;

/**
 * 学生类 - 存储学生基本信息和成绩
 */
class Student {
    private String id;        // 学号
    private String name;      // 姓名
    private double chinese;   // 语文成绩
    private double math;      // 数学成绩
    private double english;   // 英语成绩
    
    public Student(String id, String name, double chinese, double math, double english) {
        this.id = id;
        this.name = name;
        this.chinese = chinese;
        this.math = math;
        this.english = english;
    }
    
    // Getter 和 Setter 方法
    public String getId() { return id; }
    public String getName() { return name; }
    public double getChinese() { return chinese; }
    public double getMath() { return math; }
    public double getEnglish() { return english; }
    
    public void setChinese(double chinese) { this.chinese = chinese; }
    public void setMath(double math) { this.math = math; }
    public void setEnglish(double english) { this.english = english; }
    
    // 计算总分
    public double getTotalScore() {
        return chinese + math + english;
    }
    
    // 计算平均分
    public double getAverageScore() {
        return getTotalScore() / 3.0;
    }
    
    @Override
    public String toString() {
        return String.format("%-10s %-10s %-8.1f %-8.1f %-8.1f %-8.1f %-8.1f",
                id, name, chinese, math, english, getTotalScore(), getAverageScore());
    }
}

/**
 * 班级管理类 - 管理学生信息和成绩查询
 */
class ClassManager {
    private List<Student> students;
    private Scanner scanner;
    
    public ClassManager() {
        students = new ArrayList<>();
        scanner = new Scanner(System.in);
        // 初始化时添加一些示例数据
        addSampleData();
    }
    
    // 添加示例数据
    private void addSampleData() {
        students.add(new Student("001", "张三", 85.0, 92.0, 78.0));
        students.add(new Student("002", "李四", 90.0, 88.0, 95.0));
        students.add(new Student("003", "王五", 78.0, 95.0, 82.0));
        students.add(new Student("004", "赵六", 92.0, 85.0, 88.0));
        students.add(new Student("005", "钱七", 88.0, 79.0, 91.0));
    }
    
    // 添加学生
    public void addStudent() {
        System.out.print("请输入学号: ");
        String id = scanner.nextLine();
        
        // 检查学号是否已存在
        for (Student s : students) {
            if (s.getId().equals(id)) {
                System.out.println("学号已存在！");
                return;
            }
        }
        
        System.out.print("请输入姓名: ");
        String name = scanner.nextLine();
        System.out.print("请输入语文成绩: ");
        double chinese = getValidScore();
        System.out.print("请输入数学成绩: ");
        double math = getValidScore();
        System.out.print("请输入英语成绩: ");
        double english = getValidScore();
        
        students.add(new Student(id, name, chinese, math, english));
        System.out.println("学生添加成功！");
    }
    
    // 获取有效成绩（0-100）
    private double getValidScore() {
        while (true) {
            try {
                double score = Double.parseDouble(scanner.nextLine());
                if (score >= 0 && score <= 100) {
                    return score;
                }
                System.out.print("成绩必须在0-100之间，请重新输入: ");
            } catch (NumberFormatException e) {
                System.out.print("请输入有效的数字: ");
            }
        }
    }
    
    // 查询所有学生成绩
    public void queryAllStudents() {
        if (students.isEmpty()) {
            System.out.println("暂无学生信息！");
            return;
        }
        
        printHeader();
        for (Student student : students) {
            System.out.println(student);
        }
        printFooter();
    }
    
    // 按学号查询
    public void queryById() {
        System.out.print("请输入要查询的学号: ");
        String id = scanner.nextLine();
        
        for (Student student : students) {
            if (student.getId().equals(id)) {
                printHeader();
                System.out.println(student);
                printFooter();
                return;
            }
        }
        System.out.println("未找到该学号的学生！");
    }
    
    // 按姓名查询
    public void queryByName() {
        System.out.print("请输入要查询的姓名: ");
        String name = scanner.nextLine();
        
        boolean found = false;
        printHeader();
        for (Student student : students) {
            if (student.getName().contains(name)) {
                System.out.println(student);
                found = true;
            }
        }
        if (!found) {
            System.out.println("未找到该姓名的学生！");
        } else {
            printFooter();
        }
    }
    
    // 按总分排序
    public void sortByTotalScore() {
        if (students.isEmpty()) {
            System.out.println("暂无学生信息！");
            return;
        }
        
        List<Student> sorted = new ArrayList<>(students);
        sorted.sort((a, b) -> Double.compare(b.getTotalScore(), a.getTotalScore()));
        
        System.out.println("\n=== 按总分降序排列 ===");
        printHeader();
        for (Student student : sorted) {
            System.out.println(student);
        }
        printFooter();
    }
    
    // 显示统计信息
    public void showStatistics() {
        if (students.isEmpty()) {
            System.out.println("暂无学生信息！");
            return;
        }
        
        double totalChinese = 0, totalMath = 0, totalEnglish = 0;
        double maxTotal = students.get(0).getTotalScore();
        double minTotal = students.get(0).getTotalScore();
        String maxStudent = students.get(0).getName();
        String minStudent = students.get(0).getName();
        
        for (Student s : students) {
            totalChinese += s.getChinese();
            totalMath += s.getMath();
            totalEnglish += s.getEnglish();
            
            if (s.getTotalScore() > maxTotal) {
                maxTotal = s.getTotalScore();
                maxStudent = s.getName();
            }
            if (s.getTotalScore() < minTotal) {
                minTotal = s.getTotalScore();
                minStudent = s.getName();
            }
        }
        
        int count = students.size();
        System.out.println("\n=== 班级成绩统计 ===");
        System.out.printf("班级人数: %d\n", count);
        System.out.printf("语文平均分: %.2f\n", totalChinese / count);
        System.out.printf("数学平均分: %.2f\n", totalMath / count);
        System.out.printf("英语平均分: %.2f\n", totalEnglish / count);
        System.out.printf("总分最高: %s (%.1f分)\n", maxStudent, maxTotal);
        System.out.printf("总分最低: %s (%.1f分)\n", minStudent, minTotal);
    }
    
    // 打印表头
    private void printHeader() {
        System.out.println("================================================================================");
        System.out.printf("%-10s %-10s %-8s %-8s %-8s %-8s %-8s%n", 
                "学号", "姓名", "语文", "数学", "英语", "总分", "平均分");
        System.out.println("--------------------------------------------------------------------------------");
    }
    
    // 打印表尾
    private void printFooter() {
        System.out.println("================================================================================");
    }
    
    // 显示菜单
    public void showMenu() {
        while (true) {
            System.out.println("\n========== 班级成绩查询系统 ==========");
            System.out.println("1. 添加学生信息");
            System.out.println("2. 查询所有学生成绩");
            System.out.println("3. 按学号查询");
            System.out.println("4. 按姓名查询");
            System.out.println("5. 按总分排序");
            System.out.println("6. 显示班级统计");
            System.out.println("7. 退出系统");
            System.out.print("请选择操作 (1-7): ");
            
            String choice = scanner.nextLine();
            
            switch (choice) {
                case "1":
                    addStudent();
                    break;
                case "2":
                    queryAllStudents();
                    break;
                case "3":
                    queryById();
                    break;
                case "4":
                    queryByName();
                    break;
                case "5":
                    sortByTotalScore();
                    break;
                case "6":
                    showStatistics();
                    break;
                case "7":
                    System.out.println("感谢使用，再见！");
                    scanner.close();
                    return;
                default:
                    System.out.println("无效的选择，请重新输入！");
            }
        }
    }
}

/**
 * 主程序入口
 */
public class GradeQuerySystem {
    public static void main(String[] args) {
        ClassManager manager = new ClassManager();
        
        // 显示主菜单
        manager.showMenu();
    }
}
