# Mini-React 学习框架

## 📖 学习指南

**👉 [点击查看详细学习指南](./学习指南.md)** - 包含从零开始的完整教程，适合初学者！

## 项目简介

这是一个精简的 React 学习框架，专门为初学者设计，帮助你理解 React 的核心理念。本框架实现了 React 最核心的功能，代码简洁易懂，注释详细，非常适合学习 React 的内部原理。

## 核心功能

### 1. 虚拟DOM
- 使用 `createElement` 函数创建虚拟DOM节点
- 虚拟DOM是轻量级的JavaScript对象，描述真实DOM的结构

### 2. 渲染机制
- `render` 函数将虚拟DOM转换为真实DOM
- 支持递归渲染子节点
- 处理文本节点和元素节点

### 3. 组件系统
- **函数组件**：返回虚拟DOM的普通函数
- **类组件**：继承自 `Component` 类，支持状态和生命周期

### 4. 状态管理
- `useState` 钩子：在函数组件中管理状态
- 类组件的 `setState` 方法：更新状态并重新渲染

### 5. 生命周期
- `componentDidMount`：组件挂载后执行
- `componentWillUnmount`：组件卸载前执行

## 项目结构

```
mini-react/
├── index.html              # HTML入口文件
├── package.json            # 项目配置和依赖
├── webpack.config.js       # Webpack构建配置
├── README.md              # 项目说明文档
└── src/
    ├── index.js           # 入口文件，包含示例代码
    └── mini-react/
        ├── index.js       # 导出所有方法
        ├── createElement.js  # 创建虚拟DOM
        ├── render.js      # 渲染虚拟DOM
        ├── component.js   # 类组件基类
        └── hooks.js       # 钩子函数
```

## 安装和使用

### 1. 安装依赖

首先确保你已经安装了 Node.js（建议版本 14 或更高）。

```bash
npm install
```

### 2. 启动开发服务器

启动开发服务器，会自动打开浏览器并显示应用。

```bash
npm start
```

或者使用：

```bash
npm run dev
```

开发服务器会在 `http://localhost:3000` 启动。

### 3. 构建生产版本

构建生产版本，输出到 `dist` 目录。

```bash
npm run build
```

构建完成后，可以将 `dist` 目录中的文件部署到任何静态文件服务器。

## API 文档

### createElement(type, props, ...children)

创建虚拟DOM节点。

**参数：**
- `type` (string | function | class): 元素类型，可以是标签名、函数组件或类组件
- `props` (object): 元素的属性对象
- `...children` (any): 子节点，可以是文本、虚拟DOM节点或数组

**返回：** 虚拟DOM对象

**示例：**
```javascript
const vnode = createElement('div', { id: 'app' }, 'Hello', 'World');
```

### render(vnode, container)

将虚拟DOM渲染到真实DOM容器中。

**参数：**
- `vnode` (object): 虚拟DOM节点
- `container` (HTMLElement): 目标DOM容器

**示例：**
```javascript
render(vnode, document.getElementById('root'));
```

### useState(initialValue)

在函数组件中使用状态。

**参数：**
- `initialValue` (any): 状态的初始值

**返回：** `[state, setState]` 数组
- `state`: 当前状态值
- `setState`: 更新状态的函数

**示例：**
```javascript
function Counter() {
  const [count, setCount] = useState(0);
  return createElement('div', null, 
    createElement('p', null, `计数: ${count}`),
    createElement('button', { onClick: () => setCount(count + 1) }, '增加')
  );
}
```

### Component 类

类组件的基类，提供状态管理和生命周期。

**方法：**
- `setState(updater)`: 更新组件状态并触发重新渲染
- `componentDidMount()`: 组件挂载后调用（可重写）
- `componentWillUnmount()`: 组件卸载前调用（可重写）

**示例：**
```javascript
class MyComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  
  componentDidMount() {
    console.log('组件已挂载');
  }
  
  render() {
    return createElement('div', null, `计数: ${this.state.count}`);
  }
}
```

## 学习要点

### 1. 虚拟DOM的概念
虚拟DOM是真实DOM的轻量级表示，它是一个JavaScript对象，包含：
- `type`: 节点类型（标签名、组件等）
- `props`: 属性对象
- `children`: 子节点数组

### 2. 渲染流程
1. 创建虚拟DOM节点
2. 调用 `render` 函数
3. 将虚拟DOM转换为真实DOM
4. 插入到容器中

### 3. 组件渲染
- 函数组件：执行函数，获取返回的虚拟DOM
- 类组件：创建实例，调用 `render` 方法

### 4. 状态更新
- `useState`: 通过闭包保存状态，更新时重新渲染组件
- `setState`: 更新类组件状态，调用 `render` 重新渲染

### 5. 生命周期
- 挂载时：创建DOM → 插入容器 → 调用 `componentDidMount`
- 卸载时：从容器移除 → 调用 `componentWillUnmount`

## 示例代码

查看 `src/index.js` 文件，其中包含详细的示例代码，演示了所有核心功能的使用方法。

## 注意事项

1. 这是一个学习项目，为了简化实现，某些功能（如diff算法、批量更新等）未完全实现
2. 实际开发中应使用官方 React 框架
3. 本框架主要用于理解 React 的工作原理

## 后续改进方向

- [ ] 实现虚拟DOM的diff算法
- [ ] 实现批量更新机制
- [ ] 添加更多生命周期钩子
- [ ] 实现事件系统
- [ ] 添加Fragment支持
- [ ] 实现Context API

## 作者

这是一个用于学习 React 核心原理的教学项目。

## 许可证

MIT License

