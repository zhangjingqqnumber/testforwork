# Mermaid 流程图示例

本文档包含多种 Mermaid 流程图的独立示例，您可以直接在支持 Mermaid 的编辑器（如 GitHub、GitLab、Notion、Obsidian 等）中渲染使用。

## 1. 基础流程图 (Basic Flowchart)

```mermaid
flowchart TD
    A[开始] --> B{条件判断}
    B -->|是 | C[执行操作 A]
    B -->|否 | D[执行操作 B]
    C --> E[结束]
    D --> E
```

## 2. 线性流程 (Linear Process)

```mermaid
flowchart LR
    Start[开始] --> Step1[步骤 1]
    Step1 --> Step2[步骤 2]
    Step2 --> Step3[步骤 3]
    Step3 --> End[结束]
```

## 3. 带样式的流程图 (Styled Flowchart)

```mermaid
flowchart TD
    A[开始] --> B{用户登录？}
    B -->|是 | C[显示主页]
    B -->|否 | D[显示登录页]
    C --> E[结束]
    D --> E
    
    style A fill:#90EE90,stroke:#333,stroke-width:2px
    style E fill:#FFB6C1,stroke:#333,stroke-width:2px
    style C fill:#87CEEB,stroke:#333,stroke-width:2px
    style D fill:#FFD700,stroke:#333,stroke-width:2px
```

## 4. 复杂决策流程 (Complex Decision Flow)

```mermaid
flowchart TD
    Start[开始] --> Input[输入数据]
    Input --> Validate{数据有效？}
    Validate -->|否 | Error[显示错误]
    Error --> Input
    Validate -->|是 | Process{处理类型？}
    Process -->|类型 A| ProcessA[执行处理 A]
    Process -->|类型 B| ProcessB[执行处理 B]
    Process -->|类型 C| ProcessC[执行处理 C]
    ProcessA --> Save[保存结果]
    ProcessB --> Save
    ProcessC --> Save
    Save --> Output[输出结果]
    Output --> End[结束]
```

## 5. 子流程图 (Subgraph Flowchart)

```mermaid
flowchart TD
    subgraph 用户认证
        A[用户输入] --> B{验证凭据}
        B -->|成功 | C[生成令牌]
        B -->|失败 | D[返回错误]
    end
    
    subgraph 数据访问
        C --> E[请求数据]
        E --> F{权限检查}
        F -->|允许 | G[返回数据]
        F -->|拒绝 | H[返回未授权]
    end
    
    D --> End[结束]
    G --> End
    H --> End
```

## 6. 循环流程 (Loop Flowchart)

```mermaid
flowchart TD
    Start[开始] --> Init[初始化计数器 i=0]
    Init --> Check{i < 5?}
    Check -->|是 | Process[处理项目 i]
    Process --> Increment[i++]
    Increment --> Check
    Check -->|否 | Complete[完成]
    Complete --> End[结束]
```

## 7. 并行流程 (Parallel Process)

```mermaid
flowchart TD
    Start[开始] --> Split{分发任务}
    Split --> Task1[任务 1]
    Split --> Task2[任务 2]
    Split --> Task3[任务 3]
    Task1 --> Merge
    Task2 --> Merge
    Task3 --> Merge
    Merge[汇总结果] --> End[结束]
```

## 8. 异常处理流程 (Exception Handling)

```mermaid
flowchart TD
    Start[开始] --> Try[尝试执行]
    Try --> Success{成功？}
    Success -->|是 | Result[返回结果]
    Success -->|否 | Catch[捕获异常]
    Catch --> Log[记录日志]
    Log --> Retry{重试？}
    Retry -->|是 | Try
    Retry -->|否 | Fail[返回失败]
    Result --> End[结束]
    Fail --> End
```

## 9. 状态转换流程 (State Transition)

```mermaid
flowchart TD
    Idle[空闲状态] --> Request[收到请求]
    Request --> Processing[处理中]
    Processing --> Complete{处理完成？}
    Complete -->|是 | Response[发送响应]
    Complete -->|否 | Error[发生错误]
    Response --> Idle
    Error --> Recovery[恢复处理]
    Recovery --> Processing
```

## 10. 完整业务流程 (Complete Business Process)

```mermaid
flowchart TD
    Start([订单开始]) --> ValidateOrder{订单验证}
    ValidateOrder -->|无效 | RejectOrder[拒绝订单]
    ValidateOrder -->|有效 | CheckStock{库存检查}
    
    CheckStock -->|不足 | NotifyUser[通知用户]
    NotifyUser --> WaitForRestock[等待补货]
    WaitForRestock --> CheckStock
    
    CheckStock -->|充足 | ReserveStock[预留库存]
    ReserveStock --> ProcessPayment{支付处理}
    
    ProcessPayment -->|失败 | PaymentFailed[支付失败]
    PaymentFailed --> ReleaseStock[释放库存]
    ReleaseStock --> NotifyUser
    
    ProcessPayment -->|成功 | CreateShipment[创建发货单]
    CreateShipment --> ShipOrder[发货]
    ShipOrder --> UpdateInventory[更新库存]
    UpdateInventory --> SendConfirmation[发送确认邮件]
    SendConfirmation --> End([订单完成])
    
    RejectOrder --> End
```

## 使用说明

1. **方向控制**: 
   - `TD`: 从上到下 (Top-Down)
   - `LR`: 从左到右 (Left-Right)
   - `BT`: 从下到上 (Bottom-Top)
   - `RL`: 从右到左 (Right-Left)

2. **节点形状**:
   - `[]`: 矩形
   - `()`: 圆角矩形
   - `{}`: 菱形 (判断)
   - `([])`: 圆柱体 (数据库)
   - `([ ])`: 圆形

3. **连接线**:
   - `-->`: 实线箭头
   - `---`: 实线无箭头
   - `-.->`: 虚线箭头
   - `==>`: 粗实线箭头

4. **标签**:
   - `|标签 |`: 在连接线上添加文字标签

您可以根据实际需求修改这些示例，创建适合您场景的流程图。

## 11. 序列图 (Sequence Diagram)

```mermaid
sequenceDiagram
    participant User as 用户
    participant Frontend as 前端
    participant API as API 服务
    participant Database as 数据库
    
    User->>Frontend: 提交登录请求
    Frontend->>API: 发送认证请求
    API->>Database: 查询用户信息
    Database-->>API: 返回用户数据
    API->>API: 验证密码
    API-->>Frontend: 返回认证结果
    Frontend-->>User: 显示登录结果
    
    Note over API,Database: 此处进行数据加密
    loop 重试机制
        API->>API: 检查重试次数
    end
```

## 12. 类图 (Class Diagram)

```mermaid
classDiagram
    class Person {
        +String name
        +Integer age
        +String email
        +Person(name, age, email)
        +getName() String
        +setName(name) void
    }
    
    class Student {
        +String studentId
        +String major
        +Double gpa
        +study() void
        +takeExam() int
    }
    
    class Teacher {
        +String teacherId
        +String department
        +Double salary
        +teach() void
        +gradeExam() void
    }
    
    Person <|-- Student
    Person <|-- Teacher
    Student "1" -- "0..*" Course : 选修
    Teacher "1" -- "0..*" Course : 教授
```

## 13. 状态图 (State Diagram)

```mermaid
stateDiagram-v2
    [*] --> 空闲
    
    空闲 --> 等待接单：收到订单
    等待接单 --> 已接单：司机接单
    等待接单 --> 取消：用户取消
    
    已接单 --> 前往取货：司机出发
    已接单 --> 取消：司机取消
    
    前往取货 --> 已取货：到达并取货
    已取货 --> 配送中：开始配送
    
    配送中 --> 已完成：送达成功
    配送中 --> 异常：配送问题
    
    已完成 --> [*]
    取消 --> [*]
    异常 --> 重新配送：问题解决
    重新配送 --> 配送中
```

## 14. 甘特图 (Gantt Chart)

```mermaid
gantt
    title 项目开发计划
    dateFormat  YYYY-MM-DD
    axisFormat  %m-%d
    
    section 需求分析
    需求收集           :a1, 2024-01-01, 7d
    需求分析           :a2, after a1, 5d
    需求评审           :a3, after a2, 3d
    
    section 设计阶段
    系统设计           :b1, after a3, 10d
    数据库设计         :b2, after a3, 7d
    
    section 开发阶段
    后端开发           :c1, after b1, 20d
    前端开发           :c2, after b1, 18d
    接口联调           :c3, after c1 c2, 5d
    
    section 测试阶段
    单元测试           :d1, after c3, 7d
    集成测试           :d2, after d1, 5d
    
    section 部署上线
    生产环境部署       :e1, after d2, 3d
    正式上线           :e2, after e1, 1d
```

## 15. 饼图 (Pie Chart)

```mermaid
pie title 项目时间分配
    "开发" : 45
    "测试" : 25
    "会议" : 15
    "文档" : 10
    "其他" : 5
```

## 16. 用户旅程图 (User Journey)

```mermaid
journey
    title 在线购物用户旅程
    section 浏览商品
      搜索商品：5: 用户
      查看商品详情：4: 用户
      加入购物车：3: 用户
    section 下单支付
      填写收货地址：4: 用户
      选择支付方式：5: 用户
      完成支付：3: 用户，支付系统
    section 等待收货
      查看物流信息：4: 用户
      签收包裹：5: 用户，快递员
    section 售后服务
      评价商品：3: 用户
      申请售后：2: 用户，客服
```

## 17. 思维导图 (Mindmap)

```mermaid
mindmap
  root((项目管理))
    项目规划
      目标设定
      资源分配
      时间计划
    团队协作
      沟通机制
      任务分配
      进度跟踪
    风险管理
      风险识别
      风险评估
      应对措施
    质量控制
      代码审查
      测试策略
      性能优化
    交付验收
      功能验收
      文档交付
      培训支持
```

## 使用提示

1. **方向控制**: 使用 `TD` (上到下), `LR` (左到右), `RL` (右到左), `BT` (下到上)
2. **节点形状**: 
   - `[]` 矩形
   - `()` 圆角矩形
   - `(())` 圆形
   - `>{{}}` 半圆
   - `{}` 菱形
3. **连线类型**:
   - `-->` 实线箭头
   - `---` 实线无箭头
   - `-.->` 虚线箭头
   - `==>` 粗实线箭头
4. **样式定制**: 可以通过 CSS 或内联样式自定义颜色、字体等

希望这些示例对您有帮助！您可以根据实际需求修改和组合这些图表。
