/**
 * hooks.js - React Hooks 实现
 * 
 * 提供了useState钩子函数，用于在函数组件中管理状态。
 * 
 * 注意：这是一个简化版本，实际React的hooks实现更复杂，
 * 包括依赖数组、多个hooks的管理等。
 */

const { 
  currentComponent, 
  getCurrentHookIndex, 
  setCurrentHookIndex,
  updateFunctionComponent 
} = require('./render');

/**
 * useState - 在函数组件中使用状态
 * 
 * 这是React最常用的Hook之一，用于在函数组件中添加状态。
 * 
 * 工作原理：
 * 1. 使用闭包保存状态值
 * 2. 每次组件渲染时，从组件实例中获取对应的状态
 * 3. 调用setState时，更新状态并重新渲染组件
 * 
 * @param {any} initialValue - 状态的初始值
 * @returns {Array} [state, setState]
 *   - state: 当前状态值
 *   - setState: 更新状态的函数
 * 
 * @example
 * function Counter() {
 *   const [count, setCount] = useState(0);
 *   return createElement('div', null,
 *     createElement('p', null, `计数: ${count}`),
 *     createElement('button', { onClick: () => setCount(count + 1) }, '增加')
 *   );
 * }
 */
function useState(initialValue) {
  // 获取当前正在渲染的组件实例
  const component = currentComponent;
  
  if (!component) {
    throw new Error('useState只能在函数组件中使用');
  }
  
  // 获取当前hook的索引
  const hookIndex = getCurrentHookIndex();
  
  // 初始化hooks数组（如果不存在）
  if (!component.hooks) {
    component.hooks = [];
  }
  
  // 如果是第一次调用（该索引的hook还不存在），初始化状态
  if (component.hooks[hookIndex] === undefined) {
    component.hooks[hookIndex] = {
      state: initialValue
    };
  }
  
  // 获取当前hook
  const hook = component.hooks[hookIndex];
  
  // 创建setState函数
  const setState = (newValue) => {
    // 更新状态值
    hook.state = typeof newValue === 'function' 
      ? newValue(hook.state)  // 支持函数形式：setState(prev => prev + 1)
      : newValue;              // 支持直接值：setState(2)
    
    // 重新渲染组件
    // 调用render.js中的updateFunctionComponent来更新组件
    updateFunctionComponent(component);
  };
  
  // 增加hook索引（为下一个hook准备）
  setCurrentHookIndex(hookIndex + 1);
  
  // 返回状态值和setState函数
  return [hook.state, setState];
}

/**
 * 注意：
 * 
 * 这个useState的实现是简化版本，存在以下限制：
 * 
 * 1. 只能在函数组件中使用（已经检查）
 * 2. hooks的调用顺序必须固定（不能放在条件语句中）
 * 3. 更新机制简化（实际React使用更复杂的调度系统）
 * 
 * 实际React的hooks实现：
 * - 使用Fiber架构管理组件树
 * - 支持批量更新
 * - 支持并发模式
 * - 有更复杂的依赖追踪系统
 */

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { useState };
}

