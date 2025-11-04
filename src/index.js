/**
 * index.js - Mini-React 示例代码
 * 
 * 这个文件包含了使用Mini-React框架的完整示例，
 * 演示了所有核心功能的使用方法。
 */

// 导入Mini-React
const { createElement, render, Component, useState } = require('./mini-react');

// ==================== 示例1: 基础虚拟DOM渲染 ====================
console.log('=== 示例1: 基础虚拟DOM渲染 ===');

// 创建简单的虚拟DOM
const simpleVnode = createElement(
  'div',
  { id: 'app', className: 'container' },
  createElement('h1', null, '欢迎使用 Mini-React'),
  createElement('p', { style: { color: 'blue' } }, '这是一个学习React核心原理的框架')
);

// 渲染到页面（需要先创建DOM容器）
// render(simpleVnode, document.getElementById('root'));

// ==================== 示例2: 函数组件 ====================
console.log('=== 示例2: 函数组件 ===');

/**
 * Welcome - 函数组件示例
 * 
 * 函数组件是返回虚拟DOM的普通函数。
 * 它们接收props作为参数，返回要渲染的虚拟DOM。
 */
function Welcome(props) {
  return createElement(
    'div',
    null,
    createElement('h2', null, `你好, ${props.name}!`),
    createElement('p', null, props.message || '欢迎使用函数组件')
  );
}

// 使用函数组件
const welcomeVnode = createElement(Welcome, {
  name: '小明',
  message: '这是你的第一个函数组件'
});

// ==================== 示例3: useState Hook ====================
console.log('=== 示例3: useState Hook ===');

/**
 * Counter - 使用useState的函数组件
 * 
 * 演示了如何在函数组件中使用状态。
 * useState返回一个数组：[当前状态值, 更新状态的函数]
 */
function Counter() {
  // 使用useState管理计数状态
  const [count, setCount] = useState(0);
  
  return createElement(
    'div',
    { className: 'counter' },
    createElement('h3', null, '计数器示例'),
    createElement('p', null, `当前计数: ${count}`),
    createElement('button', {
      onClick: () => {
        // 更新状态
        setCount(count + 1);
        console.log('计数增加到:', count + 1);
      }
    }, '增加'),
    createElement('button', {
      onClick: () => {
        // 使用函数形式更新状态（推荐）
        setCount(prevCount => prevCount - 1);
        console.log('计数减少');
      }
    }, '减少'),
    createElement('button', {
      onClick: () => {
        // 重置计数
        setCount(0);
        console.log('计数重置');
      }
    }, '重置')
  );
}

// ==================== 示例4: 类组件 ====================
console.log('=== 示例4: 类组件 ===');

/**
 * Timer - 类组件示例
 * 
 * 演示了类组件的使用，包括：
 * - 状态管理（this.state, this.setState）
 * - 生命周期方法（componentDidMount, componentWillUnmount）
 */
class Timer extends Component {
  constructor(props) {
    super(props);
    // 初始化状态
    this.state = {
      seconds: 0,
      isRunning: false
    };
    this.timerId = null;
  }
  
  // 组件挂载后调用
  componentDidMount() {
    console.log('Timer组件已挂载到DOM');
  }
  
  // 组件卸载前调用
  componentWillUnmount() {
    console.log('Timer组件即将卸载');
    // 清除定时器
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
  
  // 开始计时
  startTimer() {
    if (this.state.isRunning) return;
    
    this.setState({ isRunning: true });
    
    this.timerId = setInterval(() => {
      this.setState(prevState => ({
        seconds: prevState.seconds + 1
      }));
    }, 1000);
  }
  
  // 停止计时
  stopTimer() {
    if (!this.state.isRunning) return;
    
    this.setState({ isRunning: false });
    
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
  
  // 重置计时
  resetTimer() {
    this.setState({ seconds: 0, isRunning: false });
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
  
  // 渲染方法（必须实现）
  render() {
    return createElement(
      'div',
      { className: 'timer' },
      createElement('h3', null, '计时器示例'),
      createElement('p', { style: { fontSize: '24px', fontWeight: 'bold' } }, 
        `时间: ${this.state.seconds} 秒`
      ),
      createElement('div', null,
        createElement('button', {
          onClick: () => this.startTimer(),
          disabled: this.state.isRunning
        }, '开始'),
        createElement('button', {
          onClick: () => this.stopTimer(),
          disabled: !this.state.isRunning
        }, '停止'),
        createElement('button', {
          onClick: () => this.resetTimer()
        }, '重置')
      )
    );
  }
}

// ==================== 示例5: TodoList (综合示例) ====================
console.log('=== 示例5: TodoList (综合示例) ===');

/**
 * TodoList - 综合示例
 * 
 * 使用函数组件和useState实现一个简单的待办事项列表
 */
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  
  // 添加待办事项
  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }]);
      setInputValue('');
    }
  };
  
  // 切换完成状态
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  // 删除待办事项
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  return createElement(
    'div',
    { className: 'todo-list' },
    createElement('h3', null, '待办事项列表'),
    createElement('div', null,
      createElement('input', {
        type: 'text',
        value: inputValue,
        placeholder: '输入待办事项...',
        onInput: (e) => setInputValue(e.target.value),
        onChange: (e) => setInputValue(e.target.value),
        onKeyPress: (e) => {
          if (e.key === 'Enter') {
            addTodo();
          }
        },
        style: {
          padding: '8px',
          marginRight: '8px',
          width: '200px'
        }
      }),
      createElement('button', {
        onClick: addTodo
      }, '添加')
    ),
    createElement('ul', { style: { listStyle: 'none', padding: 0 } },
      todos.map(todo =>
        createElement('li', {
          key: todo.id,
          style: {
            padding: '8px',
            margin: '4px 0',
            backgroundColor: todo.completed ? '#d4edda' : '#f8f9fa',
            textDecoration: todo.completed ? 'line-through' : 'none',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }
        },
          createElement('span', {
            onClick: () => toggleTodo(todo.id),
            style: { cursor: 'pointer', flex: 1 }
          }, todo.text),
          createElement('button', {
            onClick: () => deleteTodo(todo.id),
            style: { marginLeft: '8px' }
          }, '删除')
        )
      )
    ),
    todos.length === 0 && createElement('p', { style: { color: '#999' } }, '暂无待办事项')
  );
}

// ==================== 主应用组件 ====================
/**
 * App - 主应用组件
 * 
 * 组合所有示例组件
 */
function App() {
  return createElement(
    'div',
    { className: 'app', style: { padding: '20px', fontFamily: 'Arial, sans-serif' } },
    createElement('h1', { style: { textAlign: 'center', color: '#333' } }, 
      'Mini-React 学习示例'
    ),
    createElement('hr', null),
    
    // 欢迎组件
    createElement('section', { style: { marginBottom: '30px' } },
      createElement(Welcome, { name: '学习者', message: '欢迎探索React的核心原理！' })
    ),
    
    // 计数器示例
    createElement('section', { style: { marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' } },
      createElement(Counter, null)
    ),
    
    // 计时器示例
    createElement('section', { style: { marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' } },
      createElement(Timer, null)
    ),
    
    // TodoList示例
    createElement('section', { style: { marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' } },
      createElement(TodoList, null)
    )
  );
}

// ==================== 渲染应用 ====================
// 当DOM加载完成后，渲染应用
if (typeof document !== 'undefined') {
  // 等待DOM加载
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      const root = document.getElementById('root');
      if (root) {
        render(createElement(App, null), root);
        console.log('应用已渲染到页面');
      }
    });
  } else {
    // DOM已经加载完成
    const root = document.getElementById('root');
    if (root) {
      render(createElement(App, null), root);
      console.log('应用已渲染到页面');
    }
  }
}

// 导出示例组件（供外部使用）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    App,
    Welcome,
    Counter,
    Timer,
    TodoList
  };
}

